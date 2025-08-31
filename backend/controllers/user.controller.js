const { validationResult } = require('express-validator');
const User = require('../models/user.model');
const Resume = require('../models/resume.model');
const LearningPath = require('../models/learningPath.model');

// Get user profile
exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-dateOfBirth');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({ user });
  } catch (error) {
    console.error('Get user profile error:', error);
    res.status(500).json({ message: 'Server error getting user profile' });
  }
};

// Update user profile
exports.updateProfile = async (req, res) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, department, semester, careerInterests, skills, profilePicture } = req.body;

    // Find user and update
    const updatedUser = await User.findByIdAndUpdate(
      req.userId,
      {
        name,
        email,
        department,
        semester,
        careerInterests,
        skills,
        profilePicture,
      },
      { new: true }
    ).select('-dateOfBirth');

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({ 
      message: 'Profile updated successfully', 
      user: updatedUser 
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Server error updating profile' });
  }
};

// Get user dashboard data
exports.getDashboard = async (req, res) => {
  try {
    // Get user data
    const user = await User.findById(req.userId).select('-dateOfBirth');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Get user's resume
    const resume = await Resume.findOne({ user: req.userId });

    // Get user's learning path
    const learningPath = await LearningPath.findOne({ user: req.userId });

    // Get skills progress data for charts
    const skillsData = user.skills.map(skill => ({
      name: skill.name,
      level: skill.level,
    }));

    // Calculate resume completion percentage
    let resumeCompletionPercentage = 0;
    if (resume) {
      const requiredFields = [
        resume.personal?.name,
        resume.personal?.email,
        resume.education?.length > 0,
        resume.skills?.length > 0
      ];
      const filledFields = requiredFields.filter(field => field).length;
      resumeCompletionPercentage = (filledFields / requiredFields.length) * 100;
    }

    // Calculate learning path progress
    let learningPathProgress = 0;
    if (learningPath) {
      const completedCourses = learningPath.courses.filter(course => course.completed).length;
      const totalCourses = learningPath.courses.length || 1; // Prevent division by zero
      learningPathProgress = (completedCourses / totalCourses) * 100;
    }

    res.status(200).json({
      user: {
        name: user.name,
        collegeId: user.collegeId,
        department: user.department,
        semester: user.semester,
        profilePicture: user.profilePicture,
      },
      dashboardData: {
        skillsData,
        resumeCompletionPercentage,
        learningPathProgress,
        careerInterests: user.careerInterests,
        hasResume: !!resume,
        hasLearningPath: !!learningPath,
        jobRecommendations: learningPath?.jobRecommendations || [],
        internshipRecommendations: learningPath?.internshipRecommendations || [],
      }
    });
  } catch (error) {
    console.error('Get dashboard error:', error);
    res.status(500).json({ message: 'Server error getting dashboard data' });
  }
};
