const express = require('express');
const Category = require('../models/Category');
const Post = require('../models/Post');
const { protect, adminOnly } = require('../middleware/auth');
const slugify = require('../utils/slugify');

const router = express.Router();

// GET /api/categories (public, used in navigation)
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: 1 });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/categories
router.post('/', protect, async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: 'Name is required' });

    const category = await Category.create({ name, slug: slugify(name) });
    res.status(201).json(category);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Category already exists' });
    }
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/categories/:id
router.put('/:id', protect, async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: 'Name is required' });

    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { name, slug: slugify(name) },
      { new: true }
    );
    res.json(category);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Category already exists' });
    }
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/categories/:id (admin only, and only if no post is using it)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const used = await Post.countDocuments({ category: req.params.id });
    if (used > 0) {
      return res.status(400).json({ message: `${used} post(s) are using this category` });
    }
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: 'Category deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
