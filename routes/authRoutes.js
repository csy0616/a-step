const express = require('express');
const { rateLimit } = require('express-rate-limit');
const { requireUser } = require('../middleware/authMiddleware');
const auth = require('../controllers/authController');

const router = express.Router();
const isTest = process.env.NODE_ENV === 'test';
const limiter = rateLimit({
  windowMs: 1000 * 60 * 15, limit: 30, skip: () => isTest,
  message: '요청이 너무 많습니다. 15분 뒤에 다시 시도해 주세요.',
});

router.get('/login', auth.loginPage);
router.get('/signup', auth.signupPage);
router.post('/signup', limiter, auth.signup);
router.post('/login', limiter, auth.login);
router.post('/guest', limiter, auth.guest);
router.post('/logout', auth.logout);
router.post('/account/delete', requireUser, auth.deleteAccount);

module.exports = router;
