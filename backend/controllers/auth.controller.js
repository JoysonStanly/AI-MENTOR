const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const User = require('../models/user.model');

// Register a new user
exports.register = async (req, res) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { collegeId, dateOfBirth, name, email, department, semester } = req.body;

    // Check if college ID follows pattern (e.g., urk23ai1078)
    const collegeIdRegex = /^urk\d{2}[a-z]{2}\d{4}$/i;
    if (!collegeIdRegex.test(collegeId)) {
      return res.status(400).json({ 
        message: 'Invalid college ID format. Should be like urk23ai1078' 
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ collegeId });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this College ID' });
    }

    // Create new user
    const user = new User({
      collegeId,
      dateOfBirth: new Date(dateOfBirth),
      name,
      email,
      department,
      semester,
      careerInterests: [],
      skills: [],
    });

    await user.save();

    // Generate JWT token
    const token = jwt.sign(
      { id: user._id, collegeId: user.collegeId },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    // Update last login time
    user.lastLogin = Date.now();
    await user.save();

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        collegeId: user.collegeId,
        name: user.name,
        email: user.email,
        department: user.department,
        semester: user.semester,
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { collegeId, dateOfBirth } = req.body;

    // Find user by college ID
    const user = await User.findOne({ collegeId });
    if (!user) {
      return res.status(401).json({ message: 'Invalid college ID or date of birth' });
    }

    // Check if date of birth matches
    const isDateValid = user.compareDateOfBirth(dateOfBirth);
    if (!isDateValid) {
      return res.status(401).json({ message: 'Invalid college ID or date of birth' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user._id, collegeId: user.collegeId },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    // Update last login time
    user.lastLogin = Date.now();
    await user.save();

    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        collegeId: user.collegeId,
        name: user.name,
        email: user.email,
        department: user.department,
        semester: user.semester,
        profilePicture: user.profilePicture,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
};

// Get current user
exports.getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-dateOfBirth');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({ user });
  } catch (error) {
    console.error('Get current user error:', error);
    res.status(500).json({ message: 'Server error getting user data' });
  }
};
