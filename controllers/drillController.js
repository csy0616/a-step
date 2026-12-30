/** 양치기와 게임, 듣기 화면 */
const contentModel = require('../models/contentModel');
const recordModel = require('../models/recordModel');
const { UNIT_COUNT } = require('../services/planService');
const { planFor, answeredToday, recordAnswers, recordGame, summary, reward } = require('../services/progressService');
const { loadBank, build, glosses, grade, resolve, sample, TYPE_LABELS } = require('../services/questionService');
const { drillKeys, bankKeys, reviewKeys, DRILL_BLOCKS, BANK_DRILLS } = require('../services/drillService');
const readingService = require('../services/readingService');
const noteService = require('../services/noteService');
const lessonService = require('../services/lessonService');
const { topSpeed } = require('../services/scoringService');
const { ACCENTS, SPEAKERS, SHARED, RULES } = require('../db/content/accents');
const { readAnswers, bad } = require('./apiHelpers');

const MATCH_PAIRS = 8;
const NAMES = {
  mix: '섞어 풀기', ear: '귀 훈련', sprint: '60초 몰이', survival: '늑대 피하기', review: '복습', notes: '오답 다시 풀기',
  grammar: '문법 양치기', part2: 'Part 2 양치기', part3: 'Part 3 양치기', part4: 'Part 4 양치기', accent: '발음 듣기', fork: '두 갈래 길', steps: '2배속 계단', where: '어느 나라 양일까', linker: '연결어 고르기', lesson: '배운 문제 섞어 풀기',
};
const isBank = (mode) => mode === 'part3' || mode === 'part4' || Object.hasOwn(BANK_DRILLS, mode);

async function index(req, res) {
  const [stats, records, plan] = await Promise.all([summary(req.user.id), recordModel.games(req.user.id), planFor(req.user)]);
  res.render('drill', { title: '양치기', stats, records, openUnits: plan.units.filter((u) => u.unlocked).length });
}

async function quizPage(req, res, next) {
  const { mode } = req.params;
  if (mode === 'match') return res.render('match', { title: '짝맞추기' });
  if (!Object.hasOwn(NAMES, mode)) return next('route');
  const text = (value) => (typeof value === 'string' ? value.slice(0, 20) : '');
  const place = mode === 'lesson' ? lessonService.lessonPlace(req.query.tag) : null;
  return res.render('quiz', { title: !place ? NAMES[mode] : place.isMix || place.item.buckets ? place.title : `${place.title} 확인`, place, mode, tag: text(req.query.tag), accent: text(req.query.accent), unitNo: null, stage: null, answered: await answeredToday(req.user.id) });
}

async function listeningPage(req, res) {
  // 네 나라 발음을 비교할 화자. 나라마다 한 명씩 쓴다.
  const compare = [['nz', 'p335'], ['uk', 'p257'], ['us', 'p294'], ['au', 'p374']]
    .map(([accent, speaker]) => ({ accent, speaker, name: ACCENTS[accent], gender: SPEAKERS[speaker].gender === 'F' ? '여성' : '남성' }));
  res.render('listening', { title: '듣기', compare, shared: SHARED, rules: RULES, names: ACCENTS, records: await recordModel.games(req.user.id) });
}

/** 섞어 풀 단원의 범위. 고르지 않으면 열린 단원까지만 낸다. */
async function maxUnit(req) {
  if (req.query.scope === 'all') return UNIT_COUNT;
  const plan = await planFor(req.user);
  return plan.units.filter((u) => u.unlocked).length;
}

async function matchPairs(req, res) {
  const data = await loadBank();
  const limit = await maxUnit(req);
  const pairs = [];
  const seen = new Set();
  for (const w of sample(data.words.filter((x) => x.unit_no <= limit), 60)) {
    // memo와 memorandum처럼 뜻이 겹치면 짝이 둘이 되므로 하나만 쓴다.
    if (glosses(w).some((g) => seen.has(g))) continue;
    glosses(w).forEach((g) => seen.add(g));
    pairs.push({ key: `meaning:${w.id}`, term: w.term, meaning: w.meaning });
    if (pairs.length === MATCH_PAIRS) break;
  }
  res.json({ pairs });
}

async function questions(req, res) {
  const { mode } = req.params;
  const data = await loadBank();
  const exclude = String(req.query.exclude ?? '').split(',').map(Number).filter(Boolean).slice(0, 200);
  const text = (value) => (typeof value === 'string' ? value : null);
  let keys;
  if (isBank(mode)) {
    keys = await bankKeys(mode, { userId: req.user.id, data, tag: text(req.query.tag), accent: text(req.query.accent), exclude });
  } else if (mode === 'review') keys = await reviewKeys(req.user.id, data);
  else if (mode === 'notes') {
    keys = await noteService.retryKeys(req.user.id, (key) => resolve(key, data), TYPE_LABELS, text(req.query.tag) ?? '');
  } else if (Object.hasOwn(DRILL_BLOCKS, mode)) {
    keys = await drillKeys(mode, { userId: req.user.id, data, maxUnit: await maxUnit(req), exclude });
  } else return bad(res, '없는 모드입니다.', 404);
  return res.json({ questions: keys.map((k) => build(k, data, { reveal: true, pair: mode === 'fork' })) });
}

async function submit(req, res) {
  const { mode } = req.params;
  if (!Object.hasOwn(DRILL_BLOCKS, mode) && !isBank(mode) && !['review', 'match', 'notes'].includes(mode)) return bad(res, '없는 모드입니다.', 404);
  const answers = readAnswers(req.body);
  if (!answers) return bad(res, '답안 형식이 올바르지 않습니다.');
  // 콤보는 세션에 두고, 화면이 끊기지 않았다고 알려 줄 때만 다음 묶음으로 잇는다.
  const startCombo = req.body.continued === true && req.session.combo?.mode === mode ? req.session.combo.value : 0;
  const graded = grade(answers, await loadBank());
  // 짝맞추기는 마지막에 정답만 보내므로 오답 노트를 정리하는 근거로 쓰지 않는다.
  const score = await recordAnswers(req.user.id, graded, { startCombo, notes: mode !== 'match' });
  if (mode === 'grammar') await readingService.saveLogs(req.user.id, readingService.logRows(graded));
  req.session.combo = { mode, value: score.endCombo };
  let record = null;
  if (mode === 'sprint' || mode === 'survival') record = await recordGame(req.user.id, mode, score.points);
  if (mode === 'fork') record = await recordGame(req.user.id, mode, score.bestCombo);
  if (mode === 'where') record = await recordGame(req.user.id, mode, score.correct);
  if (mode === 'steps') record = await recordGame(req.user.id, mode, topSpeed(graded));
  if (mode === 'match') {
    const time = Number(req.body.time);
    if (Number.isInteger(time) && time > 0 && time < 100000 && score.correct === MATCH_PAIRS) {
      record = await recordGame(req.user.id, mode, time);
    }
  }
  return res.json({ ...(await reward(req.user.id, score)), record });
}

module.exports = { index, quizPage, listeningPage, matchPairs, questions, submit };
