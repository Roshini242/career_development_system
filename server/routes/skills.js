const express = require('express');
const {
  getSkills,
  getSkill,
  createSkill,
  updateSkill,
  deleteSkill,
  getSkillsByCategory
} = require('../controllers/skillController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(getSkills)
  .post(protect, authorize('admin'), createSkill);

router.route('/:id')
  .get(getSkill)
  .put(protect, authorize('admin'), updateSkill)
  .delete(protect, authorize('admin'), deleteSkill);

router.get('/category/:category', getSkillsByCategory);

module.exports = router;