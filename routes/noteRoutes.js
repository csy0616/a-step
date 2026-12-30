const express = require('express');
const { requireUser } = require('../middleware/authMiddleware');
const note = require('../controllers/noteController');

const router = express.Router();
router.get('/notes', requireUser, note.index);
router.post('/api/notes/:kind/:id', requireUser, note.edit);

module.exports = router;
