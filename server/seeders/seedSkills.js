const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Skill = require('../models/Skill');

dotenv.config();

const skills = [
  {
    name: 'JavaScript',
    category: 'Technical',
    description: 'Programming language for web development'
  },
  {
    name: 'Python',
    category: 'Technical',
    description: 'General-purpose programming language'
  },
  {
    name: 'React',
    category: 'Framework',
    description: 'JavaScript library for building user interfaces'
  },
  {
    name: 'Node.js',
    category: 'Framework',
    description: 'JavaScript runtime for server-side development'
  },
  {
    name: 'Communication',
    category: 'Soft Skill',
    description: 'Ability to convey information effectively'
  },
  {
    name: 'Leadership',
    category: 'Soft Skill',
    description: 'Ability to guide and motivate teams'
  },
  {
    name: 'SQL',
    category: 'Technical',
    description: 'Database query language'
  },
  {
    name: 'MongoDB',
    category: 'Tool',
    description: 'NoSQL database management system'
  },
  {
    name: 'Git',
    category: 'Tool',
    description: 'Version control system'
  },
  {
    name: 'Docker',
    category: 'Tool',
    description: 'Containerization platform'
  }
];

const seedSkills = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Skill.deleteMany();
    await Skill.insertMany(skills);

    console.log('Skills seeded successfully');
    process.exit();
  } catch (error) {
    console.error('Error seeding skills:', error);
    process.exit(1);
  }
};

seedSkills();