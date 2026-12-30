/** 오픽 답변을 되돌아본다. 화면은 말하는 동안, 서버는 저장할 때 같은 규칙을 쓴다. */
export const LINKERS = {
  '순서': ['first of all', 'the first thing', 'after that', 'before that', 'at first', 'in the end', 'since then', 'back then', 'at that time', 'when i was', 'all of a sudden', 'suddenly', 'eventually', 'finally', 'while i', 'once i', 'these days', 'in the past', 'last week', 'last year'],
  '이유와 결과': ['because', 'that is why', "that's why", 'as a result', 'that way', 'thanks to', 'so i', 'so we', 'since i'],
  '반전': ['however', 'on the other hand', 'having said that', 'although', 'even though', 'though', 'still', 'instead', 'unfortunately', 'compared to'],
  '덧붙이기와 예': ['on top of that', 'in addition', 'also', 'in fact', 'especially', 'for example', 'for instance', 'such as', 'to make matters worse'],
  '태도 부사': ['actually', 'honestly', 'to be honest', 'basically', 'luckily', 'fortunately', 'personally', 'definitely', 'probably', 'usually', 'in my opinion', 'hopefully', 'overall', 'looking back'],
  '대안과 부탁': ['if that does not work', "if that doesn't work", 'otherwise', 'alternatively', 'how about', 'what if', 'i was wondering', 'would it be possible', 'could you', 'by the way', 'one last thing'],
};
const IRREGULAR = new Set(('was were had did went came got saw said told took made knew thought found gave left felt kept met began bought brought ate drank '
  + 'ran sat stood lost paid slept spent taught understood wrote won broke chose drove fell flew forgot grew heard held rode sang spoke swam threw woke wore built sent caught').split(' '));
const NOT_PAST = new Set(['need', 'bed', 'red', 'seed', 'feed', 'speed', 'indeed', 'hundred', 'interested', 'excited', 'tired', 'crowded', 'used', 'bored', 'worried', 'located']);

const clean = (text) => ` ${String(text).toLowerCase().replace(/[‘’]/g, "'").replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim()} `;

/** 쓴 연결어를 쓰임별로 모은다. 긴 표현을 먼저 찾고 지워 "though"가 "even though"와 두 번 세이지 않게 한다. */
export function findLinkers(text) {
  let rest = clean(text);
  const found = [];
  const all = Object.entries(LINKERS).flatMap(([use, list]) => list.map((phrase) => ({ use, phrase })))
    .sort((a, b) => b.phrase.length - a.phrase.length);
  for (const { use, phrase } of all) {
    const pieces = rest.split(` ${phrase} `);
    if (pieces.length > 1) {
      found.push({ use, phrase, count: pieces.length - 1 });
      rest = pieces.join(' | ');
    }
  }
  return found;
}

export function review(text, seconds) {
  const words = clean(text).trim().split(' ').filter(Boolean);
  const linkers = findLinkers(text);
  const past = words.filter((w) => IRREGULAR.has(w) || (/[a-z]{2,}ed$/.test(w) && !NOT_PAST.has(w))).length;
  return {
    words: words.length,
    speed: seconds > 0 ? Math.round((words.length / seconds) * 60) : 0,
    linkers,
    kinds: new Set(linkers.map((l) => l.use)).size,
    past,
    ands: words.filter((w) => w === 'and').length,
  };
}
