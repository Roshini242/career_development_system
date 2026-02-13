const express = require('express');
const {
  getGoals,
  getGoal,
  createGoal,
  updateGoal,
  deleteGoal,
  updateProgress,
  addMilestone,
  updateMilestone,
  deleteMilestone
} = require('../controllers/goalController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getGoals)
  .post(createGoal);

router.route('/:id')
  .get(getGoal)
  .put(updateGoal)
  .delete(deleteGoal);

router.put('/:id/progress', updateProgress);

router.route('/:id/milestones')
  .post(addMilestone);

router.route('/:id/milestones/:milestoneId')
  .put(updateMilestone)
  .delete(deleteMilestone);

module.exports = router;