const { TableRepo, ReservationRepo, SettingRepo } = require('./repository');

// Mutex / in-memory lock to guarantee atomic concurrency safety across node requests
const bookingLock = {
  isLocked: false,
  queue: [],
  async acquire() {
    if (!this.isLocked) {
      this.isLocked = true;
      return;
    }
    await new Promise(resolve => this.queue.push(resolve));
  },
  release() {
    if (this.queue.length > 0) {
      const next = this.queue.shift();
      next();
    } else {
      this.isLocked = false;
    }
  }
};

/**
 * Standard Cafe Business Hours (can be customized via settings)
 * Default: 07:00 to 22:00 (10:00 PM), with last reservation at 21:00 (since 60 min duration ends at 22:00)
 */
const DEFAULT_OPENING_HOURS = {
  openTime: '07:00',
  closeTime: '22:00',
  intervalMinutes: 30
};

/**
 * Generate standard time slots between openTime and closeTime (with respect to duration)
 */
const generateTimeSlots = (openTime, closeTime, durationMinutes, intervalMinutes = 30) => {
  const slots = [];
  const [openH, openM] = openTime.split(':').map(Number);
  const [closeH, closeM] = closeTime.split(':').map(Number);

  let currentMin = openH * 60 + openM;
  const maxStartMin = (closeH * 60 + closeM) - durationMinutes;

  while (currentMin <= maxStartMin) {
    const h = Math.floor(currentMin / 60);
    const m = currentMin % 60;
    const timeStr = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
    slots.push(timeStr);
    currentMin += intervalMinutes;
  }

  return slots;
};

/**
 * Parse a date and time string into a valid Date object (UTC or local)
 */
const parseDateTime = (dateStr, timeStr) => {
  const [year, month, day] = dateStr.split('-').map(Number);
  const [hour, min] = timeStr.split(':').map(Number);
  return new Date(year, month - 1, day, hour, min, 0, 0);
};

/**
 * Check if two time intervals overlap.
 * Strictly: [startA, endA) and [startB, endB) overlap if startA < endB && startB < endA
 * Note: A reservation ending at 8:00 PM allows another starting at 8:00 PM (endA <= startB does NOT overlap).
 */
const isOverlapping = (startA, endA, startB, endB) => {
  return startA.getTime() < endB.getTime() && startB.getTime() < endA.getTime();
};

/**
 * Find available tables for a given date, time, and guest count.
 */
const findAvailableTables = async ({ reservationDate, reservationTime, guestCount, durationMinutes = 60 }) => {
  const start = parseDateTime(reservationDate, reservationTime);
  const end = new Date(start.getTime() + durationMinutes * 60 * 1000);

  // 1. Fetch all active tables with capacity >= guestCount
  const allTables = await TableRepo.find({ isActive: true });
  const capableTables = allTables.filter(t => t.capacity >= guestCount);

  if (capableTables.length === 0) {
    return { availableTables: [], bestTable: null, reason: 'NO_TABLE_CAPACITY' };
  }

  // 2. Fetch all confirmed reservations on this date
  const dayReservations = await ReservationRepo.find({
    reservationDate,
    status: 'confirmed'
  });

  // 3. Filter out tables that are booked for overlapping times
  const availableTables = capableTables.filter(table => {
    const tableBookings = dayReservations.filter(r => r.tableNumber === table.tableNumber);
    const hasOverlap = tableBookings.some(booking => {
      const bStart = new Date(booking.startTime);
      const bEnd = new Date(booking.endTime);
      return isOverlapping(start, end, bStart, bEnd);
    });
    return !hasOverlap;
  });

  // Sort available tables to pick the optimal one (closest capacity match to minimize wasted seats)
  availableTables.sort((a, b) => a.capacity - b.capacity);

  return {
    availableTables,
    bestTable: availableTables.length > 0 ? availableTables[0] : null
  };
};

/**
 * Get genuinely available time slots for a specific date and party size
 */
const getAvailableSlotsForDate = async (reservationDate, guestCount) => {
  const durationSetting = await SettingRepo.get('reservationDuration', 60);
  const durationMinutes = Number(durationSetting) || 60;

  const hoursSetting = await SettingRepo.get('openingHours', DEFAULT_OPENING_HOURS);
  const { openTime, closeTime, intervalMinutes } = { ...DEFAULT_OPENING_HOURS, ...hoursSetting };

  const allPossibleSlots = generateTimeSlots(openTime, closeTime, durationMinutes, intervalMinutes);

  // Check if date is in the past
  const now = new Date();
  const todayStr = now.toISOString().split('T')[0];

  const availableSlots = [];

  for (const timeStr of allPossibleSlots) {
    // If today, filter out past time slots (with 30 min buffer)
    const slotDateTime = parseDateTime(reservationDate, timeStr);
    if (slotDateTime.getTime() <= now.getTime() + 15 * 60 * 1000) {
      continue;
    }

    const { bestTable } = await findAvailableTables({
      reservationDate,
      reservationTime: timeStr,
      guestCount,
      durationMinutes
    });

    if (bestTable) {
      availableSlots.push({
        time: timeStr,
        available: true,
        durationMinutes
      });
    }
  }

  return {
    date: reservationDate,
    guestCount,
    durationMinutes,
    availableSlots
  };
};

/**
 * Atomically reserve a table with concurrency safety
 */
const bookReservationAtomic = async (reservationData) => {
  await bookingLock.acquire();

  try {
    const {
      customerName,
      customerEmail,
      customerPhone,
      reservationDate,
      reservationTime,
      guestCount,
      specialRequest
    } = reservationData;

    // Validate inputs
    if (!customerName || !customerEmail || !customerPhone || !reservationDate || !reservationTime || !guestCount) {
      throw new Error('All required reservation fields must be provided');
    }

    // Verify date is not in the past
    const now = new Date();
    const start = parseDateTime(reservationDate, reservationTime);
    if (start.getTime() < now.getTime() - 5 * 60 * 1000) {
      throw new Error('Cannot make a reservation in the past');
    }

    // Fetch configured duration
    const durationSetting = await SettingRepo.get('reservationDuration', 60);
    const durationMinutes = Number(durationSetting) || 60;
    const end = new Date(start.getTime() + durationMinutes * 60 * 1000);

    // Immediate recheck of table availability before confirming
    const { bestTable } = await findAvailableTables({
      reservationDate,
      reservationTime,
      guestCount: Number(guestCount),
      durationMinutes
    });

    if (!bestTable) {
      throw new Error(`Unfortunately, no table is available for ${guestCount} guests at ${reservationTime} on ${reservationDate}. Please select another time.`);
    }

    // Generate unique human-readable booking ID (e.g. "JAS-84920")
    const bookingId = `JAS-${Math.floor(10000 + Math.random() * 90000)}`;

    const newReservation = await ReservationRepo.create({
      bookingId,
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim().toLowerCase(),
      customerPhone: customerPhone.trim(),
      reservationDate,
      reservationTime,
      guestCount: Number(guestCount),
      durationMinutes,
      startTime: start,
      endTime: end,
      table: bestTable.id || bestTable._id,
      tableNumber: bestTable.tableNumber,
      tableSection: bestTable.section || 'Main Dining',
      specialRequest: specialRequest ? specialRequest.trim() : '',
      status: 'confirmed'
    });

    return {
      success: true,
      reservation: newReservation
    };
  } finally {
    bookingLock.release();
  }
};

module.exports = {
  findAvailableTables,
  getAvailableSlotsForDate,
  bookReservationAtomic,
  isOverlapping,
  parseDateTime,
  DEFAULT_OPENING_HOURS
};
