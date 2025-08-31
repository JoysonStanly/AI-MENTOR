const mongoose = require('mongoose');

const mentorSessionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  messages: [{
    role: {
      type: String,
      enum: ['user', 'assistant'],
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  }],
  topic: {
    type: String,
    required: true,
  },
  summary: String,
  insights: [String],
  recommendations: [String],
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
mentorSessionSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

const MentorSession = mongoose.model('MentorSession', mentorSessionSchema);

module.exports = MentorSession;
