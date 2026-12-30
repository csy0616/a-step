/** 목표와 계획, 목표 점검 */
const userModel = require('../models/userModel');
const goalService = require('../services/goalService');
const { TOTAL_STAGES, MIN_DAYS, MAX_DAYS } = require('../services/planService');
const { today, diffDays } = require('../services/dateService');
const { bad } = require('./apiHelpers');

const DAILY_GOALS = [100, 200, 300, 500, 1000];

const renderPlan = (res, user, extra = {}) => res.render('plan', {
  title: '목표와 계획', goals: DAILY_GOALS, minDays: MIN_DAYS, maxDays: MAX_DAYS, totalStages: TOTAL_STAGES,
  toeicGoals: goalService.TOEIC, opicGoals: goalService.OPIC, nowScores: goalService.NOW_SCORES, readingPlan: goalService.readingPlan,
  days: user.plan_days ?? 14, error: null, ...extra,
});

const planPage = (req, res) => renderPlan(res, req.user);

async function savePlan(req, res) {
  const days = Number(req.body.days);
  const dailyGoal = Number(req.body.goal);
  // 목표를 정하지 않으면 빈 값이 온다.
  const toeic = req.body.toeic ? Number(req.body.toeic) : null;
  const toeicNow = req.body.now ? Number(req.body.now) : null;
  const opic = req.body.opic || null;
  if (!Number.isInteger(days) || days < MIN_DAYS || days > MAX_DAYS || !DAILY_GOALS.includes(dailyGoal)) {
    return renderPlan(res.status(400), req.user, { days: 14, error: `기간은 ${MIN_DAYS}일에서 ${MAX_DAYS}일 사이로 정해 주세요.` });
  }
  if ((toeic !== null && !goalService.toeicOf(toeic)) || (toeicNow !== null && !goalService.NOW_SCORES.includes(toeicNow))
    || (opic !== null && !goalService.opicOf(opic))) {
    return renderPlan(res.status(400), req.user, { days, error: '목표 점수와 레벨은 보기에서 골라 주세요.' });
  }
  // 목표만 고쳤는데 며칠째인지 처음으로 돌아가면 안 된다. 기간을 바꾸거나 다 지났을 때만 새로 센다.
  const { plan_days: oldDays, plan_start: oldStart } = req.user;
  const start = oldDays === days && oldStart && diffDays(oldStart, today()) < days ? oldStart : today();
  await userModel.savePlan(req.user.id, { days, start, dailyGoal, useTimer: req.body.timer === 'on', toeic, toeicNow, opic });
  return res.redirect(toeic || opic ? '/goal' : '/today');
}

async function goalPage(req, res) {
  res.render('goal', { title: '목표 점검', report: await goalService.goalReport(req.user) });
}

async function saveCheck(req, res) {
  const { id, done } = req.body ?? {};
  if (typeof id !== 'string' || typeof done !== 'boolean' || !(await goalService.setCheck(req.user, id, done))) return bad(res, '없는 점검 항목입니다.');
  return res.json({ saved: true });
}

module.exports = { planPage, savePlan, goalPage, saveCheck };
