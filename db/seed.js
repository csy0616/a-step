/**
 * 테이블을 만들고 학습 콘텐츠를 넣는다.
 * id가 고정되어 있어 여러 번 실행해도 사용자 기록은 그대로 남고 콘텐츠만 갱신된다.
 */
const fs = require('node:fs');
const path = require('node:path');
const { pool, query } = require('./connection');
const wordUnits = require('./content/words');
const grammar = require('./content/grammar');
const grammarDrills = require('./content/grammar-drills');
const listening = require('./content/listening');
const listeningDrills = require('./content/listening-drills');
const opic = require('./content/opic');
const opicSentences = require('./content/opic-sentences');
const part4 = require('./content/part4');
const part5 = require('./content/part5');
const part6 = require('./content/part6');
const part7 = require('./content/part7');
const accents = require('./content/accents');
const answers = require('./content/answers');
const bank = require('./content/bank');
const { lessonQuestions } = require('../services/lessonService');

async function upsert(table, columns, rows) {
  const updates = columns.map((c) => `${c} = new.${c}`).join(', ');
  await query(
    `INSERT INTO ${table} (${columns.join(', ')}) VALUES ? AS new ON DUPLICATE KEY UPDATE ${updates}`,
    [rows],
  );
}

const json = JSON.stringify;
const SECTION_BASE = { grammar: 10000, response: 20000, talk: 30000, part4: 40000, part5: 50000, part6: 60000, part7: 70000, accent: 80000, where: 90000, linker: 95000, lesson: 100000, part2: 200000, part3: 210000 };
/** 문법 단원을 Part 5 유형으로 묶는다. 유형별 연습과 시간 통계가 같은 이름을 쓴다. */
const GRAMMAR_TAGS = {
  1: '품사', 2: '품사', 3: '동사', 4: '동사', 5: '동사', 6: '준동사·분사', 7: '준동사·분사', 8: '대명사·관계사',
  9: '전치사·접속사', 10: '전치사·접속사', 11: '대명사·관계사', 12: '비교·가정법', 13: '비교·가정법', 14: '어휘',
};
const QUESTION_COLUMNS = ['id', 'unit_no', 'section', 'tag', 'passage_id', 'audio', 'prompt', 'answer', 'distractors', 'translation', 'explanation', 'analysis'];

function buildQuestions() {
  const rows = [];
  const add = (section, index, [answer, ...wrong], fields) => {
    const q = { id: SECTION_BASE[section] + index, section, answer, distractors: json(wrong), ...fields, analysis: fields.analysis ? json(fields.analysis) : null };
    rows.push(QUESTION_COLUMNS.map((c) => q[c] ?? null));
  };
  for (const g of grammar) {
    [...g.questions, ...grammarDrills[g.unit]].forEach(([prompt, choices, explanation, notes], i) =>
      add('grammar', g.unit * 100 + i + 1, choices,
        { unit_no: g.unit, tag: GRAMMAR_TAGS[g.unit], prompt, explanation, analysis: { type: g.type, notes } }));
  }
  for (const l of listening) {
    [...l.responses, ...listeningDrills[l.unit]].forEach(([prompt, choices, translation, explanation], i) =>
      add('response', l.unit * 100 + i + 1, choices, { unit_no: l.unit, prompt, translation, explanation }));
    l.set.questions.forEach(([prompt, choices, explanation], i) =>
      add('talk', l.unit * 100 + i + 1, choices, { unit_no: l.unit, prompt, explanation }));
  }
  part5.forEach(([tag, prompt, choices, explanation, notes, type], i) =>
    add('part5', i + 1, choices, { tag, prompt, explanation, analysis: { type, notes } }));
  part4.forEach((p, n) => p.questions.forEach(([tag, prompt, choices, explanation], i) =>
    add('part4', (n + 1) * 10 + i + 1, choices, { tag, passage_id: 400 + n + 1, prompt, explanation })));
  part6.forEach((p, n) => p.questions.forEach(([tag, choices, explanation], i) =>
    add('part6', (n + 1) * 10 + i + 1, choices, { tag, passage_id: 600 + n + 1, prompt: `빈칸 (${i + 1})에 알맞은 것을 고르세요.`, explanation })));
  part7.forEach((p, n) => p.questions.forEach(([tag, prompt, choices, explanation], i) =>
    add('part7', (n + 1) * 10 + i + 1, choices, { tag, passage_id: 700 + n + 1, prompt, explanation })));

  // 추가 문제 창고. 파트별로 앞 문제 뒤에 이어 번호를 붙인다.
  bank.part2.forEach(([prompt, choices, translation, explanation], i) => add('part2', i + 1, choices, { prompt, translation, explanation }));
  bank.part5.forEach(([tag, prompt, choices, explanation, , type], i) =>
    add('part5', part5.length + i + 1, choices, { tag, prompt, explanation, analysis: { type } }));
  bank.part3.forEach((p, n) => p.questions.forEach(([tag, prompt, ...rest], i) =>
    add('part3', (n + 1) * 10 + i + 1, rest.slice(0, 4), { tag, passage_id: 300 + n + 1, prompt, explanation: rest[4] })));
  bank.part4.forEach((p, n) => p.questions.forEach(([tag, prompt, ...rest], i) =>
    add('part4', (part4.length + n + 1) * 10 + i + 1, rest.slice(0, 4), { tag, passage_id: 400 + part4.length + n + 1, prompt, explanation: rest[4] })));
  bank.part6.forEach((p, n) => p.questions.forEach(([tag, ...rest], i) =>
    add('part6', (part6.length + n + 1) * 10 + i + 1, rest.slice(0, 4), { tag, passage_id: 600 + part6.length + n + 1, prompt: `빈칸 (${i + 1})에 알맞은 것을 고르세요.`, explanation: rest[4] })));
  bank.part7.forEach((p, n) => p.questions.forEach(([tag, prompt, ...rest], i) =>
    add('part7', (part7.length + n + 1) * 10 + i + 1, rest.slice(0, 4), { tag, passage_id: 700 + part7.length + n + 1, prompt, explanation: rest[4] })));

  accents.CLIPS.forEach((c, i) => {
    const blanked = c.sentence.replace(new RegExp(`\\b${c.answer}\\b`), '-------');
    add('accent', i + 1, [c.answer, ...c.wrong], {
      tag: accents.SPEAKERS[c.speaker].accent, audio: `${c.speaker}-${c.no}`, prompt: blanked, translation: c.ko, explanation: c.sentence,
    });
  });
  // 어느 나라 발음인지 맞히기. 세 나라가 같은 수로 나오게 한다.
  const names = accents.ACCENTS;
  const where = [
    ...Object.entries(accents.SPEAKERS).filter(([id, s]) => s.accent !== 'au' && !['p228', 'p232'].includes(id))
      .flatMap(([id, s]) => accents.SHARED.map(([no, en, ko, point]) => ({ accent: s.accent, audio: `${id}-${no}`, en, ko, point }))),
    ...accents.CLIPS.filter((c) => c.speaker === 'p335').slice(0, 8)
      .map((c) => ({ accent: 'nz', audio: `p335-${c.no}`, en: c.sentence, ko: c.ko, point: '짧은 모음이 어떻게 바뀌는지, 끝소리 r이 나는지 다시 들어 보세요.' })),
  ];
  where.forEach((w, i) => add('where', i + 1, [names[w.accent], ...['nz', 'uk', 'us'].filter((a) => a !== w.accent).map((a) => names[a])],
    { tag: w.accent, audio: w.audio, prompt: w.en, translation: w.ko, explanation: w.point }));
  answers.LINKERS.forEach(([tag, prompt, choices, explanation], i) => add('linker', i + 1, choices, { tag, prompt, explanation }));
  lessonQuestions().forEach(({ index, choices, ...fields }) => add('lesson', index, choices, fields));
  return rows;
}

/** 단원의 오픽 질문에 뼈대를 붙이고 추가 질문을 더한다. */
function buildAnswerQuestions() {
  const frameOf = (kind, question) => {
    if (kind === '롤플레이' && question.startsWith('There is a problem')) return 'solve';
    return answers.FRAMES.find((f) => f.kinds.includes(kind)).id;
  };
  return [
    ...opic.flatMap((o) => o.prompts.map(([kind, en, ko, , sample], i) => [o.unit * 10 + i + 1, frameOf(kind, en), en, ko, sample])),
    ...answers.EXTRA.map(([frame, en, ko, sample], i) => [1000 + i + 1, frame, en, ko, sample]),
  ];
}

function buildPassages() {
  const rows = (part, list, after = 0) => list.map((p, i) => [
    part * 100 + after + i + 1, part, p.title, json(p.docs ?? [{ kind: p.kind, text: p.text }]), p.ko,
    part === 4 && p.speaker ? json(p.speaker === 'F' ? ['nz', 'uk', 'us'] : ['uk', 'au', 'us']) : null,
  ]);
  return [
    ...rows(3, bank.part3), ...rows(4, part4), ...rows(4, bank.part4, part4.length),
    ...rows(6, part6), ...rows(6, bank.part6, part6.length), ...rows(7, part7), ...rows(7, bank.part7, part7.length),
  ];
}

/** 예전 버전에서 만든 테이블을 지금 구조로 맞춘다. 사용자 기록은 건드리지 않는다. */
async function migrate() {
  const columns = await query(
    "SELECT COLUMN_NAME AS name, COLUMN_TYPE AS type FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'questions'");
  if (!columns.some((c) => c.name === 'passage_id')) await addParts();
  if (!columns.some((c) => c.name === 'analysis')) await query('ALTER TABLE questions ADD COLUMN analysis JSON NULL AFTER explanation');
  const section = columns.find((c) => c.name === 'section');
  if (!section.type.includes("'part3'")) {
    await query(`ALTER TABLE questions MODIFY section ENUM('grammar', 'response', 'talk', 'part4', 'part5', 'part6', 'part7', 'accent', 'where', 'linker', 'lesson', 'part2', 'part3') NOT NULL`);
  }
}

/** 목표 점수와 레벨은 나중에 생겼다. */
async function migrateUsers() {
  const columns = await query(
    "SELECT COLUMN_NAME AS name FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'users'");
  if (columns.some((c) => c.name === 'toeic_goal')) return;
  await query(`ALTER TABLE users
    ADD COLUMN toeic_goal SMALLINT UNSIGNED NULL AFTER use_timer,
    ADD COLUMN toeic_now SMALLINT UNSIGNED NULL AFTER toeic_goal,
    ADD COLUMN opic_goal VARCHAR(3) NULL AFTER toeic_now,
    ADD COLUMN goal_checks VARCHAR(255) NULL AFTER opic_goal`);
}

/** 처음 버전에는 파트별 문제가 없었다. */
async function addParts() {
  await query(`ALTER TABLE questions
    MODIFY unit_no TINYINT UNSIGNED NULL COMMENT '단원에 속하지 않는 파트별 문제는 NULL',
    MODIFY section ENUM('grammar', 'response', 'talk', 'part4', 'part5', 'part6', 'part7', 'accent', 'where', 'linker') NOT NULL,
    ADD COLUMN tag VARCHAR(20) NULL COMMENT '약한 유형을 찾는 데 쓴다' AFTER section,
    ADD COLUMN passage_id INT UNSIGNED NULL AFTER tag,
    ADD COLUMN audio VARCHAR(30) NULL COMMENT 'public/audio/accent의 파일 이름' AFTER passage_id,
    ADD CONSTRAINT fk_questions_passage FOREIGN KEY (passage_id) REFERENCES passages (id)`);
  await query("ALTER TABLE game_records MODIFY mode ENUM('sprint', 'survival', 'match', 'fork', 'steps', 'where') NOT NULL");
}

async function setup() {
  const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  const statements = schema.replace(/^--.*$/gm, '').split(/;\s*$/m).map((s) => s.trim()).filter(Boolean);
  for (const statement of statements) await query(statement);
  await migrate();
  await migrateUsers();

  await upsert('units', ['unit_no', 'title', 'listening_focus', 'listening_tip'],
    wordUnits.map((u) => {
      const l = listening.find((x) => x.unit === u.unit);
      return [u.unit, u.title, l.focus, l.tip];
    }));

  await upsert('words',
    ['id', 'unit_no', 'set_no', 'term', 'pos', 'meaning', 'example_en', 'example_ko', 'tsl_rank'],
    wordUnits.flatMap((u) => u.words.map(([rank, term, pos, meaning, en, ko], i) =>
      [u.unit * 100 + i, u.unit, i < 20 ? 1 : 2, term, pos, meaning, en, ko, rank])));

  await upsert('grammar_lessons', ['unit_no', 'title', 'rule_ko', 'points', 'example', 'trap'],
    grammar.map((g) => [g.unit, g.title, g.rule, json(g.points), json(g.example), g.trap]));

  await upsert('listening_sets', ['unit_no', 'kind', 'title', 'script', 'translation'],
    listening.map((l) => [l.unit, l.set.kind, l.set.title, json(l.set.lines), l.set.ko]));

  await upsert('passages', ['id', 'part', 'title', 'docs', 'translation', 'accents'], buildPassages());
  await upsert('questions', QUESTION_COLUMNS, buildQuestions());

  await upsert('opic_topics', ['unit_no', 'topic', 'patterns'],
    opic.map((o) => [o.unit, o.topic, json(o.patterns)]));

  await upsert('opic_prompts',
    ['id', 'unit_no', 'kind', 'question_en', 'question_ko', 'tip', 'sample_en'],
    opic.flatMap((o) => o.prompts.map((p, i) => [o.unit * 10 + i + 1, o.unit, ...p])));

  await upsert('opic_sentences', ['id', 'category', 'title', 'use_when', 'en', 'ko'],
    opicSentences.flatMap((c) => c.sentences.map(([en, ko], i) => [c.id * 100 + i + 1, c.id, c.title, c.when, en, ko])));

  await upsert('answer_questions', ['id', 'frame', 'question_en', 'question_ko', 'sample_en'], buildAnswerQuestions());
}

module.exports = setup;

if (require.main === module) {
  setup()
    .then(() => console.log('데이터베이스 준비가 끝났습니다.'))
    .catch((err) => { console.error(err); process.exitCode = 1; })
    .finally(() => pool.end());
}
