const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { UserRepo, ReservationRepo, TableRepo, MenuItemRepo, SettingRepo, ContactRepo } = require('../services/repository');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'jassica_cafe_super_secret_jwt_key_2026_production', {
    expiresIn: '30d'
  });
};

// @desc    Admin login
// @route   POST /api/admin/login
// @access  Public
const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }

    const user = await UserRepo.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    const token = generateToken(user.id || user._id);

    return res.status(200).json({
      success: true,
      token,
      user: {
        id: user.id || user._id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// @desc    Get dashboard metrics & reservation stats
// @route   GET /api/admin/stats
// @access  Private/Admin
const getAdminStats = async (req, res) => {
  try {
    const todayStr = new Date().toISOString().split('T')[0];

    const allReservations = await ReservationRepo.find({});
    const totalReservations = allReservations.length;
    const confirmedCount = allReservations.filter(r => r.status === 'confirmed').length;
    const cancelledCount = allReservations.filter(r => r.status === 'cancelled').length;
    const completedCount = allReservations.filter(r => r.status === 'completed').length;

    const todayReservations = allReservations.filter(r => r.reservationDate === todayStr);
    const upcomingReservations = allReservations.filter(r => r.reservationDate >= todayStr && r.status === 'confirmed');

    const totalTables = await TableRepo.count({});
    const totalMenuItems = await MenuItemRepo.count({});

    return res.status(200).json({
      success: true,
      data: {
        totalReservations,
        confirmedCount,
        cancelledCount,
        completedCount,
        todayCount: todayReservations.length,
        upcomingCount: upcomingReservations.length,
        totalTables,
        totalMenuItems
      }
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// @desc    Get all reservations with filtering & pagination
// @route   GET /api/admin/reservations
// @access  Private/Admin
const getAdminReservations = async (req, res) => {
  try {
    const { status, date, search } = req.query;
    const query = {};

    if (status && status !== 'all') {
      query.status = status;
    }
    if (date) {
      query.reservationDate = date;
    }

    let reservations = await ReservationRepo.find(query);

    if (search) {
      const q = search.toLowerCase();
      reservations = reservations.filter(r =>
        r.customerName.toLowerCase().includes(q) ||
        r.customerEmail.toLowerCase().includes(q) ||
        r.bookingId.toLowerCase().includes(q) ||
        r.customerPhone.includes(q)
      );
    }

    return res.status(200).json({
      success: true,
      count: reservations.length,
      data: reservations
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// @desc    Update reservation status (confirmed, cancelled, completed)
// @route   PUT /api/admin/reservations/:id/status
// @access  Private/Admin
const updateReservationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['confirmed', 'cancelled', 'completed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Must be confirmed, cancelled, or completed'
      });
    }

    const updated = await ReservationRepo.updateById(req.params.id, { status });
    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Reservation not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: `Reservation status updated to ${status}`,
      data: updated
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// ----------------- TABLE MANAGEMENT -----------------
const getTables = async (req, res) => {
  try {
    const tables = await TableRepo.find({});
    return res.status(200).json({
      success: true,
      data: tables
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const createTable = async (req, res) => {
  try {
    const { tableNumber, capacity, section, isActive, description } = req.body;
    if (!tableNumber || !capacity) {
      return res.status(400).json({ success: false, message: 'Table number and capacity required' });
    }

    const existing = await TableRepo.findOne({ tableNumber });
    if (existing) {
      return res.status(400).json({ success: false, message: `Table ${tableNumber} already exists` });
    }

    const newTable = await TableRepo.create({
      tableNumber,
      capacity: Number(capacity),
      section: section || 'Main Dining',
      isActive: isActive !== undefined ? isActive : true,
      description: description || ''
    });

    return res.status(201).json({ success: true, data: newTable });
  } catch (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

const updateTable = async (req, res) => {
  try {
    const updated = await TableRepo.updateById(req.params.id, req.body);
    return res.status(200).json({ success: true, data: updated });
  } catch (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

const deleteTable = async (req, res) => {
  try {
    await TableRepo.deleteById(req.params.id);
    return res.status(200).json({ success: true, message: 'Table deleted' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ----------------- CAFE SETTINGS -----------------
const getSettings = async (req, res) => {
  try {
    const settings = await SettingRepo.getAll();
    return res.status(200).json({
      success: true,
      data: settings
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const updateSettings = async (req, res) => {
  try {
    const updates = req.body;
    for (const [key, value] of Object.entries(updates)) {
      await SettingRepo.set(key, value);
    }
    const all = await SettingRepo.getAll();
    return res.status(200).json({
      success: true,
      message: 'Settings updated successfully',
      data: all
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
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
};
