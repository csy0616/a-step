/** 게임 센터. 한 단계를 풀고 별을 받는다. 틀린 문제는 끝에 한 번 더 나온다. */
import { h, api, num } from './dom.js';
import * as sound from './sound.js';
import { speak, stop, hasVoice } from './speech.js';

const root = document.querySelector('#game');
const stageName = document.querySelector('#stage-name');
const { id } = root.dataset;

const shuffle = (list) => list.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(([, v]) => v);
const say = (text) => speak([{ speaker: 'F', text }], { rate: 0.9 });
let timers = [];
let keys = null; // 지금 문제의 숫자 키 처리
const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };
const clear = () => { timers.forEach(clearTimeout); timers = []; keys = null; };

document.addEventListener('keydown', (e) => {
  if (keys && /^[1-4]$/.test(e.key) && !(e.target instanceof HTMLInputElement)) keys(Number(e.key) - 1);
});

async function start(stage) {
  clear();
  const round = await api(`/api/games/${id}${stage ? `?stage=${stage}` : ''}`);
  const voice = await hasVoice();
  stageName.textContent = `${round.stage}/${round.stages}단계`;
  const total = round.items.length;
  if (round.kind === 'memory') return memory(round);
  const queue = round.items.map((item) => ({ item, again: false }));
  const missed = [];
  let correct = 0;
  let combo = 0;
  let best = 0;
  let n = 0;

  function next() {
    clear();
    if (!queue.length) return finish(round, correct, total, best, missed);
    const { item, again } = queue.shift();
    n += 1;
    const status = h('p', { class: 'text-soft small' }, again ? '틀린 문제를 한 번 더' : `${Math.min(n, total)} / ${total}${combo > 1 ? `, ${combo}연속` : ''}`);
    const feedback = h('p', { class: 'game-feedback', role: 'status' });
    let answered = false;

    function done(ok, chosen) {
      if (answered) return;
      answered = true;
      clear();
      stop();
      if (ok) {
        if (!again) correct += 1;
        combo += 1;
        best = Math.max(best, combo);
        sound.correct(combo);
        feedback.textContent = `정답! ${item.note ?? ''}`;
        later(next, 900);
        return;
      }
      combo = 0;
      sound.wrong();
      if (!again) { missed.push(item.note ?? item.answer); queue.push({ item, again: true }); }
      feedback.textContent = `${chosen === null ? '시간이 지났어요. ' : ''}정답은 ${item.answer}. ${item.note ?? ''}`;
      feedback.classList.add('text-red');
      const go = h('button', { type: 'button', class: 'btn btn-ink', onclick: next }, '다음');
      root.append(go);
      go.focus();
    }

    const hidden = item.hidden && voice;
    const head = [
      status,
      h('p', { class: `game-prompt ${item.en ? 'en' : ''}`, lang: item.en ? 'en' : null }, item.hidden && !voice ? item.say : item.prompt),
      item.sub ? h('p', { class: 'game-sub' }, item.sub) : null,
      item.say && voice ? h('button', { type: 'button', class: 'btn btn-outline-ink btn-sm', onclick: () => say(item.say) }, '다시 듣기') : null,
      item.hidden && !voice ? h('p', { class: 'text-soft small' }, '이 기기에는 영어 음성이 없어 글자로 보여 드립니다.') : null,
    ];
    const body = round.kind === 'spell' ? spell(item, done) : round.kind === 'type' ? typing(item, done) : choices(item, done);
    root.replaceChildren(...head.filter(Boolean), body, feedback);
    if (round.seconds) {
      const bar = h('div', { class: 'game-bar', 'aria-hidden': 'true' }, h('div'));
      root.prepend(bar);
      bar.firstChild.animate([{ width: '100%' }, { width: '0%' }], { duration: round.seconds * 1000, fill: 'forwards' });
      later(() => done(false, null), round.seconds * 1000);
    }
    if (round.kind === 'rain') fall(root, done);
    if (hidden || (item.say && voice && !item.hidden)) say(item.say);
  }
  next();
}

function choices(item, done) {
  const buttons = item.choices.map((choice, i) => h('button', {
    type: 'button', class: `btn btn-outline-ink btn-lg ${/^[a-z]/i.test(choice) ? 'en' : ''}`,
    onclick: () => done(choice === item.answer, choice),
  }, h('small', { 'aria-hidden': 'true' }, `${i + 1} `), choice));
  keys = (i) => buttons[i]?.click();
  return h('div', { class: 'game-choices' }, buttons);
}

function typing(item, done) {
  const input = h('input', { class: 'form-control form-control-lg en', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': '영어 단어', lang: 'en' });
  const form = h('form', { class: 'game-type' }, h('p', { class: 'text-soft' }, item.hint), input,
    h('button', { class: 'btn btn-ink btn-lg' }, '확인'));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (input.value.trim()) done(input.value.trim().toLowerCase() === item.answer.toLowerCase(), input.value);
  });
  later(() => input.focus(), 30);
  return form;
}

function spell(item, done) {
  const made = h('p', { class: 'game-made en', lang: 'en' });
  let text = '';
  const used = [];
  let letters = shuffle([...item.answer]);
  if (letters.join('') === item.answer) letters = letters.reverse();
  const tiles = letters.map((letter) => h('button', {
    type: 'button', class: 'btn btn-outline-ink btn-lg en',
    onclick: (e) => {
      text += letter;
      used.push(e.currentTarget);
      e.currentTarget.disabled = true;
      made.textContent = text;
      if (text.length === item.answer.length) done(text === item.answer, text);
    },
  }, letter));
  const undo = h('button', { type: 'button', class: 'btn btn-quiet', onclick: () => {
    const tile = used.pop();
    if (!tile) return;
    tile.disabled = false;
    text = text.slice(0, -1);
    made.textContent = text;
  } }, '한 글자 지우기');
  return h('div', {}, made, h('div', { class: 'game-tiles-row' }, tiles), undo);
}

/** 단어 비: 낱말이 8초 동안 떨어진다. 움직임을 줄인 기기에서는 시간 막대만 보인다. */
function fall(box, done) {
  const word = box.querySelector('.game-prompt');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  word.classList.add('falling');
  if (!still) word.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(9rem)' }], { duration: 8000, fill: 'forwards' });
  later(() => done(false, null), 8000);
}

function memory(round) {
  const open = [];
  let flips = 0;
  let found = 0;
  const cards = shuffle(round.items.flatMap((p, key) => [{ key, text: p.term, en: true }, { key, text: p.meaning }]));
  const status = h('p', { class: 'text-soft', role: 'status' }, '카드를 두 장씩 뒤집어 짝을 찾으세요. 적게 뒤집을수록 별이 많습니다.');
  const grid = h('div', { class: 'memory-grid' }, cards.map((card) => {
    card.el = h('button', { type: 'button', 'aria-label': '뒤집힌 카드' }, '?');
    card.el.addEventListener('click', () => {
      if (open.length === 2 || open.includes(card) || card.done) return;
      card.el.textContent = card.text;
      card.el.classList.add('open');
      card.el.removeAttribute('aria-label');
      open.push(card);
      if (open.length < 2) return;
      flips += 1;
      const [a, b] = open;
      if (a.key === b.key) {
        found += 1;
        [a, b].forEach((c) => { c.done = true; c.el.classList.add('done'); });
        open.length = 0;
        sound.correct(found);
        // 여섯 쌍을 9번 안에 찾으면 별 셋, 13번이면 둘, 18번이면 하나
        if (found === round.items.length) {
          const score = flips <= 9 ? 6 : flips <= 13 ? 5 : flips <= 18 ? 4 : 3;
          later(() => finish(round, score, round.items.length, found, [], `${flips}번 뒤집어 찾았습니다`), 700);
        }
        return;
      }
      later(() => {
        [a, b].forEach((c) => { c.el.textContent = '?'; c.el.classList.remove('open'); c.el.setAttribute('aria-label', '뒤집힌 카드'); });
        open.length = 0;
      }, 900);
    });
    return card.el;
  }));
  root.replaceChildren(status, grid);
}

async function finish(round, correct, total, combo, missed, line) {
  clear();
  let saved = null;
  let error = null;
  try {
    saved = await api(`/api/games/${id}`, { stage: round.stage, correct, combo });
  } catch (err) { error = err.message; }
  const stars = saved?.stars ?? 0;
  if (stars) sound.fanfare();
  const more = round.stage < round.stages;
  const go = h('button', { type: 'button', class: 'btn btn-ink btn-lg', onclick: () => run(stars && more ? round.stage + 1 : round.stage) },
    stars && more ? '다음 단계' : '다시 하기');
  const jump = h('input', { type: 'number', class: 'form-control', min: 1, max: round.stages, value: round.stage, 'aria-label': '단계 번호' });
  const form = h('form', { class: 'game-jump' }, jump, h('button', { class: 'btn btn-outline-ink' }, '단계로 가기'));
  form.addEventListener('submit', (e) => { e.preventDefault(); if (jump.checkValidity()) run(Number(jump.value)); });
  root.replaceChildren(
    h('h2', {}, stars ? `${round.stage}단계 통과` : '조금만 더'),
    h('p', { class: 'game-stars', 'aria-label': `별 ${stars}개` }, '★'.repeat(stars) + '☆'.repeat(3 - stars)),
    h('p', {}, line ?? `${total}문제 가운데 ${correct}개를 한 번에 맞혔습니다.`),
    ...(saved ? [h('p', { class: 'text-soft' }, `오늘 ${num(saved.today.answered)}문제, 연속 ${saved.streak}일째`)] : [h('p', { class: 'text-red' }, `결과를 저장하지 못했습니다. ${error}`)]),
    ...(missed.length ? [h('h3', {}, '다시 볼 것'), h('ul', {}, missed.map((m) => h('li', {}, m)))] : []),
    h('div', { class: 'toolbar' }, go, h('a', { class: 'btn btn-outline-ink btn-lg', href: '/games' }, '다른 게임')),
    form,
  );
  go.focus();
}

const run = (stage) => start(stage).catch((err) => root.replaceChildren(h('p', { class: 'text-red' }, err.message)));
run();
