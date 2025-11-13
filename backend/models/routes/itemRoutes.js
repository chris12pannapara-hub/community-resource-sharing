const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// Get all items
router.get('/', async (req, res) => {
  const items = await Item.find().populate('owner borrower', 'name email');
  res.json(items);
});

// Post a new item
router.post('/', async (req, res) => {
  const { name, description, owner } = req.body;
  const item = new Item({ name, description, owner, available: true });
  await item.save();
  res.status(201).json(item);
});

// Request to borrow an item
router.post('/:itemId/borrow', async (req, res) => {
  const { userId } = req.body;
  const item = await Item.findById(req.params.itemId);
  if (!item.available) return res.status(400).json({ error: 'Already borrowed' });
  item.available = false;
  item.borrower = userId;
  await item.save();
  res.json(item);
});

module.exports = router;
