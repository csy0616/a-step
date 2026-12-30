const express = require('express');
const { requireUser } = require('../middleware/authMiddleware');
const { index } = require('../controllers/wordController');

const router = express.Router();
router.get('/words', requireUser, index);

module.exports = router;
