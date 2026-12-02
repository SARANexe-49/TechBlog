const express = require('express');
const Tag = require('../models/Tag');
const Post = require('../models/Post');
const { protect, adminOnly } = require('../middleware/auth');
const slugify = require('../utils/slugify');

const router = express.Router();

// GET /api/tags
router.get('/', async (req, res) => {
  try {
    const tags = await Tag.find().sort({ name: 1 });
    res.json(tags);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/tags/trending
// tags of published posts, the ones with the most views come first
router.get('/trending', async (req, res) => {
  try {
    const rows = await Post.aggregate([
      { $match: { status: 'published', publishedAt: { $lte: new Date() } } },
      { $unwind: '$tags' },
      { $group: { _id: '$tags', count: { $sum: 1 }, views: { $sum: '$views' } } },
      { $sort: { views: -1 } },
      { $limit: 14 },
      { $lookup: { from: 'tags', localField: '_id', foreignField: '_id', as: 'tag' } },
      { $unwind: '$tag' },
      { $project: { _id: '$tag._id', name: '$tag.name', slug: '$tag.slug', count: 1 } },
    ]);

    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/tags
router.post('/', protect, async (req, res) => {
  try {
    const name = req.body.name;
    if (!name) return res.status(400).json({ message: 'Name is required' });

    const tag = await Tag.create({ name: name, slug: slugify(name) });
    res.status(201).json(tag);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Tag already exists' });
    }
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/tags/:id
router.put('/:id', protect, async (req, res) => {
  try {
    const name = req.body.name;
    if (!name) return res.status(400).json({ message: 'Name is required' });

    const tag = await Tag.findByIdAndUpdate(
      req.params.id,
      { name: name, slug: slugify(name) },
      { new: true }
    );
    res.json(tag);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Tag already exists' });
    }
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/tags/:id (admin only)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    // remove this tag from all posts first
    await Post.updateMany({ tags: req.params.id }, { $pull: { tags: req.params.id } });
    await Tag.findByIdAndDelete(req.params.id);
    res.json({ message: 'Tag deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
