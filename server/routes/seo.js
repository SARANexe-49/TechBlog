const express = require('express');
const Post = require('../models/Post');
const Category = require('../models/Category');

const router = express.Router();

// GET /sitemap.xml
router.get('/sitemap.xml', async (req, res) => {
  try {
    const site = process.env.SITE_URL;

    const posts = await Post.find({
      status: 'published',
      publishedAt: { $lte: new Date() },
    }).select('slug updatedAt');
    const categories = await Category.find();

    let urls = `
  <url><loc>${site}/</loc></url>
  <url><loc>${site}/blog</loc></url>`;

    categories.forEach((c) => {
      urls += `
  <url><loc>${site}/blog?category=${c.slug}</loc></url>`;
    });

    posts.forEach((p) => {
      urls += `
  <url>
    <loc>${site}/blog/${p.slug}</loc>
    <lastmod>${p.updatedAt.toISOString()}</lastmod>
  </url>`;
    });

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}
</urlset>`;

    res.type('application/xml').send(xml);
  } catch (err) {
    res.status(500).send('Could not generate sitemap');
  }
});

// GET /robots.txt
router.get('/robots.txt', (req, res) => {
  const site = process.env.SITE_URL;
  res.type('text/plain').send(
    `User-agent: *
Allow: /
Disallow: /admin

Sitemap: ${site}/sitemap.xml`
  );
});

module.exports = router;
