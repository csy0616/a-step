/** 실제 MySQL에 붙여 가입부터 단원 완료까지 확인한다. 테스트 전용 DB를 써야 한다. */
process.env.NODE_ENV = 'test';
process.env.DB_NAME = process.env.TEST_DB_NAME || 'a_step_test';

// 모든 사용자를 지우고 시작하므로 이름에 test가 없는 DB에서는 돌지 않는다.
if (!/test/.test(process.env.DB_NAME)) throw new Error('TEST_DB_NAME에는 test가 들어가야 합니다.');

const test = require('node:test');
const assert = require('node:assert/strict');
const setup = require('../db/seed');
const { pool, query } = require('../db/connection');
const app = require('../app');
const { loadBank, resolve } = require('../services/questionService');
const lessons = require('../services/lessonService');
const goals = require('../services/goalService');
const { SKILLS, CHECKS } = require('../db/content/goals');
const { today, addDays } = require('../services/dateService');

let server;
let base;
let data;

class Client {
  cookie = '';

  async request(path, { method = 'GET', form, json, headers = {} } = {}) {
    const res = await fetch(base + path, {
      method, redirect: 'manual',
      headers: { cookie: this.cookie, ...(json ? { 'content-type': 'application/json' } : {}), ...headers },
      body: form ? new URLSearchParams(form) : json ? JSON.stringify(json) : undefined,
    });
    const set = res.headers.get('set-cookie');
    if (set) this.cookie = set.split(';')[0];
    const text = await res.text();
    const isJson = res.headers.get('content-type')?.includes('json');
    return { status: res.status, to: res.headers.get('location'), text, body: isJson ? JSON.parse(text) : null };
  }

  get(path) { return this.request(path); }
  form(path, form = {}) { return this.request(path, { method: 'POST', form }); }
  json(path, json) { return this.request(path, { method: 'POST', json }); }

  async guest() {
    await this.form('/guest');
    await this.form('/plan', { days: '14', goal: '200', timer: 'on' });
    return this;
  }

  /** 단계 시험을 보고 앞에서부터 wrong개만큼 틀린다. */
  async takeExam(unit, stage, wrong = 0) {
    const { body } = await this.get(`/api/stage/${unit}/${stage}`);
    const answers = body.questions.map((q, i) => ({ key: q.key, answer: i < wrong ? '틀린 답' : resolve(q.key, data).answer }));
    return (await this.json(`/api/stage/${unit}/${stage}`, { answers })).body;
  }
}

test.before(async () => {
  await setup();
  await query('DELETE FROM users');
  data = await loadBank();
  server = app.listen(0);
  await new Promise((done) => { server.once('listening', done); });
  base = `http://127.0.0.1:${server.address().port}`;
});
test.after(async () => {
  await new Promise((done) => { server.close(done); server.closeAllConnections(); });
  await pool.end();
});

test('가입하고 기간을 정하면 오늘 화면이 나온다', async () => {
  const c = new Client();
  assert.equal((await c.get('/today')).to, '/login');
  assert.equal((await c.get('/api/drill/mix')).status, 401);
  assert.equal((await c.form('/signup', { username: 'seo', password: 'long-enough' })).status, 400);
  assert.equal((await c.form('/signup', { username: 'shepherd', password: 'long-enough' })).to, '/plan');
  assert.equal((await c.get('/today')).to, '/plan');
  assert.equal((await c.form('/plan', { days: '1', goal: '200' })).status, 400);
  assert.equal((await c.form('/plan', { days: '30', goal: '500' })).to, '/today');
  const page = await c.get('/today');
  assert.equal(page.status, 200);
  assert.match(page.text, /오늘 남은 단계 3개/);

  const other = new Client();
  assert.equal((await other.form('/signup', { username: 'shepherd', password: 'long-enough' })).status, 400);
  assert.equal((await other.form('/login', { username: 'shepherd', password: 'wrong-password' })).status, 401);
  assert.equal((await other.form('/login', { username: 'shepherd', password: 'long-enough' })).to, '/today');
});

test('모든 화면이 열린다', async () => {
  const c = await new Client().guest();
  const paths = ['/today', '/plan', '/goal', '/words', '/words?filter=wrong', '/words?q=%25', '/drill', '/drill/match',
    ...['mix', 'ear', 'sprint', 'survival', 'review'].map((m) => `/drill/${m}`),
    ...['words1', 'words2', 'grammar', 'listening', 'sentences', 'speaking'].map((s) => `/unit/1/${s}`),
    '/unit/1/grammar/test', '/listening', '/reading', '/reading/mini', '/opic', '/opic/sentences?category=2', '/opic/answer/story',
    ...['grammar', 'part4', 'accent', 'fork', 'steps', 'where', 'linker', 'lesson'].map((m) => `/drill/${m}`),
    '/learn', ...lessons.METHODS.map((m) => `/learn/how/${m.id}`), ...lessons.LESSONS.map((l) => `/learn/grammar/${l.id}`),
    ...lessons.PHRASES.map((g) => `/learn/phrases/${g.id}`)];
  for (const path of paths) assert.equal((await c.get(path)).status, 200, path);
  assert.equal((await c.get('/unit/1/nothing')).status, 404);
  for (const path of ['/drill/constructor', '/reading/constructor', '/opic/answer/none', '/learn/grammar/none', '/learn/phrases/parts', '/learn/how/none', '/api/reading/constructor']) {
    assert.equal((await c.get(path)).status, 404, path);
  }
  assert.equal((await c.get('/unit/2/words1')).to, '/today');
  assert.equal((await c.get('/api/stage/2/words1')).status, 403);
});

test('단계 시험은 정답을 미리 보내지 않고, 80% 이상이어야 통과한다', async () => {
  const c = await new Client().guest();
  const { body } = await c.get('/api/stage/1/grammar');
  assert.equal(body.questions.length, 10);
  assert.ok(body.questions.every((q) => q.answer === undefined && q.explanation === undefined));

  const failed = await c.takeExam(1, 'words1', 5);
  assert.deepEqual([failed.passed, failed.correct, failed.answered], [false, 15, 20]);
  assert.equal(failed.due, 5);
  const ok = await c.takeExam(1, 'words1', 4);
  assert.equal(ok.passed, true);
  assert.equal(ok.next.id, 'words2');
  // 낮은 점수로 다시 봐도 통과 기록은 남는다.
  await c.takeExam(1, 'words1', 20);
  assert.equal((await c.get('/api/stage/1/words2')).status, 200);
  assert.match((await c.get('/today')).text, /1단계를 통과했습니다/);
});

test('시험 답안을 두 번 내거나 다른 단계에 낼 수 없다', async () => {
  const c = await new Client().guest();
  assert.equal((await c.json('/api/stage/1/grammar', { answers: [] })).status, 409);
  await c.get('/api/stage/1/grammar');
  assert.equal((await c.json('/api/stage/1/words1', { answers: [] })).status, 409);
  const empty = await c.json('/api/stage/1/grammar', { answers: [] });
  assert.deepEqual([empty.body.passed, empty.body.correct, empty.body.answered], [false, 0, 10]);
  assert.equal((await c.json('/api/stage/1/grammar', { answers: [] })).status, 409);
});

test('한 단원을 모두 통과하면 다음 단원이 열린다', async () => {
  const c = await new Client().guest();
  for (const stage of ['words1', 'words2', 'grammar', 'listening', 'sentences']) {
    assert.equal((await c.takeExam(1, stage)).passed, true, stage);
  }
  assert.equal((await c.get('/unit/2/words1')).to, '/today');
  assert.equal((await c.json('/api/speaking/11', { seconds: 5 })).body.counted, false);
  for (const id of [11, 12]) assert.equal((await c.json(`/api/speaking/${id}`, { seconds: 40 })).body.passed, false);
  const last = await c.json('/api/speaking/13', { seconds: 40, transcript: 'hello' });
  assert.equal(last.body.passed, true);
  assert.deepEqual([last.body.next.unit, last.body.next.id], [2, 'words1']);
  assert.equal((await c.get('/unit/2/words1')).status, 200);
  assert.equal((await c.json('/api/speaking/31', { seconds: 40 })).status, 403);
});

test('양치기는 유형을 섞고, 열린 단원에서만 내고, 콤보를 이어 준다', async () => {
  const c = await new Client().guest();
  const { body } = await c.get('/api/drill/mix');
  assert.equal(body.questions.length, 20);
  assert.equal(new Set(body.questions.map((q) => q.key)).size, 20);
  assert.ok(new Set(body.questions.map((q) => q.type)).size >= 8);
  assert.ok(body.questions.every((q) => resolve(q.key, data).item.unit_no === 1));

  const answers = body.questions.map((q) => ({ key: q.key, answer: q.answer }));
  const first = (await c.json('/api/drill/mix', { answers })).body;
  assert.deepEqual([first.correct, first.bestCombo, first.today.answered], [20, 20, 20]);
  const next = (await c.get('/api/drill/mix?scope=all')).body.questions.map((q) => ({ key: q.key, answer: q.answer }));
  assert.equal((await c.json('/api/drill/mix', { answers: next, continued: true })).body.bestCombo, 40);
  assert.equal((await c.json('/api/drill/mix', { answers: next })).body.bestCombo, 20);
});

test('틀린 문제는 복습에 나오고, 맞히면 오늘 복습에서 빠진다', async () => {
  const c = await new Client().guest();
  const { questions } = (await c.get('/api/drill/ear')).body;
  await c.json('/api/drill/ear', { answers: questions.map((q) => ({ key: q.key, answer: null })) });
  const review = (await c.get('/api/drill/review')).body.questions;
  assert.equal(review.length, new Set(questions.map((q) => `${/listen|spell|order/.test(q.type) ? 'w' : 'q'}${q.key.split(':')[1]}`)).size);
  const done = await c.json('/api/drill/review', { answers: review.map((q) => ({ key: q.key, answer: q.answer })) });
  assert.equal(done.body.due, 0);
  assert.equal((await c.get('/api/drill/review')).body.questions.length, 0);
});

test('게임 기록: 점수는 높을수록, 짝맞추기는 빠를수록 좋다', async () => {
  const c = await new Client().guest();
  const qs = (await c.get('/api/drill/sprint')).body.questions.map((q) => ({ key: q.key, answer: q.answer }));
  const high = (await c.json('/api/drill/sprint', { answers: qs.slice(0, 10) })).body;
  assert.equal(high.record.isRecord, true);
  const low = (await c.json('/api/drill/sprint', { answers: qs.slice(0, 2) })).body;
  assert.deepEqual([low.record.isRecord, low.record.best], [false, high.points]);

  const play = async (time) => {
    const { pairs } = (await c.get('/api/drill/match')).body;
    const meanings = pairs.flatMap((p) => p.meaning.replace(/\([^)]*\)/g, '').split(',').map((m) => m.trim()));
    assert.equal(pairs.length, 8);
    assert.equal(new Set(meanings).size, meanings.length);
    return (await c.json('/api/drill/match', { time, answers: pairs.map((p) => ({ key: p.key, answer: p.meaning })) })).body.record;
  };
  assert.deepEqual(await play(300), { best: 300, isRecord: true });
  assert.deepEqual(await play(400), { best: 300, isRecord: false });
  assert.deepEqual(await play(250), { best: 250, isRecord: true });
});

test('잘못된 요청과 다른 사이트의 요청을 거절한다', async () => {
  const c = await new Client().guest();
  assert.equal((await c.json('/api/drill/mix', { answers: 'x' })).status, 400);
  assert.equal((await c.json('/api/drill/mix', { answers: [{ key: 1 }] })).status, 400);
  assert.equal((await c.json('/api/drill/mix', { answers: [{ key: 'meaning:999999', answer: 'x' }] })).body.answered, 0);
  assert.equal((await c.json('/api/speaking/11', { seconds: 99999 })).status, 400);
  assert.equal((await c.request('/logout', { method: 'POST', headers: { origin: 'https://evil.example' } })).status, 403);
});

test('연속 학습일은 어제까지 이어졌으면 살아 있다', async () => {
  const c = await new Client().guest();
  const [{ id }] = await query('SELECT MAX(id) AS id FROM users');
  const rows = [1, 2, 3, 5].map((n) => [id, addDays(today(), -n), 10, 5, 50, 2]);
  await query('INSERT INTO daily_stats VALUES ?', [rows]);
  assert.match((await c.get('/today')).text, /<dd>3일<\/dd>/);
});

test('체험 기록은 가입해도 이어지고, 계정을 지우면 기록도 지워진다', async () => {
  const c = await new Client().guest();
  await c.takeExam(1, 'words1');
  assert.equal((await c.form('/signup', { username: 'was_guest', password: 'long-enough' })).to, '/today');
  assert.match((await c.get('/today')).text, /1단계를 통과했습니다/);
  assert.equal((await c.form('/account/delete')).to, '/');
  const [left] = await query("SELECT COUNT(*) AS n FROM stage_results s JOIN users u ON u.id = s.user_id WHERE u.username = 'was_guest'");
  assert.equal(left.n, 0);
  assert.equal((await new Client().form('/login', { username: 'was_guest', password: 'long-enough' })).status, 401);
});

test('파트별 연습: 유형과 발음을 고를 수 있고 담화는 세 문제씩 이어진다', async () => {
  const c = await new Client().guest();
  const grammar = (await c.get(`/api/drill/grammar?tag=${encodeURIComponent('품사')}`)).body.questions;
  assert.equal(grammar.length, 20);
  assert.ok(grammar.every((q) => q.tag === '품사' && q.choices.includes(q.answer)));
  const fork = (await c.get('/api/drill/fork')).body.questions;
  assert.ok(fork.length === 30 && fork.every((q) => q.choices.length === 2 && q.choices.includes(q.answer)));
  const talks = (await c.get('/api/drill/part4?accent=nz')).body.questions;
  assert.equal(talks.length, 9);
  assert.ok(talks.every((q) => q.files.nz));
  assert.equal(new Set(talks.slice(0, 3).map((q) => q.group)).size, 1);
  for (const file of [talks[0].files.nz, ...Object.values((await c.get('/api/drill/where')).body.questions[0].files)]) {
    assert.equal((await fetch(base + file)).headers.get('content-type'), 'audio/mpeg');
  }
  const steps = (await c.get('/api/drill/steps')).body.questions.map((q) => ({ key: q.key, answer: q.answer }));
  assert.equal((await c.json('/api/drill/steps', { answers: steps })).body.record.best, 200);
});

test('리딩 실전: 정답을 미리 보내지 않고, 쓴 시간을 유형별로 남긴다', async () => {
  const c = await new Client().guest();
  const { body } = await c.get('/api/reading/mini');
  assert.deepEqual([5, 6].map((p) => body.questions.filter((q) => q.part === p).length), [15, 8]);
  assert.ok(body.questions.every((q) => q.answer === undefined && q.explanation === undefined && (q.passage === null || body.passages[q.passage])));
  assert.ok(!JSON.stringify(body.passages).includes('{{'));

  // 시간은 시험을 시작한 뒤 지난 시간을 넘을 수 없으므로 시작 시각을 앞당겨 둔다.
  const shift = (ms) => query("UPDATE sessions SET data = JSON_SET(data, '$.reading.startedAt', ?) WHERE JSON_CONTAINS_PATH(data, 'one', '$.reading')", [Date.now() - ms]);
  await shift(600000);
  const answers = body.questions.slice(0, 20).map((q) => ({ key: q.key, answer: resolve(q.key, data).answer, ms: q.part === 5 ? 40000 : 1000 }));
  const done = (await c.json('/api/reading/mini', { answers })).body;
  assert.deepEqual([done.correct, done.answered, done.total], [20, 20, body.questions.length]);
  assert.equal(done.due, 0, '손대지 못한 문제는 복습에 넣지 않는다');
  assert.equal(done.stats.parts[0].seconds, 40);
  assert.equal(done.stats.parts[1].n, 0, '2초 안에 고른 답은 속도에 넣지 않는다');
  assert.ok(done.stats.projection.done < 100);
  assert.equal(done.results[0].item, undefined);
  assert.equal((await c.json('/api/reading/mini', { answers })).status, 409);
  assert.match((await c.get('/reading')).text, /75분 안에 \d+문제/);

  await c.get('/api/reading/p7');
  const wrong = (await c.get('/api/reading/p6')).body.questions.map((q) => ({ key: q.key, answer: '틀린 답', ms: 5000 }));
  assert.equal((await c.json('/api/reading/p7', { answers: wrong })).status, 409);
  await c.json('/api/reading/p6', { answers: wrong });
  const review = (await c.get('/api/drill/review')).body.questions;
  assert.ok(review.length === 16 && review.every((q) => q.passage.docs.length && q.answer));
});

test('학습: 강의마다 확인 문제가 나오고 맞힌 만큼 칸이 찬다', async () => {
  const c = await new Client().guest();
  assert.match((await c.get('/learn')).text, /품사와 문장 성분 배우기/);
  const { questions } = (await c.get('/api/drill/lesson?tag=parts')).body;
  assert.equal(questions.length, 10);
  assert.ok(questions.every((q) => q.tag === 'parts' && q.choices.length === 4 && q.explanation));
  const answers = questions.map((q, i) => ({ key: q.key, answer: i ? q.answer : '틀린 답' }));
  assert.equal((await c.json('/api/drill/lesson', { answers })).body.correct, 9);
  const page = (await c.get('/learn')).text;
  assert.match(page, /9\/10/);
  assert.ok((await c.get('/api/drill/review')).body.questions.some((q) => q.key === questions[0].key));
  await c.json('/api/drill/lesson', { answers: questions.map((q) => ({ key: q.key, answer: q.answer })) });
  assert.match((await c.get('/learn')).text, /1<\/strong>\/48강 완료/);
  const phrases = (await c.get('/api/drill/lesson?tag=verbprep')).body.questions;
  assert.equal(phrases.length, 16);
  assert.ok(phrases.every((q) => q.prompt.includes('-------')));
});

test('자세한 풀이: 묻는 것, 낚는 방법, 오답마다 이유가 함께 온다', async () => {
  const c = await new Client().guest();
  for (const url of ['/api/drill/lesson?tag=relwhose', '/api/drill/grammar']) {
    for (const q of (await c.get(url)).body.questions) {
      assert.ok(q.guide.asks && q.guide.bait && q.guide.type.steps.length >= 3, q.key);
      // 창고에 추가한 Part 5(50103번부터)는 해설 한 줄만 있고 오답마다의 이유는 없다.
      if (q.key.startsWith('part5:') && Number(q.key.split(':')[1]) > 50102) continue;
      assert.deepEqual(q.guide.notes.map(([choice]) => choice).sort(), q.choices.filter((x) => x !== q.answer).sort());
    }
  }
  for (const page of ['/learn/types/participle', '/learn/types/passage7', '/learn/sort/voice', '/learn/pairs/advverb', '/learn/read', '/learn/grammar/relwhose']) {
    assert.equal((await c.get(page)).status, 200, page);
  }
  assert.equal((await c.get('/learn/types/none')).status, 404);
});

test('구분 퀴즈와 짝 맞추기: 칸 순서가 그대로이고, 못 맞힌 짝이 먼저 나온다', async () => {
  const c = await new Client().guest();
  const { questions } = (await c.get('/api/drill/lesson?tag=pairword')).body;
  assert.equal(questions.length, 16);
  assert.ok(questions.every((q) => q.isSort && q.choices.join() === 'and,or,nor,but also' && q.choices.includes(q.answer)));
  const mixed = (await c.get('/api/drill/lesson?tag=sorts')).body.questions;
  assert.ok(new Set(mixed.map((q) => q.tag)).size > 3);
  const relative = (await c.get('/api/drill/lesson?tag=grelative')).body.questions;
  assert.ok(relative.length === 20 && relative.every((q) => q.tag.startsWith('rel')));

  const { pairs } = (await c.get('/api/pairs/opposite')).body;
  assert.equal(pairs.length, 6);
  const answers = pairs.map((p, i) => ({ key: p.key, answer: i ? p.right : pairs[1].right }));
  assert.equal((await c.json('/api/drill/lesson', { answers })).body.correct, 5);
  const seen = new Set(pairs.slice(1).map((p) => p.key));
  assert.ok((await c.get('/api/pairs/opposite')).body.pairs.every((p) => !seen.has(p.key)));
  assert.equal((await c.get('/api/pairs/none')).status, 404);
});

test('오답 노트: 틀리면 들어오고, 이유와 메모를 적고, 두 번 이어서 맞히면 정리된다', async () => {
  const c = await new Client().guest();
  assert.match((await c.get('/notes')).text, /다시 풀 문제가 없습니다/);
  const [q, other] = (await c.get('/api/drill/lesson?tag=passive')).body.questions;
  const wrong = q.choices.find((x) => x !== q.answer);
  await c.json('/api/drill/lesson', { answers: [{ key: q.key, answer: wrong, reason: 'confused' }, { key: other.key, answer: other.answer }] });
  const word = (await c.get('/api/drill/sprint')).body.questions[0];
  await c.json('/api/drill/sprint', { answers: [{ key: word.key, answer: null }] });

  const page = (await c.get('/notes')).text;
  assert.match(page, /다시 풀 문제 <small>2</);
  assert.match(page, /\(내 답\)/);
  assert.match(page, /답하지 못함/);
  assert.match(page, /data-reason="confused" aria-pressed="true"/);
  assert.ok(!(await c.get('/notes?group=words')).text.includes('(내 답)'));

  const id = q.key.split(':')[1];
  assert.equal((await c.json(`/api/notes/question/${id}`, { memo: '뒤에 <b>목적어</b>가 있는지' })).status, 200);
  assert.match((await c.get('/notes')).text, /뒤에 &lt;b&gt;목적어/);
  assert.equal((await c.json(`/api/notes/question/${id}`, { reason: 'toString' })).status, 400);
  assert.equal((await c.json(`/api/notes/question/${other.key.split(':')[1]}`, { memo: 'x' })).status, 404);

  const retry = () => c.get('/api/drill/notes?tag=voice');
  for (const left of [1, 0]) {
    const { questions } = (await retry()).body;
    assert.deepEqual(questions.map((x) => x.key), [q.key]);
    await c.json('/api/drill/notes', { answers: [{ key: q.key, answer: q.answer }] });
    assert.equal((await retry()).body.questions.length, left);
  }
  assert.match((await c.get('/notes?view=cleared')).text, /뒤에 &lt;b&gt;목적어/);
  await c.json('/api/drill/lesson', { answers: [{ key: q.key, answer: wrong }] });
  assert.match((await c.get('/notes')).text, /2번 틀림/);
});

test('오픽 문장: 서버가 다시 채점하고, 못 말한 문장이 먼저 나온다', async () => {
  const c = await new Client().guest();
  const { sentences } = (await c.get('/api/sentences?category=3')).body;
  assert.equal(sentences.length, 10);
  const answers = sentences.map((s, i) => ({ id: s.id, heard: i === 0 ? 'something else' : s.en }));
  const saved = (await c.json('/api/sentences', { answers })).body;
  assert.deepEqual([saved.correct, saved.answered, saved.results[0].correct], [9, 10, false]);
  assert.equal((await c.get('/api/sentences?category=3')).body.sentences[0].id, sentences[0].id);
  assert.equal((await c.json('/api/sentences', { answers: [{ id: 101, self: true }] })).body.correct, 1);
  assert.equal((await c.json('/api/sentences', { answers: [{ id: 101 }] })).status, 400);
  assert.equal((await c.get('/api/drill/review')).body.questions.length, 0);
});

test('오픽 답변: 숫자만 저장하고 지난 답변과 비교한다', async () => {
  const c = await new Client().guest();
  const send = (body) => c.json('/api/answers/13', { level: 1, seconds: 30, firstMs: 1200, transcript: null, ...body });
  const first = (await send({ transcript: 'Luckily, my neighbor helped me. Since then, I have been careful.' })).body;
  assert.deepEqual([first.previous, first.review.linkers.length], [null, 2]);
  const second = (await send({ level: 2, seconds: 60 })).body;
  assert.deepEqual([second.review, second.previous.seconds, second.previous.linkers], [null, 30, 2]);
  assert.equal((await send({ level: 4 })).status, 400);
  assert.equal((await c.json('/api/answers/9999', { level: 1, seconds: 30, firstMs: null, transcript: null })).status, 404);
  assert.match((await c.get('/opic')).text, /최근 2번 평균/);
});

test('목표마다 리딩 75분 안에 끝나고, 점수가 높을수록 더 많이 요구한다', () => {
  let before = null;
  for (const goal of goals.TOEIC) {
    const plan = goals.readingPlan(goal);
    assert.equal(plan.parts.reduce((sum, p) => sum + p.count, 0), goal.attempt);
    assert.ok(plan.parts.reduce((sum, p) => sum + p.count * p.seconds, 0) <= 75 * 60, `${goal.score}점`);
    assert.ok(plan.accuracy > 0.5 && plan.accuracy < 1, `${goal.score}점 정답률`);
    assert.ok(goal.first.every((id) => SKILLS.some((s) => s.id === id)));
    if (before) for (const i of [0, 1]) assert.ok(goal.correct[i] > before.correct[i]);
    before = goal;
  }
  assert.ok(goals.OPIC.every((o) => o.checks.every((id) => CHECKS[id])));
});

test('공부 시간은 표를 따르고, 표에 없는 점수는 사이를 나눈다', () => {
  assert.equal(goals.studyHours(450, 850), 975);
  assert.equal(goals.studyHours(450, 800), 840);
  assert.equal(goals.studyHours(850, 900), 165);
  assert.equal(goals.studyHours(850, 800), null);
  assert.equal(goals.studyHours(null, 800), null);
});

test('목표를 고르면 점검 화면으로 가고, 보기에 없는 목표는 받지 않는다', async () => {
  const c = await new Client().guest();
  assert.match((await c.get('/goal')).text, /목표 고르기/);
  const plan = { days: '30', goal: '200', timer: 'on' };
  for (const bad of [{ toeic: '777' }, { toeic: '800', now: '1' }, { opic: 'XX' }]) assert.equal((await c.form('/plan', { ...plan, ...bad })).status, 400);
  assert.equal((await c.form('/plan', { ...plan, toeic: '800', now: '450', opic: 'IH' })).to, '/goal');
  const page = (await c.get('/goal')).text;
  for (const words of [/토익 800점/, /약 840시간/, /약 <strong>280일<\/strong>/, /오픽 IH/, /10개 더 하면 나옴/]) assert.match(page, words);
  assert.match((await c.get('/today')).text, /토익 <strong>800점<\/strong>/);
  assert.match((await c.get('/plan')).text, /value="800" checked/);
  // 목표만 바꾸면 며칠째인지 그대로이고, 기간을 바꾸면 오늘부터 다시 센다.
  const start = async () => (await query('SELECT plan_start FROM users ORDER BY id DESC LIMIT 1'))[0].plan_start;
  await query('UPDATE users SET plan_start = ? ORDER BY id DESC LIMIT 1', [addDays(today(), -5)]);
  assert.equal((await c.form('/plan', plan)).to, '/today');
  assert.equal(await start(), addDays(today(), -5));
  await c.form('/plan', { ...plan, days: '31' });
  assert.equal(await start(), today());
  assert.match((await c.get('/goal')).text, /목표 고르기/);
});

test('푼 문제로 감각을 재고, 연습 링크는 그 감각의 문제만 낸다', async () => {
  const c = await new Client().guest();
  await c.form('/plan', { days: '30', goal: '200', toeic: '600' });
  const [user] = await query('SELECT * FROM users ORDER BY id DESC LIMIT 1');
  const state = async () => (await goals.goalReport(user)).toeic.items.find((x) => x.id === 'relative');
  assert.equal((await state()).state, 'unknown');
  const { questions } = (await c.get('/api/drill/lesson?tag=skillrelative')).body;
  assert.ok(questions.length >= 10);
  const send = (wrong) => c.json('/api/drill/lesson', { answers: questions.slice(0, 10).map((q, i) => ({ key: q.key, answer: i < wrong ? '틀린 답' : resolve(q.key, data).answer, ms: 5000 })) });
  await send(5);
  assert.deepEqual([(await state()).state, (await state()).now], ['short', '50%']);
  await send(0);
  assert.deepEqual([(await state()).state, (await state()).now], ['ok', '100%']);
  for (const skill of SKILLS) assert.equal((await c.get(skill.href)).status, 200, skill.href);
});

test('스스로 점검한 것을 켜고 끈다', async () => {
  const c = await new Client().guest();
  await c.form('/plan', { days: '30', goal: '200', opic: 'IH' });
  assert.equal((await c.json('/api/goal/checks', { id: 'past', done: true })).status, 200);
  assert.match((await c.get('/goal')).text, /data-check="past" checked/);
  await c.json('/api/goal/checks', { id: 'past', done: false });
  assert.doesNotMatch((await c.get('/goal')).text, /data-check="past" checked/);
  for (const bad of [{ id: 'constructor', done: true }, { id: 'past' }, {}]) assert.equal((await c.json('/api/goal/checks', bad)).status, 400);
});

test('창고 문제: Part 2, 3, 4 음성 대본과 지문이 함께 온다', async () => {
  const c = await new Client().guest();
  const p2 = (await c.get('/api/drill/part2')).body.questions;
  assert.ok(p2.length === 20 && p2.every((q) => q.hideChoices && q.audio.length === 4 && q.choices.length === 3));
  for (const mode of ['part3', 'part4']) {
    const { questions } = (await c.get(`/api/drill/${mode}`)).body;
    assert.equal(questions.length, 9, mode);
    assert.ok(questions.every((q) => q.group && (q.files || q.audio.every((l) => l.text && 'MWF'.includes(l.speaker)))), mode);
  }
});

test('아침 루틴: 하루 구성이 고정되고, 푼 칸이 연속 기록이 된다', async () => {
  const c = await new Client().guest();
  assert.equal((await c.get('/routine')).status, 200);
  assert.equal((await c.get('/routine/sentences')).status, 200);
  for (const step of ['words', 'sentences', 'listen', 'read']) {
    assert.equal((await c.get(`/routine/${step}?go=1`)).status, 200);
    const first = (await c.get(`/api/routine/${step}`)).body.questions;
    const again = (await c.get(`/api/routine/${step}`)).body.questions;
    assert.ok(first.length >= 10, `${step} ${first.length}`);
    assert.deepEqual(again.map((q) => q.key), first.map((q) => q.key));
    const answers = first.map((q) => ({ key: q.key, answer: q.answer }));
    const { body } = await c.json(`/api/routine/${step}`, { answers });
    assert.equal(body.correct, first.length, step);
    assert.equal(body.routine.streak, 1);
    assert.equal(body.routine.finished, step === 'read');
  }
  assert.equal((await c.get('/api/routine/none')).status, 404);
});

test('모의고사: LC는 94문제와 48문제, RC는 100문제와 50문제, 기록이 남는다', async () => {
  const c = await new Client().guest();
  for (const [size, total] of [['full', 94], ['half', 48]]) {
    assert.equal((await c.get(`/mock/lc/${size}`)).status, 200);
    const { questions } = (await c.get(`/api/mock/lc/${size}`)).body;
    assert.equal(questions.length, total);
    assert.ok(questions.every((q) => q.answer === undefined && q.script === undefined));
    const { body } = await c.json(`/api/mock/lc/${size}`, { answers: [{ key: questions[0].key, answer: questions[0].choices[0] }] });
    assert.equal(body.total, total);
    assert.deepEqual([2, 3, 4].map((p) => body.results.filter((r) => r.part === p).length),
      size === 'full' ? [25, 39, 30] : [12, 21, 15]);
  }
  for (const [set, total] of [['full', 100], ['half', 50]]) {
    const { questions, seconds } = (await c.get(`/api/reading/${set}`)).body;
    assert.equal(questions.length, total);
    assert.equal(seconds, set === 'full' ? 4500 : 2280);
    assert.equal((await c.json(`/api/reading/${set}`, { answers: [] })).status, 200);
  }
  assert.equal((await c.get('/api/mock/opic')).body.questions.length, 12);
  assert.equal((await c.get('/api/mock/opic?practice=1')).body.questions.length, 3);
  assert.equal((await c.json('/api/mock/opic', { spoken: 3, total: 12, seconds: 600 })).status, 200);
  const page = await c.get('/mock');
  assert.equal(page.status, 200);
  for (const url of ['/mock/opic', '/opic/flow', '/today', '/listening', '/opic']) assert.equal((await c.get(url)).status, 200, url);
});

test('게임 센터: 13종의 단계가 열리고, 별은 가장 좋았던 기록이 남는다', async () => {
  const c = await new Client().guest();
  const games = require('../services/gameService').GAMES;
  assert.equal(games.length, 13);
  assert.equal((await c.get('/games')).status, 200);
  for (const g of games) {
    assert.equal((await c.get(`/games/${g.id}`)).status, 200, g.id);
    const { body } = await c.get(`/api/games/${g.id}?stage=${g.stages}`);
    assert.equal(body.items.length, g.size, g.id);
    for (const item of body.items) {
      if (!item.choices) continue;
      assert.ok(item.choices.includes(item.answer), `${g.id} ${item.prompt}`);
      assert.equal(new Set(item.choices).size, item.choices.length, `${g.id} ${item.prompt}`);
    }
  }
  assert.equal((await c.json('/api/games/meaning', { stage: 1, correct: 10 })).body.stars, 3);
  assert.equal((await c.json('/api/games/meaning', { stage: 1, correct: 6 })).body.stars, 1);
  const again = (await c.get('/api/games/meaning?stage=1')).body;
  assert.equal(again.stars, 3);
  assert.equal((await c.get('/api/games/meaning')).body.stage, 2);
  assert.equal((await c.json('/api/games/meaning', { stage: 1, correct: 11 })).status, 400);
  assert.equal((await c.get('/api/games/none')).status, 404);
});
