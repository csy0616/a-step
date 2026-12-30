/** 실전 모의고사. 토익 LC 묶음과 오픽 질문 순서를 만든다. */
const { sample } = require('./questionService');

/** Part 2 문제 수, Part 3 대화 수, Part 4 담화 수. Part 1(사진)은 없다. */
const LC = {
  full: { name: '실전 모의고사 LC', part2: 25, part3: 13, part4: 10, kind: 'lc' },
  half: { name: '하프 모의고사 LC', part2: 12, part3: 7, part4: 5, kind: 'lchalf' },
};

function lcKeys(size, data, solved = new Set()) {
  const set = LC[size];
  // 풀어 본 것은 뒤로 미룬다.
  const fresh = (list, n, isOld) => [...sample(list.filter((x) => !isOld(x)), n), ...sample(list.filter(isOld), n)].slice(0, n);
  const responses = data.questions.filter((q) => q.section === 'part2' || q.section === 'response');
  const groups = (part, n) => fresh(data.passages.filter((p) => p.part === part), n, (p) => solved.has(data.byPassage.get(p.id)[0].id))
    .flatMap((p) => data.byPassage.get(p.id));
  return [...fresh(responses, set.part2, (q) => solved.has(q.id)), ...groups(3, set.part3), ...groups(4, set.part4)]
    .map((q) => `${q.section}:${q.id}`);
}

const INTRO = {
  kind: '자기소개', question_en: "Let's start the interview now. Tell me a little bit about yourself.",
  question_ko: '인터뷰를 시작합니다. 자기소개를 해 주세요.', sample_en: null, tip: '이름, 하는 일, 사는 곳, 요즘 즐기는 것을 한두 문장씩.',
};

/**
 * 실제 오픽처럼 자기소개, 주제 두 묶음(묘사, 습관, 경험), 롤플레이, 비교와 의견 순서로 낸다.
 * short이면 연습용 세 문제(한 주제의 묘사, 습관, 경험)만 낸다.
 */
function opicSet({ prompts, answerQuestions }, short = false) {
  const units = sample([...new Set(prompts.map((p) => p.unit_no))], 2);
  const ofUnit = (unit) => prompts.filter((p) => p.unit_no === unit).sort((a, b) => a.id - b.id);
  if (short) return ofUnit(units[0]);
  const frame = (id, n) => sample(answerQuestions.filter((q) => q.frame === id), n);
  const named = (kind, list) => list.map((q) => ({ ...q, kind }));
  return [
    INTRO,
    ...ofUnit(units[0]),
    ...ofUnit(units[1]),
    ...named('롤플레이: 질문하기', frame('ask', 1)),
    ...named('롤플레이: 문제 해결', frame('solve', 1)),
    ...named('롤플레이: 비슷한 경험', frame('story', 1)),
    ...named('비교', frame('compare', 1)),
    ...named('의견', frame('opinion', 1)),
  ];
}

module.exports = { LC, lcKeys, opicSet };
