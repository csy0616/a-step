const express = require('express');
const { requireUser } = require('../middleware/authMiddleware');
const study = require('../controllers/studyController');

const router = express.Router();
router.get('/unit/:unit/:stage', requireUser, study.openUnit, study.stagePage);
router.get('/unit/:unit/:stage/test', requireUser, study.openUnit, study.examPage);
router.get('/api/stage/:unit/:stage', requireUser, study.openUnitApi, study.startExam);
router.post('/api/stage/:unit/:stage', requireUser, study.openUnitApi, study.submitExam);
router.post('/api/speaking/:promptId', requireUser, study.saveSpeaking);

module.exports = router;
