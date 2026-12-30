/**
 * 오픽 말하기를 문제에서 문제로 이어 간다.
 * 실전: 질문은 소리로만, 다시 듣기 한 번, 음성이 끝나면 바로 녹음이 시작된다.
 * 연습: 글과 힌트를 보고, 답한 뒤 예시를 확인하고 다시 말할 수 있다.
 * 받아쓴 글은 이 화면에서만 쓰고 저장하지 않는다.
 */
import { h, api } from './dom.js';
import { speak, stop as stopVoice, hasVoice } from './speech.js';
import { listen, canListen } from './listen.js';
import { review } from './answer.mjs';

const practice = document.querySelector('main').dataset.practice === '1';
const $ = (id) => document.querySelector(`#${id}`);
const stage = $('stage');
const LIMIT = 120;
const ENOUGH = 30; // 이만큼 말해야 답한 것으로 친다.
const STEPS = {
  자기소개: ['이름과 하는 일', '사는 곳', '요즘 즐기는 것', '마무리 한 문장'],
  묘사: ['무엇인지 한 문장', '눈에 띄는 특징 두 가지', '좋아하는 이유', '느낌으로 마무리'],
  습관: ['얼마나 자주', '먼저 하는 일', '그다음', '보통 어떻게 끝나는지'],
  경험: ['언제 어디서', '무슨 일', '그래서 어떻게', '그때 기분과 배운 점'],
  비교: ['많이 달라졌다고 말하기', '예전', '지금', '내 생각'],
  의견: ['질문 받기', '내 입장', '이유와 예', '다시 한 번 입장'],
  롤플레이: ['인사와 용건', '질문이나 상황', '대안 두 가지', '감사 인사'],
};
const stepsOf = (kind) => STEPS[kind.split(':')[0]] ?? STEPS.묘사;

let list = [];
let at = 0;
let voiceOk = true;
let stopMic = null;
let recorder = null;
let timer = 0;
let turn = 0;
const startedAt = Date.now();

function quiet() {
  turn += 1;
  clearInterval(timer);
  stopVoice();
  stopMic?.();
  stopMic = null;
  if (recorder?.state === 'recording') { recorder.onstop = () => recorder?.stream.getTracks().forEach((t) => t.stop()); recorder.stop(); }
  $('track').hidden = true;
}

const ask = (q) => speak([{ speaker: 'W', text: q.en }], { rate: 0.95 });

function show() {
  quiet();
  const q = list[at];
  $('count').textContent = `${at + 1}/${list.length}`;
  let replays = practice ? Infinity : 1;
  const mine = turn;
  const state = h('p', { class: 'notice', role: 'status' }, '질문을 듣고 있습니다.');
  const body = h('div', {});
  const again = h('button', { class: 'btn btn-sm btn-outline-ink', onclick() {
    replays -= 1;
    if (replays <= 0) again.disabled = true;
    ask(q);
  } }, practice ? '질문 다시 듣기' : '다시 듣기 1번');
  const begin = h('button', { class: 'btn btn-ink', onclick: () => record(q, state, body) }, '지금 말하기 시작');
  const text = practice || !voiceOk;
  stage.replaceChildren(h('section', { class: 'sheet question' },
    h('div', { class: 'q-label' }, h('span', {}, practice ? q.kind : `${at + 1}번 질문`)),
    text ? h('p', { class: 'q-prompt en', lang: 'en' }, q.en) : h('p', { class: 'q-prompt' }, '잘 듣고 답하세요.'),
    practice ? h('p', { class: 'text-soft' }, q.ko) : null,
    practice ? h('ol', { class: 'hint-steps' }, stepsOf(q.kind).map((s) => h('li', {}, s))) : null,
    practice && q.tip ? h('p', { class: 'small text-soft' }, q.tip) : null,
    voiceOk ? h('div', { class: 'audio-row' }, again) : null,
    state, body,
    h('div', { class: 'toolbar', id: 'begin-row' }, begin)));
  scrollTo(0, 0);
  if (!voiceOk) { state.textContent = '영어 음성이 없어 글로 보여 드립니다. 준비되면 시작하세요.'; return; }
  ask(q).then((finished) => {
    if (mine !== turn) return;
    state.textContent = practice ? '준비되면 말하기를 시작하세요.' : '곧 녹음이 시작됩니다.';
    // 실전에서는 생각할 시간을 길게 주지 않는다.
    if (!practice && finished) setTimeout(() => { if (mine === turn) record(q, state, body); }, 4000);
  });
}

async function record(q, state, body) {
  turn += 1;
  const mine = turn;
  clearInterval(timer);
  stopVoice();
  $('begin-row').replaceChildren();
  let heard = '';
  let url = null;
  let stream = null;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { /* 마이크가 없으면 시간만 잰다 */ }
  if (mine !== turn) { stream?.getTracks().forEach((t) => t.stop()); return; }
  const chunks = [];
  recorder = null;
  if (stream && window.MediaRecorder) {
    recorder = new MediaRecorder(stream);
    recorder.ondataavailable = (e) => chunks.push(e.data);
    recorder.start();
  }
  const live = h('p', { class: 'en text-soft', lang: 'en' });
  if (stream && canListen) stopMic = listen({ onText: (t) => { heard = t; if (practice) live.textContent = t; }, onError: () => {} });
  const begin = performance.now();
  const seconds = () => Math.floor((performance.now() - begin) / 1000);
  state.textContent = stream ? '녹음 중입니다. 0초' : '마이크를 쓸 수 없어 시간만 잽니다. 소리 내어 답하세요. 0초';
  body.replaceChildren(live);
  $('track').hidden = false;
  const bar = $('track').firstElementChild;

  async function done() {
    clearInterval(timer);
    const spent = Math.max(1, seconds());
    stopMic?.();
    stopMic = null;
    if (recorder) {
      await new Promise((ok) => { recorder.onstop = ok; recorder.stop(); });
      url = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType }));
    }
    stream?.getTracks().forEach((t) => t.stop());
    recorder = null;
    if (mine !== turn) return;
    $('track').hidden = true;
    Object.assign(q, { seconds: spent, heard, url });
    if (practice) after(q, state, body);
    else next();
  }
  const stopButton = h('button', { class: 'btn btn-red', onclick: () => { stopButton.disabled = true; done(); } }, '답변 끝내기');
  $('begin-row').replaceChildren(stopButton);
  timer = setInterval(() => {
    const s = seconds();
    state.textContent = state.textContent.replace(/\d+초$/, `${s}초`);
    bar.style.transform = `scaleX(${Math.max(0, 1 - s / LIMIT)})`;
    if (s >= LIMIT && !stopButton.disabled) { stopButton.disabled = true; done(); }
  }, 250);
}

/** 말한 양과 연결어를 한 줄로 */
function feedback(q) {
  if (!q.heard) return `${q.seconds}초 동안 말했습니다.`;
  const { words, linkers } = review(q.heard, q.seconds);
  return `${q.seconds}초, ${words}단어, 1분에 ${Math.round((words / q.seconds) * 60)}단어 속도입니다. 연결어는 ${linkers.length ? linkers.map((l) => l.phrase ?? l).join(', ') : '아직 없습니다'}.`;
}

const player = (q) => (q.url ? h('audio', { controls: true, src: q.url }) : null);
const sampleBlock = (q) => (q.sample ? h('details', {}, h('summary', {}, '예시 답변 보기'), h('p', { class: 'en', lang: 'en' }, q.sample),
  voiceOk ? h('button', { class: 'btn btn-sm btn-outline-ink', onclick: () => speak([{ speaker: 'W', text: q.sample }]) }, '예시 듣기') : null) : null);

function after(q, state, body) {
  state.textContent = feedback(q) + (q.seconds < ENOUGH ? ' 30초를 넘기도록 이유나 예를 하나 더 붙여 보세요.' : ' 좋습니다.');
  body.replaceChildren(...[player(q), q.heard ? h('p', { class: 'en', lang: 'en' }, q.heard) : null, sampleBlock(q)].filter(Boolean));
  $('begin-row').replaceChildren(
    h('button', { class: 'btn btn-ink', onclick: next }, at === list.length - 1 ? '마치기' : '다음 질문'),
    h('button', { class: 'btn btn-outline-ink', onclick: () => record(q, state, body) }, '같은 질문 다시 말하기'));
}

function next() {
  at += 1;
  if (at < list.length) show();
  else finish();
}

async function finish() {
  quiet();
  $('count').textContent = '';
  const spoken = list.filter((q) => q.seconds >= ENOUGH).length;
  const note = h('p', { class: 'text-soft' });
  stage.replaceChildren(h('section', { class: 'sheet question' },
    h('h2', {}, practice ? '한 주제를 끝냈습니다' : '시험을 끝냈습니다'),
    h('p', { class: 'result-score' }, `${spoken}/${list.length}`),
    h('p', {}, `30초 넘게 말한 질문 수입니다. 모두 ${Math.round(list.reduce((sum, q) => sum + (q.seconds ?? 0), 0) / 60)}분 말했습니다.`),
    note,
    h('div', { class: 'toolbar' },
      h('button', { class: 'btn btn-lg btn-ink', onclick: () => location.reload() }, practice ? '다른 주제로 한 번 더' : '새 질문으로 다시 보기'),
      h('a', { class: 'btn btn-lg btn-outline-ink', href: '/mock' }, '모의고사 화면으로')),
    h('ul', { class: 'result-list' }, list.map((q, i) => h('li', {},
      h('p', {}, h('strong', {}, `${i + 1}번, ${q.kind}`)),
      h('p', { class: 'en', lang: 'en' }, q.en),
      h('p', { class: 'text-soft' }, q.ko),
      h('p', {}, feedback(q)),
      player(q), q.heard ? h('p', { class: 'en', lang: 'en' }, q.heard) : null,
      sampleBlock(q))))));
  scrollTo(0, 0);
  if (practice) return;
  try {
    await api('/api/mock/opic', { spoken, total: list.length, seconds: Math.round((Date.now() - startedAt) / 1000) });
  } catch (err) {
    note.textContent = `기록을 저장하지 못했습니다. ${err.message}`;
  }
}

async function start() {
  try {
    [{ questions: list }, voiceOk] = await Promise.all([api(`/api/mock/opic${practice ? '?practice=1' : ''}`), hasVoice()]);
  } catch (err) {
    stage.replaceChildren(h('section', { class: 'sheet' }, h('p', { class: 'text-red' }, err.message), h('a', { class: 'btn btn-ink', href: '/mock' }, '돌아가기')));
    return;
  }
  const begin = h('button', { class: 'btn btn-lg btn-ink', onclick: show }, '시작하기');
  stage.replaceChildren(h('section', { class: 'sheet' },
    h('h2', {}, practice ? `${list.length}문제를 이어서 말합니다` : `실전 ${list.length}문제`),
    h('p', {}, practice
      ? '질문과 순서 힌트를 보고 답하세요. 답한 뒤 예시를 보고 같은 질문을 다시 말할 수 있습니다.'
      : '질문은 소리로만 나오고 다시 듣기는 한 번입니다. 음성이 끝나고 4초 뒤 녹음이 시작되며, 한 답변은 2분까지입니다.'),
    h('p', { class: 'small text-soft' }, '마이크를 허용하면 녹음을 다시 들을 수 있습니다. 음성 인식은 브라우저 기능이라 브라우저에 따라 음성이 밖으로 전송될 수 있고, 받아쓴 글은 저장하지 않습니다.'),
    begin));
  begin.focus();
}

window.addEventListener('pagehide', quiet);
start();
