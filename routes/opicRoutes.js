const express = require('express');
const { requireUser } = require('../middleware/authMiddleware');
const opic = require('../controllers/opicController');

const router = express.Router();
router.get('/opic', requireUser, opic.index);
router.get('/opic/sentences', requireUser, opic.sentencesPage);
router.get('/opic/answer/:frame', requireUser, opic.answerPage);
router.get('/api/sentences', requireUser, opic.sentences);
router.post('/api/sentences', requireUser, opic.submitSentences);
router.post('/api/answers/:id', requireUser, opic.saveAnswer);

module.exports = router;
