import { h, api, sheep, num } from './dom.js';
import * as sound from './sound.js';

const grid = document.querySelector('#grid');
const clock = document.querySelector('#clock');
const result = document.querySelector('#result');
const PENALTY_MS = 2000;

const shuffle = (list) => list.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(([, v]) => v);

async function start() {
  result.hidden = true;
  grid.hidden = false;
  const scope = localStorage.getItem('scope') === 'all' ? '?scope=all' : '';
  const { pairs } = await api(`/api/drill/match${scope}`);
  const missed = new Set();
  let picked = null;
  let left = pairs.length;
  let begin = null;
  let penalty = 0;
  let locked = false;
  const elapsed = () => (begin === null ? 0 : performance.now() - begin + penalty);
  const timer = setInterval(() => { clock.textContent = `${(elapsed() / 1000).toFixed(1)}초`; }, 100);

  async function finish() {
    clearInterval(timer);
    const time = Math.max(1, Math.round(elapsed() / 100));
    clock.textContent = `${(time / 10).toFixed(1)}초`;
    sound.fanfare();
    // 기록은 여덟 쌍을 모두 맞춰야 남으므로 최종 답을 보낸다. 헷갈린 단어는 따로 알려 준다.
    let saved = null;
    let error = null;
    try {
      saved = await api('/api/drill/match', { time, answers: pairs.map((p) => ({ key: p.key, answer: p.meaning })) });
    } catch (err) { error = err.message; }
    grid.hidden = true;
    const again = h('button', { class: 'btn btn-ink btn-lg', onclick: start }, '한 판 더');
    result.replaceChildren(
      h('h2', {}, saved?.record?.isRecord ? '최고 기록입니다' : '모두 맞췄습니다'),
      h('p', { class: 'result-score' }, `${(time / 10).toFixed(1)}초`),
      h('div', { class: 'earned' }, sheep()),
      saved ? h('p', {}, `최고 ${(saved.record.best / 10).toFixed(1)}초, 오늘 ${num(saved.today.answered)}문제`) : h('p', { class: 'text-red' }, `기록을 저장하지 못했습니다. ${error}`),
      missed.size ? h('p', {}, `헷갈린 단어: ${[...missed].join(', ')}`) : null,
      h('div', { class: 'toolbar' }, again, h('a', { class: 'btn btn-outline-ink btn-lg', href: '/drill' }, '다른 모드 고르기')),
    );
    result.hidden = false;
    again.focus();
  }

  function pick(card) {
    if (locked || card.el.classList.contains('gone')) return;
    begin ??= performance.now();
    if (!picked || picked.side === card.side) {
      picked?.el.classList.remove('picked');
      picked = picked === card ? null : card;
      picked?.el.classList.add('picked');
      return;
    }
    const pair = [picked, card];
    picked.el.classList.remove('picked');
    picked = null;
    if (pair[0].key === pair[1].key) {
      pair.forEach((c) => c.el.classList.add('gone'));
      left -= 1;
      sound.correct(pairs.length - left);
      if (left === 0) finish();
      return;
    }
    penalty += PENALTY_MS;
    missed.add(pair.find((c) => c.side === 'term').text);
    sound.wrong();
    locked = true;
    pair.forEach((c) => c.el.classList.add('miss'));
    setTimeout(() => { pair.forEach((c) => c.el.classList.remove('miss')); locked = false; }, 450);
  }

  const cards = shuffle(pairs.flatMap((p) => [
    { key: p.key, side: 'term', text: p.term }, { key: p.key, side: 'meaning', text: p.meaning },
  ]));
  grid.replaceChildren(...cards.map((card) => {
    card.el = h('button', { class: card.side === 'term' ? 'en' : '', lang: card.side === 'term' ? 'en' : null, onclick: () => pick(card) }, card.text);
    return card.el;
  }));
}
start().catch((err) => { result.replaceChildren(h('p', { class: 'text-red' }, err.message)); result.hidden = false; });
