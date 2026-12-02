const express = require('express');
const multer = require('multer');
const sharp = require('sharp');
const path = require('path');
const { protect } = require('../middleware/auth');

const router = express.Router();

// keep the file in memory first, because we resize it before saving
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  },
});

// POST /api/upload  (form-data field name: image)
router.post('/', protect, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please choose an image' });
    }

    const filename = `${Date.now()}.webp`;
    const savePath = path.join(__dirname, '..', 'uploads', filename);

    // image optimisation: max width 1600px and convert to webp (smaller size)
    await sharp(req.file.buffer)
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(savePath);

    res.json({ url: `/uploads/${filename}` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
