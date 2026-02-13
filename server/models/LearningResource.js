const mongoose = require('mongoose');

const learningResourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true
  },
  type: {
    type: String,
    required: [true, 'Please add a type'],
    enum: ['Course', 'Book', 'Tutorial', 'Certification', 'Video', 'Article', 'Workshop']
  },
  url: {
    type: String,
    required: [true, 'Please add a URL']
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  provider: {
    type: String,
    default: 'Unknown'
  },
  skillsCovered: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Skill'
  }],
  difficulty: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    default: 'Beginner'
  },
  duration: {
    type: Number,
    default: 0
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: 3
  },
  price: {
    amount: {
      type: Number,
      default: 0
    },
    currency: {
      type: String,
      default: 'USD'
    },
    isFree: {
      type: Boolean,
      default: true
    }
  },
  thumbnail: String,
  featured: {
    type: Boolean,
    default: false
  },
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

module.exports = mongoose.model('LearningResource', learningResourceSchema);