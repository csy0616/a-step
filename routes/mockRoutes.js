const express = require('express');
const { requireUser } = require('../middleware/authMiddleware');
const mock = require('../controllers/mockController');

const router = express.Router();
router.get('/mock', requireUser, mock.index);
router.get('/mock/lc/:size', requireUser, mock.lcPage);
router.get('/mock/opic', requireUser, mock.opicPage);
router.get('/opic/flow', requireUser, mock.opicPage);
router.get('/api/mock/lc/:size', requireUser, mock.startLc);
router.post('/api/mock/lc/:size', requireUser, mock.submitLc);
router.get('/api/mock/opic', requireUser, mock.opicQuestions);
router.post('/api/mock/opic', requireUser, mock.saveOpic);

module.exports = router;
