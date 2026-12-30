/** 실전 모의고사: 토익 LC, 오픽. 토익 RC는 리딩 화면의 full, half 묶음을 쓴다. */
const studyLogModel = require('../models/studyLogModel');
const opicModel = require('../models/opicModel');
const reviewModel = require('../models/reviewModel');
const mockService = require('../services/mockService');
const { loadBank, build, grade, resolve } = require('../services/questionService');
const { alignAnswers } = require('../services/drillService');
const { recordAnswers, reward } = require('../services/progressService');
const { today } = require('../services/dateService');
const { readAnswers, bad, publicResults } = require('./apiHelpers');

const KINDS = { lc: 'LC', lchalf: 'LC 하프', rc: 'RC', rchalf: 'RC 하프', opic: '오픽' };

async function index(req, res) {
  res.render('mock', { title: '모의고사', logs: await studyLogModel.recentMocks(req.user.id), kinds: KINDS });
}

function lcPage(req, res, next) {
  const { size } = req.params;
  if (!Object.hasOwn(mockService.LC, size)) return next('route');
  return res.render('mock-lc', { title: mockService.LC[size].name, size });
}

async function startLc(req, res) {
  const { size } = req.params;
  if (!Object.hasOwn(mockService.LC, size)) return bad(res, '없는 시험입니다.', 404);
  const data = await loadBank();
  const solved = new Set((await reviewModel.boxes('question', req.user.id)).map((r) => r.id));
  const keys = mockService.lcKeys(size, data, solved);
  req.session.lc = { size, keys, startedAt: Date.now() };
  return res.json({ questions: keys.map((key) => ({ ...build(key, data), part: Number(key.match(/^(?:part)?(\d)/)?.[1] ?? 2) })) });
}

async function submitLc(req, res) {
  const answers = readAnswers(req.body);
  if (!answers) return bad(res, '답안 형식이 올바르지 않습니다.');
  const test = req.session.lc;
  if (!test || test.size !== req.params.size) return bad(res, '시험이 만료되었습니다. 다시 시작해 주세요.', 409);
  delete req.session.lc;
  const data = await loadBank();
  const graded = grade(alignAnswers(test.keys, answers), data);
  const score = await recordAnswers(req.user.id, graded.filter((g) => g.given !== null));
  const seconds = Math.round((Date.now() - test.startedAt) / 1000);
  await studyLogModel.saveMock(req.user.id, today(), mockService.LC[test.size].kind, score.correct, graded.length, seconds);
  const results = publicResults(graded).map((r) => {
    const item = resolve(r.key, data).item;
    return { ...r, prompt: item.prompt, tag: item.tag, part: item.section === 'part3' ? 3 : item.section === 'part4' ? 4 : 2 };
  });
  return res.json({ ...(await reward(req.user.id, score)), total: graded.length, results });
}

function opicPage(req, res) {
  const practice = req.path === '/opic/flow';
  res.render('opic-talk', { title: practice ? '오픽 이어 말하기' : '오픽 실전 모의고사', practice });
}

async function opicQuestions(req, res) {
  const [prompts, answerQuestions] = await Promise.all([opicModel.allPrompts(), opicModel.allAnswerQuestions()]);
  const list = mockService.opicSet({ prompts, answerQuestions }, req.query.practice === '1');
  res.json({ questions: list.map((q) => ({ kind: q.kind, en: q.question_en, ko: q.question_ko, tip: q.tip ?? null, sample: q.sample_en ?? null })) });
}

async function saveOpic(req, res) {
  const { spoken, total, seconds } = req.body ?? {};
  const ok = [spoken, total, seconds].every(Number.isInteger) && total >= 1 && total <= 15 && spoken >= 0 && spoken <= total && seconds >= 0 && seconds <= 3600;
  if (!ok) return bad(res, '기록이 올바르지 않습니다.');
  await studyLogModel.saveMock(req.user.id, today(), 'opic', spoken, total, seconds);
  return res.json({ saved: true });
}

module.exports = { index, lcPage, startLc, submitLc, opicPage, opicQuestions, saveOpic };
