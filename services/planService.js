/**
 * 학습 계획. 전체 84단계(14개 단원 x 6단계)를 사용자가 정한 기간에 나눈다.
 * 하루 분량은 "남은 단계 / 남은 날"로 매일 다시 계산하므로 밀리면 자동으로 늘어난다.
 */
const { diffDays } = require('./dateService');

const UNIT_COUNT = 14;
const STAGES = [
  { id: 'words1', name: '단어 A' },
  { id: 'words2', name: '단어 B' },
  { id: 'grammar', name: '문법' },
  { id: 'listening', name: '리스닝' },
  { id: 'sentences', name: '문장' },
  { id: 'speaking', name: '말하기' },
];
const TOTAL_STAGES = UNIT_COUNT * STAGES.length;
const MIN_DAYS = 3;
const MAX_DAYS = 90;

function buildPlan({ planDays, planStart, results, today }) {
  const byKey = new Map(results.map((r) => [`${r.unit_no}:${r.stage}`, r]));
  const units = [];
  let unlocked = true;
  let next = null;
  let passedCount = 0;
  let passedToday = 0;

  for (let no = 1; no <= UNIT_COUNT; no += 1) {
    const stages = STAGES.map((s) => {
      const r = byKey.get(`${no}:${s.id}`);
      const passed = Boolean(r?.passed_on);
      if (passed) passedCount += 1;
      if (r?.passed_on === today) passedToday += 1;
      const stage = { ...s, unit: no, passed, tried: Boolean(r), score: r?.best_score, total: r?.total };
      if (!passed && !next) next = stage;
      return stage;
    });
    units.push({ no, unlocked, stages, done: stages.every((s) => s.passed) });
    unlocked = unlocked && units[no - 1].done;
  }

  const remaining = TOTAL_STAGES - passedCount;
  const dayNo = planStart ? diffDays(planStart, today) + 1 : 1;
  const daysLeft = Math.max(1, (planDays || UNIT_COUNT) - dayNo + 1);
  // 오늘 통과한 단계를 되돌려 계산해야 하루 중에 목표가 흔들리지 않는다.
  const quota = Math.ceil((remaining + passedToday) / daysLeft);

  return {
    units, next, passedCount, passedToday, remaining, quota, daysLeft, dayNo,
    totalStages: TOTAL_STAGES,
    overdue: Boolean(planDays) && dayNo > planDays && remaining > 0,
  };
}

/** 온보딩 화면에서 보여 줄 하루 분량 */
const stagesPerDay = (days) => Math.ceil(TOTAL_STAGES / days);

module.exports = { buildPlan, stagesPerDay, STAGES, UNIT_COUNT, TOTAL_STAGES, MIN_DAYS, MAX_DAYS };
