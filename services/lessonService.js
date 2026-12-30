/** 문제를 풀기 전에 배우는 공간: 푸는 방법, 문법 강의, 구분 퀴즈, 짝 맞추기, 관용어와 구문 */
const reviewModel = require('../models/reviewModel');
const METHODS = require('../db/content/learn-methods');
const PHRASES = require('../db/content/learn-phrases');
const SORTS = require('../db/content/learn-sorts');
const { SKILLS } = require('../db/content/goals');
const PAIRS = require('../db/content/learn-pairs');
const TYPES = require('../db/content/learn-types');
const CHUNKS = require('../db/content/learn-chunks');

const GRAMMAR = [
  ...require('../db/content/learn-sentence'),
  ...require('../db/content/learn-verb'),
  ...require('../db/content/learn-participle'),
  ...require('../db/content/learn-clause'),
  ...require('../db/content/learn-relative'),
];
const LESSONS = GRAMMAR.flatMap((g) => g.lessons);
/** 확인 문제 번호의 시작. 학습 기록이 번호에 붙으므로 바꾸지 않는다. */
const PHRASE_BASE = 10000;
const PAIR_BASE = 20000;
const SORT_BASE = 30000;

/** 단원의 짧은 문법에서 이어 볼 자세한 강의 */
const UNIT_LESSONS = {
  1: ['parts', 'countable', 'articles'], 2: ['adjectives', 'adverbs', 'forms1', 'forms2'], 3: ['agreement', 'quantity'],
  4: ['tenses', 'perfect', 'modals'], 5: ['passive', 'forms3', 'forms4', 'forms5'], 6: ['infinitive', 'gerund', 'verbpairs'],
  7: ['participle', 'partback', 'partfeel', 'participial'], 8: ['pronouns', 'otherpronouns'], 9: ['preptime', 'prepmeaning'],
  10: ['connectors', 'adverbclause', 'coordinating'], 11: ['relative', 'relsubject', 'relobject', 'relwhose', 'relativeadverb', 'nounclause'],
  12: ['comparison'], 13: ['conditionals', 'inversion'], 14: ['verbforms'],
};
const lessonsForUnit = (unitNo) => UNIT_LESSONS[unitNo].map((id) => LESSONS.find((l) => l.id === id));

/** 형광펜 표시 [ ]와 빈칸 자리 표시 { }를 뺀 문장 */
const plain = (text) => text.replace(/[[\]{}]/g, '');

/** 표시한 자리를 화면에서 칠할 수 있게 조각으로 나눈다. */
const pieces = (text) => text.replace(/[{}]/g, '').split(/(\[[^\]]*\])/).filter(Boolean)
  .map((t) => (t.startsWith('[') ? { text: t.slice(1, -1), marked: true } : { text: t, marked: false }));

/** 표현 하나를 문제로 바꾼다. 오답이 있으면 빈칸 문제, 없으면 뜻 고르기이다. */
function phraseQuestion(items, i) {
  const [phrase, meaning, example, translation, wrong] = items[i];
  const explanation = `${phrase}: ${meaning.replace(/^= /, '')}. ${plain(example)} ${translation}`;
  if (wrong) {
    const answer = example.match(/\{([^}]+)\}/)[1];
    return { prompt: plain(example.replace(/\{[^}]+\}/, '-------')), choices: [answer, ...wrong], explanation };
  }
  const others = [3, 5, 7].map((step) => items[(i + step) % items.length][1]);
  return { prompt: phrase, choices: [meaning, ...others], explanation };
}

/** 짝 하나를 문제로 바꾼다. 서로 바꿔도 말이 되는 같은 묶음은 오답으로 쓰지 않는다. */
function pairQuestion(items, i) {
  const [left, right, meaning, example, translation, family] = items[i];
  const usable = items.filter((x) => x[5] !== family);
  const others = [3, 11, 17].map((step) => usable[(i + step) % usable.length][1]);
  return { prompt: left, choices: [right, ...others], explanation: `${meaning}. ${example} ${translation}` };
}

/** 빈칸 문장 "It [snowed|snow] all day."을 앞, 정답, 힌트, 뒤로 나눈다. */
function blankOf([text, translation]) {
  const [, before, answer, hint, after] = text.match(/^(.*)\[([^|\]]+)\|([^\]]+)\](.*)$/);
  return { before, answer, hint, after, translation };
}

/** questions 테이블에 넣을 확인 문제. index는 바뀌지 않는 번호이다. 자리를 옮긴 문제는 예전 번호(old)를 그대로 쓴다. */
function lessonQuestions() {
  return [
    ...LESSONS.flatMap((lesson) => lesson.quiz.map(([prompt, choices, explanation, notes, old], i) =>
      ({ index: old ?? lesson.no * 100 + i + 1, tag: lesson.id, prompt, choices, explanation, analysis: { type: lesson.type, notes } }))),
    ...PAIRS.flatMap((set, n) => set.items.map((_, i) =>
      ({ index: PAIR_BASE + (n + 1) * 100 + i + 1, tag: set.id, ...pairQuestion(set.items, i) }))),
    ...SORTS.flatMap((set, n) => set.items.map(([prompt, bucket, explanation], i) => ({
      index: SORT_BASE + (n + 1) * 100 + i + 1, tag: set.id, prompt, explanation, analysis: { type: set.type, options: set.buckets },
      choices: [set.buckets[bucket], ...set.buckets.filter((_, b) => b !== bucket)],
    }))),
    ...PHRASES.flatMap((group, n) => group.items.map((_, i) =>
      ({ index: PHRASE_BASE + (n + 1) * 100 + i + 1, tag: group.id, ...phraseQuestion(group.items, i) }))),
  ];
}

/** 여러 강의를 섞는 연습의 이름. 'sorts'는 구분 퀴즈 전체이다. */
const MIXES = [
  ...GRAMMAR.map((g) => ({ id: g.id, title: `${g.title} 섞어 풀기`, tags: g.lessons.map((l) => l.id) })),
  { id: 'sorts', title: '구분 퀴즈 섞어 풀기', tags: SORTS.map((s) => s.id) },
  // 목표 점검에서 넘어오는 연습. 그 감각에 드는 강의와 구분 퀴즈를 모두 섞는다.
  ...SKILLS.filter((s) => s.types).map((s) => ({
    id: `skill${s.id}`, title: `${s.name} 연습`,
    tags: s.id === 'vocab' ? [...PHRASES, ...PAIRS].map((x) => x.id) : [...LESSONS, ...SORTS].filter((x) => s.types.includes(x.type)).map((x) => x.id),
  })),
];
const tagsOf = (tag) => MIXES.find((m) => m.id === tag)?.tags ?? [tag];

/** 문제에 붙일 자세한 풀이: 무엇을 묻고 어떻게 낚는지, 오답마다 왜 틀렸는지, 어떤 순서로 푸는지 */
const PART_TYPES = { part6: 'passage6', part7: 'passage7' };
function guideFor(q) {
  const type = TYPES.find((t) => t.id === (q.analysis?.type ?? PART_TYPES[q.section]));
  if (!type) return null;
  const { asks, bait } = LESSONS.find((l) => l.id === q.tag) ?? type;
  const isSort = Boolean(q.analysis?.options);
  return {
    asks: isSort ? null : asks, bait: isSort ? null : bait,
    notes: (q.analysis?.notes ?? []).map((note, i) => [q.distractors[i], note]),
    type: { id: type.id, title: type.title, steps: type.steps.map(([title]) => title) },
  };
}

/** 이번 판에 낼 짝. 아직 못 맞힌 것부터, 한 판에 같은 묶음은 하나만 낸다. */
const PAIRS_PER_ROUND = 6;
async function pairRound(id, userId, questions, shuffle) {
  const set = PAIRS.find((p) => p.id === id);
  if (!set) return null;
  const rows = await reviewModel.boxes('question', userId);
  const boxes = new Map(rows.map((r) => [r.id, r.box]));
  const own = questions.filter((q) => q.section === 'lesson' && q.tag === id);
  const pool = shuffle(own.map((q, i) => ({ q, item: set.items[i], box: boxes.get(q.id) ?? 0 }))).sort((a, b) => a.box - b.box);
  const seen = new Set();
  const round = [];
  for (const { q, item: [left, right, meaning, example, translation, family] } of pool) {
    if (seen.has(family)) continue;
    seen.add(family);
    round.push({ key: `lesson:${q.id}`, left, right, meaning, example, translation });
    if (round.length === PAIRS_PER_ROUND) break;
  }
  return round;
}

/** 강의마다 { right: 마지막에 맞힌 문제 수, tried: 풀어 본 문제 수, total } */
async function lessonProgress(userId, questions) {
  const rows = await reviewModel.boxes('question', userId);
  const boxes = new Map(rows.map((r) => [r.id, r.box]));
  const out = {};
  for (const q of questions) {
    if (q.section !== 'lesson') continue;
    const p = (out[q.tag] ??= { right: 0, tried: 0, total: 0 });
    p.total += 1;
    if (boxes.has(q.id)) p.tried += 1;
    if (boxes.get(q.id) > 0) p.right += 1;
  }
  return out;
}

/** 확인 문제를 끝낸 뒤 돌아갈 화면과 다음에 볼 강의 */
function lessonPlace(id) {
  const mix = MIXES.find((m) => m.id === id);
  if (mix) return { title: mix.title, href: '/learn', isMix: true };
  for (const [list, path] of [[LESSONS, '/learn/grammar'], [PHRASES, '/learn/phrases'], [SORTS, '/learn/sort'], [PAIRS, '/learn/pairs']]) {
    const i = list.findIndex((x) => x.id === id);
    if (i >= 0) {
      const link = (x) => x && { title: x.title, href: `${path}/${x.id}` };
      return { ...link(list[i]), item: list[i], number: i + 1, previous: link(list[i - 1]), next: link(list[i + 1]) };
    }
  }
  return null;
}

module.exports = {
  METHODS, GRAMMAR, LESSONS, PHRASES, SORTS, PAIRS, TYPES, CHUNKS, tagsOf, guideFor, blankOf, pairRound,
  lessonsForUnit, lessonQuestions, lessonProgress, lessonPlace, plain, pieces,
};
