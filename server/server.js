require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');
const startScheduler = require('./utils/scheduler');

const app = express();

connectDB();

// middlewares
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json({ limit: '2mb' }));

// uploaded images are served from here
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// api routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/posts', require('./routes/posts'));
app.use('/api/categories', require('./routes/categories'));
app.use('/api/tags', require('./routes/tags'));
app.use('/api/authors', require('./routes/authors'));
app.use('/api/upload', require('./routes/upload'));

// sitemap.xml and robots.txt
app.use('/', require('./routes/seo'));

// common error handler (multer errors etc.)
app.use((err, req, res, next) => {
  console.log(err.message);
  res.status(400).json({ message: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  startScheduler();
});
