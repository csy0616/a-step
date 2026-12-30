/** Part 2 글 한 줄(질문|정답|오답|오답|질문 뜻|정답 뜻|해설)을 문제 형식으로 바꾼다. */
module.exports = (source) => source.trim().split('\n').map((line) => {
  const [prompt, answer, a, b, ko, answerKo, explanation] = line.split('|');
  return [prompt, [answer, a, b], `${ko} / ${answerKo}`, explanation];
});
