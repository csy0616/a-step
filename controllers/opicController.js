/** 오픽: 빈출 문장 말하기와 답변 만들기 */
const opicModel = require('../models/opicModel');
const sentenceService = require('../services/sentenceService');
const answerService = require('../services/answerService');
const { recordAnswers, reward } = require('../services/progressService');
const { FRAMES } = require('../db/content/answers');
const { bad } = require('./apiHelpers');

async function index(req, res) {
  const [categories, progress] = await Promise.all([sentenceService.categories(req.user.id), answerService.progress(req.user.id)]);
  res.render('opic', { title: '오픽', categories, frames: FRAMES, progress });
}

async function sentencesPage(req, res) {
  const categories = await sentenceService.categories(req.user.id);
  const category = categories.find((c) => c.category === Number(req.query.category)) ?? null;
  res.render('sentences', { title: category?.title ?? '오픽 문장', category });
}

async function answerPage(req, res, next) {
  const frame = FRAMES.find((f) => f.id === req.params.frame);
  if (!frame) return next('route');
  return res.render('answer', { title: `${frame.name} 답변`, frame, questions: await opicModel.answerQuestions(frame.id, req.user.id) });
}

async function sentences(req, res) {
  res.json({ sentences: await sentenceService.pick(req.user.id, Number(req.query.category) || null) });
}

async function submitSentences(req, res) {
  const list = req.body?.answers;
  const ok = Array.isArray(list) && list.length > 0 && list.length <= 50 && list.every((a) => Number.isInteger(a?.id)
    && ((typeof a.heard === 'string' && a.heard.length <= 1000) || typeof a.self === 'boolean'));
  if (!ok) return bad(res, '답안 형식이 올바르지 않습니다.');
  const graded = await sentenceService.grade(list);
  const score = await recordAnswers(req.user.id, graded);
  return res.json({ ...(await reward(req.user.id, score)), results: graded.map(({ id, correct, ratio }) => ({ id, correct, ratio })) });
}

async function saveAnswer(req, res) {
  const { level, seconds, firstMs, transcript } = req.body ?? {};
  const ok = [1, 2, 3].includes(level) && Number.isInteger(seconds) && seconds >= 1 && seconds <= 300
    && (firstMs === null || (Number.isInteger(firstMs) && firstMs >= 0 && firstMs <= 300000))
    && (transcript === null || (typeof transcript === 'string' && transcript.length <= 5000));
  if (!ok) return bad(res, '답변 기록이 올바르지 않습니다.');
  const saved = await answerService.save(req.user.id, Number(req.params.id) || 0, { level, seconds, firstMs, transcript });
  return saved ? res.json(saved) : bad(res, '없는 질문입니다.', 404);
}

module.exports = { index, sentencesPage, answerPage, sentences, submitSentences, saveAnswer };
