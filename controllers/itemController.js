const Item = require('../models/Item');

// Sample hardcoded data
const sampleItems = [
  {
    name: 'Laptop',
    category: 'Electronics',  
    price: 1200,
    inStock: true
  },
  {
    name: 'Smartphone',
    category: 'Electronics',
    price: 800,
    inStock: true
  },
  {
    name: 'Headphones',
    category: 'Electronics', 
    price: 200,
    inStock: false
  },
  {
    name: 'Keyboard',
    category: 'Electronics', 
    price: 150,
    inStock: true
  },
  {
    name: 'Monitor',
    category: 'Electronics',
    price: 400,
    inStock: true
  }
];

// Get all items
const getItems = async (req, res) => {
  try {
    const items = await Item.find();
    res.json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch items',
      error: error.message
    });
  }
};

// Seed database with sample items
const seedItems = async (req, res) => {
  try {
    // Clear existing items
    await Item.deleteMany({});

    // Insert sample items
    const items = await Item.insertMany(sampleItems);

    res.json({
      success: true,
      message: 'Sample items added successfully',
      count: items.length,
      data: items
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to seed database',
      error: error.message
    });
  }
};

module.exports = {
  getItems,
  seedItems
};