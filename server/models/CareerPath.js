const mongoose = require('mongoose');

const careerPathSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a career title'],
    trim: true,
    unique: true
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  category: {
    type: String,
    required: [true, 'Please add a category'],
    enum: ['Technology', 'Healthcare', 'Finance', 'Education', 'Marketing', 'Design', 'Engineering', 'Business', 'Other']
  },
  requiredSkills: [{
    skillId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Skill'
    },
    minimumProficiency: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert']
    }
  }],
  salaryRange: {
    min: {
      type: Number,
      default: 0
    },
    max: {
      type: Number,
      default: 0
    },
    currency: {
      type: String,
      default: 'USD'
    }
  },
  growthPotential: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  industryDemand: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  educationRequirements: [String],
  careerProgression: [String],
  relatedCareers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'CareerPath'
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('CareerPath', careerPathSchema);