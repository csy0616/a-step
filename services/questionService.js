/**
 * 문제를 만들고 채점한다.
 *
 * 모든 문제는 "유형:id" 키로 식별한다. 단어 하나로 여섯 가지 유형을 만들 수 있어
 * 단어 560개가 3,000개가 넘는 문제가 된다. 채점은 키를 다시 풀어 서버에서 한다.
 */
const contentModel = require('../models/contentModel');
const { isGolden } = require('./scoringService');
const { guideFor } = require('./lessonService');

const WORD_TYPES = ['meaning', 'term', 'listen', 'blank', 'spell', 'order'];

let bank = null;

/** 콘텐츠는 실행 중에 바뀌지 않으므로 한 번만 읽어 메모리에 둔다. */
async function loadBank() {
  if (bank) return bank;
  const words = await contentModel.words();
  const questions = await contentModel.questions();
  const sets = await contentModel.listeningSets();
  const passages = await contentModel.passages();
  bank = {
    words,
    questions,
    wordById: new Map(words.map((w) => [w.id, w])),
    questionById: new Map(questions.map((q) => [q.id, q])),
    setByUnit: new Map(sets.map((s) => [s.unit_no, s])),
    passages,
    passageById: new Map(passages.map((p) => [p.id, p])),
    byPassage: new Map(passages.map((p) => [p.id, questions.filter((q) => q.passage_id === p.id)])),
  };
  return bank;
}

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const sample = (list, n) => shuffle(list).slice(0, n);

const glosses = (word) => word.meaning.replace(/\([^)]*\)/g, '').split(',').map((s) => s.trim());

/** 뜻이 겹치는 단어(luggage와 baggage 등)는 오답 보기로 쓰지 않는다. */
function pickDistractors(word, words, n = 3) {
  const own = new Set(glosses(word));
  const usable = words.filter((w) => w.id !== word.id && !glosses(w).some((g) => own.has(g)));
  const samePos = usable.filter((w) => w.pos === word.pos);
  // 부사처럼 수가 적은 품사는 다른 품사까지 섞어 매번 같은 보기가 나오지 않게 한다.
  const source = samePos.length >= 12 ? samePos : usable;
  const picked = [];
  const seen = new Set([word.meaning]);
  for (const w of shuffle(source)) {
    if (seen.has(w.meaning)) continue;
    seen.add(w.meaning);
    picked.push(w);
    if (picked.length === n) break;
  }
  return picked;
}

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const blankOut = (word) =>
  word.example_en.replace(new RegExp(`(^|[^A-Za-zé])${escapeRe(word.term)}(?=[^A-Za-zé]|$)`, 'i'), '$1-------');

/** 문장 비교용. 대소문자, 문장부호, 여분의 공백은 무시한다. */
const normalize = (s) => String(s ?? '').toLowerCase().normalize('NFC')
  .replace(/[.,!?;:"“”]/g, '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();
const withoutAccents = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function wordQuestion(type, word, words) {
  const say = (text) => [{ speaker: 'W', text }];
  switch (type) {
    case 'meaning':
      return { prompt: word.term, choices: shuffle([word, ...pickDistractors(word, words)]).map((w) => w.meaning), audio: say(word.term) };
    case 'term':
      return { prompt: word.meaning, choices: shuffle([word, ...pickDistractors(word, words)]).map((w) => w.term) };
    case 'listen':
      return { prompt: '들은 단어의 뜻을 고르세요.', choices: shuffle([word, ...pickDistractors(word, words)]).map((w) => w.meaning), audio: say(word.term), autoplay: true };
    case 'blank':
      return { prompt: blankOut(word), sub: word.example_ko, choices: shuffle([word, ...pickDistractors(word, words)]).map((w) => w.term) };
    case 'spell':
      return { prompt: '듣고 철자를 쓰세요.', sub: word.meaning, input: true, audio: say(word.term), autoplay: true, hint: `${word.term[0]}로 시작하는 ${word.term.length}글자` };
    case 'order': {
      const tiles = word.example_en.split(' ');
      let mixed = shuffle(tiles);
      if (mixed.join(' ') === word.example_en) mixed = [...tiles].reverse();
      return { prompt: '들은 문장이 되도록 순서대로 누르세요.', sub: word.example_ko, tiles: mixed, audio: say(word.example_en), autoplay: true };
    }
    default:
      throw new Error(`알 수 없는 유형: ${type}`);
  }
}

/** 지문의 빈칸 표시 {{1}}을 시험지처럼 바꾼다. */
const passageDocs = (passage) => passage.docs.map(({ kind, text }) => ({ kind, text: text.replace(/\{\{(\d)\}\}/g, '(-- $1 --)') }));

/** 대화는 "W: 말" 줄마다, 담화는 문장마다 끊어 읽는다. 긴 글을 한 번에 읽히면 중간에 멈추는 브라우저가 있다. */
function speechLines(passage) {
  const [{ text, speaker }] = passage.docs;
  if (passage.part === 3) return text.split('\n').map((line) => ({ speaker: line[0], text: line.slice(3) }));
  return text.match(/[^.?!]+[.?!]+["”]?/g).map((s) => ({ speaker, text: s.trim() }));
}

/** 질문을 듣고 세 가지 대답 중에서 고르는 문제 */
function spokenResponse(q, choices) {
  const letters = ['A', 'B', 'C'];
  return {
    prompt: '질문을 듣고 알맞은 대답을 고르세요.',
    choices,
    hideChoices: true,
    autoplay: true,
    audio: [{ speaker: 'M', text: q.prompt }, ...choices.map((c, i) => ({ speaker: 'W', text: `${letters[i]}. ${c}` }))],
  };
}

function bankQuestion(q, { setByUnit, passageById }, { pair = false } = {}) {
  // 구분 퀴즈는 칸의 자리가 그대로여야 손이 익는다.
  if (q.analysis?.options) return { prompt: q.prompt, choices: q.analysis.options, isSort: true };
  // pair는 두 갈래 길 게임처럼 정답과 오답 하나만 보여 준다.
  const choices = shuffle([q.answer, ...(pair ? sample(q.distractors, 1) : q.distractors)]);
  const passage = passageById.get(q.passage_id);
  if (q.section === 'part3' || (q.section === 'part4' && !passage.accents)) {
    return { prompt: q.prompt, choices, group: `${q.section}-${passage.id}`, title: passage.docs[0].kind, autoplay: true, audio: speechLines(passage) };
  }
  if (q.section === 'part4') {
    const files = Object.fromEntries(passage.accents.map((a) => [a, `/audio/part4/${passage.id - 400}-${a}.mp3`]));
    return { prompt: q.prompt, choices, group: `part4-${passage.id}`, title: passage.docs[0].kind, autoplay: true, files };
  }
  if (q.section === 'part6' || q.section === 'part7') {
    return { prompt: q.prompt, choices, passage: { id: passage.id, docs: passageDocs(passage) } };
  }
  if (q.section === 'accent') {
    return { prompt: q.prompt, sub: q.translation, choices, autoplay: true, files: { [q.tag]: `/audio/accent/${q.audio}.mp3` } };
  }
  if (q.section === 'where') {
    return { prompt: '어느 나라 발음인가요?', choices, autoplay: true, files: { clip: `/audio/accent/${q.audio}.mp3` } };
  }
  if (q.section === 'response' || q.section === 'part2') return spokenResponse(q, choices);
  if (q.section === 'talk') {
    const set = setByUnit.get(q.unit_no);
    return {
      prompt: q.prompt, choices, group: `talk-${q.unit_no}`, autoplay: true,
      audio: set.script.map(([speaker, text]) => ({ speaker, text })),
    };
  }
  return { prompt: q.prompt, choices };
}

const TYPE_LABELS = {
  meaning: '뜻 고르기', term: '영어로 고르기', listen: '듣고 뜻 고르기', blank: '빈칸 채우기',
  spell: '받아쓰기', order: '문장 만들기', grammar: '문법', response: '질문 듣고 답하기', talk: '대화와 담화',
  part2: 'Part 2', part3: 'Part 3', part4: 'Part 4', part5: 'Part 5', part6: 'Part 6', part7: 'Part 7', accent: '들리는 단어 고르기', where: '어느 나라 발음', linker: '연결어 고르기', lesson: '배운 내용 확인',
};

/** 채점과 해설. 존재하지 않는 키는 null을 돌려준다. */
function resolve(key, { wordById, questionById, setByUnit, passageById }) {
  const [type, rawId] = String(key).split(':');
  const id = Number(rawId);
  if (WORD_TYPES.includes(type)) {
    const word = wordById.get(id);
    if (!word) return null;
    const answer = { meaning: word.meaning, listen: word.meaning, order: word.example_en }[type] ?? word.term;
    return {
      type, kind: 'word', id, answer, item: word,
      explanation: `${word.term}: ${word.meaning}`,
      example: { en: word.example_en, ko: word.example_ko },
    };
  }
  const q = questionById.get(id);
  if (!q || type !== q.section) return null;
  const base = { type, kind: 'question', id, answer: q.answer, item: q, explanation: q.explanation, example: null, script: null, guide: guideFor(q) };
  switch (q.section) {
    case 'response':
    case 'part2': return { ...base, example: { en: q.prompt, ko: q.translation } };
    case 'where': return { ...base, example: { en: q.prompt, ko: q.translation } };
    case 'accent': return { ...base, explanation: null, example: { en: q.explanation, ko: q.translation } };
    case 'talk': {
      const set = setByUnit.get(q.unit_no);
      return { ...base, script: { title: '들은 내용 보기', lines: set.script.map(([, text]) => text), ko: set.translation } };
    }
    case 'part3':
    case 'part4': {
      const passage = passageById.get(q.passage_id);
      return { ...base, script: { title: '들은 내용 보기', lines: passage.docs[0].text.split('\n'), ko: passage.translation } };
    }
    case 'part6':
    case 'part7':
      return { ...base, script: { title: '지문 해석 보기', lines: [], ko: passageById.get(q.passage_id).translation } };
    default: return base;
  }
}

function isCorrect(resolved, given) {
  if (given === null || given === undefined) return false;
  if (resolved.type === 'spell') {
    // résumé는 e만 써도 맞게 처리한다. 키보드로 치기 어려운 글자이기 때문이다.
    return withoutAccents(normalize(given)) === withoutAccents(normalize(resolved.answer));
  }
  return normalize(given) === normalize(resolved.answer);
}

function build(key, data, { reveal = false, unlockedWords, pair } = {}) {
  const resolved = resolve(key, data);
  const body = resolved.kind === 'word'
    ? wordQuestion(resolved.type, resolved.item, unlockedWords ?? data.words)
    : bankQuestion(resolved.item, data, { pair });
  const question = { key, type: resolved.type, label: TYPE_LABELS[resolved.type], tag: resolved.item.tag ?? null, ...body };
  if (reveal) {
    Object.assign(question, {
      golden: isGolden(key), answer: resolved.answer, explanation: resolved.explanation,
      example: resolved.example, script: resolved.script, guide: resolved.guide ?? null,
    });
  }
  return question;
}

/** @param {{key:string, answer:string}[]} answers */
function grade(answers, data) {
  const seen = new Set();
  const out = [];
  for (const { key, answer, reset, ms, reason } of answers) {
    const resolved = resolve(key, data);
    if (!resolved || seen.has(key)) continue;
    seen.add(key);
    out.push({
      key, type: resolved.type, kind: resolved.kind, id: resolved.id,
      correct: isCorrect(resolved, answer), reset: reset === true,
      given: answer ?? null, answer: resolved.answer, ms: Number.isFinite(ms) ? ms : null, item: resolved.item,
      explanation: resolved.explanation, example: resolved.example, script: resolved.script,
      guide: resolved.guide ?? null, reason: reason ?? null,
    });
  }
  return out;
}

module.exports = { TYPE_LABELS, loadBank, glosses, build, grade, resolve, shuffle, sample, pickDistractors, blankOut, normalize, WORD_TYPES };
