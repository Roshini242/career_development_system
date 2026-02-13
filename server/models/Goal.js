const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  type: {
    type: String,
    enum: ['Short-term', 'Long-term'],
    default: 'Short-term'
  },
  targetDate: {
    type: Date,
    required: [true, 'Please add a target date']
  },
  status: {
    type: String,
    enum: ['Not Started', 'In Progress', 'Completed', 'Abandoned'],
    default: 'Not Started'
  },
  progress: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  milestones: [{
    title: {
      type: String,
      required: true
    },
    description: String,
    dueDate: Date,
    completed: {
      type: Boolean,
      default: false
    },
    completedAt: Date
  }],
  relatedSkills: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Skill'
  }],
  relatedResources: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'LearningResource'
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Goal', goalSchema);