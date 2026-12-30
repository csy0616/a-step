/** 모드별로 어떤 문제를 낼지 고른다. */
const reviewModel = require('../models/reviewModel');
const { shuffle, sample } = require('./questionService');
const { today } = require('./dateService');
const { tagsOf } = require('./lessonService');

const SENTENCES_PER_STAGE = 8;
const PASS_RATE = 0.8;

/** 몇 문제마다 유형이 바뀌어야 손이 멈추지 않는다. */
const MIX_BLOCKS = [
  ['meaning', 4], ['listen', 3], ['grammar', 2], ['term', 4],
  ['blank', 3], ['response', 2], ['order', 1], ['spell', 1],
];

const isQuestionType = (type) => ['grammar', 'response', 'talk'].includes(type);

const isGrammar = (q) => q.section === 'grammar' || q.section === 'part5';
/** 단원과 상관없이 문제 창고 전체에서 뽑는 연습. tag로 유형이나 나라를 고를 수 있다. */
const BANK_DRILLS = {
  grammar: { count: 20, pick: isGrammar },
  part2: { count: 20, pick: (q) => q.section === 'part2' },
  accent: { count: 15, pick: (q) => q.section === 'accent' },
  fork: { count: 30, pick: (q) => isGrammar(q) && q.tag !== '어휘' },
  steps: { count: 20, pick: (q) => q.section === 'accent' },
  where: { count: 15, pick: (q) => q.section === 'where' },
  linker: { count: 15, pick: (q) => q.section === 'linker' },
  lesson: { count: 20, pick: (q) => q.section === 'lesson' },
};
const TALKS_PER_ROUND = 3;

/** 최근에 푼 것을 빼고, 약한 것을 앞에 섞어 고른다. */
function choose(pool, n, { exclude, weak }) {
  let fresh = pool.filter((item) => !exclude.has(item.id));
  if (fresh.length < n) fresh = pool;
  const weakItems = sample(fresh.filter((item) => weak.has(item.id)), Math.ceil(n / 3));
  const chosen = new Set(weakItems.map((i) => i.id));
  const rest = sample(fresh.filter((item) => !chosen.has(item.id)), n - weakItems.length);
  return [...weakItems, ...rest];
}

function pickKeys(blocks, { words, questions, weakWords, weakQuestions, exclude }) {
  const used = { word: new Set(exclude), question: new Set(exclude) };
  const keys = [];
  for (const [type, n] of shuffle(blocks)) {
    const isQuestion = isQuestionType(type);
    const seen = isQuestion ? used.question : used.word;
    const pool = isQuestion ? questions.filter((q) => q.section === type)
      : type === 'order' ? words.filter((w) => w.example_en.split(' ').length <= 9) : words;
    for (const item of choose(pool, n, { exclude: seen, weak: isQuestion ? weakQuestions : weakWords })) {
      seen.add(item.id);
      keys.push(`${type}:${item.id}`);
    }
  }
  return keys;
}

const DRILL_BLOCKS = {
  mix: MIX_BLOCKS,
  ear: [['listen', 6], ['response', 5], ['spell', 3], ['order', 2]],
  sprint: [['meaning', 15], ['term', 15], ['meaning', 15], ['term', 15]],
  survival: [['meaning', 8], ['term', 8], ['blank', 8], ['meaning', 8], ['term', 8], ['blank', 8]],
};

async function bankKeys(mode, { userId, data, tag, accent, exclude = [] }) {
  const seen = new Set(exclude);
  if (mode === 'part3' || mode === 'part4') {
    const part = Number(mode.slice(4));
    const talks = data.passages.filter((p) => p.part === part && (!accent || p.accents?.includes(accent)));
    const isSeen = (p) => seen.has(data.byPassage.get(p.id)[0].id);
    const chosen = [...shuffle(talks.filter((p) => !isSeen(p))), ...shuffle(talks.filter(isSeen))].slice(0, TALKS_PER_ROUND);
    return chosen.flatMap((p) => data.byPassage.get(p.id)).map((q) => `${mode}:${q.id}`);
  }
  const { count, pick } = BANK_DRILLS[mode];
  const tags = mode === 'lesson' ? tagsOf(tag) : [tag];
  const pool = data.questions.filter((q) => pick(q) && (!tag || tags.includes(q.tag)));
  return shuffle(choose(pool, count, { exclude: seen, weak: await reviewModel.weakIds('question', userId) })).map((q) => `${q.section}:${q.id}`);
}

async function drillKeys(mode, { userId, data, maxUnit, exclude = [] }) {
  const [weakWords, weakQuestions] = await Promise.all([
    reviewModel.weakIds('word', userId), reviewModel.weakIds('question', userId),
  ]);
  return pickKeys(DRILL_BLOCKS[mode], {
    words: data.words.filter((w) => w.unit_no <= maxUnit),
    questions: data.questions.filter((q) => q.unit_no <= maxUnit),
    weakWords,
    weakQuestions,
    exclude,
  });
}

/** 복습할 때가 된 것을 오래된 순서로 고른다. 단어는 유형을 바꿔 가며 낸다. */
async function reviewKeys(userId, data, limit = 20) {
  const date = today();
  const [words, questions] = await Promise.all([
    reviewModel.due('word', userId, date, limit), reviewModel.due('question', userId, date, limit),
  ]);
  const types = ['meaning', 'term', 'blank', 'listen'];
  return [
    ...words.map((w) => ({ ...w, key: `${types[(w.box + w.id) % types.length]}:${w.id}` })),
    ...questions.map((q) => ({ ...q, key: `${data.questionById.get(q.id).section}:${q.id}` })),
  ].sort((a, b) => a.due_on.localeCompare(b.due_on) || a.box - b.box).slice(0, limit).map((r) => r.key);
}

/** 단계 시험 문제 */
function stageKeys(unit, stage, data) {
  const words = data.words.filter((w) => w.unit_no === unit);
  const questions = data.questions.filter((q) => q.unit_no === unit);
  if (stage === 'words1' || stage === 'words2') {
    const set = shuffle(words.filter((w) => w.set_no === (stage === 'words1' ? 1 : 2)));
    const types = ['meaning', 'listen', 'term', 'blank'];
    return set.map((w, i) => `${types[i % types.length]}:${w.id}`);
  }
  if (stage === 'grammar') return shuffle(questions.filter((q) => q.section === 'grammar')).map((q) => `grammar:${q.id}`);
  if (stage === 'listening') {
    return [
      ...shuffle(questions.filter((q) => q.section === 'response')),
      ...questions.filter((q) => q.section === 'talk'),
    ].map((q) => `${q.section}:${q.id}`);
  }
  if (stage === 'sentences') return sample(words, SENTENCES_PER_STAGE).map((w) => `order:${w.id}`);
  return null;
}

/**
 * 낸 문제와 다른 답안을 보내 점수를 만들 수 없도록, 시험을 시작할 때 세션에 적어 둔
 * 문제 목록을 기준으로 채점한다. 빠진 답은 틀린 것으로 센다.
 */
function alignAnswers(issuedKeys, answers) {
  const given = new Map(answers.map((a) => [a.key, a]));
  return issuedKeys.map((key) => ({ key, answer: null, ...given.get(key) }));
}

const passed = (score, total) => total > 0 && score / total >= PASS_RATE;

module.exports = { drillKeys, bankKeys, BANK_DRILLS, reviewKeys, stageKeys, alignAnswers, passed, pickKeys, DRILL_BLOCKS, PASS_RATE };
