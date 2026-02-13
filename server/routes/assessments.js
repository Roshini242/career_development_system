const express = require('express');
const {
  getAssessments,
  getAssessment,
  createAssessment,
  updateAssessment,
  deleteAssessment,
  submitAssessment,
  getUserResults,
  getResult
} = require('../controllers/assessmentController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/results', protect, getUserResults);
router.get('/results/:id', protect, getResult);

router.route('/')
  .get(getAssessments)
  .post(protect, authorize('admin'), createAssessment);

router.route('/:id')
  .get(getAssessment)
  .put(protect, authorize('admin'), updateAssessment)
  .delete(protect, authorize('admin'), deleteAssessment);

router.post('/:id/submit', protect, submitAssessment);

module.exports = router;