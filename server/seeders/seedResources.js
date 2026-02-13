const mongoose = require('mongoose');
const dotenv = require('dotenv');
const LearningResource = require('../models/LearningResource');
const Skill = require('../models/Skill');

dotenv.config();

const seedResources = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const skills = await Skill.find();

    const resources = [
      {
        title: 'Complete JavaScript Course',
        type: 'Course',
        url: 'https://example.com/js-course',
        description: 'Comprehensive JavaScript course from beginner to advanced',
        provider: 'Udemy',
        skillsCovered: [skills.find(s => s.name === 'JavaScript')._id],
        difficulty: 'Beginner',
        duration: 40,
        rating: 4.5,
        price: { amount: 49.99, currency: 'USD', isFree: false },
        featured: true
      },
      {
        title: 'React for Beginners',
        type: 'Course',
        url: 'https://example.com/react-course',
        description: 'Learn React from scratch',
        provider: 'Coursera',
        skillsCovered: [
          skills.find(s => s.name === 'JavaScript')._id,
          skills.find(s => s.name === 'React')._id
        ],
        difficulty: 'Beginner',
        duration: 30,
        rating: 4.7,
        price: { amount: 0, currency: 'USD', isFree: true },
        featured: true
      },
      {
        title: 'Python for Data Science',
        type: 'Course',
        url: 'https://example.com/python-ds',
        description: 'Learn Python for data science applications',
        provider: 'edX',
        skillsCovered: [skills.find(s => s.name === 'Python')._id],
        difficulty: 'Intermediate',
        duration: 50,
        rating: 4.6,
        price: { amount: 99.99, currency: 'USD', isFree: false },
        featured: false
      }
    ];

    await LearningResource.deleteMany();
    await LearningResource.insertMany(resources);

    console.log('Resources seeded successfully');
    process.exit();
  } catch (error) {
    console.error('Error seeding resources:', error);
    process.exit(1);
  }
};

seedResources();