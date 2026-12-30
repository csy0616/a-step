import { h, svg } from './dom.js';
import * as player from './player.js';

const WIDTH = 600;
const HEIGHT = 90;
const RANGE = 9; // 위아래로 9반음까지 그린다
const select = document.querySelector('#sentence');
const playAll = document.querySelector('#play-all');
const voices = [...document.querySelectorAll('.voice')];
const curves = await (await fetch('/audio/accent/pitch.json')).json();
const longest = () => Math.max(...voices.map((v) => curves[keyOf(v)].seconds));
const keyOf = (voice) => `${voice.dataset.speaker}-${select.value}`;
let rate = player.savedRate();
let turn = 0;

function draw(voice, scale) {
  const { points } = curves[keyOf(voice)];
  const x = (i) => ((i * 0.04) / scale) * WIDTH;
  const y = (p) => HEIGHT / 2 - (p / RANGE) * (HEIGHT / 2 - 6);
  // 소리가 끊긴 곳에서는 선도 끊는다.
  let path = '';
  points.forEach((p, i) => {
    if (p === null) return;
    const joined = points[i - 1] !== null && points[i - 1] !== undefined;
    path += `${joined ? 'L' : 'M'}${x(i).toFixed(1)} ${y(p).toFixed(1)}${joined ? '' : 'h1'}`;
  });
  voice.querySelector('.pitch').replaceChildren(
    svg('line', { x1: 0, x2: WIDTH, y1: HEIGHT / 2, y2: HEIGHT / 2, class: 'middle' }),
    svg('path', { d: path, class: 'curve' }),
    svg('line', { x1: 0, x2: 0, y1: 0, y2: HEIGHT, class: 'head' }));
}

function show() {
  player.stop();
  turn += 1;
  const { en, ko, point } = select.selectedOptions[0].dataset;
  document.querySelector('#sentence-en').textContent = en;
  document.querySelector('#sentence-ko').textContent = ko;
  document.querySelector('#sentence-point').textContent = point;
  const scale = longest();
  voices.forEach((v) => draw(v, scale));
}

/** 끝까지 들으면 true */
function listen(voice) {
  turn += 1;
  const mine = turn;
  const scale = longest();
  const head = voice.querySelector('.head');
  voices.forEach((v) => v.classList.toggle('playing', v === voice));
  const audio = player.play(`/audio/accent/${keyOf(voice)}.mp3`, rate);
  return new Promise((done) => {
    const finish = (whole) => { voice.classList.remove('playing'); done(whole); };
    const tick = () => {
      if (mine !== turn) { finish(false); return; }
      const at = String((audio.currentTime / scale) * WIDTH);
      head.setAttribute('x1', at);
      head.setAttribute('x2', at);
      if (audio.ended) finish(true);
      else requestAnimationFrame(tick);
    };
    audio.onerror = () => finish(false);
    tick();
  });
}

document.querySelector('#speeds').append(...player.SPEEDS.map((s) => h('button', {
  type: 'button', 'aria-pressed': String(s === rate),
  onclick(e) {
    rate = s;
    player.saveRate(s);
    player.setRate(s);
    e.currentTarget.parentElement.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
  },
}, `${s}배`)));
voices.forEach((v) => v.querySelector('button').addEventListener('click', () => listen(v)));
playAll.addEventListener('click', async () => {
  for (const voice of voices) if (!(await listen(voice))) return;
});
select.addEventListener('change', show);
show();
