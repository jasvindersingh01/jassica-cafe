const express = require('express');
const router = express.Router();
const {
  getMenuItems,
  getMenuItemById,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem
} = require('../controllers/menuController');
const { protectAdmin } = require('../middleware/auth');

router.get('/', getMenuItems);
router.get('/:id', getMenuItemById);
router.post('/', protectAdmin, createMenuItem);
router.put('/:id', protectAdmin, updateMenuItem);
router.delete('/:id', protectAdmin, deleteMenuItem);

module.exports = router;
