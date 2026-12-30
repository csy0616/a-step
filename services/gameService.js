/** 게임 센터. 게임마다 문제 창고를 정해진 순서로 섞고 앞에서부터 잘라 단계를 만든다. */
const data = require('../db/content/games');

/** 같은 글자는 언제나 같은 순서가 되는 난수 */
function seeded(seed) {
  let n = [...seed].reduce((sum, c) => (Math.imul(sum, 31) + c.charCodeAt(0)) >>> 0, 7);
  return () => {
    n = (n + 0x6d2b79f5) >>> 0;
    let t = Math.imul(n ^ (n >>> 15), 1 | n);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled(list, random = Math.random) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** 정답 하나와 겹치지 않는 오답 셋을 섞는다. */
function choicesFor(answer, pool) {
  const wrong = new Set();
  const rest = [...new Set(pool)].filter((v) => v !== answer);
  while (wrong.size < 3 && wrong.size < rest.length) wrong.add(rest[Math.floor(Math.random() * rest.length)]);
  return shuffled([answer, ...wrong]);
}

/** 뜻의 일부라도 겹치면 둘 다 정답이 될 수 있어 오답에서 뺀다. */
const parts = (meaning) => meaning.split(',').map((s) => s.trim());
const apart = (a, b) => !parts(a).some((p) => parts(b).includes(p));
const meanings = data.words.map(([, m]) => m);
const terms = data.words.map(([t]) => t);

function meaningChoices(meaning) {
  const wrong = [];
  while (wrong.length < 3) {
    const m = meanings[Math.floor(Math.random() * meanings.length)];
    if (apart(meaning, m) && wrong.every((w) => apart(w, m))) wrong.push(m);
  }
  return shuffled([meaning, ...wrong]);
}

/** 뜻이 겹치지 않는 영어 낱말 셋을 오답으로 쓴다. */
function termChoices(term, meaning) {
  const wrong = new Set();
  while (wrong.size < 3) {
    const [t, m] = data.words[Math.floor(Math.random() * data.words.length)];
    if (t !== term && apart(meaning, m)) wrong.add(t);
  }
  return shuffled([term, ...wrong]);
}

const FORMS = ['명사', '동사', '형용사', '부사'];
const familyItems = data.families.flatMap((row) => FORMS.map((form, i) => {
  const answer = row[i];
  const all = [...new Set(row.slice(0, 4).filter((w) => w !== '-'))];
  // 모양이 두 품사에 걸치면 보기만으로 가릴 수 없어 뺀다.
  if (answer === '-' || row.slice(0, 4).filter((w) => w === answer).length > 1 || all.length < 3) return null;
  return { prompt: `‘${row[4]}’의 ${form}형은?`, answer, choices: all, note: row.slice(0, 4).map((w, k) => `${FORMS[k]} ${w}`).filter((s) => !s.endsWith(' -')).join(', ') };
}).filter(Boolean));

const verbs = [...new Set(data.collocations.map(([v]) => v))];
const preps = ['in', 'for', 'with', 'of', 'to', 'on', 'from', 'about', 'at', 'over'];

/** 바꿔 말해도 되는 동사가 여럿이면 함께 보기에 넣지 않는다. */
const SIMILAR_VERBS = [['make', 'do'], ['take', 'make'], ['give', 'deliver', 'make', 'hold', 'host', 'organize', 'conduct', 'attend', 'run', 'set up'], ['submit', 'file', 'draft', 'issue', 'sign', 'review'], ['pay', 'keep', 'gain', 'obtain', 'earn', 'seek', 'accept'], ['meet', 'reach', 'follow', 'honor'], ['raise', 'boost', 'expand', 'draw', 'pose'], ['reduce', 'cut'], ['confirm', 'cancel', 'book', 'reschedule', 'postpone', 'extend'], ['fill', 'fill out'], ['process', 'handle', 'address', 'resolve']];
const verbChoices = (verb) => {
  const near = new Set(SIMILAR_VERBS.filter((g) => g.includes(verb)).flat());
  return shuffled([verb, ...shuffled(verbs.filter((v) => v !== verb && !near.has(v))).slice(0, 3)]);
};

const word = ([term, meaning]) => ({ term, meaning });
/** 키보드로 바로 칠 수 있는 낱말만 철자 게임에 낸다. */
const typable = data.words.filter(([t]) => /^[a-z]+$/i.test(t));

/** pool은 단계로 자를 원본, item은 원본 하나를 화면에 보낼 문제로 바꾼다. */
const GAMES = [
  { id: 'meaning', name: '뜻 번개', about: '영어를 보고 뜻을 6초 안에', group: '단어', kind: 'choice', size: 10, seconds: 6, pool: data.words,
    item: (w) => ({ prompt: w[0], en: true, say: w[0], answer: w[1], choices: meaningChoices(w[1]), note: `${w[0]}: ${w[1]}` }) },
  { id: 'reverse', name: '거꾸로 번개', about: '뜻을 보고 영어 고르기', group: '단어', kind: 'choice', size: 10, seconds: 7, pool: data.words,
    item: (w) => ({ prompt: w[1], answer: w[0], choices: termChoices(w[0], w[1]), note: `${w[0]}: ${w[1]}` }) },
  { id: 'spell', name: '철자 조립', about: '흩어진 글자를 순서대로 눌러 단어 만들기', group: '단어', kind: 'spell', size: 8, pool: typable.filter(([t]) => t.length >= 4 && t.length <= 11),
    item: (w) => ({ prompt: w[1], answer: w[0], note: `${w[0]}: ${w[1]}` }) },
  { id: 'typing', name: '타자 사냥', about: '첫 글자 힌트를 보고 직접 치기', group: '단어', kind: 'type', size: 8, pool: typable,
    item: (w) => ({ prompt: w[1], hint: `${w[0][0]}로 시작하는 ${w[0].length}글자`, answer: w[0], note: `${w[0]}: ${w[1]}` }) },
  { id: 'memory', name: '카드 뒤집기', about: '영어와 뜻 카드 여섯 쌍 찾기', group: '단어', kind: 'memory', size: 6, pool: data.words,
    item: (w) => word(w) },
  { id: 'rain', name: '단어 비', about: '떨어지는 단어가 땅에 닿기 전에 뜻 맞히기', group: '단어', kind: 'rain', size: 12, pool: data.words,
    item: (w) => ({ prompt: w[0], en: true, answer: w[1], choices: meaningChoices(w[1]), note: `${w[0]}: ${w[1]}` }) },
  { id: 'ox', name: 'OX 스피드', about: '뜻이 맞으면 O, 틀리면 X', group: '단어', kind: 'choice', size: 15, seconds: 4, pool: data.words,
    item: ([term, meaning]) => {
      const right = Math.random() < 0.5;
      const shown = right ? meaning : meaningChoices(meaning).find((m) => m !== meaning);
      return { prompt: term, en: true, sub: shown, answer: right ? 'O' : 'X', choices: ['O', 'X'], note: `${term}: ${meaning}` };
    } },
  { id: 'hear', name: '귀로 뜻 찾기', about: '단어를 듣고 뜻 고르기', group: '듣기', kind: 'choice', size: 10, pool: data.words,
    item: ([term, meaning]) => ({ prompt: '들은 단어의 뜻은?', say: term, hidden: true, answer: meaning, choices: meaningChoices(meaning), note: `${term}: ${meaning}` }) },
  { id: 'dictation', name: '받아쓰기', about: '단어를 듣고 철자 쓰기', group: '듣기', kind: 'type', size: 8, pool: typable,
    item: ([term, meaning]) => ({ prompt: '들은 단어를 쓰세요', say: term, hidden: true, hint: meaning, answer: term, note: `${term}: ${meaning}` }) },
  { id: 'colloc', name: '짝꿍 동사', about: 'make, take처럼 함께 쓰는 동사 고르기', group: '표현', kind: 'choice', size: 10, pool: data.collocations,
    item: ([verb, object, meaning]) => ({ prompt: `______ ${object}`, en: true, sub: meaning, answer: verb, choices: verbChoices(verb), note: `${verb} ${object}: ${meaning}` }) },
  { id: 'para', name: '바꿔 말하기', about: 'Part 7에서 정답이 숨는 다른 표현 찾기', group: '표현', kind: 'choice', size: 10, pool: data.paraphrases,
    item: ([from, to]) => ({ prompt: from, en: true, sub: '같은 뜻의 표현은?', answer: to, choices: choicesFor(to, data.paraphrases.map((p) => p[1])), note: `${from} = ${to}` }) },
  { id: 'family', name: '품사 변신', about: '명사, 동사, 형용사, 부사 모양 가리기', group: '표현', kind: 'choice', size: 10, pool: familyItems,
    item: (q) => ({ ...q, choices: shuffled(q.choices) }) },
  { id: 'prep', name: '전치사 명중', about: 'interested 뒤에는 무엇일까', group: '표현', kind: 'choice', size: 10, pool: data.prepositions,
    item: ([head, prep, meaning]) => ({ prompt: `${head} ______`, en: true, sub: meaning, answer: prep, choices: choicesFor(prep, preps), note: `${head} ${prep}: ${meaning}` }) },
].map((g) => {
  const pool = shuffled(g.pool, seeded(g.id));
  return { ...g, pool, stages: Math.floor(pool.length / g.size) };
});

const find = (id) => GAMES.find((g) => g.id === id);

/** 단계의 문제. 단계에 들어가는 낱말은 언제나 같고 보기 순서는 매번 바뀐다. */
const round = (game, stage) => shuffled(game.pool.slice((stage - 1) * game.size, stage * game.size)).map(game.item);

/** 열 가운데 여섯부터 통과다. */
const starsFor = (correct, total) => (correct === total ? 3 : correct >= total * 0.8 ? 2 : correct >= total * 0.6 ? 1 : 0);

module.exports = { GAMES, find, round, starsFor };
