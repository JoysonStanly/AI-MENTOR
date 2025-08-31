const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  collegeId: {
    type: String,
    required: true,
    unique: true,
    match: /^urk\d{2}[a-z]{2}\d{4}$/i, // Format like urk23ai1078
  },
  dateOfBirth: {
    type: Date,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    match: /^\S+@\S+\.\S+$/,
  },
  profilePicture: {
    type: String,
    default: '',
  },
  department: {
    type: String,
    required: true,
  },
  semester: {
    type: Number,
    required: true,
  },
  careerInterests: [{
    type: String,
  }],
  skills: [{
    name: String,
    level: {
      type: Number,
      min: 1,
      max: 5,
    },
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  lastLogin: {
    type: Date,
    default: Date.now,
  },
  resetPasswordToken: String,
  resetPasswordExpires: Date,
});

// Pre-save hook to check college ID format
userSchema.pre('save', function (next) {
  // Skip validation if password is not modified
  if (!this.isModified('dateOfBirth')) {
    return next();
  }
  next();
});

// Method to compare date of birth for authentication
userSchema.methods.compareDateOfBirth = function (candidateDOB) {
  const userDOB = this.dateOfBirth.toISOString().split('T')[0];
  const candidateFormatted = new Date(candidateDOB).toISOString().split('T')[0];
  return userDOB === candidateFormatted;
};

const User = mongoose.model('User', userSchema);

module.exports = User;
