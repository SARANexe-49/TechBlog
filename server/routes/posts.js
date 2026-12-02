const express = require('express');
const sanitizeHtml = require('sanitize-html');
const Post = require('../models/Post');
const Category = require('../models/Category');
const Tag = require('../models/Tag');
const { protect, adminOnly } = require('../middleware/auth');
const slugify = require('../utils/slugify');

const router = express.Router();

// ---------- small helper functions ----------

// only published posts whose date has come are shown on the website
function publishedFilter() {
  return { status: 'published', publishedAt: { $lte: new Date() } };
}

// special characters typed in the search box should not break the search
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// removes dangerous html like <script>, but keeps headings, images, tables, code and youtube videos
function cleanHtml(html) {
  const attributes = Object.assign({}, sanitizeHtml.defaults.allowedAttributes, {
    img: ['src', 'alt'],
    iframe: ['src', 'width', 'height', 'allowfullscreen'],
    a: ['href', 'target', 'rel'],
  });

  return sanitizeHtml(html, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'iframe']),
    allowedAttributes: attributes,
    allowedIframeHostnames: ['www.youtube.com', 'player.vimeo.com'],
  });
}

// reading time = number of words / 200 (average reading speed)
function getReadingTime(html) {
  const text = html.replace(/<[^>]+>/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  const minutes = Math.ceil(words / 200);
  if (minutes < 1) {
    return 1;
  }
  return minutes;
}

// takes req.body and makes the object that we save in the database
function buildPostData(body) {
  const content = cleanHtml(body.content || '');

  return {
    title: body.title,
    slug: slugify(body.slug || body.title || ''),
    excerpt: body.excerpt || '',
    content: content,
    featuredImage: body.featuredImage || '',
    author: body.author || null,
    category: body.category || null,
    tags: body.tags || [],
    status: body.status || 'draft',
    scheduledAt: body.scheduledAt || null,
    isFeatured: !!body.isFeatured,
    seoTitle: body.seoTitle || '',
    seoDescription: body.seoDescription || '',
    readingTime: getReadingTime(content),
  };
}

// ---------- PUBLIC ROUTES ----------

// GET /api/posts?page=1&limit=9&category=slug&tag=slug&search=word&featured=true&sort=popular
router.get('/', async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 9;
    const filter = publishedFilter();

    // category filter
    if (req.query.category) {
      const category = await Category.findOne({ slug: req.query.category });
      if (!category) {
        return res.json({ posts: [], page: 1, totalPages: 0, total: 0 });
      }
      filter.category = category._id;
    }

    // tag filter
    if (req.query.tag) {
      const tag = await Tag.findOne({ slug: req.query.tag });
      if (!tag) {
        return res.json({ posts: [], page: 1, totalPages: 0, total: 0 });
      }
      filter.tags = tag._id;
    }

    // search: looks in title, short description, full content and tag names
    if (req.query.search) {
      const regex = new RegExp(escapeRegex(req.query.search), 'i');
      const matchedTags = await Tag.find({ name: regex });
      const tagIds = matchedTags.map(function (t) {
        return t._id;
      });

      filter.$or = [
        { title: regex },
        { excerpt: regex },
        { content: regex },
        { tags: { $in: tagIds } },
      ];
    }

    if (req.query.featured === 'true') {
      filter.isFeatured = true;
    }

    let sort = { publishedAt: -1 };
    if (req.query.sort === 'popular') {
      sort = { views: -1 };
    }

    const total = await Post.countDocuments(filter);
    const posts = await Post.find(filter)
      .select('-content') // the list does not need the full content
      .populate('author', 'name')
      .populate('category', 'name slug')
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({ posts: posts, page: page, totalPages: Math.ceil(total / limit), total: total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/posts/suggest?q=rea
// gives a few matching titles for the search box dropdown
router.get('/suggest', async (req, res) => {
  try {
    const q = (req.query.q || '').trim();
    if (q.length < 2) {
      return res.json([]);
    }

    const regex = new RegExp(escapeRegex(q), 'i');
    const matchedTags = await Tag.find({ name: regex });
    const tagIds = matchedTags.map(function (t) {
      return t._id;
    });

    const filter = publishedFilter();
    filter.$or = [{ title: regex }, { tags: { $in: tagIds } }];

    const posts = await Post.find(filter)
      .select('title slug category')
      .populate('category', 'name')
      .sort({ views: -1 })
      .limit(6);

    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/posts/slug/:slug  -> one post + related posts + previous + next
router.get('/slug/:slug', async (req, res) => {
  try {
    // $inc adds 1 to the views every time the article is opened
    const post = await Post.findOneAndUpdate(
      Object.assign({ slug: req.params.slug }, publishedFilter()),
      { $inc: { views: 1 } },
      { new: true }
    )
      .populate('author', 'name bio')
      .populate('category', 'name slug')
      .populate('tags', 'name slug');

    if (!post) {
      return res.status(404).json({ message: 'Article not found' });
    }

    // related posts = same category
    let related = [];
    if (post.category) {
      const relatedFilter = publishedFilter();
      relatedFilter.category = post.category._id;
      relatedFilter._id = { $ne: post._id };

      related = await Post.find(relatedFilter)
        .select('-content')
        .populate('author', 'name')
        .populate('category', 'name slug')
        .sort({ publishedAt: -1 })
        .limit(3);
    }

    // previous = the older post
    const prev = await Post.findOne({
      status: 'published',
      publishedAt: { $lt: post.publishedAt },
    })
      .sort({ publishedAt: -1 })
      .select('title slug');

    // next = the newer post
    const next = await Post.findOne({
      status: 'published',
      publishedAt: { $gt: post.publishedAt, $lte: new Date() },
    })
      .sort({ publishedAt: 1 })
      .select('title slug');

    res.json({ post: post, related: related, prev: prev, next: next });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------- ADMIN ROUTES (login needed) ----------

// GET /api/posts/admin/all?status=draft&search=word
router.get('/admin/all', protect, async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) {
      filter.status = req.query.status;
    }
    if (req.query.search) {
      filter.title = new RegExp(escapeRegex(req.query.search), 'i');
    }

    const posts = await Post.find(filter)
      .select('-content')
      .populate('category', 'name')
      .populate('author', 'name')
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/posts/admin/:id  (used to fill the edit form)
router.get('/admin/:id', protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/posts  (create)
router.post('/', protect, async (req, res) => {
  try {
    const data = buildPostData(req.body);

    if (!data.title || !data.slug) {
      return res.status(400).json({ message: 'Title is required' });
    }
    if (data.status === 'scheduled' && !data.scheduledAt) {
      return res.status(400).json({ message: 'Please choose the schedule date and time' });
    }
    if (data.status === 'published') {
      data.publishedAt = new Date();
    }

    const post = await Post.create(data);
    res.status(201).json(post);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'This slug is already used, change the slug' });
    }
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/posts/:id  (update)
router.put('/:id', protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const data = buildPostData(req.body);

    if (!data.title || !data.slug) {
      return res.status(400).json({ message: 'Title is required' });
    }
    if (data.status === 'scheduled' && !data.scheduledAt) {
      return res.status(400).json({ message: 'Please choose the schedule date and time' });
    }

    Object.assign(post, data);

    // the publish date is set only the first time the post goes live
    if (post.status === 'published' && !post.publishedAt) {
      post.publishedAt = new Date();
    }

    await post.save();
    res.json(post);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'This slug is already used, change the slug' });
    }
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/posts/:id  (admin only)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: 'Post deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
