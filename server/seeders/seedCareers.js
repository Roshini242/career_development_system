const mongoose = require('mongoose');
const dotenv = require('dotenv');
const CareerPath = require('../models/CareerPath');
const Skill = require('../models/Skill');

dotenv.config();

const seedCareers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const skills = await Skill.find();

    const careers = [
      {
        title: 'Full Stack Developer',
        description: 'Develops both front-end and back-end of web applications',
        category: 'Technology',
        requiredSkills: [
          { skillId: skills.find(s => s.name === 'JavaScript')._id, minimumProficiency: 'Advanced' },
          { skillId: skills.find(s => s.name === 'React')._id, minimumProficiency: 'Intermediate' },
          { skillId: skills.find(s => s.name === 'Node.js')._id, minimumProficiency: 'Intermediate' }
        ],
        salaryRange: { min: 70000, max: 150000, currency: 'USD' },
        growthPotential: 'High',
        industryDemand: 'High',
        educationRequirements: ['Bachelor\'s in Computer Science or related field'],
        careerProgression: ['Junior Developer', 'Mid-level Developer', 'Senior Developer', 'Team Lead', 'Engineering Manager']
      },
      {
        title: 'Data Scientist',
        description: 'Analyzes complex data to help companies make decisions',
        category: 'Technology',
        requiredSkills: [
          { skillId: skills.find(s => s.name === 'Python')._id, minimumProficiency: 'Advanced' },
          { skillId: skills.find(s => s.name === 'SQL')._id, minimumProficiency: 'Advanced' }
        ],
        salaryRange: { min: 90000, max: 180000, currency: 'USD' },
        growthPotential: 'High',
        industryDemand: 'High',
        educationRequirements: ['Master\'s in Data Science, Statistics, or related field'],
        careerProgression: ['Data Analyst', 'Data Scientist', 'Senior Data Scientist', 'Lead Data Scientist', 'Chief Data Officer']
      }
    ];

    await CareerPath.deleteMany();
    await CareerPath.insertMany(careers);

    console.log('Careers seeded successfully');
    process.exit();
  } catch (error) {
    console.error('Error seeding careers:', error);
    process.exit(1);
  }
};

seedCareers();