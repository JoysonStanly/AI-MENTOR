const { validationResult } = require('express-validator');
const LearningPath = require('../models/learningPath.model');
const User = require('../models/user.model');

// Get user's learning path
exports.getUserLearningPath = async (req, res) => {
  try {
    const learningPath = await LearningPath.findOne({ user: req.userId });

    if (!learningPath) {
      return res.status(404).json({ message: 'Learning path not found' });
    }

    res.status(200).json({ learningPath });
  } catch (error) {
    console.error('Get learning path error:', error);
    res.status(500).json({ message: 'Server error getting learning path' });
  }
};

// Create or update learning path
exports.createOrUpdateLearningPath = async (req, res) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      careerGoal,
      skillsToAcquire,
      courses,
      projectIdeas,
      milestones
    } = req.body;

    // Find if learning path already exists
    let learningPath = await LearningPath.findOne({ user: req.userId });

    if (learningPath) {
      // Update existing learning path
      learningPath = await LearningPath.findOneAndUpdate(
        { user: req.userId },
        {
          careerGoal,
          skillsToAcquire,
          courses,
          projectIdeas,
          milestones,
          updatedAt: Date.now(),
        },
        { new: true }
      );
    } else {
      // Create new learning path
      learningPath = new LearningPath({
        user: req.userId,
        careerGoal,
        skillsToAcquire,
        courses,
        projectIdeas,
        milestones,
      });

      await learningPath.save();
    }

    res.status(200).json({ 
      message: learningPath ? 'Learning path updated successfully' : 'Learning path created successfully',
      learningPath
    });
  } catch (error) {
    console.error('Create/Update learning path error:', error);
    res.status(500).json({ message: 'Server error creating/updating learning path' });
  }
};

// Update course progress
exports.updateCourseProgress = async (req, res) => {
  try {
    const { courseId, completed } = req.body;

    const learningPath = await LearningPath.findOne({ user: req.userId });

    if (!learningPath) {
      return res.status(404).json({ message: 'Learning path not found' });
    }

    // Find and update the course
    const courseIndex = learningPath.courses.findIndex(
      course => course._id.toString() === courseId
    );

    if (courseIndex === -1) {
      return res.status(404).json({ message: 'Course not found' });
    }

    // Update course completion status
    learningPath.courses[courseIndex].completed = completed;

    await learningPath.save();

    res.status(200).json({ 
      message: 'Course progress updated successfully',
      learningPath
    });
  } catch (error) {
    console.error('Update course progress error:', error);
    res.status(500).json({ message: 'Server error updating course progress' });
  }
};

// Update milestone status
exports.updateMilestone = async (req, res) => {
  try {
    const { milestoneId, completed } = req.body;

    const learningPath = await LearningPath.findOne({ user: req.userId });

    if (!learningPath) {
      return res.status(404).json({ message: 'Learning path not found' });
    }

    // Find and update the milestone
    const milestoneIndex = learningPath.milestones.findIndex(
      milestone => milestone._id.toString() === milestoneId
    );

    if (milestoneIndex === -1) {
      return res.status(404).json({ message: 'Milestone not found' });
    }

    // Update milestone completion status
    learningPath.milestones[milestoneIndex].completed = completed;

    await learningPath.save();

    res.status(200).json({ 
      message: 'Milestone updated successfully',
      learningPath
    });
  } catch (error) {
    console.error('Update milestone error:', error);
    res.status(500).json({ message: 'Server error updating milestone' });
  }
};

// Get job recommendations
exports.getJobRecommendations = async (req, res) => {
  try {
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // In a real application, this would use user data and possibly AI to generate recommendations
    // For now, return placeholder recommendations
    const jobRecommendations = [
      {
        title: 'Frontend Developer',
        company: 'TechCorp',
        location: 'Bangalore, India',
        link: 'https://example.com/job1',
        skills: ['React', 'JavaScript', 'CSS'],
        salaryRange: '₹6-10 LPA',
        recommendedDate: new Date(),
      },
      {
        title: 'Full Stack Engineer',
        company: 'InnovateX',
        location: 'Remote',
        link: 'https://example.com/job2',
        skills: ['Node.js', 'MongoDB', 'React'],
        salaryRange: '₹8-15 LPA',
        recommendedDate: new Date(),
      },
      {
        title: 'Machine Learning Engineer',
        company: 'DataMinds',
        location: 'Hyderabad, India',
        link: 'https://example.com/job3',
        skills: ['Python', 'TensorFlow', 'Data Analysis'],
        salaryRange: '₹10-18 LPA',
        recommendedDate: new Date(),
      }
    ];

    res.status(200).json({ jobRecommendations });
  } catch (error) {
    console.error('Get job recommendations error:', error);
    res.status(500).json({ message: 'Server error getting job recommendations' });
  }
};

// Get internship recommendations
exports.getInternshipRecommendations = async (req, res) => {
  try {
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // In a real application, this would use user data and possibly AI to generate recommendations
    // For now, return placeholder recommendations
    const internshipRecommendations = [
      {
        title: 'Web Development Intern',
        company: 'StartupHub',
        location: 'Chennai, India',
        duration: '3 months',
        isPaid: true,
        link: 'https://example.com/internship1',
        skills: ['HTML', 'CSS', 'JavaScript'],
        recommendedDate: new Date(),
      },
      {
        title: 'Data Science Intern',
        company: 'AnalyticsFirst',
        location: 'Remote',
        duration: '6 months',
        isPaid: true,
        link: 'https://example.com/internship2',
        skills: ['Python', 'Pandas', 'Data Visualization'],
        recommendedDate: new Date(),
      },
      {
        title: 'Mobile App Development Intern',
        company: 'AppWizards',
        location: 'Pune, India',
        duration: '4 months',
        isPaid: false,
        link: 'https://example.com/internship3',
        skills: ['React Native', 'JavaScript'],
        recommendedDate: new Date(),
      }
    ];

    res.status(200).json({ internshipRecommendations });
  } catch (error) {
    console.error('Get internship recommendations error:', error);
    res.status(500).json({ message: 'Server error getting internship recommendations' });
  }
};
