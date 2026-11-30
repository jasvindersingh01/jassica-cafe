const express = require('express');
const router = express.Router();
const {
  loginAdmin,
  getAdminStats,
  getAdminReservations,
  updateReservationStatus,
  getTables,
  createTable,
  updateTable,
  deleteTable,
  getSettings,
  updateSettings
} = require('../controllers/adminController');
const { protectAdmin } = require('../middleware/auth');

// Public admin login
router.post('/login', loginAdmin);

// Protected routes
router.use(protectAdmin);
router.get('/stats', getAdminStats);
router.get('/reservations', getAdminReservations);
router.put('/reservations/:id/status', updateReservationStatus);

// Table management
router.get('/tables', getTables);
router.post('/tables', createTable);
router.put('/tables/:id', updateTable);
router.delete('/tables/:id', deleteTable);

// Cafe settings
router.get('/settings', getSettings);
router.put('/settings', updateSettings);

module.exports = router;
