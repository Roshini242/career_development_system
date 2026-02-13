const express = require('express');
const {
  getDashboardStats,
  getSkillGap,
  getUpcoming,
  getRecommendations
} = require('../controllers/dashboardController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/stats', getDashboardStats);
router.get('/skill-gap', getSkillGap);
router.get('/upcoming', getUpcoming);
router.get('/recommendations', getRecommendations);

module.exports = router;