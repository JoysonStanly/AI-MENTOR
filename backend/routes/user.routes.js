const express = require('express');
const { check } = require('express-validator');
const userController = require('../controllers/user.controller');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET api/users/profile
// @desc    Get user profile
// @access  Private
router.get('/profile', auth, userController.getUserProfile);

// @route   PUT api/users/profile
// @desc    Update user profile
// @access  Private
router.put(
  '/profile',
  [
    auth,
    check('name', 'Name is required').not().isEmpty(),
    check('email', 'Please include a valid email').isEmail(),
    check('department', 'Department is required').not().isEmpty(),
    check('semester', 'Semester is required').isNumeric(),
  ],
  userController.updateProfile
);

// @route   GET api/users/dashboard
// @desc    Get user dashboard data
// @access  Private
router.get('/dashboard', auth, userController.getDashboard);

module.exports = router;
