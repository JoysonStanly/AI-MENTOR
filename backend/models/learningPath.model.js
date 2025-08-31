const mongoose = require('mongoose');

const learningPathSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  careerGoal: {
    type: String,
    required: true,
  },
  skillsToAcquire: [{
    name: {
      type: String,
      required: true,
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      default: 'Medium',
    },
    progress: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
  }],
  courses: [{
    title: {
      type: String,
      required: true,
    },
    platform: String,
    link: String,
    duration: String,
    difficulty: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
    },
    completed: {
      type: Boolean,
      default: false,
    },
    notes: String,
  }],
  projectIdeas: [{
    title: String,
    description: String,
    skills: [String],
    resources: [String],
    completed: {
      type: Boolean,
      default: false,
    },
  }],
  milestones: [{
    title: {
      type: String,
      required: true,
    },
    description: String,
    targetDate: Date,
    completed: {
      type: Boolean,
      default: false,
    },
  }],
  jobRecommendations: [{
    title: String,
    company: String,
    location: String,
    link: String,
    skills: [String],
    salaryRange: String,
    recommendedDate: {
      type: Date,
      default: Date.now,
    },
  }],
  internshipRecommendations: [{
    title: String,
    company: String,
    location: String,
    duration: String,
    isPaid: Boolean,
    link: String,
    skills: [String],
    recommendedDate: {
      type: Date,
      default: Date.now,
    },
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Pre-save hook to update the updatedAt field
learningPathSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

const LearningPath = mongoose.model('LearningPath', learningPathSchema);

module.exports = LearningPath;
