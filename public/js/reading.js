/** 리딩 실전. 문제마다 쓴 시간을 재고, 목표보다 늦어지면 알려 준다. */
import { h, api, num, penMark } from './dom.js';
import { passageView, blankNumber } from './passage.js';
import { details } from './explain.js';
import * as sound from './sound.js';

const { set } = document.querySelector('main').dataset;
const $ = (id) => document.querySelector(`#${id}`);
const stage = $('stage');
const url = `/api/reading/${set}`;
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

let test = null;
let at = 0;
let startedAt = 0;
let enteredAt = 0;
let timer = 0;
let shownPassage = null;

const answered = () => test.questions.filter((q) => q.given !== null).length;
const elapsed = () => (performance.now() - startedAt) / 1000;
const spent = (q) => q.ms + (q === test.questions[at] ? performance.now() - enteredAt : 0);

/** 다른 문제로 옮기기 전에 지금 문제에 쓴 시간을 더해 둔다. */
function leave() {
  test.questions[at].ms = spent(test.questions[at]);
  enteredAt = performance.now();
}

function tick() {
  const used = elapsed();
  const left = Math.max(0, test.seconds - used);
  $('clock').textContent = clock(left);
  $('track').firstElementChild.style.transform = `scaleX(${left / test.seconds})`;
  $('track').classList.toggle('low', left < test.seconds * 0.15);

  const q = test.questions[at];
  // 지금까지 답한 문제의 목표 시간을 모두 더한 것과 실제로 쓴 시간을 비교한다.
  const should = test.questions.filter((x) => x.given !== null).reduce((sum, x) => sum + x.target, 0);
  const gap = Math.round(used - should - (q.given === null ? Math.min(spent(q) / 1000, q.target) : 0));
  $('pace').textContent = gap > 3 ? `목표보다 ${gap}초 늦음` : gap < -3 ? `목표보다 ${-gap}초 빠름` : '목표 속도';
  $('pace').classList.toggle('text-red', gap > 3);
  const mine = Math.floor(spent(q) / 1000);
  $('this-one').textContent = `이 문제 ${mine}초 / ${q.target}초`;
  const late = q.given === null && mine >= q.target * 2;
  $('nudge').hidden = !late;
  if (late) $('nudge').textContent = '목표의 두 배를 썼습니다. 하나를 찍고 넘어가세요. 표시해 두면 나중에 돌아올 수 있습니다.';
  if (left <= 0) finish(true);
}

function go(n) {
  leave();
  at = n;
  draw();
}

function choose(text) {
  const q = test.questions[at];
  q.given = text;
  const next = test.questions.findIndex((x, i) => i > at && x.given === null);
  if (at < test.questions.length - 1) go(next === -1 ? at + 1 : next);
  else { leave(); draw(); }
}

function draw() {
  const q = test.questions[at];
  const last = at === test.questions.length - 1;
  const flag = h('button', { class: 'btn btn-quiet', 'aria-pressed': String(q.flag), onclick() { q.flag = !q.flag; draw(); } }, q.flag ? '표시 지우기' : '나중에 볼 문제로 표시');
  const question = h('section', { class: 'sheet question' },
    h('div', { class: 'q-label' }, h('span', {}, `${at + 1}번, Part ${q.part}`), h('span', {}, `${answered()}/${test.questions.length} 답함`)),
    h('p', { class: `q-prompt ${q.part === 6 ? '' : 'en'}`, lang: q.part === 6 ? null : 'en' }, q.prompt),
    h('div', { class: 'choices' }, q.choices.map((text, i) => h('button', { class: 'choice en', lang: 'en', 'aria-pressed': String(q.given === text), onclick: () => choose(text) },
      h('span', { class: `bubble ${q.given === text ? 'filled' : ''}` }, 'ABCD'[i]), h('span', { class: 'choice-text' }, text)))),
    h('div', { class: 'toolbar' },
      at > 0 ? h('button', { class: 'btn btn-outline-ink', onclick: () => go(at - 1) }, '이전') : null,
      last ? null : h('button', { class: 'btn btn-outline-ink', onclick: () => go(at + 1) }, '다음'), flag));

  // 같은 지문의 문제를 옮겨 다닐 때 읽던 위치가 유지되도록 지문은 다시 그리지 않는다.
  const same = q.passage !== null && q.passage === shownPassage;
  const scroll = same ? stage.querySelector('.passage').scrollTop : 0;
  const passage = q.passage === null ? null : passageView(test.passages[q.passage], blankNumber(q.prompt));
  shownPassage = q.passage;
  stage.className = passage ? 'with-passage' : '';
  stage.replaceChildren(...[
    passage, question,
    h('nav', { class: 'answer-sheet', 'aria-label': '문제 옮겨 가기' }, test.questions.map((x, i) => h('button', {
      class: `bubble ${x.given !== null ? 'filled' : ''} ${x.flag ? 'flagged' : ''} ${i === at ? 'next' : ''}`,
      'aria-label': `${i + 1}번, ${x.given !== null ? '답함' : '아직'}${x.flag ? ', 표시함' : ''}`, 'aria-current': i === at ? 'true' : null, onclick: () => go(i),
    }, String(i + 1)))),
    h('div', { class: 'toolbar' }, h('button', { class: `btn btn-lg ${answered() === test.questions.length ? 'btn-ink' : 'btn-outline-ink'}`, onclick: () => finish(false) }, answered() === test.questions.length ? '채점하기' : `여기까지 채점하기 (${test.questions.length - answered()}문제 남음)`)),
  ].filter(Boolean));
  if (passage) passage.scrollTop = scroll;
  tick();
}

async function finish(timeUp) {
  clearInterval(timer);
  leave();
  timer = 0;
  ['track', 'pace-row', 'nudge'].forEach((id) => { $(id).hidden = true; });
  $('clock').textContent = '';
  stage.className = '';
  stage.replaceChildren(h('section', { class: 'sheet' }, h('p', {}, '채점하고 있습니다.')));
  const used = Math.min(elapsed(), test.seconds);
  try {
    result(await api(url, { answers: test.questions.map((q) => ({ key: q.key, answer: q.given, ms: Math.round(q.ms) })) }), used, timeUp);
  } catch (err) {
    stage.replaceChildren(h('section', { class: 'sheet' }, h('p', { class: 'text-red' }, `채점하지 못했습니다. ${err.message}`),
      h('button', { class: 'btn btn-ink', onclick: () => finish(timeUp) }, '다시 채점하기')));
  }
}

function result(r, used, timeUp) {
  const tried = r.results.filter((x) => x.given !== null);
  const longest = Math.max(...r.results.map((x) => (x.ms ?? 0) / 1000 / x.target), 2);
  const slow = tried.filter((x) => x.ms > x.target * 1300).sort((a, b) => b.ms / b.target - a.ms / a.target);
  const saved = Math.round(slow.reduce((sum, x) => sum + x.ms / 1000 - x.target, 0));
  const list = (title, items) => (items.length ? [h('h3', { class: 'mt-4' }, `${title} ${items.length}개`),
    h('ul', { class: 'result-list' }, items.map((x) => h('li', {},
      h('p', {}, h('strong', {}, `${r.results.indexOf(x) + 1}번 `), h('span', { class: 'text-soft' }, `Part ${x.part}, ${x.tag}, ${Math.round((x.ms ?? 0) / 1000)}초`)),
      h('p', { class: x.part === 6 ? '' : 'en', lang: x.part === 6 ? null : 'en' }, x.prompt),
      h('p', {}, h('strong', {}, '정답: '), h('span', { class: 'en', lang: 'en' }, x.answer), x.correct ? null : h('span', { class: 'text-soft' }, x.given === null ? ' (답하지 못함)' : ` (내 답: ${x.given})`)),
      ...details(x, { correct: x.correct, given: x.given }))))] : []);

  if (r.correct / r.total >= 0.8) sound.fanfare();
  const again = h('a', { class: 'btn btn-lg btn-ink', href: `/reading/${set}` }, '새 문제로 한 번 더');
  stage.replaceChildren(h('section', { class: 'sheet question' },
    h('h2', {}, timeUp ? '시간이 끝났습니다' : `${clock(used)} 만에 끝냈습니다`),
    h('p', { class: 'result-score' }, `${r.correct}/${r.total}`),
    h('p', {}, `${tried.length}문제에 답했고, 제한 시간은 ${clock(test.seconds)}이었습니다. 오늘 ${num(r.today.answered)}문제를 풀었습니다.`),
    slow.length ? h('p', { class: 'notice' }, `느렸던 ${slow.length}문제에 목표보다 ${saved}초를 더 썼습니다. Part 5라면 ${Math.floor(saved / 20)}문제를 풀 수 있는 시간입니다.`)
      : tried.length ? h('p', { class: 'notice' }, '모든 문제를 목표 시간 안팎으로 풀었습니다.') : null,
    r.stats.projection ? h('p', {}, '지금까지의 속도면 75분 안에 ', h('strong', {}, `${r.stats.projection.done}문제`), '까지 갈 수 있습니다.') : null,
    h('h3', { class: 'mt-4' }, '문제마다 쓴 시간'),
    h('p', { class: 'text-soft' }, '가로선이 목표 시간입니다. 빨간 막대는 목표를 넘긴 문제, 아래 표시는 맞고 틀림입니다.'),
    timeChart(r.results, longest),
    h('div', { class: 'toolbar' }, again, h('a', { class: 'btn btn-lg btn-outline-ink', href: '/reading' }, '느린 유형 보기')),
    ...list('틀린 문제', r.results.filter((x) => !x.correct)),
    ...list('맞혔지만 느린 문제', slow.filter((x) => x.correct))));
  stage.querySelectorAll('[data-height]').forEach((el) => { el.style.height = `${el.dataset.height}%`; });
  stage.querySelectorAll('.goal-line').forEach((el) => { el.style.bottom = `${100 / longest}%`; });
  scrollTo(0, 0);
}

const timeChart = (results, longest) => h('div', { class: 'time-chart', role: 'list' }, results.map((x, i) => {
  const ratio = (x.ms ?? 0) / 1000 / x.target;
  return h('div', { class: 'time-col', role: 'listitem', title: `${i + 1}번 ${Math.round((x.ms ?? 0) / 1000)}초`, 'aria-label': `${i + 1}번, ${Math.round((x.ms ?? 0) / 1000)}초, ${x.correct ? '맞음' : '틀림'}` },
    h('div', { class: 'time-space' }, h('span', { class: `bar ${ratio > 1 ? 'over' : ''}`, 'data-height': String((ratio / longest) * 100) }), h('i', { class: 'goal-line' })),
    h('small', {}, String(i + 1)), h('span', { class: 'time-mark' }, penMark(x.correct)));
}));

async function start() {
  try {
    test = await api(url);
  } catch (err) {
    stage.replaceChildren(h('section', { class: 'sheet' }, h('p', { class: 'text-red' }, err.message), h('a', { class: 'btn btn-ink', href: '/reading' }, '돌아가기')));
    return;
  }
  test.questions.forEach((q) => Object.assign(q, { given: null, ms: 0, flag: false }));
  const begin = h('button', { class: 'btn btn-lg btn-ink', onclick() {
    startedAt = performance.now();
    enteredAt = startedAt;
    $('track').hidden = false;
    $('pace-row').hidden = false;
    timer = setInterval(tick, 250);
    draw();
  } }, '시작하기');
  const count = (part) => test.questions.filter((q) => q.part === part).length;
  stage.replaceChildren(h('section', { class: 'sheet' },
    h('h2', {}, `${test.questions.length}문제, ${clock(test.seconds)}`),
    h('ul', {}, [5, 6, 7].filter(count).map((part) => h('li', {}, `Part ${part}: ${count(part)}문제, 한 문제 ${test.questions.find((q) => q.part === part).target}초`))),
    h('p', {}, '답을 고르면 바로 다음 문제로 넘어갑니다. 아래 번호를 눌러 언제든 돌아갈 수 있습니다. 키보드 A, B, C, D로도 답할 수 있습니다.'), begin));
  begin.focus();
}

document.addEventListener('keydown', (e) => {
  if (!timer || e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return;
  const n = 'abcd'.includes(e.key.toLowerCase()) ? 'abcd'.indexOf(e.key.toLowerCase()) : '1234'.indexOf(e.key);
  if (n >= 0) choose(test.questions[at].choices[n]);
});
window.addEventListener('beforeunload', (e) => { if (timer) e.preventDefault(); });
start();
