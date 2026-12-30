const express = require('express');
const { requireUser } = require('../middleware/authMiddleware');
const drill = require('../controllers/drillController');

const router = express.Router();
router.get('/drill', requireUser, drill.index);
router.get('/drill/:mode', requireUser, drill.quizPage);
router.get('/listening', requireUser, drill.listeningPage);
// match는 :mode보다 먼저 와야 한다.
router.get('/api/drill/match', requireUser, drill.matchPairs);
router.get('/api/drill/:mode', requireUser, drill.questions);
router.post('/api/drill/:mode', requireUser, drill.submit);

module.exports = router;
