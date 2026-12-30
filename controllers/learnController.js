/** 학습: 푸는 방법, 문법 강의, 구분 퀴즈, 짝 맞추기, 끊어 읽기 */
const lessonService = require('../services/lessonService');
const { loadBank, shuffle } = require('../services/questionService');
const { bad } = require('./apiHelpers');

async function index(req, res) {
  const { questions } = await loadBank();
  res.render('learn', {
    title: '학습', methods: lessonService.METHODS, grammar: lessonService.GRAMMAR, lessons: lessonService.LESSONS, phrases: lessonService.PHRASES,
    sorts: lessonService.SORTS, pairs: lessonService.PAIRS, types: lessonService.TYPES, chunks: lessonService.CHUNKS,
    progress: await lessonService.lessonProgress(req.user.id, questions),
  });
}

function methodPage(req, res, next) {
  const i = lessonService.METHODS.findIndex((m) => m.id === req.params.id);
  if (i < 0) return next('route');
  const method = lessonService.METHODS[i];
  return res.render('learn-method', { title: method.title, method, next: lessonService.METHODS[i + 1] });
}

function typePage(req, res, next) {
  const i = lessonService.TYPES.findIndex((t) => t.id === req.params.id);
  if (i < 0) return next('route');
  const type = lessonService.TYPES[i];
  return res.render('learn-type', {
    title: `${type.title} 푸는 순서`, type, next: lessonService.TYPES[i + 1],
    related: type.lessons.map((id) => lessonService.lessonPlace(id)), sort: lessonService.lessonPlace(type.sort),
  });
}

const readPage = (req, res) => res.render('learn-read', { title: '긴 문장 끊어 읽기', chunks: lessonService.CHUNKS });

function lessonPage(req, res, next) {
  const { kind, id } = req.params;
  const place = lessonService.lessonPlace(id);
  if (!place || place.href !== `/learn/${kind}/${id}`) return next('route');
  const { plain, pieces, blankOf, TYPES } = lessonService;
  const type = TYPES.find((t) => t.id === place.item.type) ?? null;
  return res.render(`learn-${kind}`, { title: place.title, place, type, plain, pieces, blankOf });
}

async function pairRound(req, res) {
  const { questions } = await loadBank();
  const pairs = await lessonService.pairRound(req.params.id, req.user.id, questions, shuffle);
  return pairs ? res.json({ pairs }) : bad(res, '없는 짝입니다.', 404);
}

module.exports = { index, methodPage, typePage, readPage, lessonPage, pairRound };
