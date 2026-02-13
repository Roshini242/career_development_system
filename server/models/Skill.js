const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a skill name'],
    unique: true,
    trim: true
  },
  category: {
    type: String,
    required: [true, 'Please add a category'],
    enum: ['Technical', 'Soft Skill', 'Language', 'Tool', 'Framework', 'Other']
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  relatedCareers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'CareerPath'
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Skill', skillSchema);