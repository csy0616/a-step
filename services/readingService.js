/** 리딩 시간 훈련: 문제 묶음, 목표 시간, 느린 유형과 완주 예측 */
const readingModel = require('../models/readingModel');
const { sample } = require('./questionService');

/** 75분 100문제를 끝내려면 지켜야 하는 문제당 시간(초). 2분은 마킹 여유로 남긴다. */
const TARGETS = { 5: 20, 6: 30, 7: 60 };
const EXAM = { 5: 30, 6: 16, 7: 54 };
const EXAM_SECONDS = 75 * 60;
const MAX_MS = 10 * 60 * 1000;
const RECENT_LOGS = 400;
const ENOUGH = 8; // 이만큼 풀어야 내 속도로 본다. 미니 실전 한 번이면 모든 파트가 채워진다.
const GUESS_MS = 2000; // 이보다 빨리 고른 답은 찍은 것으로 보고 속도 계산에서 뺀다.

/** 앞에서부터 담아 합이 꼭 total이 되는 지문 묶음을 찾는다. 안 되면 null */
function fill(list, total, size) {
  const reach = new Map([[0, []]]);
  for (const p of list) {
    for (const [sum, chosen] of [...reach]) {
      const next = sum + size(p);
      if (next <= total && !reach.has(next)) reach.set(next, [...chosen, p]);
    }
  }
  return reach.get(total) ?? null;
}

/** 시험처럼 문제 수가 정확히 맞게 Part 7 지문을 고른다. 4할쯤은 이중, 삼중 지문으로 채우고 뒤에 둔다. */
function pickByCount(data, total, solved) {
  const size = (p) => data.byPassage.get(p.id).length;
  const isOld = (p) => solved.has(data.byPassage.get(p.id)[0].id);
  const list = sample(data.passages.filter((p) => p.part === 7), Infinity).sort((a, b) => Number(isOld(a)) - Number(isOld(b)));
  const multi = [];
  let count = 0;
  for (const p of list.filter((x) => x.docs.length > 1)) {
    if (count + size(p) <= total * 0.45) { multi.push(p); count += size(p); }
  }
  const single = fill(list.filter((x) => x.docs.length === 1), total - count, size) ?? [];
  return [...single, ...multi];
}

/** 묶음마다 파트별로 몇 문제(Part 5)나 몇 지문(6, 7)을 낼지 정한다. */
const SETS = {
  p5: { name: 'Part 5 실전', questions: 30 },
  p6: { name: 'Part 6 실전', part6: 4 },
  p7: { name: 'Part 7 지문 3개', part7: 3 },
  mini: { name: '미니 실전', questions: 15, part6: 2, part7: 3 },
  long: { name: '긴 실전', questions: 30, part6: 4, part7: 10 },
  half: { name: '하프 모의고사 RC', questions: 15, part6: 2, part7Questions: 27, seconds: 38 * 60, mock: 'rchalf' },
  full: { name: '실전 모의고사 RC', questions: 30, part6: 4, part7Questions: 54, seconds: EXAM_SECONDS, mock: 'rc' },
};

const partOf = (q) => (q.section === 'grammar' ? 5 : Number(q.section.slice(4)));
const isReading = (q) => ['grammar', 'part5', 'part6', 'part7'].includes(q.section);

function setKeys(name, data, solved = new Set()) {
  const set = SETS[name];
  // 최근에 푼 것은 뒤로 미룬다.
  const pick = (list, n, isOld) => [...sample(list.filter((x) => !isOld(x)), n), ...sample(list.filter(isOld), n)].slice(0, n);
  const single = data.questions.filter((q) => q.section === 'grammar' || q.section === 'part5');
  const questions = pick(single, set.questions ?? 0, (q) => solved.has(q.id));
  const passages = [6, 7].flatMap((part) => {
    const list = data.passages.filter((p) => p.part === part);
    const chosen = pick(list, set[`part${part}`] ?? 0, (p) => solved.has(data.byPassage.get(p.id)[0].id));
    // 시험처럼 이중 지문은 뒤에 둔다.
    return chosen.sort((a, b) => a.docs.length - b.docs.length);
  });
  if (set.part7Questions) passages.push(...pickByCount(data, set.part7Questions, solved));
  return [...questions, ...passages.flatMap((p) => data.byPassage.get(p.id))].map((q) => `${q.section}:${q.id}`);
}

const limitSeconds = (questions) => questions.reduce((sum, q) => sum + TARGETS[partOf(q)], 0);

async function saveLogs(userId, rows) {
  const valid = rows.filter((r) => Number.isFinite(r.ms) && r.ms >= GUESS_MS)
    .map((r) => [userId, r.id, r.part, r.correct, Math.round(Math.min(r.ms, MAX_MS))]);
  if (valid.length) await readingModel.saveLogs(valid);
}

/** 채점 결과에서 리딩 문제만 골라 시간 기록으로 바꾼다. */
const logRows = (graded) => graded.filter((g) => g.kind === 'question' && isReading(g.item))
  .map((g) => ({ id: g.id, part: partOf(g.item), correct: g.correct, ms: g.ms }));

function summarize(rows) {
  const n = rows.length;
  return {
    n,
    seconds: n ? rows.reduce((sum, r) => sum + r.ms, 0) / n / 1000 : null,
    accuracy: n ? rows.filter((r) => r.correct).length / n : null,
  };
}

/** 지금 속도로 앞에서부터 풀면 75분 안에 몇 번까지 가는지 */
function project(secondsByPart) {
  let left = EXAM_SECONDS;
  let done = 0;
  for (const part of [5, 6, 7]) {
    const each = secondsByPart[part] ?? TARGETS[part];
    const n = Math.min(EXAM[part], Math.floor(left / each));
    done += n;
    left -= n * each;
    if (n < EXAM[part]) break;
  }
  return { done, spare: Math.max(0, Math.round(left)) };
}

/** 느림은 목표의 1.3배를 넘긴 것으로 본다. */
const isSlow = (row) => row.ms > TARGETS[row.part] * 1300;

function analyze(rows) {
  const parts = [5, 6, 7].map((part) => ({ part, target: TARGETS[part], ...summarize(rows.filter((r) => r.part === part)) }));
  const groups = new Map();
  for (const r of rows) {
    const name = `${r.part}|${r.tag}`;
    groups.set(name, [...(groups.get(name) ?? []), r]);
  }
  const tags = [...groups].map(([name, list]) => {
    const [part, tag] = name.split('|');
    return { part: Number(part), tag, target: TARGETS[part], ...summarize(list) };
  }).filter((t) => t.n >= 3).sort((a, b) => b.seconds / b.target - a.seconds / a.target);

  const measured = Object.fromEntries(parts.filter((p) => p.n >= ENOUGH).map((p) => [p.part, p.seconds]));
  return {
    total: rows.length, parts, tags,
    projection: Object.keys(measured).length ? { ...project(measured), measured: Object.keys(measured).map(Number) } : null,
    kinds: {
      slowRight: rows.filter((r) => r.correct && isSlow(r)).length,
      slowWrong: rows.filter((r) => !r.correct && isSlow(r)).length,
      fastWrong: rows.filter((r) => !r.correct && !isSlow(r)).length,
      fastRight: rows.filter((r) => r.correct && !isSlow(r)).length,
    },
  };
}

const readingStats = async (userId) => analyze(await readingModel.logs(userId, RECENT_LOGS));

module.exports = { EXAM_SECONDS, SETS, TARGETS, setKeys, partOf, isReading, limitSeconds, saveLogs, logRows, readingStats, analyze, project };
