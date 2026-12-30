/**
 * 간격 반복(라이트너 상자 방식).
 * 맞히면 다음 상자로 올라가 복습 간격이 늘고, 틀리면 0번 상자로 돌아가 오늘 다시 나온다.
 */
const { addDays } = require('./dateService');

const INTERVALS = [0, 1, 2, 4, 7, 14, 30];
const MAX_BOX = INTERVALS.length - 1;
/** 이 상자부터는 "외운 단어"로 센다. */
const MASTERED_BOX = 3;

/**
 * @param {{box:number, due_on:string, wrong_count:number}|null} state 처음 푼 문제면 null
 * @returns 바뀐 상태. 바꿀 것이 없으면 null
 */
function nextState(state, correct, today) {
  if (!correct) return { box: 0, due_on: today, wrong_count: (state?.wrong_count ?? 0) + 1 };
  if (!state) return { box: 1, due_on: addDays(today, INTERVALS[1]), wrong_count: 0 };
  // 같은 날 몰아서 맞혀도 상자가 여러 번 오르지 않게 한다.
  if (state.due_on > today) return null;
  const box = Math.min(state.box + 1, MAX_BOX);
  return { box, due_on: addDays(today, INTERVALS[box]), wrong_count: state.wrong_count };
}

module.exports = { nextState, INTERVALS, MASTERED_BOX };
