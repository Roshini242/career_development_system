const express = require('express');
const {
  getUsers,
  getUser,
  updateUserStatus,
  deleteUser,
  getAnalytics,
  createAnnouncement,
  getAnnouncements,
  updateAnnouncement,
  deleteAnnouncement
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);
router.use(authorize('admin'));

router.get('/users', getUsers);
router.get('/users/:id', getUser);
router.put('/users/:id/status', updateUserStatus);
router.delete('/users/:id', deleteUser);

router.get('/analytics', getAnalytics);

router.route('/announcements')
  .post(createAnnouncement)
  .get(getAnnouncements);

router.route('/announcements/:id')
  .put(updateAnnouncement)
  .delete(deleteAnnouncement);

module.exports = router;