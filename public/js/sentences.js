/** 오픽 빈출 문장을 소리 내어 말한다. 말하는 동안 맞은 단어가 켜지고, 다 말하면 저절로 넘어간다. */
import { h, api, num, sheep } from './dom.js';
import { speak, stop as stopSpeech, hasVoice } from './speech.js';
import { canListen, listen } from './listen.js';
import { align, PASS_RATIO } from './align.mjs';
import * as sound from './sound.js';

const { category } = document.querySelector('main').dataset;
const stage = document.querySelector('#stage');
const count = document.querySelector('#count');
const menu = [...stage.childNodes];

let mode = 'read';
let modelFirst = true;
let list = [];
let at = 0;
let answers = [];
let micOff = !canListen;
let micMessage = canListen ? '' : '이 브라우저는 음성 인식을 지원하지 않아 스스로 확인하며 연습합니다.';
let stopListening = () => {};
let turn = 0;

function halt() {
  turn += 1;
  stopListening();
  stopListening = () => {};
  stopSpeech();
}

function show() {
  halt();
  const mine = turn;
  const sentence = list[at];
  const words = sentence.en.split(/\s+/);
  let heard = '';
  let firstWordAt = 0;
  let done = false;
  count.textContent = `${at + 1}/${list.length}`;

  const line = h('p', { class: `say-line en ${mode}`, lang: 'en', 'aria-label': mode === 'read' ? sentence.en : '아직 말하지 않은 문장' },
    words.map((w) => h('span', { class: 'say-word' }, w)));
  const state = h('p', { class: 'say-state', role: 'status' });
  const live = h('p', { class: 'text-soft say-heard en', lang: 'en' });
  const reveal = () => line.classList.add('shown');

  function paint(result) {
    [...line.children].forEach((el, i) => el.classList.toggle('hit', result.hit[i]));
  }

  function next(answer, wait) {
    if (done) return;
    done = true;
    stopListening();
    answers.push({ id: sentence.id, ...answer });
    setTimeout(() => {
      if (mine !== turn) return;
      at += 1;
      if (at < list.length) show(); else finish();
    }, wait);
  }

  function onText(text, final) {
    if (done || mine !== turn) return;
    heard = text;
    firstWordAt ||= performance.now();
    live.textContent = text;
    const result = align(sentence.en, text);
    paint(result);
    // 마지막 단어까지 왔거나 말이 끝났을 때만 넘긴다. 한두 단어를 남기고 끊기지 않게 하기 위해서다.
    if (result.ratio >= PASS_RATIO && (result.hit.at(-1) || final)) {
      const seconds = (performance.now() - firstWordAt) / 1000;
      const missed = result.words.filter((_, i) => !result.hit[i]);
      reveal();
      sound.correct(answers.length);
      state.textContent = missed.length ? `좋습니다. 빠진 말: ${missed.join(', ')}` : seconds > 0.8 ? `모두 말했습니다. 1분에 ${Math.round((words.length / seconds) * 60)}단어 속도` : '모두 말했습니다';
      next({ heard }, missed.length ? 1800 : 1000);
    }
  }

  function openMic() {
    if (micOff || done || mine !== turn) return;
    state.textContent = '마이크를 켜고 있습니다.';
    stopListening = listen({
      onReady: () => { if (!done && mine === turn && !heard) state.textContent = '말하세요'; stage.classList.add('is-listening'); },
      onText,
      onError(message) {
        micOff = true;
        micMessage = `${message} 스스로 확인하며 연습할 수 있습니다.`;
        if (mine === turn) show();
      },
    });
  }

  async function model() {
    if (!(await hasVoice()) || mine !== turn) return;
    // 스피커 소리를 내 말로 알아듣지 않게 들려주는 동안에는 마이크를 끈다.
    stopListening();
    state.textContent = '듣고 따라 하세요';
    await speak([{ speaker: 'W', text: sentence.en }]);
  }

  const skip = () => { reveal(); next(micOff ? { self: false } : { heard }, 1500); };
  stage.classList.remove('is-listening');
  stage.replaceChildren(...[
    h('div', { class: 'q-label' }, h('span', {}, sentence.title), h('span', {}, mode === 'read' ? '따라 말하기' : '외워 말하기')),
    h('p', { class: 'say-ko' }, sentence.ko),
    line, live, state,
    micOff && micMessage ? h('p', { class: 'notice' }, micMessage) : null,
    h('div', { class: 'toolbar' },
      micOff ? h('button', { class: 'btn btn-ink', onclick: () => { reveal(); next({ self: true }, 400); } }, '막힘없이 말했어요') : null,
      micOff ? h('button', { class: 'btn btn-outline-ink', onclick: skip }, '다시 볼래요') : null,
      h('button', { class: 'btn btn-outline-ink', onclick: async () => { if (done) return; await model(); openMic(); } }, '들어 보기'),
      mode === 'recall' ? h('button', { class: 'btn btn-quiet', onclick: (e) => { line.classList.add('hint'); e.currentTarget.hidden = true; } }, '첫 글자 보기') : null,
      micOff ? null : h('button', { class: 'btn btn-quiet', onclick: skip }, '넘어가기')),
  ].filter(Boolean));
  (async () => {
    if (modelFirst && mode === 'read') await model();
    openMic();
  })();
}

async function finish() {
  halt();
  count.textContent = '';
  stage.classList.remove('is-listening');
  stage.replaceChildren(h('p', {}, '저장하고 있습니다.'));
  const byId = new Map(list.map((s) => [s.id, s]));
  try {
    const r = await api('/api/sentences', { answers });
    const again = r.results.filter((x) => !x.correct).map((x) => byId.get(x.id));
    if (!again.length) sound.fanfare();
    const more = h('button', { class: 'btn btn-lg btn-ink', onclick: () => start() }, '10문장 더');
    stage.replaceChildren(...[
      h('h2', {}, again.length ? `${r.correct}문장을 말했습니다` : '모두 말했습니다'),
      h('p', { class: 'result-score' }, `${r.correct}/${r.answered}`),
      h('div', { class: 'earned' }, sheep()),
      h('p', {}, `${num(r.points)}점을 얻었습니다. 오늘 ${num(r.today.answered)}문제를 풀었습니다.`),
      h('div', { class: 'toolbar' }, more, mode === 'read' ? h('button', { class: 'btn btn-lg btn-outline-ink', onclick: () => { mode = 'recall'; at = 0; answers = []; show(); } }, '같은 문장 외워 말하기') : null,
        h('a', { class: 'btn btn-lg btn-quiet', href: '/opic' }, '다른 묶음 고르기')),
      again.length ? h('h3', { class: 'mt-4' }, '다시 나올 문장') : null,
      h('ul', { class: 'result-list' }, again.map((s) => h('li', {}, h('p', { class: 'en', lang: 'en' }, s.en), h('p', { class: 'text-soft' }, s.ko)))),
    ].filter(Boolean));
    more.focus({ preventScroll: true });
  } catch (err) {
    stage.replaceChildren(h('p', { class: 'text-red' }, `저장하지 못했습니다. ${err.message}`), h('button', { class: 'btn btn-ink', onclick: finish }, '다시 저장하기'));
  }
}

async function start() {
  stage.replaceChildren(h('p', {}, '문장을 준비하고 있습니다.'));
  try {
    list = (await api(`/api/sentences${category ? `?category=${category}` : ''}`)).sentences;
  } catch (err) {
    stage.replaceChildren(h('p', { class: 'text-red' }, err.message), ...menu);
    return;
  }
  at = 0;
  answers = [];
  show();
}

stage.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => {
  mode = b.dataset.mode;
  modelFirst = document.querySelector('#model-first').checked;
  start();
}));
window.addEventListener('pagehide', halt);
