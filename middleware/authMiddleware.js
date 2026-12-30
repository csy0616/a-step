const userModel = require('../models/userModel');

async function loadUser(req, res, next) {
  res.locals.user = null;
  res.locals.path = req.path;
  if (req.session.userId) {
    const user = await userModel.findById(req.session.userId);
    if (user) {
      req.user = user;
      res.locals.user = user;
    }
  }
  next();
}

function requireUser(req, res, next) {
  const isApi = req.originalUrl.startsWith('/api/');
  if (!req.user) {
    if (isApi) return res.status(401).json({ error: '로그인이 필요합니다.' });
    return res.redirect('/login');
  }
  // 기간을 아직 정하지 않았으면 먼저 정하게 한다.
  if (!req.user.plan_days && req.path !== '/plan' && !isApi) return res.redirect('/plan');
  return next();
}

/** 다른 사이트에서 보낸 쓰기 요청을 막는다. SameSite 쿠키와 함께 CSRF를 방어한다. */
function sameOrigin(req, res, next) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
  const origin = req.get('origin');
  if (origin) {
    let host = null;
    try { host = new URL(origin).host; } catch { /* "null" 같은 값은 거절한다 */ }
    if (host !== req.get('host')) return res.status(403).send('허용되지 않은 요청입니다.');
  }
  return next();
}

module.exports = { loadUser, requireUser, sameOrigin };
