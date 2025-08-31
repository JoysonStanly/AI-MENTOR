const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  personal: {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
    },
    address: String,
    website: String,
    linkedin: String,
    github: String,
    summary: String,
  },
  education: [{
    institution: {
      type: String,
      required: true,
    },
    degree: {
      type: String,
      required: true,
    },
    field: String,
    startDate: Date,
    endDate: Date,
    gpa: Number,
    description: String,
  }],
  experience: [{
    company: {
      type: String,
      required: true,
    },
    position: {
      type: String,
      required: true,
    },
    startDate: Date,
    endDate: Date,
    current: {
      type: Boolean,
      default: false,
    },
    description: String,
    technologies: [String],
  }],
  projects: [{
    title: {
      type: String,
      required: true,
    },
    description: String,
    technologies: [String],
    link: String,
    github: String,
    images: [String],
  }],
  skills: [{
    category: String,
    items: [String],
  }],
  certifications: [{
    name: {
      type: String,
      required: true,
    },
    issuer: String,
    date: Date,
    link: String,
  }],
  languages: [{
    name: {
      type: String,
      required: true,
    },
    proficiency: {
      type: String,
      enum: ['Basic', 'Intermediate', 'Fluent', 'Native'],
    },
  }],
  achievements: [String],
  references: [{
    name: String,
    position: String,
    company: String,
    email: String,
    phone: String,
  }],
  uploadedResume: {
    fileName: String,
    filePath: String,
    uploadDate: {
      type: Date,
      default: Date.now,
    },
  },
  feedback: {
    aiSuggestions: [String],
    score: {
      type: Number,
      min: 0,
      max: 100,
    },
    strengths: [String],
    improvements: [String],
    reviewDate: Date,
  },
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
resumeSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

const Resume = mongoose.model('Resume', resumeSchema);

module.exports = Resume;
