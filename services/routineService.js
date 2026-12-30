/**
 * 아침 루틴. 단어 시험, 문장 학습, 리스닝, 리딩 네 칸을 날마다 자동으로 짠다.
 *
 * 무엇이 나올지는 날짜와 사용자로만 정해진다. 그래서 미리 본 문장이 시험에 그대로 나오고,
 * 창고를 한 바퀴 다 돌기 전에는 같은 문제가 다시 나오지 않는다.
 */
const studyLogModel = require('../models/studyLogModel');
const reviewModel = require('../models/reviewModel');
const { today, addDays, diffDays } = require('./dateService');

const STEPS = [
  { id: 'words', name: '아침 단어 시험', what: '오늘의 단어 10개를 뜻 고르기와 듣기로, 밀린 복습 단어까지', minutes: 3 },
  { id: 'sentences', name: '문장 학습', what: '오늘 단어가 든 문장을 듣고, 만들고, 빈칸 채우기', minutes: 5 },
  { id: 'listen', name: '귀 열기', what: '질문 듣고 답하기 8개와 대화나 담화 하나', minutes: 6 },
  { id: 'read', name: '눈 풀기', what: 'Part 5 8문제와 지문 하나', minutes: 7 },
];
const START = '2026-01-01';
const WORDS_PER_DAY = 10;
const HISTORY = 400;

/** 문자열에서 만든 고정 난수. 같은 씨앗이면 같은 순서가 나온다. */
function seeded(list, seed) {
  let x = [...String(seed)].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
  const next = () => {
    x ^= x << 13; x >>>= 0;
    x ^= x >>> 17;
    x ^= x << 5; x >>>= 0;
    return x / 4294967296;
  };
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(next() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** 순서를 한 번 섞어 두고 날마다 다음 n개를 가져온다. */
function turn(list, n, day, seed) {
  if (!list.length) return [];
  const order = seeded(list, seed);
  return Array.from({ length: Math.min(n, order.length) }, (_, i) => order[(day * n + i) % order.length]);
}

const dayNo = (date) => Math.max(0, diffDays(START, date));

/** 오늘의 단어. 단원 순서대로 하루 10개씩 나아간다. */
function todayWords(data, date) {
  const from = (dayNo(date) * WORDS_PER_DAY) % data.words.length;
  return data.words.slice(from, from + WORDS_PER_DAY);
}

const keysOf = (type, list) => list.map((item) => `${type}:${item.id}`);
const questionKeys = (list) => list.map((q) => `${q.section}:${q.id}`);

async function stepKeys(step, { userId, data, date = today() }) {
  const words = todayWords(data, date);
  const day = dayNo(date);
  const seed = `${userId}:${step}`;
  const pool = (test) => data.questions.filter(test);
  const passageTurn = (part) => turn(data.passages.filter((p) => p.part === part), 1, Math.floor(day / 2), `${seed}:${part}`)
    .flatMap((p) => data.byPassage.get(p.id));

  if (step === 'words') {
    const due = await reviewModel.due('word', userId, date, 20);
    const own = new Set(words.map((w) => w.id));
    const old = due.filter((r) => !own.has(r.id) && data.wordById.has(r.id)).slice(0, 5);
    return [...keysOf('meaning', words.slice(0, 5)), ...keysOf('listen', words.slice(5)), ...keysOf('term', old)];
  }
  if (step === 'sentences') {
    const short = words.filter((w) => w.example_en.split(' ').length <= 9).slice(0, 4);
    const rest = words.filter((w) => !short.includes(w)).slice(0, 6);
    return [...keysOf('order', short), ...keysOf('blank', rest)];
  }
  if (step === 'listen') {
    const part = day % 2 ? 4 : 3;
    return questionKeys([...turn(pool((q) => q.section === 'part2' || q.section === 'response'), 8, day, seed), ...passageTurn(part)]);
  }
  if (step === 'read') {
    const part = day % 2 ? 7 : 6;
    return questionKeys([...turn(pool((q) => q.section === 'part5' || q.section === 'grammar'), 8, day, seed), ...passageTurn(part)]);
  }
  return null;
}

/**
 * 연속 일수는 한 칸이라도 한 날을 센다. 바쁜 날에도 단어 시험 하나면 이어진다.
 * 네 칸을 다 한 날은 황금 양이 된다. 오늘을 아직 안 했어도 어제까지의 연속은 살아 있다.
 */
function streakOf(counts, date) {
  let at = counts.has(date) ? date : addDays(date, -1);
  let n = 0;
  while (counts.has(at)) { n += 1; at = addDays(at, -1); }
  return n;
}

async function status(userId, date = today()) {
  const rows = await studyLogModel.routineSince(userId, addDays(date, -HISTORY));
  const counts = new Map();
  for (const r of rows) counts.set(r.day, (counts.get(r.day) ?? 0) + 1);
  const done = new Map(rows.filter((r) => r.day === date).map((r) => [r.step, r]));
  const steps = STEPS.map((s) => ({ ...s, done: done.get(s.id) ?? null }));
  return {
    steps,
    finished: steps.every((s) => s.done),
    next: steps.find((s) => !s.done) ?? null,
    streak: streakOf(counts, date),
    golden: [...counts.values()].filter((n) => n >= STEPS.length).length,
    days: Array.from({ length: 14 }, (_, i) => addDays(date, i - 13)).map((d) => ({ date: d, count: counts.get(d) ?? 0 })),
  };
}

module.exports = { STEPS, stepKeys, status, todayWords, streakOf, seeded, turn };
