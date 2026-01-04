const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const { createUser, getUserByEmail } = require('../../models/user');

router.post(
  '/',
  body('name').notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name, email, password } = req.body;

    getUserByEmail(email, (err, user) => {
      if (user) return res.status(400).json({ message: 'Email already exists' });

      const hashedPassword = bcrypt.hashSync(password, 10);
      createUser(name, email, hashedPassword, (err, userId) => {
        if (err) return res.status(500).json({ message: 'DB Error' });
        res.status(201).json({ message: 'User Registered', userId });
      });
    });
  }
);

module.exports = router;
