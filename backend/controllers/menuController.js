const { MenuItemRepo } = require('../services/repository');

// @desc    Get all menu items (with category & availability filters)
// @route   GET /api/menu
// @access  Public
const getMenuItems = async (req, res) => {
  try {
    const { category, search, availableOnly } = req.query;
    const query = {};

    if (category && category !== 'All') {
      query.category = category;
    }

    if (availableOnly === 'true') {
      query.isAvailable = true;
    }

    let items = await MenuItemRepo.find(query);

    if (search) {
      const q = search.toLowerCase();
      items = items.filter(item =>
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    }

    return res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// @desc    Get single menu item by ID
// @route   GET /api/menu/:id
// @access  Public
const getMenuItemById = async (req, res) => {
  try {
    const item = await MenuItemRepo.findById(req.params.id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Menu item not found'
      });
    }
    return res.status(200).json({
      success: true,
      data: item
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// @desc    Create new menu item
// @route   POST /api/menu
// @access  Private/Admin
const createMenuItem = async (req, res) => {
  try {
    const { name, category, price, description, image, isAvailable, isPopular, dietary } = req.body;

    if (!name || !category || price === undefined || !description || !image) {
      return res.status(400).json({
        success: false,
        message: 'Name, category, price, description and image are required'
      });
    }

    const newItem = await MenuItemRepo.create({
      name: name.trim(),
      category,
      price: Number(price),
      description: description.trim(),
      image: image.trim(),
      isAvailable: isAvailable !== undefined ? isAvailable : true,
      isPopular: isPopular !== undefined ? isPopular : false,
      dietary: Array.isArray(dietary) ? dietary : []
    });

    return res.status(201).json({
      success: true,
      data: newItem
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

// @desc    Update menu item
// @route   PUT /api/menu/:id
// @access  Private/Admin
const updateMenuItem = async (req, res) => {
  try {
    const updated = await MenuItemRepo.updateById(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Menu item not found'
      });
    }
    return res.status(200).json({
      success: true,
      data: updated
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

// @desc    Delete menu item
// @route   DELETE /api/menu/:id
// @access  Private/Admin
const deleteMenuItem = async (req, res) => {
  try {
    await MenuItemRepo.deleteById(req.params.id);
    return res.status(200).json({
      success: true,
      message: 'Menu item deleted successfully'
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

module.exports = {
  getMenuItems,
  getMenuItemById,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem
};
