/** 리딩 시간 훈련 */
const readingModel = require('../models/readingModel');
const studyLogModel = require('../models/studyLogModel');
const { today } = require('../services/dateService');
const readingService = require('../services/readingService');
const { loadBank, build, grade } = require('../services/questionService');
const { alignAnswers } = require('../services/drillService');
const { recordAnswers, reward } = require('../services/progressService');
const { readAnswers, bad, publicResults } = require('./apiHelpers');

async function index(req, res) {
  const { questions } = await loadBank();
  const grammarTags = [...new Set(questions.filter((q) => q.section === 'grammar' || q.section === 'part5').map((q) => q.tag))]
    .map((tag) => ({ tag, count: questions.filter((q) => ['grammar', 'part5'].includes(q.section) && q.tag === tag).length }));
  res.render('reading', {
    title: '리딩', stats: await readingService.readingStats(req.user.id), sets: readingService.SETS, targets: readingService.TARGETS, grammarTags,
  });
}

function testPage(req, res, next) {
  const { set } = req.params;
  if (!Object.hasOwn(readingService.SETS, set)) return next('route');
  return res.render('reading-test', { title: readingService.SETS[set].name, set });
}

async function start(req, res) {
  const { set } = req.params;
  if (!Object.hasOwn(readingService.SETS, set)) return bad(res, '없는 묶음입니다.', 404);
  const data = await loadBank();
  const keys = readingService.setKeys(set, data, await readingModel.recentIds(req.user.id));
  req.session.reading = { set, keys, startedAt: Date.now() };
  const passages = {};
  const questions = keys.map((key) => {
    const { passage, ...q } = build(key, data);
    if (passage) passages[passage.id] = passage.docs;
    const part = readingService.partOf(data.questionById.get(Number(key.split(':')[1])));
    return { ...q, part, target: readingService.TARGETS[part], passage: passage?.id ?? null };
  });
  return res.json({ questions, passages, seconds: readingService.SETS[set].seconds ?? questions.reduce((sum, q) => sum + q.target, 0) });
}

async function submit(req, res) {
  const answers = readAnswers(req.body);
  if (!answers) return bad(res, '답안 형식이 올바르지 않습니다.');
  const test = req.session.reading;
  if (!test || test.set !== req.params.set) return bad(res, '시험이 만료되었습니다. 다시 시작해 주세요.', 409);
  delete req.session.reading;
  // 한 문제에 쓴 시간이 시험을 시작한 뒤 지난 시간보다 길 수는 없다.
  const elapsed = Date.now() - test.startedAt;
  const graded = grade(alignAnswers(test.keys, answers), await loadBank())
    .map((g) => ({ ...g, ms: g.ms === null ? null : Math.min(Math.max(g.ms, 0), elapsed) }));
  // 손대지 못한 문제는 점수에는 넣되 복습과 속도 기록에는 넣지 않는다.
  const tried = graded.filter((g) => g.given !== null);
  const score = await recordAnswers(req.user.id, tried);
  await readingService.saveLogs(req.user.id, readingService.logRows(tried));
  const { mock } = readingService.SETS[test.set];
  if (mock) await studyLogModel.saveMock(req.user.id, today(), mock, score.correct, graded.length, Math.round(elapsed / 1000));
  const results = publicResults(graded).map((g, i) => {
    const part = readingService.partOf(graded[i].item);
    return { ...g, prompt: graded[i].item.prompt, tag: graded[i].item.tag, part, target: readingService.TARGETS[part] };
  });
  return res.json({ ...(await reward(req.user.id, score)), total: graded.length, results, stats: await readingService.readingStats(req.user.id) });
}

module.exports = { index, testPage, start, submit };
