/** Part 5 글 한 줄(유형|문장|정답|오답|오답|오답|해설)을 문제 형식으로 바꾼다. */
const TAGS = {
  vocab: '어휘', word: '품사', tense: '동사', voice: '동사', agree: '동사', verbal: '준동사·분사', participle: '준동사·분사',
  pronoun: '대명사·관계사', relative: '대명사·관계사', noun: '대명사·관계사', prep: '전치사·접속사', connect: '전치사·접속사', pair: '전치사·접속사',
  compare: '비교·가정법', condition: '비교·가정법',
};

module.exports = (source) => source.trim().split('\n').map((line) => {
  const [type, prompt, answer, a, b, c, explanation] = line.split('|');
  return [TAGS[type], prompt, [answer, a, b, c], explanation, null, type];
});
