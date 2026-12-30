const express = require('express');
const { requireUser } = require('../middleware/authMiddleware');
const learn = require('../controllers/learnController');

const router = express.Router();
router.get('/learn', requireUser, learn.index);
router.get('/learn/how/:id', requireUser, learn.methodPage);
router.get('/learn/types/:id', requireUser, learn.typePage);
router.get('/learn/read', requireUser, learn.readPage);
router.get('/learn/:kind/:id', requireUser, learn.lessonPage);
router.get('/api/pairs/:id', requireUser, learn.pairRound);

module.exports = router;
