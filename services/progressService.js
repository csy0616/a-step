/** 답안 기록: 복습 상자, 하루 통계, 게임 기록 */
const { transaction } = require('../db/connection');
const reviewModel = require('../models/reviewModel');
const recordModel = require('../models/recordModel');
const { buildPlan } = require('./planService');
const { nextState, MASTERED_BOX } = require('./srsService');
const { scoreAnswers, levelFor } = require('./scoringService');
const { today, addDays } = require('./dateService');
const { saveNotes } = require('./noteService');

async function saveReviews(run, userId, kind, graded, date) {
  if (!graded.length) return;
  // 한 묶음에 같은 단어가 여러 유형으로 나오면 하나라도 틀렸을 때 틀린 것으로 본다.
  const outcome = new Map();
  for (const g of graded) outcome.set(g.id, (outcome.get(g.id) ?? true) && g.correct);

  const current = await reviewModel.lock(run, kind, userId, [...outcome.keys()]);
  const changes = [];
  for (const [id, correct] of outcome) {
    const next = nextState(current.get(id) ?? null, correct, date);
    if (next) changes.push([userId, id, next.box, next.due_on, next.wrong_count]);
  }
  if (changes.length) await reviewModel.save(run, kind, changes);
}

/** 채점 결과를 저장하고 이번 점수와 오늘 누적을 돌려준다. notes가 false이면 오답 노트는 건드리지 않는다. */
async function recordAnswers(userId, graded, { startCombo = 0, date = today(), notes = true } = {}) {
  const score = scoreAnswers(graded, startCombo);
  if (!graded.length) return score;
  await transaction(async (run) => {
    for (const kind of reviewModel.KINDS) {
      await saveReviews(run, userId, kind, graded.filter((g) => g.kind === kind), date);
    }
    if (notes) await saveNotes(run, userId, graded, date);
    await recordModel.addToDay(run, userId, date, score);
  });
  return score;
}

/** 게임 기록을 남기고 새 기록인지 알려 준다. */
async function recordGame(userId, mode, score) {
  const previous = (await recordModel.games(userId))[mode];
  await recordModel.saveGame(userId, mode, score);
  // 짝맞추기는 걸린 시간이 기록이라 작을수록 좋다.
  const isRecord = previous === undefined || (mode === 'match' ? score < previous : score > previous);
  return { best: isRecord ? score : previous, isRecord };
}

const saveStage = (userId, unitNo, stage, score, total, isPassed, date = today()) =>
  recordModel.saveStage(userId, unitNo, stage, score, total, isPassed ? date : null);

/** 사용자의 기간과 통과 기록으로 오늘 할 단계를 정한다. */
const planFor = async (user) => buildPlan({
  planDays: user.plan_days, planStart: user.plan_start, results: await recordModel.stages(user.id), today: today(),
});

const answeredToday = (userId) => recordModel.answeredOn(userId, today());

async function summary(userId, date = today()) {
  const [days, reviews] = await Promise.all([recordModel.days(userId), reviewModel.counts(userId, date, MASTERED_BOX)]);
  const byDate = new Map(days.map((d) => [d.stat_date, d]));
  const now = byDate.get(date) ?? { answered: 0, correct: 0, xp: 0, best_combo: 0 };

  // 오늘 아직 안 풀었어도 어제까지 이어졌으면 연속 기록은 살아 있다.
  let streak = 0;
  let cursor = byDate.has(date) ? date : addDays(date, -1);
  while (byDate.has(cursor)) { streak += 1; cursor = addDays(cursor, -1); }

  const week = Array.from({ length: 7 }, (_, i) => {
    const d = addDays(date, i - 6);
    return { date: d, answered: byDate.get(d)?.answered ?? 0 };
  });
  return {
    today: now, streak, week, due: reviews.due, mastered: reviews.mastered,
    totalAnswered: days.reduce((sum, d) => sum + d.answered, 0),
    level: levelFor(days.reduce((sum, d) => sum + d.xp, 0)),
  };
}

/** 문제를 푼 뒤 화면에 보여 줄 점수와 오늘 기록 */
async function reward(userId, score) {
  const stats = await summary(userId);
  return { ...score, today: stats.today, level: stats.level, streak: stats.streak, due: stats.due };
}

module.exports = { recordAnswers, recordGame, saveStage, planFor, answeredToday, summary, reward };
