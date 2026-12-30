const test = require('node:test');
const assert = require('node:assert/strict');
const { nextState } = require('../services/srsService');
const { buildPlan, STAGES } = require('../services/planService');
const { scoreAnswers, isGolden, levelFor } = require('../services/scoringService');
const { pickDistractors } = require('../services/questionService');
const { alignAnswers, passed } = require('../services/drillService');
const { today } = require('../services/dateService');

const DAY = '2026-12-27';

test('복습: 맞히면 간격이 늘고 틀리면 오늘 다시 나온다', () => {
  const first = nextState(null, true, DAY);
  assert.deepEqual(first, { box: 1, due_on: '2026-12-28', wrong_count: 0 });
  const second = nextState(first, true, '2026-12-28');
  assert.deepEqual(second, { box: 2, due_on: '2026-12-30', wrong_count: 0 });
  assert.deepEqual(nextState(second, false, '2026-12-29'), { box: 0, due_on: '2026-12-29', wrong_count: 1 });
});

test('복습: 복습일 전에 여러 번 맞혀도 상자가 오르지 않는다', () => {
  assert.equal(nextState({ box: 1, due_on: '2026-12-28', wrong_count: 0 }, true, DAY), null);
});

const result = (unit_no, stage, passed_on) => ({ unit_no, stage, passed_on, best_score: 20, total: 20 });

test('계획: 정한 기간에 84단계를 나눈다', () => {
  const plan = buildPlan({ planDays: 14, planStart: DAY, results: [], today: DAY });
  assert.equal(plan.quota, 6);
  assert.equal(plan.next.id, 'words1');
  assert.deepEqual(plan.units.map((u) => u.unlocked).filter(Boolean).length, 1);
});

test('계획: 하루를 쉬면 남은 날의 분량이 늘어난다', () => {
  const plan = buildPlan({ planDays: 7, planStart: '2026-12-25', results: [], today: DAY });
  assert.equal(plan.daysLeft, 5);
  assert.equal(plan.quota, 17);
});

test('계획: 오늘 단계를 통과해도 오늘 목표 자체는 줄지 않는다', () => {
  const results = STAGES.slice(0, 3).map((s) => result(1, s.id, DAY));
  const plan = buildPlan({ planDays: 14, planStart: DAY, results, today: DAY });
  assert.equal(plan.quota, 6);
  assert.equal(plan.passedToday, 3);
});

test('계획: 단원을 모두 통과해야 다음 단원이 열린다', () => {
  const some = STAGES.slice(0, 5).map((s) => result(1, s.id, DAY));
  assert.equal(buildPlan({ planDays: 14, planStart: DAY, results: some, today: DAY }).units[1].unlocked, false);
  const every = STAGES.map((s) => result(1, s.id, DAY));
  assert.equal(buildPlan({ planDays: 14, planStart: DAY, results: every, today: DAY }).units[1].unlocked, true);
});

test('점수: 5콤보부터 2배이고, 틀리거나 자리를 비우면 끊긴다', () => {
  const plain = [];
  for (let i = 100; plain.length < 6; i += 1) if (!isGolden(`meaning:${i}`)) plain.push({ key: `meaning:${i}`, correct: true });
  assert.equal(scoreAnswers(plain).points, 80);
  assert.equal(scoreAnswers(plain, 10).points, 180);
  const broken = plain.map((g, i) => ({ ...g, reset: i === 3 }));
  assert.equal(scoreAnswers(broken).bestCombo, 3);
  const wrong = plain.map((g, i) => ({ ...g, correct: i !== 5 }));
  assert.deepEqual({ ...scoreAnswers(wrong) }, { points: 60, correct: 5, bestCombo: 5, endCombo: 0, answered: 6 });
});

test('레벨: 경계 점수에서 올라간다', () => {
  assert.equal(levelFor(999).number, 1);
  assert.equal(levelFor(1000).number, 2);
  assert.equal(levelFor(10 ** 7).percent, 100);
});

test('보기: 뜻이 겹치는 단어는 오답으로 나오지 않는다', () => {
  const w = (id, term, meaning) => ({ id, term, meaning, pos: 'n' });
  const list = [w(1, 'luggage', '짐, 수하물'), w(2, 'baggage', '수하물'), w(3, 'fare', '(교통) 요금'), w(4, 'gate', '문'), w(5, 'visa', '비자')];
  for (let i = 0; i < 30; i += 1) {
    assert.deepEqual(pickDistractors(list[0], list).map((x) => x.id).sort(), [3, 4, 5]);
  }
});

test('시험: 빠진 답은 틀린 것으로 세고, 낸 적 없는 문제는 무시한다', () => {
  const aligned = alignAnswers(['a:1', 'a:2'], [{ key: 'a:2', answer: 'x' }, { key: 'b:9', answer: 'y' }]);
  assert.deepEqual(aligned, [{ key: 'a:1', answer: null }, { key: 'a:2', answer: 'x' }]);
  assert.equal(passed(16, 20), true);
  assert.equal(passed(15, 20), false);
  assert.equal(passed(0, 0), false);
});

test('날짜: 한국 시간 자정에 하루가 바뀐다', () => {
  assert.equal(today(new Date('2026-12-26T14:59:59Z')), '2026-12-26');
  assert.equal(today(new Date('2026-12-26T15:00:00Z')), '2026-12-27');
});

test('말 맞춰 보기: 줄임말, 숫자, 군말을 견디고 빠진 단어를 찾는다', async () => {
  const { align } = await import('../public/js/align.mjs');
  assert.equal(align('It is a ten-minute walk from my house.', "um it's a 10 minute walk from my house").ratio, 1);
  assert.deepEqual(align('I cannot start my day.', "I can't start day").hit, [true, true, true, false, true]);
  assert.equal(align('We get along really well.', '').ratio, 0);
  assert.equal(align('We get along really well.', 'well really along get we').hit.filter(Boolean).length, 1);
});

test('답변 되돌아보기: 겹치는 연결어를 두 번 세지 않는다', async () => {
  const { review } = await import('../public/js/answer.mjs');
  const r = review('Even though it was late, I went out. After that, I called my friend and he came.', 30);
  assert.deepEqual(r.linkers.map((l) => l.phrase).sort(), ['after that', 'even though']);
  assert.deepEqual([r.past, r.speed], [4, 34]);
});

test('리딩 예측: 목표 속도면 100문제, 느리면 앞에서부터 멈춘 곳까지', () => {
  const { project, analyze } = require('../services/readingService');
  assert.equal(project({}).done, 100);
  assert.equal(project({ 5: 40, 6: 60, 7: 90 }).done, 30 + 16 + 26);
  const rows = Array.from({ length: 10 }, (_, i) => ({ part: 5, tag: '품사', correct: i < 5, ms: i % 2 ? 50000 : 10000 }));
  const a = analyze(rows);
  assert.equal(a.projection.measured.length, 1);
  assert.deepEqual([a.tags[0].seconds, a.tags[0].accuracy], [30, 0.5]);
  assert.equal(a.kinds.slowRight + a.kinds.slowWrong + a.kinds.fastWrong + a.kinds.fastRight, 10);
  assert.equal(analyze([]).projection, null);
});

test('2배속 계단: 맞힌 것 중 가장 빠른 속도가 기록이다', () => {
  const { topSpeed } = require('../services/scoringService');
  const run = (s) => topSpeed([...s].map((c) => ({ correct: c === 'o' })));
  assert.deepEqual([run('ooo'), run('oox'), run('x'), run('ooooooooooooo')], [120, 110, 0, 200]);
});
