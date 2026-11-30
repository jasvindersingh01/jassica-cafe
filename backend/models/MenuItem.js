const mongoose = require('mongoose');

const MenuItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: [
      'Hot Coffee',
      'Cold Coffee',
      'Tea & Chai',
      'Refreshing Beverages',
      'Breakfast',
      'Burgers',
      'Sandwiches',
      'Pizza',
      'Pasta',
      'Fries & Snacks',
      'Desserts'
    ]
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  image: {
    type: String,
    required: true
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  isPopular: {
    type: Boolean,
    default: false
  },
  dietary: {
    type: [String],
    default: [] // e.g. ['Vegetarian', 'Vegan', 'Gluten-Free']
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('MenuItem', MenuItemSchema);
