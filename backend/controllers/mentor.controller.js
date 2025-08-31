const { validationResult } = require('express-validator');
const OpenAI = require('openai');
const MentorSession = require('../models/mentorSession.model');
const User = require('../models/user.model');
const Resume = require('../models/resume.model');
const LearningPath = require('../models/learningPath.model');

// Initialize OpenAI API client
let openai;
try {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'sk-dummy-api-key-for-development',
  });
} catch (error) {
  console.error('Error initializing OpenAI:', error.message);
  // Set a dummy OpenAI client to prevent crashes during development
  openai = {
    chat: {
      completions: {
        create: async () => ({
          choices: [{ message: { content: "This is a dummy response. Please set up your OpenAI API key." } }]
        })
      }
    }
  };
}

// Create or continue a mentor session
exports.createSession = async (req, res) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { topic, message } = req.body;

    // Find or create a session
    let session = await MentorSession.findOne({ 
      user: req.userId,
      topic: topic
    }).sort({ updatedAt: -1 });

    if (!session) {
      session = new MentorSession({
        user: req.userId,
        topic,
        messages: [],
      });
    }

    // Add user message to session
    session.messages.push({
      role: 'user',
      content: message,
      timestamp: Date.now(),
    });

    await session.save();

    res.status(201).json({ 
      message: 'Message added to session successfully',
      sessionId: session._id,
    });
  } catch (error) {
    console.error('Create mentor session error:', error);
    res.status(500).json({ message: 'Server error creating mentor session' });
  }
};

// Get AI mentor response
exports.getMentorResponse = async (req, res) => {
  try {
    const { sessionId } = req.params;

    // Find session
    const session = await MentorSession.findOne({ 
      _id: sessionId,
      user: req.userId,
    });

    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    // Get user context data to provide to AI
    const user = await User.findById(req.userId);
    const resume = await Resume.findOne({ user: req.userId });
    const learningPath = await LearningPath.findOne({ user: req.userId });

    // Create context for AI
    const userContext = {
      name: user.name,
      careerInterests: user.careerInterests,
      skills: user.skills,
      department: user.department,
      semester: user.semester,
      hasResume: !!resume,
      hasLearningPath: !!learningPath,
    };

    // Format previous messages for OpenAI API
    const messages = [
      {
        role: "system",
        content: `You are AI Mentor, a personalized career and skills advisor for college students. You help students with career guidance, learning recommendations, resume feedback, and job/internship suggestions.
        
        User Context:
        Name: ${userContext.name}
        Department: ${userContext.department}
        Semester: ${userContext.semester}
        Career Interests: ${userContext.careerInterests.join(', ') || 'Not specified yet'}
        Skills: ${userContext.skills.map(s => s.name).join(', ') || 'Not specified yet'}
        
        Your responses should be:
        1. Professional yet friendly
        2. Tailored to the student's specific interests and skills
        3. Informative with actionable advice
        4. Encouraging and motivating
        5. Under 300 words unless detailed technical explanation is needed
        
        Today's date: ${new Date().toLocaleDateString()}`
      }
    ];

    // Add conversation history (limited to last 10 messages)
    const recentMessages = session.messages.slice(-10);
    recentMessages.forEach(msg => {
      messages.push({
        role: msg.role,
        content: msg.content,
      });
    });

    let aiResponse;
    // Check if OpenAI is properly initialized
    if (!openai) {
      aiResponse = "Sorry, the AI service is currently unavailable. Please check your OpenAI API key configuration and try again later.";
    } else {
      try {
        // Call OpenAI API
        const completion = await openai.chat.completions.create({
          model: "gpt-4",
          messages: messages,
          temperature: 0.7,
          max_tokens: 500,
        });

        // Extract AI response
        aiResponse = completion.choices[0].message.content;
      } catch (apiError) {
        console.error('OpenAI API error:', apiError);
        aiResponse = "Sorry, I encountered an error while processing your request. This might be due to API limitations or configuration issues.";
      }
    }

    // Add AI response to session
    session.messages.push({
      role: 'assistant',
      content: aiResponse,
      timestamp: Date.now(),
    });

    await session.save();

    res.status(200).json({
      message: aiResponse,
      sessionId: session._id,
    });
  } catch (error) {
    console.error('Get mentor response error:', error);
    res.status(500).json({ message: 'Server error getting mentor response' });
  }
};

// Get user's mentor sessions
exports.getUserSessions = async (req, res) => {
  try {
    const sessions = await MentorSession.find({ user: req.userId })
      .select('topic messages.role messages.content messages.timestamp createdAt updatedAt')
      .sort({ updatedAt: -1 });

    res.status(200).json({ sessions });
  } catch (error) {
    console.error('Get user sessions error:', error);
    res.status(500).json({ message: 'Server error getting user sessions' });
  }
};

// Get a specific mentor session
exports.getSession = async (req, res) => {
  try {
    const { sessionId } = req.params;

    const session = await MentorSession.findOne({
      _id: sessionId,
      user: req.userId,
    });

    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    res.status(200).json({ session });
  } catch (error) {
    console.error('Get session error:', error);
    res.status(500).json({ message: 'Server error getting session' });
  }
};

// Delete a mentor session
exports.deleteSession = async (req, res) => {
  try {
    const { sessionId } = req.params;

    const deletedSession = await MentorSession.findOneAndDelete({
      _id: sessionId,
      user: req.userId,
    });

    if (!deletedSession) {
      return res.status(404).json({ message: 'Session not found' });
    }

    res.status(200).json({ message: 'Session deleted successfully' });
  } catch (error) {
    console.error('Delete session error:', error);
    res.status(500).json({ message: 'Server error deleting session' });
  }
};
