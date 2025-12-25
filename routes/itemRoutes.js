const express = require('express');
const router = express.Router();
const { getItems, seedItems } = require('../controllers/itemController');

// GET /api/items - Get all items
router.get('/', getItems);

// POST /api/items/seed - Add sample items
router.post('/seed', seedItems);

module.exports = router;