const express = require('express');
const { requireUser } = require('../middleware/authMiddleware');
const { today } = require('../controllers/dashboardController');

const router = express.Router();
router.get('/today', requireUser, today);

module.exports = router;
