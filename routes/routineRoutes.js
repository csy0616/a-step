const express = require('express');
const { requireUser } = require('../middleware/authMiddleware');
const routine = require('../controllers/routineController');

const router = express.Router();
router.get('/routine', requireUser, routine.index);
router.get('/routine/:step', requireUser, routine.stepPage);
router.get('/api/routine/:step', requireUser, routine.start);
router.post('/api/routine/:step', requireUser, routine.submit);

module.exports = router;
