const express = require('express');
const { check } = require('express-validator');
const mentorController = require('../controllers/mentor.controller');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   POST api/mentor/sessions
// @desc    Create a new mentor session or continue existing one
// @access  Private
router.post(
  '/sessions',
  [
    auth,
    check('topic', 'Topic is required').not().isEmpty(),
    check('message', 'Message is required').not().isEmpty(),
  ],
  mentorController.createSession
);

// @route   GET api/mentor/sessions/:sessionId/response
// @desc    Get AI mentor response for a session
// @access  Private
router.get(
  '/sessions/:sessionId/response',
  auth,
  mentorController.getMentorResponse
);

// @route   GET api/mentor/sessions
// @desc    Get user's mentor sessions
// @access  Private
router.get('/sessions', auth, mentorController.getUserSessions);

// @route   GET api/mentor/sessions/:sessionId
// @desc    Get a specific mentor session
// @access  Private
router.get('/sessions/:sessionId', auth, mentorController.getSession);

// @route   DELETE api/mentor/sessions/:sessionId
// @desc    Delete a mentor session
// @access  Private
router.delete('/sessions/:sessionId', auth, mentorController.deleteSession);

module.exports = router;
