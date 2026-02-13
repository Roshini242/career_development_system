const mongoose = require('mongoose');

const userProgressSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  resourceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'LearningResource',
    required: true
  },
  status: {
    type: String,
    enum: ['Bookmarked', 'In Progress', 'Completed'],
    default: 'Bookmarked'
  },
  progress: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  startedAt: Date,
  completedAt: Date,
  notes: String,
  rating: {
    type: Number,
    min: 1,
    max: 5
  }
}, {
  timestamps: true
});

// Compound index to prevent duplicate entries
userProgressSchema.index({ userId: 1, resourceId: 1 }, { unique: true });

module.exports = mongoose.model('UserProgress', userProgressSchema);