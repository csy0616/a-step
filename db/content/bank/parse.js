/**
 * 지문 묶음 글을 읽는다.
 *   @ 종류|제목|우리말 요약       묶음 시작
 *   @@ 종류                       같은 묶음의 두 번째 지문
 *   ? 유형|질문|정답|오답|오답|오답|해설
 *   그 밖의 줄은 지문 본문
 */
module.exports = function parse(source) {
  const sets = [];
  for (const line of source.trim().split('\n')) {
    const set = sets.at(-1);
    if (line.startsWith('@@ ')) set.docs.push({ kind: line.slice(3), lines: [] });
    else if (line.startsWith('@ ')) {
      const [kind, title, ko] = line.slice(2).split('|');
      sets.push({ kind, title, ko, docs: [{ kind, lines: [] }], questions: [] });
    } else if (line.startsWith('? ')) set.questions.push(line.slice(2).split('|'));
    else set.docs.at(-1).lines.push(line);
  }
  return sets.map(({ docs, ...set }) => ({ ...set, docs: docs.map(({ kind, lines }) => ({ kind, text: lines.join('\n').trim() })) }));
};
