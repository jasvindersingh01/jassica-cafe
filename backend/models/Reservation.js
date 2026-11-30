const mongoose = require('mongoose');

const ReservationSchema = new mongoose.Schema({
  bookingId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  customerName: {
    type: String,
    required: [true, 'Customer name is required'],
    trim: true,
    minlength: 2,
    maxlength: 100
  },
  customerEmail: {
    type: String,
    required: [true, 'Customer email is required'],
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Invalid email address']
  },
  customerPhone: {
    type: String,
    required: [true, 'Customer phone number is required'],
    trim: true
  },
  reservationDate: {
    type: String, // YYYY-MM-DD
    required: [true, 'Reservation date is required']
  },
  reservationTime: {
    type: String, // HH:mm (24-hour e.g. "18:00")
    required: [true, 'Reservation time is required']
  },
  guestCount: {
    type: Number,
    required: [true, 'Guest count is required'],
    min: 1,
    max: 20
  },
  durationMinutes: {
    type: Number,
    default: 60
  },
  startTime: {
    type: Date,
    required: true
  },
  endTime: {
    type: Date,
    required: true
  },
  table: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Table',
    required: true
  },
  tableNumber: {
    type: String,
    required: true
  },
  tableSection: {
    type: String,
    default: 'Main Dining'
  },
  specialRequest: {
    type: String,
    maxlength: 500,
    default: ''
  },
  status: {
    type: String,
    enum: ['confirmed', 'cancelled', 'completed'],
    default: 'confirmed'
  },
  emailNotificationSent: {
    customer: { type: Boolean, default: false },
    owner: { type: Boolean, default: false }
  }
}, {
  timestamps: true
});

ReservationSchema.index({ table: 1, startTime: 1, endTime: 1, status: 1 });

module.exports = mongoose.model('Reservation', ReservationSchema);
