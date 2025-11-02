const express = require('express');
const auth = require('../middleware/auth');
const Course = require('../models/Course');
const router = express.Router();

router.get('/', auth, async (req, res) => {
  const courses = await Course.find().populate('faculty', 'name email');
  res.json({ courses });
});

module.exports = router;