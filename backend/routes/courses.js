const express = require('express');
const Course = require('../models/Course');
const User = require('../models/User');
const Progress = require('../models/Progress');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { category, level, search } = req.query;
    let query = {};

    if (category) query.category = category;
    if (level) query.level = level;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const courses = await Course.find(query)
      .populate('instructor', 'name email')
      .populate('enrolledStudents', 'name email')
      .sort({ createdAt: -1 });

    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('instructor', 'name email')
      .populate('enrolledStudents', 'name email');

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.json(course);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user || (user.role !== 'instructor' && user.role !== 'admin')) {
      return res.status(403).json({ message: 'Only instructors can create courses' });
    }

    const course = new Course({
      ...req.body,
      instructor: req.user.userId
    });

    await course.save();
    await course.populate('instructor', 'name email');

    res.status(201).json(course);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.post('/:id/enroll', auth, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const userIdStr = req.user.userId.toString();
    const alreadyEnrolled = course.enrolledStudents.some(id => id.toString() === userIdStr);
    if (alreadyEnrolled) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }

    course.enrolledStudents.push(req.user.userId);
    await course.save();

    await User.findByIdAndUpdate(
      req.user.userId,
      { $push: { enrolledCourses: course._id } }
    );

    await Progress.findOneAndUpdate(
      { student: req.user.userId, course: course._id },
      {
        $set: { lastAccessedAt: new Date() },
        $setOnInsert: { student: req.user.userId, course: course._id }
      },
      { upsert: true }
    );

    res.json({ message: 'Successfully enrolled in course' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.post('/:id/review', auth, async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const isEnrolled = course.enrolledStudents.some(id => id.toString() === req.user.userId.toString());
    if (!isEnrolled) {
      return res.status(400).json({ message: 'Must be enrolled to review' });
    }

    const existingReview = course.reviews.find(
      review => review.student.toString() === req.user.userId.toString()
    );

    if (existingReview) {
      existingReview.rating = rating;
      existingReview.comment = comment;
    } else {
      course.reviews.push({
        student: req.user.userId,
        rating,
        comment
      });
    }

    course.rating = course.reviews.reduce((acc, review) => acc + review.rating, 0) / course.reviews.length;

    await course.save();

    res.json({ message: 'Review submitted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;