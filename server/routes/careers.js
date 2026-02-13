const express = require('express');
const {
  getCareers,
  getCareer,
  createCareer,
  updateCareer,
  deleteCareer,
  getRelatedCareers,
  getCareerSkills
} = require('../controllers/careerController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(getCareers)
  .post(protect, authorize('admin'), createCareer);

router.route('/:id')
  .get(getCareer)
  .put(protect, authorize('admin'), updateCareer)
  .delete(protect, authorize('admin'), deleteCareer);

router.get('/:id/related', getRelatedCareers);
router.get('/:id/skills', getCareerSkills);

module.exports = router;