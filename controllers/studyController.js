/** 단원 학습: 6단계 공부 화면, 단계 시험, 단원별 말하기 */
const contentModel = require('../models/contentModel');
const wordModel = require('../models/wordModel');
const opicModel = require('../models/opicModel');
const { STAGES, UNIT_COUNT } = require('../services/planService');
const { planFor, answeredToday, recordAnswers, saveStage, reward } = require('../services/progressService');
const { loadBank, build, grade } = require('../services/questionService');
const { stageKeys, alignAnswers, passed } = require('../services/drillService');
const lessonService = require('../services/lessonService');
const { readAnswers, bad, publicResults } = require('./apiHelpers');

const MIN_SPEAKING_SECONDS = 20;

/** 화면: 잠긴 단원이나 없는 단원이면 오늘 화면으로 돌려보낸다. */
async function openUnit(req, res, next) {
  const no = Number(req.params.unit);
  if (!Number.isInteger(no) || no < 1 || no > UNIT_COUNT) return next('route');
  const plan = await planFor(req.user);
  if (!plan.units[no - 1].unlocked) return res.redirect('/today');
  Object.assign(res.locals, { plan, unit: await contentModel.unit(no), unitPlan: plan.units[no - 1] });
  return next();
}

/** API: 없는 단원과 잠긴 단원은 오류로 알린다. */
async function openUnitApi(req, res, next) {
  const no = Number(req.params.unit);
  if (!Number.isInteger(no) || no < 1 || no > UNIT_COUNT) return bad(res, '없는 단원입니다.', 404);
  const plan = await planFor(req.user);
  if (!plan.units[no - 1].unlocked) return bad(res, '아직 열리지 않은 단원입니다.', 403);
  req.unitNo = no;
  return next();
}

async function stagePage(req, res, next) {
  const { unit } = res.locals;
  const stage = STAGES.find((s) => s.id === req.params.stage);
  if (!stage) return next('route');
  const no = unit.unit_no;
  const base = { title: `${unit.title} ${stage.name}`, stage, stages: STAGES };
  if (stage.id === 'words1' || stage.id === 'words2') {
    return res.render('study-words', { ...base, words: await wordModel.inSet(no, stage.id === 'words1' ? 1 : 2) });
  }
  if (stage.id === 'grammar') {
    return res.render('study-grammar', { ...base, lesson: await contentModel.grammarLesson(no), lessons: lessonService.lessonsForUnit(no) });
  }
  if (stage.id === 'speaking') {
    return res.render('speaking', { ...base, topic: await opicModel.topic(no), prompts: await opicModel.prompts(no, req.user.id) });
  }
  return res.render('study-intro', base);
}

async function examPage(req, res, next) {
  const stage = STAGES.find((s) => s.id === req.params.stage);
  if (!stage || stage.id === 'speaking') return next('route');
  return res.render('quiz', {
    title: `${res.locals.unit.title} ${stage.name} 시험`, mode: 'stage', unitNo: res.locals.unit.unit_no, stage,
    answered: await answeredToday(req.user.id),
  });
}

async function startExam(req, res) {
  const data = await loadBank();
  const keys = stageKeys(req.unitNo, req.params.stage, data);
  if (!keys) return bad(res, '없는 단계입니다.', 404);
  req.session.exam = { unit: req.unitNo, stage: req.params.stage, keys };
  return res.json({ questions: keys.map((k) => build(k, data)) });
}

async function submitExam(req, res) {
  const answers = readAnswers(req.body);
  if (!answers) return bad(res, '답안 형식이 올바르지 않습니다.');
  const { exam } = req.session;
  if (!exam || exam.unit !== req.unitNo || exam.stage !== req.params.stage) {
    return bad(res, '시험이 만료되었습니다. 다시 시작해 주세요.', 409);
  }
  delete req.session.exam;
  const graded = grade(alignAnswers(exam.keys, answers), await loadBank());
  const score = await recordAnswers(req.user.id, graded);
  const isPass = passed(score.correct, graded.length);
  await saveStage(req.user.id, exam.unit, exam.stage, score.correct, graded.length, isPass);
  const { next } = await planFor(req.user);
  return res.json({ ...(await reward(req.user.id, score)), passed: isPass, results: publicResults(graded), next });
}

async function saveSpeaking(req, res) {
  const prompt = await opicModel.prompt(Number(req.params.promptId) || 0);
  if (!prompt) return bad(res, '없는 질문입니다.', 404);
  const plan = await planFor(req.user);
  if (!plan.units[prompt.unit_no - 1].unlocked) return bad(res, '아직 열리지 않은 단원입니다.', 403);
  const seconds = Number(req.body?.seconds);
  if (!Number.isInteger(seconds) || seconds < 1 || seconds > 600) return bad(res, '녹음 시간이 올바르지 않습니다.');
  const transcript = String(req.body.transcript ?? '').slice(0, 5000) || null;
  await opicModel.saveSpeaking(req.user.id, prompt.id, seconds, transcript);

  const { done, total } = await opicModel.spokenCount(req.user.id, prompt.unit_no, MIN_SPEAKING_SECONDS);
  await saveStage(req.user.id, prompt.unit_no, 'speaking', done, total, done === total);
  const { next } = await planFor(req.user);
  return res.json({ counted: seconds >= MIN_SPEAKING_SECONDS, done, total, passed: done === total, next });
}

module.exports = { openUnit, openUnitApi, stagePage, examPage, startExam, submitExam, saveSpeaking };
