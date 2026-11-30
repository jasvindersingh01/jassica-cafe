import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Clock, Users, CheckCircle, AlertCircle } from 'lucide-react';
import { reservationService } from '../services/api';

const ReservationsPage = () => {
  // Form State
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [guests, setGuests] = useState(2);
  const [selectedTime, setSelectedTime] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [slotError, setSlotError] = useState('');

  // Customer Details Form
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [specialRequest, setSpecialRequest] = useState('');

  // Submission State
  const [submitting, setSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Lookup state
  const [lookupId, setLookupId] = useState('');
  const [lookupResult, setLookupResult] = useState(null);
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState('');

  useEffect(() => {
    if (date && guests) {
      fetchSlots();
    }
  }, [date, guests]);

  const fetchSlots = async () => {
    try {
      setLoadingSlots(true);
      setSlotError('');
      setSelectedTime('');
      const res = await reservationService.getAvailableSlots(date, guests);
      if (res.data && res.data.data) {
        setAvailableSlots(res.data.data.availableSlots || []);
      }
    } catch (err) {
      console.error('Error fetching available slots:', err);
      setSlotError(err.response?.data?.message || 'Could not load time slots for this date.');
      setAvailableSlots([]);
    } finally {
      setLoadingSlots(false);
    }
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    if (!selectedTime) {
      setBookingError('Please choose a time slot.');
      return;
    }

    try {
      setSubmitting(true);
      setBookingError('');

      const payload = {
        customerName,
        customerEmail,
        customerPhone,
        reservationDate: date,
        reservationTime: selectedTime,
        guestCount: Number(guests),
        specialRequest
      };

      const res = await reservationService.createReservation(payload);
      if (res.data && res.data.data) {
        setConfirmedBooking(res.data.data);
      }
    } catch (err) {
      console.error('Booking submission error:', err);
      setBookingError(err.response?.data?.message || 'Table reservation failed. Please choose another time.');
      fetchSlots();
    } finally {
      setSubmitting(false);
    }
  };

  const handleLookup = async (e) => {
    e.preventDefault();
    if (!lookupId.trim()) return;

    try {
      setLookupLoading(true);
      setLookupError('');
      setLookupResult(null);
      const res = await reservationService.lookupReservation(lookupId.trim());
      if (res.data && res.data.data) {
        setLookupResult(res.data.data);
      }
    } catch (err) {
      setLookupError(err.response?.data?.message || 'No reservation found with this booking ID.');
    } finally {
      setLookupLoading(false);
    }
  };

  const handleCancelBooking = async () => {
    if (!lookupResult) return;
    if (!window.confirm('Cancel this reservation?')) return;

    try {
      setLookupLoading(true);
      const res = await reservationService.cancelReservation(lookupResult.bookingId, lookupResult.customerEmail);
      if (res.data && res.data.data) {
        setLookupResult(res.data.data);
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Could not cancel reservation.');
    } finally {
      setLookupLoading(false);
    }
  };

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-dark-espresso">
            Reserve Your Table
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Reserve a table in advance for brunch, coffee, or dinner.
          </p>
        </div>

        {/* If booking was just confirmed */}
        {confirmedBooking ? (
          <div className="max-w-2xl mx-auto bg-white border border-warm-border p-8 sm:p-10 shadow-sm text-center space-y-6">
            <div className="w-16 h-16 bg-[#FAF7F2] border border-warm-border text-dark-espresso mx-auto flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-dark-espresso" />
            </div>

            <div>
              <h2 className="font-serif text-3xl font-bold text-dark-espresso mt-1">
                Your Table is Reserved
              </h2>
              <p className="text-stone-600 text-sm mt-2">
                A confirmation email has been sent to <strong>{confirmedBooking.customerEmail}</strong>.
              </p>
            </div>

            {/* Details Box */}
            <div className="bg-[#FAF7F2] border border-warm-border p-6 text-left space-y-3 font-mono text-sm">
              <div className="flex justify-between border-b border-warm-border pb-2">
                <div className="text-stone-500">Booking Reference:</div>
                <div className="font-bold text-dark-espresso">
                  {confirmedBooking.bookingId}
                </div>
              </div>
              <div className="flex justify-between border-b border-warm-border pb-2">
                <div className="text-stone-500">Name:</div>
                <div className="font-semibold text-dark-espresso">{confirmedBooking.customerName}</div>
              </div>
              <div className="flex justify-between border-b border-warm-border pb-2">
                <div className="text-stone-500">Date &amp; Time:</div>
                <div className="font-semibold text-dark-espresso">{confirmedBooking.reservationDate} at {confirmedBooking.reservationTime}</div>
              </div>
              <div className="flex justify-between border-b border-warm-border pb-2">
                <div className="text-stone-500">Party:</div>
                <div className="font-semibold text-dark-espresso">{confirmedBooking.guestCount} Guests</div>
              </div>
              <div className="flex justify-between">
                <div className="text-stone-500">Table:</div>
                <div className="font-semibold text-dark-espresso">Table {confirmedBooking.tableNumber}</div>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  setConfirmedBooking(null);
                  setSelectedTime('');
                  fetchSlots();
                }}
                className="bg-primary text-on-primary font-bold text-xs uppercase tracking-widest px-6 py-3.5 hover:bg-[#EAA95E] transition-colors border border-primary-container"
              >
                Make Another Reservation
              </button>
            </div>
          </div>
        ) : (
          /* Main Reservation Booking Grid */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
            {/* Step 1: Date & Party Size & Time Slots (7 cols) */}
            <div className="lg:col-span-7 bg-white border border-warm-border p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="border-b border-warm-border pb-3">
                <h2 className="font-serif text-2xl font-bold text-dark-espresso">
                  Date &amp; Time
                </h2>
              </div>

              {/* Date and Guest Pickers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-dark-espresso mb-2 flex items-center gap-1.5">
                    <CalendarIcon className="w-4 h-4 text-dark-espresso" /> Date
                  </label>
                  <input
                    type="date"
                    min={minDate}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-warm-border px-3.5 py-2.5 text-sm font-mono text-dark-espresso focus:outline-none focus:border-dark-espresso"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-dark-espresso mb-2 flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-dark-espresso" /> Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full bg-[#FAF7F2] border border-warm-border px-3.5 py-2.5 text-sm font-mono text-dark-espresso focus:outline-none focus:border-dark-espresso"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Time Slots */}
              <div className="pt-2">
                <div className="text-xs font-bold uppercase tracking-wider text-dark-espresso mb-3 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-dark-espresso" /> Available Times
                </div>

                {loadingSlots ? (
                  <div className="py-8 text-center font-mono text-xs text-stone-500 bg-[#FAF7F2] border border-warm-border">
                    Loading times...
                  </div>
                ) : slotError ? (
                  <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-xs">
                    {slotError}
                  </div>
                ) : availableSlots.length === 0 ? (
                  <div className="py-8 text-center bg-[#FAF7F2] border border-warm-border p-4 text-stone-500 text-xs space-y-1">
                    <div className="font-semibold text-dark-espresso">No tables available</div>
                    <p>Please select another date.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
                    {availableSlots.map((slot) => (
                      <button
                        key={slot.time}
                        type="button"
                        onClick={() => setSelectedTime(slot.time)}
                        className={`py-2 px-3 text-xs font-mono font-semibold transition-all border ${
                          selectedTime === slot.time
                            ? 'bg-dark-espresso text-primary border-dark-espresso ring-1 ring-primary'
                            : 'bg-[#FAF7F2] text-dark-espresso border-warm-border hover:border-dark-espresso'
                        }`}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Step 2: Customer Details Form (5 cols) */}
            <div className="lg:col-span-5 bg-white border border-warm-border p-6 sm:p-8 flex flex-col justify-between shadow-sm">
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div className="border-b border-warm-border pb-3">
                  <h2 className="font-serif text-2xl font-bold text-dark-espresso">
                    Your Details
                  </h2>
                </div>

                {bookingError && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <div>{bookingError}</div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-dark-espresso mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Eleanor Vance"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-warm-border px-3.5 py-2.5 text-sm text-dark-espresso focus:outline-none focus:border-dark-espresso"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-dark-espresso mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="eleanor@example.com"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-warm-border px-3.5 py-2.5 text-sm text-dark-espresso focus:outline-none focus:border-dark-espresso"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-dark-espresso mb-1">
                    Phone
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="(310) 555-0192"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-warm-border px-3.5 py-2.5 text-sm text-dark-espresso focus:outline-none focus:border-dark-espresso"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-dark-espresso mb-1">
                    Note (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Any preferences..."
                    value={specialRequest}
                    onChange={(e) => setSpecialRequest(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-warm-border px-3.5 py-2 text-sm text-dark-espresso focus:outline-none focus:border-dark-espresso"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting || !selectedTime}
                    className="w-full bg-primary text-on-primary font-bold text-xs uppercase tracking-widest py-3.5 px-6 border border-primary-container shadow-sm hover:bg-[#EAA95E] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? 'Confirming...' : 'Confirm Reservation'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Existing Reservation Lookup & Self-Management */}
        <div id="lookup" className="mt-16 max-w-xl mx-auto bg-white border border-warm-border p-6 shadow-sm">
          <div className="text-center mb-5">
            <h2 className="font-serif text-xl font-bold text-dark-espresso">
              Find an Existing Booking
            </h2>
          </div>

          <form onSubmit={handleLookup} className="flex gap-2">
            <input
              type="text"
              placeholder="e.g. JAS-84920"
              value={lookupId}
              onChange={(e) => setLookupId(e.target.value)}
              className="flex-grow bg-[#FAF7F2] border border-warm-border px-4 py-2.5 text-sm font-mono uppercase focus:outline-none focus:border-dark-espresso"
              required
            />
            <button
              type="submit"
              disabled={lookupLoading}
              className="bg-dark-espresso text-white text-xs font-bold uppercase tracking-wider px-6 py-2.5 hover:bg-stone-800 transition-colors"
            >
              {lookupLoading ? '...' : 'Search'}
            </button>
          </form>

          {lookupError && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs">
              {lookupError}
            </div>
          )}

          {lookupResult && (
            <div className="mt-6 border border-warm-border bg-[#FAF7F2] p-4 space-y-2.5 font-mono text-xs">
              <div className="flex justify-between items-center border-b border-warm-border pb-2">
                <div className="font-bold text-sm text-dark-espresso">{lookupResult.bookingId}</div>
                <div className="uppercase font-bold text-[10px]">
                  {lookupResult.status}
                </div>
              </div>
              <div className="flex justify-between">
                <div className="text-stone-500">Guest:</div>
                <div className="font-semibold text-dark-espresso">{lookupResult.customerName}</div>
              </div>
              <div className="flex justify-between">
                <div className="text-stone-500">Date &amp; Time:</div>
                <div className="font-semibold text-dark-espresso">{lookupResult.reservationDate} at {lookupResult.reservationTime}</div>
              </div>
              <div className="flex justify-between">
                <div className="text-stone-500">Party:</div>
                <div className="font-semibold text-dark-espresso">{lookupResult.guestCount} Guests</div>
              </div>

              {lookupResult.status === 'confirmed' && (
                <div className="pt-2 border-t border-warm-border text-right">
                  <button
                    type="button"
                    onClick={handleCancelBooking}
                    className="text-red-700 hover:text-red-900 font-bold uppercase tracking-wider text-xs underline"
                  >
                    Cancel Reservation
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReservationsPage;
