const express = require('express');
const Author = require('../models/Author');
const Post = require('../models/Post');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// GET /api/authors (only used inside admin panel)
router.get('/', protect, async (req, res) => {
  try {
    const authors = await Author.find().sort({ name: 1 });
    res.json(authors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/authors
router.post('/', protect, async (req, res) => {
  try {
    const { name, bio } = req.body;
    if (!name) return res.status(400).json({ message: 'Name is required' });

    const author = await Author.create({ name, bio });
    res.status(201).json(author);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/authors/:id
router.put('/:id', protect, async (req, res) => {
  try {
    const { name, bio } = req.body;
    if (!name) return res.status(400).json({ message: 'Name is required' });

    const author = await Author.findByIdAndUpdate(req.params.id, { name, bio }, { new: true });
    res.json(author);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/authors/:id (admin only, and only if no post is using it)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const used = await Post.countDocuments({ author: req.params.id });
    if (used > 0) {
      return res.status(400).json({ message: `${used} post(s) are using this author` });
    }
    await Author.findByIdAndDelete(req.params.id);
    res.json({ message: 'Author deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
