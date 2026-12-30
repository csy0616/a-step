/** 아침 루틴 */
const studyLogModel = require('../models/studyLogModel');
const routineService = require('../services/routineService');
const { loadBank, build, grade } = require('../services/questionService');
const { alignAnswers } = require('../services/drillService');
const { answeredToday, recordAnswers, reward } = require('../services/progressService');
const { today } = require('../services/dateService');
const { readAnswers, bad } = require('./apiHelpers');

const stepOf = (id) => routineService.STEPS.find((s) => s.id === id);

async function index(req, res) {
  res.render('routine', { title: '아침 루틴', routine: await routineService.status(req.user.id) });
}

async function stepPage(req, res, next) {
  const step = stepOf(req.params.step);
  if (!step) return next('route');
  // 문장 학습은 먼저 읽고 들은 뒤에 시험을 본다.
  if (step.id === 'sentences' && req.query.go !== '1') {
    const words = routineService.todayWords(await loadBank(), today());
    return res.render('routine-study', { title: step.name, words });
  }
  const after = routineService.STEPS[routineService.STEPS.indexOf(step) + 1];
  return res.render('quiz', {
    title: step.name, mode: 'routine', step: step.id, unitNo: null, stage: null,
    place: { href: '/routine', next: after ? { href: `/routine/${after.id}`, title: after.name } : null },
    answered: await answeredToday(req.user.id),
  });
}

async function start(req, res) {
  const { step } = req.params;
  if (!stepOf(step)) return bad(res, '없는 칸입니다.', 404);
  const data = await loadBank();
  const keys = await routineService.stepKeys(step, { userId: req.user.id, data });
  req.session.routine = { step, keys, date: today() };
  return res.json({ questions: keys.map((k) => build(k, data, { reveal: true })) });
}

async function submit(req, res) {
  const answers = readAnswers(req.body);
  if (!answers) return bad(res, '답안 형식이 올바르지 않습니다.');
  const test = req.session.routine;
  if (!test || test.step !== req.params.step) return bad(res, '루틴이 만료되었습니다. 다시 시작해 주세요.', 409);
  const graded = grade(alignAnswers(test.keys, answers), await loadBank());
  const tried = graded.filter((g) => g.given !== null);
  const score = await recordAnswers(req.user.id, tried);
  // 절반 넘게 풀어야 그 칸을 한 것으로 친다.
  if (tried.length * 2 >= test.keys.length) {
    await studyLogModel.saveRoutine(req.user.id, today(), test.step, score.correct, test.keys.length);
  }
  return res.json({ ...(await reward(req.user.id, score)), routine: await routineService.status(req.user.id) });
}

module.exports = { index, stepPage, start, submit };
