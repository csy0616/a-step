const express = require('express');
const { requireUser } = require('../middleware/authMiddleware');
const game = require('../controllers/gameController');

const router = express.Router();
router.get('/games', requireUser, game.index);
router.get('/games/:id', requireUser, game.page);
router.get('/api/games/:id', requireUser, game.start);
router.post('/api/games/:id', requireUser, game.submit);

module.exports = router;
