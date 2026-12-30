const test = require('node:test');
const assert = require('node:assert/strict');
const words = require('../db/content/words');
const grammar = require('../db/content/grammar');
const grammarDrills = require('../db/content/grammar-drills');
const listening = require('../db/content/listening');
const listeningDrills = require('../db/content/listening-drills');
const opic = require('../db/content/opic');
const opicSentences = require('../db/content/opic-sentences');
const part4 = require('../db/content/part4');
const part5 = require('../db/content/part5');
const part6 = require('../db/content/part6');
const part7 = require('../db/content/part7');
const accents = require('../db/content/accents');
const answers = require('../db/content/answers');
const lessons = require('../services/lessonService');
const fs = require('node:fs');
const path = require('node:path');
const { blankOut } = require('../services/questionService');

const all = words.flatMap((u) => u.words.map(([rank, term, pos, meaning, en, ko]) => ({ rank, term, pos, meaning, example_en: en, ko })));

test('단원마다 단어가 40개이고 전체에서 겹치지 않는다', () => {
  assert.equal(words.length, 14);
  words.forEach((u) => assert.equal(u.words.length, 40, u.title));
  assert.equal(new Set(all.map((w) => w.term)).size, 560);
});

test('모든 예문에 단어가 그대로 들어 있어 빈칸 문제를 만들 수 있다', () => {
  for (const w of all) {
    const blanked = blankOut(w);
    assert.ok(blanked.includes('-------'), `${w.term}: ${w.example_en}`);
    assert.ok(w.ko.length > 0 && w.meaning.length > 0, w.term);
  }
});

test('문법과 리스닝 문항은 보기가 겹치지 않고 해설이 있다', () => {
  for (let u = 1; u <= 14; u += 1) {
    const g = [...grammar[u - 1].questions, ...grammarDrills[u]];
    assert.equal(g.length, 10);
    for (const [prompt, choices, why] of g) {
      assert.ok(prompt.includes('-------'), prompt);
      assert.equal(new Set(choices).size, 4, prompt);
      assert.ok(why.length > 5, prompt);
    }
    const l = [...listening[u - 1].responses, ...listeningDrills[u]];
    assert.equal(l.length, 6);
    for (const [prompt, choices, ko, why] of l) {
      assert.equal(new Set(choices).size, 3, prompt);
      assert.ok(ko && why, prompt);
    }
    assert.equal(listening[u - 1].set.questions.length, 3);
    assert.equal(opic[u - 1].prompts.length, 3);
  }
});

const audio = (name) => fs.existsSync(path.join(__dirname, '../public/audio', name));
const checkChoices = (choices, n, label) => {
  assert.equal(choices.length, n, label);
  assert.equal(new Set(choices).size, n, label);
  choices.forEach((c) => assert.ok(c.length <= 150, label));
};

test('파트별 문제는 보기가 네 개이고 해설이 DB 칸에 들어간다', () => {
  assert.deepEqual([part4.length, part5.length, part6.length, part7.length], [24, 102, 16, 10]);
  const rows = [
    ...part5.map(([, prompt, choices, why]) => [prompt, choices, why]),
    ...answers.LINKERS.map(([, prompt, choices, why]) => [prompt, choices, why]),
    ...part4.flatMap((p) => p.questions.map(([, prompt, choices, why]) => [prompt, choices, why])),
    ...part6.flatMap((p) => p.questions.map(([, choices, why]) => [p.title, choices, why])),
    ...part7.flatMap((p) => p.questions.map(([, prompt, choices, why]) => [prompt, choices, why])),
  ];
  for (const [prompt, choices, why] of rows) {
    checkChoices(choices, 4, prompt);
    assert.ok(prompt.length <= 255 && why.length > 5 && why.length <= 255, prompt);
  }
  [...part5, ...answers.LINKERS].forEach(([, prompt]) => assert.ok(prompt.includes('-------'), prompt));
  part6.forEach((p) => {
    assert.equal(p.questions.length, 4);
    [1, 2, 3, 4].forEach((n) => assert.equal(p.text.split(`{{${n}}}`).length, 2, p.title));
    assert.equal(p.questions.filter(([tag]) => tag === '문장 넣기').length, 1, p.title);
  });
});

test('발음 문제마다 녹음이 있고 정답이 문장에 한 번만 나온다', () => {
  for (const c of accents.CLIPS) {
    assert.ok(audio(`accent/${c.speaker}-${c.no}.mp3`), c.sentence);
    assert.equal(c.sentence.match(new RegExp(`\\b${c.answer}\\b`, 'g')).length, 1, c.sentence);
    checkChoices([c.answer, ...c.wrong], 4, c.sentence);
  }
  const pitch = JSON.parse(fs.readFileSync(path.join(__dirname, '../public/audio/accent/pitch.json')));
  for (const [no] of accents.SHARED) ['p335', 'p257', 'p294', 'p374'].forEach((s) => assert.ok(pitch[`${s}-${no}`] && audio(`accent/${s}-${no}.mp3`)));
  part4.forEach((p, i) => (p.speaker === 'F' ? ['nz', 'uk', 'us'] : ['au', 'uk', 'us'])
    .forEach((a) => assert.ok(audio(`part4/${i + 1}-${a}.mp3`), `${i + 1}-${a}`)));
});

test('오픽 문장은 겹치지 않고, 답변 뼈대는 다섯 칸이다', () => {
  const list = opicSentences.flatMap((c) => c.sentences.map(([en]) => en));
  assert.equal(new Set(list).size, 126);
  answers.FRAMES.forEach((f) => f.steps.forEach((s) => assert.equal(s[2].length, 3, f.name)));
  assert.ok(answers.FRAMES.every((f) => f.steps.length === 5));
});

test('문법 강의는 48강이고 표, 빈칸, 확인 문제의 모양이 맞다', () => {
  const { LESSONS, PHRASES, METHODS, SORTS, PAIRS, TYPES, GRAMMAR } = lessons;
  assert.equal(LESSONS.length, 48);
  assert.equal(new Set(LESSONS.map((l) => l.no)).size, 48);
  const ids = [...LESSONS, ...PHRASES, ...METHODS, ...SORTS, ...PAIRS, ...GRAMMAR].map((x) => x.id);
  assert.equal(new Set(ids).size, ids.length);
  const tables = [...LESSONS.flatMap((l) => l.parts.map((p) => p[2]?.table)), ...METHODS.map((m) => m.table)].filter(Boolean);
  tables.forEach((t) => t.forEach((row) => assert.equal(row.length, t[0].length, row.join(' | '))));
  LESSONS.forEach((l) => {
    assert.equal(l.quiz.length, 10, l.id);
    assert.ok(l.quiz.every((q) => q[3].length === 3), l.id);
    assert.equal(l.blanks.map(lessons.blankOf).filter((b) => b.answer && b.hint && b.translation).length, 6, l.id);
    assert.ok(l.asks && l.bait && TYPES.some((t) => t.id === l.type), l.id);
    assert.ok(l.exam.length && l.traps.length, l.id);
  });
  METHODS.filter((m) => m.example?.choices).forEach((m) => assert.ok(m.example.choices.includes(m.example.answer), m.id));
  for (let unit = 1; unit <= 14; unit += 1) assert.ok(lessons.lessonsForUnit(unit).every(Boolean), String(unit));
});

test('푸는 순서, 구분 퀴즈, 짝, 끊어 읽기의 모양이 맞다', () => {
  const { LESSONS, SORTS, PAIRS, TYPES, CHUNKS } = lessons;
  const has = (list, id) => list.some((x) => x.id === id);
  for (const t of TYPES) {
    assert.ok(t.example.choices.length === 4 && t.example.choices.includes(t.example.answer), t.id);
    assert.ok(t.rules.every((r) => r.length === 3) && t.lessons.every((id) => has(LESSONS, id)), t.id);
    assert.ok(!t.sort || has(SORTS, t.sort), t.id);
  }
  for (const s of SORTS) {
    assert.ok(has(TYPES, s.type), s.id);
    s.buckets.forEach((name, b) => assert.ok(s.items.filter(([, x]) => x === b).length >= 4, `${s.id} ${name}`));
  }
  for (const p of PAIRS) {
    for (const side of [0, 1]) assert.equal(new Set(p.items.map((x) => x[side])).size, p.items.length, p.id);
  }
  CHUNKS.forEach((g) => g.items.forEach((s) => assert.equal(s.chunks.filter((c) => c[2] === '동사').length, 1, s.ko)));
  const typed = [...grammar.flatMap((g) => [...g.questions, ...grammarDrills[g.unit]]).map((q) => q[3]), ...part5.map((q) => q[4])];
  assert.ok(typed.every((notes) => notes.length === 3));
  assert.ok(grammar.every((g) => has(TYPES, g.type)) && part5.every((q) => has(TYPES, q[5])));
});

test('학습 확인 문제는 보기 수가 맞고 DB 칸에 들어간다', () => {
  const rows = lessons.lessonQuestions();
  assert.equal(new Set(rows.map((r) => r.index)).size, rows.length);
  for (const { tag, prompt, choices, explanation, analysis } of rows) {
    checkChoices(choices, analysis?.options?.length ?? 4, prompt);
    assert.ok(tag.length <= 20 && prompt.length <= 255 && explanation.length <= 255, prompt);
    assert.ok(!/[[\]{}]/.test(prompt + choices.join('') + explanation), prompt);
  }
  lessons.LESSONS.forEach((l) => l.quiz.forEach(([prompt]) => assert.ok(prompt.includes('-------'), prompt)));
  lessons.PHRASES.forEach((g) => g.items.forEach(([phrase, , example]) => assert.match(example, /\[[^\]]+\]/, phrase)));
});

test('추가 문제 창고: 1,000문제가 넘고, 보기가 겹치지 않고, 열 길이를 넘지 않는다', () => {
  const bank = require('../db/content/bank');
  const sets = [...bank.part3, ...bank.part4, ...bank.part6, ...bank.part7];
  const total = bank.part2.length + bank.part5.length + sets.reduce((n, s) => n + s.questions.length, 0);
  assert.ok(total >= 1000, String(total));
  for (const [prompt, choices, translation, why] of bank.part2) {
    checkChoices(choices, 3, prompt);
    assert.ok(prompt.length <= 255 && translation.length <= 255 && why.length > 5, prompt);
  }
  for (const [tag, prompt, choices, why] of bank.part5) {
    checkChoices(choices, 4, prompt);
    assert.ok(tag && prompt.includes('-------') && why.length > 5 && why.length <= 255, prompt);
  }
  assert.equal(new Set(bank.part5.map((q) => q[1])).size, bank.part5.length);
  for (const [part, list] of Object.entries({ 3: bank.part3, 4: bank.part4, 6: bank.part6, 7: bank.part7 })) {
    for (const set of list) {
      assert.ok(set.title.length <= 80 && set.ko.length > 0 && set.docs[0].text, set.title);
      for (const q of set.questions) {
        const rest = part === '6' ? q.slice(1) : q.slice(2);
        checkChoices(rest.slice(0, 4), 4, set.title);
        assert.ok(q[0].length <= 20 && rest.length === 5 && rest[4].length > 3, set.title);
      }
    }
  }
  bank.part3.forEach((s) => assert.ok(s.docs[0].text.split('\n').every((l) => /^[MWF]: \S/.test(l)), s.title));
  bank.part4.forEach((s) => assert.ok('MF'.includes(s.docs[0].speaker), s.title));
  bank.part6.forEach((s) => [1, 2, 3, 4].forEach((n) => assert.equal(s.docs[0].text.split(`{{${n}}}`).length, 2, s.title)));
});

test('게임 창고: 단어는 겹치지 않고, 표현의 칸 수가 맞는다', () => {
  const games = require('../db/content/games');
  assert.ok(games.words.length >= 3000, String(games.words.length));
  assert.equal(new Set(games.words.map(([term]) => term)).size, games.words.length);
  assert.ok(games.words.every(([term, meaning]) => /^[a-zé]+( [a-z]+)*$/i.test(term) && meaning && !meaning.includes('=')));
  for (const [list, size] of [[games.collocations, 3], [games.paraphrases, 2], [games.families, 5], [games.prepositions, 3]]) {
    assert.ok(list.every((row) => row.length === size && row.every(Boolean)));
  }
});
