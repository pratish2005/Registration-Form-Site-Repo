const express = require('express');
const Student = require('../models/Student');

const router = express.Router();

// POST /api/students/register
router.post('/register', async (req, res) => {
  try {
    const { name, regNo, marks, address, email, password } = req.body;

    if (!name || !regNo || !address)
      return res.status(400).json({ error: 'Name, Registration Number, and Address are required' });

    if (isNaN(marks) || marks < 0 || marks > 100)
      return res.status(400).json({ error: 'Marks must be between 0 and 100' });

    const emailRegex = /^[^s@]+@[^s@]+.[^s@]+$/;
    if (!emailRegex.test(email))
      return res.status(400).json({ error: 'Invalid email format' });

    const pwdRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*d)(?=.*[!@#$%^&*]).{8,}$/;
    if (!pwdRegex.test(password))
      return res.status(400).json({ error: 'Password must contain uppercase, lowercase, number, and special character (min 8 chars)' });

    const student = await Student.create({ name, regNo, marks: Number(marks), address, email, password });
    console.log('New student registered:', student.name, '|', student.regNo);

    res.status(201).json({ success: true, student: { name, regNo, marks: Number(marks), address, email } });
  } catch (err) {
    if (err.code === 11000)
      return res.status(409).json({ error: 'Email or Registration Number already exists' });
    res.status(500).json({ error: err.message });
  }
});

// GET /api/students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find({}, '-password').sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
