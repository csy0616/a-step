const express = require('express');
const { requireUser } = require('../middleware/authMiddleware');
const goal = require('../controllers/goalController');

const router = express.Router();
router.get('/plan', requireUser, goal.planPage);
router.post('/plan', requireUser, goal.savePlan);
router.get('/goal', requireUser, goal.goalPage);
router.post('/api/goal/checks', requireUser, goal.saveCheck);

module.exports = router;
