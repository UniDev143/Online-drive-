const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();
const userModel = require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// is se render page show ho ga
router.get('/register', (req, res) => {
  res.render('register');
})

//register page se data idhar aye ga
router.post('/register',
  body('email').trim().isEmail().isLength({ min: 11 }),
  body('password').trim().isLength({ min: 5 }),
  body('username').trim().isLength({ min: 5 }),
  async (req, res) => {
    const errors = validationResult(req);
    console.log(errors);

    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() }); // agar error hai to ye status 400 return kare ga
    }

    const { username, email, password } = req.body; // req.body se data mil raha hai
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
      username,
      email,
      password: hashedPassword
    });

  });

router.get('/login', (req, res) => {
  res.render('login');
})
router.post('/login',
  // body('email').trim().isEmail().isLength({ min: 11 }),
  body('username').trim().isLength({ min: 5 }),
  body('password').trim().isLength({ min: 1 }),
  async (req, res) => {
    const errors = validationResult(req);
    console.log(errors);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password } = req.body;
    const user = await userModel.findOne({
      username: username
    })

    if (!user) {
      return res.status(401).render('login', { error: 'Invalid username or password' });
    }

    // const isMatch = await bcrypt.compare(password, user.password);
    if (password !== user.password) {
      return res.status(401).render('login', { error: 'Invalid username or password' });
    }

    const token = jwt.sign({
      userId: user._id,
      email: user.email,
      username: user.username
    },
      process.env.JWT_SECRET,
    )
  res.cookie('token', token, { httpOnly: true, maxAge: 30 * 60 * 1000 }); // i need 3 minutes not 30 minutes do it now
  res.redirect('/home');

  })

module.exports = router;
