const express = require('express');
const { check } = require('express-validator');
const authController = require('../controllers/auth.controller');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   POST api/auth/register
// @desc    Register a new user
// @access  Public
router.post(
  '/register',
  [
    check('collegeId', 'College ID is required').not().isEmpty(),
    check('dateOfBirth', 'Valid date of birth is required').isDate(),
    check('name', 'Name is required').not().isEmpty(),
    check('email', 'Please include a valid email').isEmail(),
    check('department', 'Department is required').not().isEmpty(),
    check('semester', 'Semester is required').isNumeric(),
  ],
  authController.register
);

// @route   POST api/auth/login
// @desc    Login user and return JWT token
// @access  Public
router.post(
  '/login',
  [
    check('collegeId', 'College ID is required').not().isEmpty(),
    check('dateOfBirth', 'Date of birth is required').not().isEmpty(),
  ],
  authController.login
);

// @route   GET api/auth/me
// @desc    Get current user
// @access  Private
router.get('/me', auth, authController.getCurrentUser);

module.exports = router;
