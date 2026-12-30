/** 짝 맞추기: 왼쪽과 오른쪽을 하나씩 눌러 짝을 잇는다. 시간은 재지 않는다. */
import { h, api, num } from './dom.js';
import * as sound from './sound.js';

const root = document.querySelector('#pairs');
const board = document.querySelector('#pair-board');
const list = document.querySelector('#pair-done');
const count = document.querySelector('#pair-count');
const result = document.querySelector('#pair-result');
const { id, join, next, nextTitle } = root.dataset;

const shuffle = (items) => items.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(([, v]) => v);

async function start() {
  result.hidden = true;
  list.replaceChildren();
  const { pairs } = await api(`/api/pairs/${id}`);
  const first = new Map(); // 처음 고른 짝. 이것으로 채점한다.
  let picked = null;
  let left = pairs.length;
  const drawCount = () => { count.textContent = `${pairs.length - left}/${pairs.length}`; };

  function matched(pair) {
    left -= 1;
    sound.correct(pairs.length - left);
    const ok = first.get(pair.key) === pair.right;
    list.prepend(h('li', {},
      h('p', {}, h('strong', { class: 'en', lang: 'en' }, `${pair.left} ${join} ${pair.right}`), ` ${pair.meaning}`, ok ? null : h('span', { class: 'text-red' }, ' 다시 보기')),
      h('p', { class: 'en', lang: 'en' }, pair.example), h('p', { class: 'text-soft' }, pair.translation)));
    drawCount();
    if (left === 0) finish();
  }

  function pick(card) {
    if (!picked || picked.side === card.side) {
      picked?.el.classList.remove('picked');
      picked = picked === card ? null : card;
      picked?.el.classList.add('picked');
      return;
    }
    const [a, b] = card.side === 'left' ? [card, picked] : [picked, card];
    picked.el.classList.remove('picked');
    picked = null;
    if (!first.has(a.pair.key)) first.set(a.pair.key, b.pair.right);
    if (a.pair === b.pair) {
      [a, b].forEach((c) => { c.el.disabled = true; c.el.classList.add('done'); });
      matched(a.pair);
      return;
    }
    sound.wrong();
    [a, b].forEach((c) => { c.el.classList.add('miss'); setTimeout(() => c.el.classList.remove('miss'), 450); });
  }

  const column = (side, items) => h('div', {}, items.map((pair) => {
    const card = { side, pair };
    card.el = h('button', { type: 'button', onclick: () => pick(card) }, h('span', { class: 'en', lang: 'en' }, pair[side]),
      side === 'left' ? h('small', {}, pair.meaning) : null);
    return card.el;
  }));
  board.replaceChildren(column('left', pairs), column('right', shuffle(pairs)));
  board.hidden = false;
  drawCount();

  async function finish() {
    const missed = pairs.filter((p) => first.get(p.key) !== p.right);
    let saved = null;
    let error = null;
    try {
      saved = await api('/api/drill/lesson', { answers: pairs.map((p) => ({ key: p.key, answer: first.get(p.key) })) });
    } catch (err) { error = err.message; }
    board.hidden = true;
    const again = h('button', { class: 'btn btn-lg btn-ink', onclick: start }, `다음 ${pairs.length}쌍`);
    result.replaceChildren(
      h('h2', {}, missed.length ? `${pairs.length}쌍 가운데 ${pairs.length - missed.length}쌍을 한 번에 맞혔습니다` : '모두 한 번에 맞혔습니다'),
      saved ? h('p', {}, `오늘 ${num(saved.today.answered)}문제를 풀었습니다. ${missed.length ? '틀린 짝은 다음 판에 먼저 나옵니다.' : ''}`)
        : h('p', { class: 'text-red' }, `결과를 저장하지 못했습니다. ${error}`),
      h('div', { class: 'toolbar' }, again, next ? h('a', { class: 'btn btn-lg btn-outline-ink', href: next }, nextTitle) : null));
    result.hidden = false;
    again.focus();
  }
}
start().catch((err) => { result.replaceChildren(h('p', { class: 'text-red' }, err.message)); result.hidden = false; });
