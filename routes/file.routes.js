const express = require('express');
const router = express.Router();
const multer = require('multer');
const File = require('../models/file.model');

// Configure multer storage (uploads to /uploads folder)
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });


const auth = require('../middleware/auth');

// Upload a file
router.post('/upload', auth, upload.single('file'), async (req, res) => {
  const file = new File({
    userId: req.user.userId,
    filename: req.file.filename,
    originalname: req.file.originalname,
    mimetype: req.file.mimetype,
    size: req.file.size
  });
  await file.save();
  res.redirect('/home?success=1');
});

// Get all files for the user
router.get('/all', auth, async (req, res) => {
  const files = await File.find({ userId: req.user._id });
  res.json(files);
});

module.exports = router;
