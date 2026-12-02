// Run:  npm run seed          -> adds the admin, categories, authors and any missing sample articles
// Run:  npm run seed:reset    -> first deletes ALL posts, then adds the sample articles again
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Category = require('../models/Category');
const Author = require('../models/Author');
const Tag = require('../models/Tag');
const Post = require('../models/Post');
const slugify = require('./slugify');
const articles = require('./seedData');

const categoryNames = [
  'Software Development',
  'Artificial Intelligence & Machine Learning',
  'Web and Mobile App Development',
  'Technology & Innovation',
  'Cybersecurity',
  'Cloud Computing',
  'Industry Insights',
];

const authorList = [
  { name: 'TechBlog Team', bio: 'The editorial team writing about technology and software.' },
  { name: 'Priya Nair', bio: 'Software engineer who writes about web, cloud and developer tools.' },
  { name: 'Arjun Mehta', bio: 'Security researcher and trainer.' },
  { name: 'Kavya Raman', bio: 'Machine learning engineer focused on applied AI.' },
];

// category number -> author number
const authorForCategory = [1, 3, 1, 0, 2, 1, 0];

// makes the short description from the intro (max 160 letters)
function makeExcerpt(intro) {
  if (intro.length <= 160) {
    return intro;
  }
  let cut = intro.substring(0, 160);
  cut = cut.substring(0, cut.lastIndexOf(' '));
  return cut + '...';
}

// makes the html for one article from the data
function buildContent(article) {
  let html = '<p>' + article.intro + '</p>';

  for (let i = 0; i < article.sections.length; i++) {
    const section = article.sections[i];
    const heading = section[0];
    const paragraph = section[1];
    const list = section[2];
    const code = section[3];

    html += '<h2>' + heading + '</h2>';
    html += '<p>' + paragraph + '</p>';

    if (list) {
      html += '<ul>';
      for (let j = 0; j < list.length; j++) {
        html += '<li>' + list[j] + '</li>';
      }
      html += '</ul>';
    }

    if (code) {
      // < and > must be written as html codes inside a code block
      const safeCode = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      html += '<pre><code>' + safeCode + '</code></pre>';
    }
  }

  return html;
}

// reading time = words / 200
function getReadingTime(html) {
  const text = html.replace(/<[^>]+>/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  const minutes = Math.ceil(words / 200);
  if (minutes < 1) {
    return 1;
  }
  return minutes;
}

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  // --reset removes all old posts
  if (process.argv.includes('--reset')) {
    await Post.deleteMany({});
    console.log('Old posts removed');
  }

  // 1. admin user
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@techblog.com';
  const adminExists = await User.findOne({ email: adminEmail });
  if (!adminExists) {
    const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin123', 10);
    await User.create({
      name: process.env.ADMIN_NAME || 'Admin',
      email: adminEmail,
      password: hashed,
      role: 'admin',
    });
    console.log('Admin created:', adminEmail);
  }

  // 2. categories
  const categories = [];
  for (let i = 0; i < categoryNames.length; i++) {
    const slug = slugify(categoryNames[i]);
    let category = await Category.findOne({ slug: slug });
    if (!category) {
      category = await Category.create({ name: categoryNames[i], slug: slug });
    }
    categories.push(category);
  }
  console.log('Categories ready');

  // 3. authors
  const authors = [];
  for (let i = 0; i < authorList.length; i++) {
    let author = await Author.findOne({ name: authorList[i].name });
    if (!author) {
      author = await Author.create(authorList[i]);
    }
    authors.push(author);
  }
  console.log('Authors ready');

  // 4. articles (an article is skipped if its slug is already in the database)
  let created = 0;
  for (let i = 0; i < articles.length; i++) {
    const article = articles[i];
    const slug = slugify(article.title);

    const exists = await Post.findOne({ slug: slug });
    if (exists) {
      continue;
    }

    // find or create the tags of this article
    const tagIds = [];
    for (let j = 0; j < article.tags.length; j++) {
      const tagSlug = slugify(article.tags[j]);
      let tag = await Tag.findOne({ slug: tagSlug });
      if (!tag) {
        tag = await Tag.create({ name: article.tags[j], slug: tagSlug });
      }
      tagIds.push(tag._id);
    }

    const content = buildContent(article);
    const excerpt = makeExcerpt(article.intro);

    // minus "i" minutes so that two articles never get exactly the same time
    const minutesAgo = article.days * 24 * 60 + i;
    const publishedAt = new Date(Date.now() - minutesAgo * 60 * 1000);

    await Post.create({
      title: article.title,
      slug: slug,
      excerpt: excerpt,
      content: content,
      featuredImage: 'https://picsum.photos/seed/' + slug + '/1200/675',
      author: authors[authorForCategory[article.cat]]._id,
      category: categories[article.cat]._id,
      tags: tagIds,
      status: 'published',
      publishedAt: publishedAt,
      isFeatured: article.featured,
      views: article.views,
      readingTime: getReadingTime(content),
      seoTitle: article.title,
      seoDescription: excerpt,
    });
    created++;
  }
  console.log('New articles added:', created);

  await mongoose.disconnect();
  console.log('Seed done');
}

seed().catch(function (err) {
  console.log('Seed failed:', err.message);
  process.exit(1);
});
