const express = require('express');
const router = express.Router();

const auth = require('../middleware/auth');

const File = require('../models/file.model');
router.get('/home', auth, async (req, res) => {
  const success = req.query.success;
  const userId = req.user.userId;
  // Get all files for this user
  const files = await File.find({ userId });
  // Separate files by type
  const fileTasks = files.filter(f => f.mimetype.startsWith('application/') || f.mimetype.endsWith('pdf') || f.mimetype.endsWith('docx') || f.mimetype.endsWith('xlsx'));
  const imageTasks = files.filter(f => f.mimetype.startsWith('image/'));
  const videoTasks = files.filter(f => f.mimetype.startsWith('video/'));
  res.render('home', { success, fileTasks, imageTasks, videoTasks });
});





module.exports = router;