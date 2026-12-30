const express = require('express');
const { requireUser } = require('../middleware/authMiddleware');
const reading = require('../controllers/readingController');

const router = express.Router();
router.get('/reading', requireUser, reading.index);
router.get('/reading/:set', requireUser, reading.testPage);
router.get('/api/reading/:set', requireUser, reading.start);
router.post('/api/reading/:set', requireUser, reading.submit);

module.exports = router;
