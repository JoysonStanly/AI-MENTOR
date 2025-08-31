const { validationResult } = require('express-validator');
const Resume = require('../models/resume.model');
const User = require('../models/user.model');

// Get user's resume
exports.getUserResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ user: req.userId });

    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }

    res.status(200).json({ resume });
  } catch (error) {
    console.error('Get resume error:', error);
    res.status(500).json({ message: 'Server error getting resume' });
  }
};

// Create or update user's resume
exports.createOrUpdateResume = async (req, res) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      personal,
      education,
      experience,
      projects,
      skills,
      certifications,
      languages,
      achievements,
      references,
    } = req.body;

    // Find if resume already exists
    let resume = await Resume.findOne({ user: req.userId });

    if (resume) {
      // Update existing resume
      resume = await Resume.findOneAndUpdate(
        { user: req.userId },
        {
          personal,
          education,
          experience,
          projects,
          skills,
          certifications,
          languages,
          achievements,
          references,
          updatedAt: Date.now(),
        },
        { new: true }
      );
    } else {
      // Create new resume
      resume = new Resume({
        user: req.userId,
        personal,
        education,
        experience,
        projects,
        skills,
        certifications,
        languages,
        achievements,
        references,
      });

      await resume.save();
    }

    res.status(200).json({ 
      message: resume ? 'Resume updated successfully' : 'Resume created successfully',
      resume
    });
  } catch (error) {
    console.error('Create/Update resume error:', error);
    res.status(500).json({ message: 'Server error creating/updating resume' });
  }
};

// Upload resume file
exports.uploadResume = async (req, res) => {
  try {
    // This would typically involve multer for file uploads
    // For now, just return a placeholder response
    res.status(200).json({ 
      message: 'Resume upload functionality will be implemented soon',
    });
  } catch (error) {
    console.error('Upload resume error:', error);
    res.status(500).json({ message: 'Server error uploading resume' });
  }
};

// Get AI feedback on resume
exports.getResumeFeedback = async (req, res) => {
  try {
    const resume = await Resume.findOne({ user: req.userId });

    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }

    // This would typically call OpenAI API for analysis
    // For now, just return placeholder feedback
    const feedback = {
      score: 75,
      strengths: [
        'Good education section',
        'Clear listing of technical skills',
        'Project descriptions are detailed'
      ],
      improvements: [
        'Add more quantifiable achievements',
        'Tailor resume for specific job roles',
        'Consider adding a summary section'
      ],
      aiSuggestions: [
        'Highlight leadership experiences more prominently',
        'Use action verbs to start each bullet point',
        'Ensure consistent formatting throughout'
      ],
      reviewDate: new Date()
    };

    // Update resume with feedback
    resume.feedback = feedback;
    await resume.save();

    res.status(200).json({ feedback });
  } catch (error) {
    console.error('Get resume feedback error:', error);
    res.status(500).json({ message: 'Server error getting resume feedback' });
  }
};
