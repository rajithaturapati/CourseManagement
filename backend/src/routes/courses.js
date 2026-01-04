const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const authMiddleware = require('../middleware/authMiddleware');
const { createCourse, getAllCourses, getCourseById, updateCourse, deleteCourse } = require('../models/course');

// Create Course
router.post(
  '/',
  authMiddleware,
  body('name').notEmpty(),
  body('instructor').notEmpty(),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name, description, instructor } = req.body;
    createCourse(name, description, instructor, (err, id) => {
      if (err) return res.status(500).json({ message: 'DB Error' });
      res.status(201).json({ message: 'Course Created', id });
    });
  }
);

// Get All Courses
router.get('/', (req, res) => {
  getAllCourses((err, courses) => {
    if (err) return res.status(500).json({ message: 'DB Error' });
    res.json(courses);
  });
});

// Get Course by ID
router.get('/:id', (req, res) => {
  getCourseById(req.params.id, (err, course) => {
    if (err) return res.status(500).json({ message: 'DB Error' });
    if (!course) return res.status(404).json({ message: 'Course Not Found' });
    res.json(course);
  });
});

// Update Course
router.put(
  '/:id',
  authMiddleware,
  body('name').notEmpty(),
  body('instructor').notEmpty(),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name, description, instructor } = req.body;
    updateCourse(req.params.id, name, description, instructor, (err, changes) => {
      if (err) return res.status(500).json({ message: 'DB Error' });
      if (!changes) return res.status(404).json({ message: 'Course Not Found' });
      res.json({ message: 'Course Updated' });
    });
  }
);

// Delete Course
router.delete('/:id', authMiddleware, (req, res) => {
  deleteCourse(req.params.id, (err, changes) => {
    if (err) return res.status(500).json({ message: 'DB Error' });
    if (!changes) return res.status(404).json({ message: 'Course Not Found' });
    res.json({ message: 'Course Deleted' });
  });
});

module.exports = router;
