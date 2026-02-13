const express = require('express');
const {
  getProfile,
  updateProfile,
  addSkill,
  updateSkill,
  removeSkill,
  addEducation,
  updateEducation,
  deleteEducation,
  addExperience,
  updateExperience,
  deleteExperience,
  setTargetCareer
} = require('../controllers/userController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.route('/profile')
  .get(getProfile)
  .put(updateProfile);

router.route('/profile/skills')
  .post(addSkill);

router.route('/profile/skills/:id')
  .put(updateSkill)
  .delete(removeSkill);

router.route('/profile/education')
  .post(addEducation);

router.route('/profile/education/:id')
  .put(updateEducation)
  .delete(deleteEducation);

router.route('/profile/experience')
  .post(addExperience);

router.route('/profile/experience/:id')
  .put(updateExperience)
  .delete(deleteExperience);

router.put('/target-career', setTargetCareer);

module.exports = router;