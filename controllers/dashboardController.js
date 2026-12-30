/** 오늘 화면 */
const contentModel = require('../models/contentModel');
const { STAGES } = require('../services/planService');
const { summary, planFor } = require('../services/progressService');
const routineService = require('../services/routineService');
const { goalReport } = require('../services/goalService');

async function today(req, res) {
  const [plan, stats, units, report, routine] = await Promise.all([
    planFor(req.user), summary(req.user.id), contentModel.units(), goalReport(req.user), routineService.status(req.user.id)]);
  res.render('today', { title: '오늘', plan, stats, report, routine, unitTitles: units.map((u) => u.title), stages: STAGES });
}

module.exports = { today };
