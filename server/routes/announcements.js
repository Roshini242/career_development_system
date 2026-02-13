const express = require('express');
const { getActiveAnnouncements } = require('../controllers/announcementController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/', protect, getActiveAnnouncements);

module.exports = router;