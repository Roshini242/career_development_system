const express = require('express');
const {
  getAllProgress,
  getProgress,
  createProgress,
  updateProgress,
  deleteProgress
} = require('../controllers/progressController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getAllProgress)
  .post(createProgress);

router.route('/:id')
  .put(updateProgress)
  .delete(deleteProgress);

router.get('/:resourceId', getProgress);

module.exports = router;