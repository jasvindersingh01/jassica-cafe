const express = require('express');
const router = express.Router();
const {
  getAvailableSlots,
  createReservation,
  lookupReservation,
  cancelReservation
} = require('../controllers/reservationController');

router.get('/available-slots', getAvailableSlots);
router.post('/', createReservation);
router.get('/lookup/:bookingId', lookupReservation);
router.post('/cancel/:bookingId', cancelReservation);

module.exports = router;
