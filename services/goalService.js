/** 목표 점검: 고른 점수와 레벨에 필요한 시간과 감각을 지금 기록과 견준다. */
const userModel = require('../models/userModel');
const reviewModel = require('../models/reviewModel');
const recordModel = require('../models/recordModel');
const opicModel = require('../models/opicModel');
const { loadBank } = require('./questionService');
const { readingStats } = require('./readingService');
const { MASTERED_BOX } = require('./srsService');
const answers = require('./answerService');
const { FRAMES } = require('../db/content/answers');
const { TOEIC, HOURS, NOW_SCORES, SKILLS, OPIC, CHECKS } = require('../db/content/goals');

const SECTION_QUESTIONS = 100;
const EXAM = { 5: 30, 6: 16, 7: 54 };
const READING_SECONDS = 75 * 60 - 120; // 2분은 마킹 여유
const GUESS_RATE = 0.25;
const ENOUGH = 10; // 이만큼 풀어야 실력으로 본다
const ENOUGH_PACE = 8;
const ENOUGH_ANSWERS = 5;
const SECONDS_PER_QUESTION = 30; // 해설까지 읽는 시간을 넣은 어림값

const toeicOf = (score) => TOEIC.find((t) => t.score === score) ?? null;
const opicOf = (level) => OPIC.find((o) => o.level === level) ?? null;

/** 리딩에서 파트마다 쓸 시간. Part 7은 남은 시간을 풀 문제 수로 나눈다. */
function readingPlan({ correct: [, right], attempt, pace: [five, six] }) {
  const left = READING_SECONDS - EXAM[5] * five - EXAM[6] * six;
  const seven = attempt - EXAM[5] - EXAM[6];
  const guessed = (SECTION_QUESTIONS - attempt) * GUESS_RATE;
  return {
    attempt, guess: SECTION_QUESTIONS - attempt,
    accuracy: (right - guessed) / attempt,
    parts: [
      { part: 5, count: EXAM[5], seconds: five }, { part: 6, count: EXAM[6], seconds: six },
      { part: 7, count: seven, seconds: Math.floor(left / seven / 5) * 5 },
    ],
  };
}

/** 표에 없는 점수는 양옆 칸 사이를 비례로 나눈다. */
function studyHours(now, goal) {
  if (!NOW_SCORES.includes(now) || goal <= now) return null;
  const row = [[now, 0], ...HOURS.to.map((score, i) => [score, HOURS.from[now][i]]).filter(([score]) => score > now)];
  const after = row.findIndex(([score]) => score >= goal);
  const [[a, from], [b, to]] = [row[after - 1], row[after]];
  return Math.round((from + ((goal - a) / (b - a)) * (to - from)) / 5) * 5;
}

/** 공부 시간을 기간과 하루 목표에 견준다. */
function studyTime(user) {
  const hours = studyHours(user.toeic_now ?? null, user.toeic_goal);
  if (hours === null) return null;
  const planned = (user.daily_goal * SECONDS_PER_QUESTION) / 3600;
  return { hours, perDay: hours / user.plan_days, planned, daysAtPlan: Math.ceil(hours / planned) };
}

const state = (now, need, enough, isLowBetter = false) => (!enough ? 'unknown' : (isLowBetter ? now <= need : now >= need) ? 'ok' : 'short');

/** 문제를 어느 감각으로 셀지 정한다. 짝과 관용어는 유형이 없으므로 어휘로 본다. */
function skillOf(q) {
  const type = q.analysis?.type ?? (q.section === 'lesson' ? 'vocab' : null);
  return SKILLS.find((s) => s.sections?.includes(q.section) || (type && s.types?.includes(type)));
}

/** 감각마다 풀어 본 문제 수와 마지막에 맞힌 비율 */
async function skillRates(userId) {
  const { questionById } = await loadBank();
  const rows = await reviewModel.boxes('question', userId);
  const rates = new Map(SKILLS.map((s) => [s.id, { n: 0, right: 0 }]));
  for (const { id, box } of rows) {
    const q = questionById.get(id);
    const skill = q && skillOf(q);
    if (!skill) continue;
    const rate = rates.get(skill.id);
    rate.n += 1;
    if (box > 0) rate.right += 1;
  }
  return rates;
}

const percent = (value) => `${Math.round(value * 100)}%`;
/** 화면에 0.7999가 80%로 보이면서 모자란다고 나오지 않게 보이는 숫자로 견준다. */
const rounded = (value) => Math.round(value * 100) / 100;

async function toeicReport(user) {
  const goal = toeicOf(user.toeic_goal);
  if (!goal) return null;
  const plan = readingPlan(goal);
  const need = { listening: rounded(goal.correct[0] / SECTION_QUESTIONS), reading: rounded(plan.accuracy) };
  const [rates, stats, words, records] = await Promise.all([
    skillRates(user.id), readingStats(user.id),
    reviewModel.boxes('word', user.id), recordModel.games(user.id),
  ]);

  const skills = SKILLS.map((s) => {
    const { n, right } = rates.get(s.id);
    const now = n ? rounded(right / n) : 0;
    return {
      ...s, isFirst: goal.first.includes(s.id), need: percent(need[s.area]), now: n ? percent(now) : null,
      state: state(now, need[s.area], n >= ENOUGH), more: Math.max(0, ENOUGH - n), gap: need[s.area] - now,
    };
  });
  const known = words.filter((w) => w.box >= MASTERED_BOX).length;
  const speed = records.steps ?? 0;
  const extra = [
    { id: 'words', area: 'reading', name: '외운 단어', what: '간격을 두고 세 번 이어 맞힌 단어', href: '/drill/mix', need: `${goal.words}개`, now: `${known}개`, state: state(known, goal.words, words.length > 0), more: 0, gap: 1 - known / goal.words },
    { id: 'speed', area: 'listening', name: '빠른 말 알아듣기', what: '2배속 계단에서 알아들은 가장 빠른 속도', href: '/drill/steps', need: `${(goal.speed / 100).toFixed(1)}배속`, now: speed ? `${(speed / 100).toFixed(1)}배속` : null, state: state(speed, goal.speed, speed > 0), more: 0, gap: 1 - speed / goal.speed },
  ];
  const pace = plan.parts.map((p) => {
    const { n, seconds } = stats.parts.find((x) => x.part === p.part);
    const now = n ? Math.round(seconds) : null;
    return {
      id: `pace${p.part}`, area: 'time', name: `Part ${p.part} 속도`, what: `${p.count}문제를 ${Math.round((p.count * p.seconds) / 60)}분에`, href: `/reading/p${p.part}`,
      need: `${p.seconds}초`, now: n ? `${now}초` : null, state: state(now, p.seconds, n >= ENOUGH_PACE, true), more: Math.max(0, ENOUGH_PACE - n), gap: n ? now / p.seconds - 1 : 0,
    };
  });
  return { goal, plan, time: studyTime(user), items: [...pace, ...skills, ...extra] };
}

const checksOf = (user) => new Set((user.goal_checks ?? '').split(',').filter((id) => Object.hasOwn(CHECKS, id)));

async function opicReport(user) {
  const goal = opicOf(user.opic_goal);
  if (!goal) return null;
  const [average, spoken, logs, list] = await Promise.all([
    answers.progress(user.id),
    reviewModel.boxes('sentence', user.id),
    opicModel.answerLevels(user.id),
    opicModel.answerFrames(),
  ]);
  const said = spoken.filter((s) => s.box >= 1).length;
  const measured = average.count >= ENOUGH_ANSWERS;
  const more = Math.max(0, ENOUGH_ANSWERS - average.count);
  const row = (id, name, what, needText, value, text, target, low = false) => ({
    id, name, what, href: '/opic', need: needText, now: value === null ? null : text(value),
    state: state(value, target, measured && value !== null, low), more, gap: value === null ? 0 : low ? value / target - 1 : 1 - value / target,
  });
  const frameOf = new Map(list.map((q) => [q.id, q.frame]));
  const alone = new Set(logs.filter((l) => l.level === 3).map((l) => frameOf.get(l.question_id)));
  const tried = new Set(logs.map((l) => frameOf.get(l.question_id)));
  const seconds = (v) => `${Math.round(v)}초`;
  const first = (v) => `${(v / 1000).toFixed(1)}초`;
  const items = [
    row('length', '답변 길이', '한 질문에 끊기지 않고 말하는 시간', `${goal.seconds}초 이상`, average.seconds === null ? null : Math.round(average.seconds), seconds, goal.seconds),
    row('start', '첫마디', '질문을 듣고 말을 꺼낼 때까지', `${goal.firstMs / 1000}초 안에`, average.firstMs === null ? null : Math.round(average.firstMs / 100) * 100, first, goal.firstMs, true),
    row('linkers', '연결어', '한 답변에 쓴 서로 다른 연결어', `${goal.linkers}개 이상`, average.linkers === null ? null : Math.round(average.linkers * 10) / 10, (v) => `${v}개`, goal.linkers),
    { id: 'sentences', name: '바로 나오는 문장', what: '우리말만 보고 말한 빈출 문장', href: '/opic/sentences', need: `${goal.sentences}문장`, now: `${said}문장`, state: state(said, goal.sentences, spoken.length > 0), more: 0, gap: 1 - said / goal.sentences },
    ...FRAMES.filter((f) => goal.frames.includes(f.id)).map((f) => ({
      id: f.id, name: `${f.name} 답변`, what: '뼈대를 보지 않고 혼자 답하기', href: `/opic/answer/${f.id}`, need: '혼자 한 번', now: alone.has(f.id) ? '했음' : tried.has(f.id) ? '연습 중' : null,
      state: alone.has(f.id) ? 'ok' : tried.has(f.id) ? 'short' : 'unknown', more: 0, gap: 1,
    })),
  ];
  const checked = checksOf(user);
  return { goal, items, checks: goal.checks.map((id) => ({ id, text: CHECKS[id], isDone: checked.has(id) })) };
}

/** 모자란 것 가운데 이 점수에서 먼저 볼 것, 많이 모자란 것 순서로 고른다. 아직 재지 못한 것은 그다음이다. */
function nextSteps(report, n = 3) {
  if (!report) return [];
  const rank = (x) => (x.state === 'short' ? 0 : 2) + (x.isFirst ? 0 : 1);
  return report.items.filter((x) => x.state !== 'ok').sort((a, b) => rank(a) - rank(b) || b.gap - a.gap).slice(0, n);
}

async function goalReport(user) {
  const [toeic, opic] = await Promise.all([toeicReport(user), opicReport(user)]);
  const count = (report) => report && {
    done: report.items.filter((x) => x.state === 'ok').length + (report.checks ?? []).filter((c) => c.isDone).length,
    total: report.items.length + (report.checks ?? []).length,
  };
  return { toeic, opic, toeicCount: count(toeic), opicCount: count(opic), toeicNext: nextSteps(toeic), opicNext: nextSteps(opic, 2) };
}

/** 스스로 점검한 것을 켜고 끈다. */
async function setCheck(user, id, isDone) {
  if (!Object.hasOwn(CHECKS, id)) return false;
  const checked = checksOf(user);
  if (isDone) checked.add(id); else checked.delete(id);
  await userModel.saveGoalChecks(user.id, [...checked].join(','));
  return true;
}

module.exports = { TOEIC, OPIC, NOW_SCORES, readingPlan, studyHours, goalReport, setCheck, toeicOf, opicOf };
