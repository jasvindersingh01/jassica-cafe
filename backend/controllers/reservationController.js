const {
  getAvailableSlotsForDate,
  bookReservationAtomic
} = require('../services/reservationEngine');
const { ReservationRepo, TableRepo } = require('../services/repository');
const { sendReservationEmails } = require('../services/emailService');

// @desc    Get genuinely available time slots for a specific date and party size
// @route   GET /api/reservations/available-slots
// @access  Public
const getAvailableSlots = async (req, res) => {
  try {
    const { date, guests } = req.query;

    if (!date) {
      return res.status(400).json({
        success: false,
        message: 'Query parameter "date" (YYYY-MM-DD) is required'
      });
    }

    const guestCount = Number(guests) || 2;
    if (guestCount < 1 || guestCount > 20) {
      return res.status(400).json({
        success: false,
        message: 'Guest count must be between 1 and 20'
      });
    }

    const result = await getAvailableSlotsForDate(date, guestCount);
    return res.status(200).json({
      success: true,
      data: result
    });
  } catch (err) {
    console.error('Error fetching available slots:', err);
    return res.status(500).json({
      success: false,
      message: err.message || 'Server error while calculating available slots'
    });
  }
};

// @desc    Create a new reservation with automatic table assignment & email triggers
// @route   POST /api/reservations
// @access  Public
const createReservation = async (req, res) => {
  try {
    const {
      customerName,
      customerEmail,
      customerPhone,
      reservationDate,
      reservationTime,
      guestCount,
      specialRequest
    } = req.body;

    // Concurrency-safe atomic reservation engine
    const bookingResult = await bookReservationAtomic({
      customerName,
      customerEmail,
      customerPhone,
      reservationDate,
      reservationTime,
      guestCount,
      specialRequest
    });

    const reservation = bookingResult.reservation;

    // Send confirmation emails in background without blocking response
    sendReservationEmails(reservation).then(emailStatus => {
      ReservationRepo.updateById(reservation.id || reservation._id, {
        emailNotificationSent: emailStatus
      }).catch(err => console.error('Failed to update email status on reservation:', err));
    }).catch(err => console.error('Error sending reservation emails:', err));

    return res.status(201).json({
      success: true,
      message: 'Reservation successfully confirmed!',
      data: {
        bookingId: reservation.bookingId,
        customerName: reservation.customerName,
        customerEmail: reservation.customerEmail,
        reservationDate: reservation.reservationDate,
        reservationTime: reservation.reservationTime,
        guestCount: reservation.guestCount,
        tableNumber: reservation.tableNumber,
        tableSection: reservation.tableSection,
        durationMinutes: reservation.durationMinutes,
        status: reservation.status
      }
    });
  } catch (err) {
    console.error('Reservation creation error:', err);
    return res.status(400).json({
      success: false,
      message: err.message || 'Could not complete table reservation'
    });
  }
};

// @desc    Lookup a reservation by Booking ID or Email
// @route   GET /api/reservations/lookup/:bookingId
// @access  Public
const lookupReservation = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const reservation = await ReservationRepo.findOne({ bookingId: bookingId.toUpperCase() });

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: 'No reservation found with this booking ID'
      });
    }

    return res.status(200).json({
      success: true,
      data: reservation
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// @desc    Cancel a reservation (Customer or Admin)
// @route   POST /api/reservations/cancel/:bookingId
// @access  Public (with email verification) or Admin
const cancelReservation = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { customerEmail } = req.body;

    const reservation = await ReservationRepo.findOne({ bookingId: bookingId.toUpperCase() });

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: 'Reservation not found'
      });
    }

    // If customer initiating cancel, verify email matches unless admin
    if (!req.user && customerEmail && reservation.customerEmail.toLowerCase() !== customerEmail.toLowerCase().trim()) {
      return res.status(403).json({
        success: false,
        message: 'Email does not match this reservation'
      });
    }

    if (reservation.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Reservation is already cancelled'
      });
    }

    const updated = await ReservationRepo.updateById(reservation.id || reservation._id, {
      status: 'cancelled'
    });

    return res.status(200).json({
      success: true,
      message: 'Reservation cancelled successfully. Table has been released.',
      data: updated
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

module.exports = {
  getAvailableSlots,
  createReservation,
  lookupReservation,
  cancelReservation
};
