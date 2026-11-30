const express = require('express');
const router = express.Router();
const { ContactRepo } = require('../services/repository');
const { protectAdmin } = require('../middleware/auth');

// @desc    Submit a contact message
// @route   POST /api/contact
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, subject, and message are required'
      });
    }

    const created = await ContactRepo.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone ? phone.trim() : '',
      subject: subject.trim(),
      message: message.trim()
    });

    return res.status(201).json({
      success: true,
      message: 'Thank you for your message! Our team will get back to you shortly.',
      data: created
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Get all contact messages
// @route   GET /api/contact
// @access  Private/Admin
router.get('/', protectAdmin, async (req, res) => {
  try {
    const messages = await ContactRepo.find({});
    return res.status(200).json({
      success: true,
      count: messages.length,
      data: messages
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Mark message as read
// @route   PUT /api/contact/:id/read
// @access  Private/Admin
router.put('/:id/read', protectAdmin, async (req, res) => {
  try {
    const updated = await ContactRepo.markAsRead(req.params.id);
    return res.status(200).json({ success: true, data: updated });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
