/** 오픽 답변 만들기: 답변 기록과 평균 */
const opicModel = require('../models/opicModel');

const reviewer = import('../public/js/answer.mjs');

/** 받아쓴 글은 세기만 하고 남기지 않는다. 직전 답변과 비교해 무엇이 늘었는지 돌려준다. */
async function save(userId, questionId, { level, seconds, firstMs, transcript }) {
  if (!await opicModel.answerQuestion(questionId)) return null;
  const { review } = await reviewer;
  const result = transcript ? review(transcript, seconds) : null;
  const previous = await opicModel.lastAnswer(userId, questionId);
  await opicModel.saveAnswer(userId, questionId, {
    level, seconds, firstMs, words: result?.words ?? null, linkers: result ? Math.min(result.linkers.length, 255) : null,
  });
  return { review: result, previous };
}

/** 최근 20번의 평균 */
async function progress(userId) {
  const rows = await opicModel.recentAnswers(userId);
  const average = (name) => {
    const values = rows.map((r) => r[name]).filter((v) => v !== null);
    return values.length ? values.reduce((a, b) => a + b, 0) / values.length : null;
  };
  return { count: rows.length, seconds: average('seconds'), firstMs: average('first_ms'), linkers: average('linkers') };
}

module.exports = { save, progress };
