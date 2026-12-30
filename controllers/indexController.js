/** 첫 화면 */
const { TOTAL_STAGES, MIN_DAYS, MAX_DAYS } = require('../services/planService');

function home(req, res) {
  if (req.user) return res.redirect('/today');
  return res.render('landing', { title: null, totalStages: TOTAL_STAGES, minDays: MIN_DAYS, maxDays: MAX_DAYS });
}

module.exports = { home };
