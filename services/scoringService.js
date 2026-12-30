/** 점수, 콤보, 레벨 규칙 */
const BASE_POINTS = 10;
const GOLDEN_BONUS = 50;

const LEVELS = [
  { xp: 0, name: '초보 목동' },
  { xp: 1000, name: '견습 목동' },
  { xp: 4000, name: '목동' },
  { xp: 12000, name: '숙련 목동' },
  { xp: 30000, name: '양치기 대장' },
  { xp: 70000, name: '목장주' },
  { xp: 150000, name: '전설의 양치기' },
];

function multiplier(combo) {
  if (combo >= 20) return 4;
  if (combo >= 10) return 3;
  if (combo >= 5) return 2;
  return 1;
}

/** 문제 키로 황금 문제를 정한다. 같은 문제는 항상 같은 결과가 나와 서버에서 다시 계산할 수 있다. */
function isGolden(key) {
  let h = 7;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) % 100003;
  return h % 13 === 0;
}

/** @param startCombo 앞 묶음에서 이어진 콤보 */
function scoreAnswers(graded, startCombo = 0) {
  let combo = startCombo;
  let bestCombo = 0;
  let points = 0;
  let correct = 0;
  for (const g of graded) {
    if (g.reset) combo = 0;
    if (!g.correct) { combo = 0; continue; }
    combo += 1;
    correct += 1;
    bestCombo = Math.max(bestCombo, combo);
    points += BASE_POINTS * multiplier(combo) + (isGolden(g.key) ? GOLDEN_BONUS : 0);
  }
  return { points, correct, bestCombo, endCombo: combo, answered: graded.length };
}

const LADDER = { start: 100, step: 10, max: 200 };

/** 2배속 계단: 맞히면 0.1배속 빨라지고 틀리면 느려진다. 맞힌 것 중 가장 빠른 속도가 기록이다. */
function topSpeed(graded) {
  let speed = LADDER.start;
  let best = 0;
  for (const g of graded) {
    if (g.correct) best = Math.max(best, speed);
    speed = Math.min(LADDER.max, Math.max(LADDER.start, speed + (g.correct ? LADDER.step : -LADDER.step)));
  }
  return best;
}

function levelFor(xp) {
  let index = 0;
  while (index + 1 < LEVELS.length && xp >= LEVELS[index + 1].xp) index += 1;
  const current = LEVELS[index];
  const next = LEVELS[index + 1] || null;
  return {
    number: index + 1,
    name: current.name,
    xp,
    nextName: next?.name ?? null,
    toNext: next ? next.xp - xp : 0,
    percent: next ? Math.floor(((xp - current.xp) / (next.xp - current.xp)) * 100) : 100,
  };
}

module.exports = { scoreAnswers, topSpeed, multiplier, isGolden, levelFor, LEVELS, GOLDEN_BONUS };
