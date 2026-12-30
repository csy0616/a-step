/** LC 모의고사. 음성은 한 번만 나오고, 끝나면 잠깐의 마킹 시간 뒤 다음으로 넘어간다. */
import { h, api, num } from './dom.js';
import { speak, stop as stopVoice, hasVoice, castVoices } from './speech.js';
import * as player from './player.js';
import { details } from './explain.js';
import * as sound from './sound.js';

const { size } = document.querySelector('main').dataset;
const $ = (id) => document.querySelector(`#${id}`);
const stage = $('stage');
const url = `/api/mock/lc/${size}`;
const PARTS = { 2: '질문을 듣고 알맞은 대답을 고르세요. 질문과 보기는 화면에 나오지 않습니다.', 3: '대화를 듣고 세 문제에 답하세요.', 4: '담화를 듣고 세 문제에 답하세요.' };

let questions = [];
let groups = [];
let at = -1;
let timer = 0;
let turn = 0; // 지난 묶음의 음성이 끝나며 보내는 신호를 무시한다.
let voiceOk = true;
let running = false;

const announce = (text) => { $('state').textContent = text; $('state').hidden = !text; };
function quiet() {
  turn += 1;
  clearInterval(timer);
  stopVoice();
  player.stop();
}

/** 녹음 파일이나 브라우저 음성을 끝까지 들려준다. */
async function play(q) {
  if (q.files) {
    const list = Object.values(q.files);
    const audio = player.play(list[Math.floor(Math.random() * list.length)]);
    await new Promise((done) => {
      audio.addEventListener('ended', done);
      audio.addEventListener('error', done);
    });
  } else if (voiceOk) {
    await speak(q.audio, { cast: await castVoices(q.audio) });
  }
}

function countdown(seconds) {
  let left = seconds;
  const label = () => announce(`마킹 시간 ${left}초`);
  label();
  timer = setInterval(() => {
    left -= 1;
    if (left <= 0) advance(); else label();
  }, 1000);
}

function choiceList(q, number) {
  const buttons = q.choices.map((text, i) => h('button', {
    class: 'choice en', lang: 'en', 'aria-pressed': 'false', 'aria-label': q.hideChoices && voiceOk ? `${number}번 ${'ABC'[i]}` : null,
    onclick() {
      q.given = text;
      buttons.forEach((b, j) => {
        b.setAttribute('aria-pressed', String(i === j));
        b.querySelector('.bubble').classList.toggle('filled', i === j);
      });
    },
  }, h('span', { class: 'bubble' }, 'ABCD'[i]), h('span', { class: 'choice-text' }, q.hideChoices && voiceOk ? '' : text)));
  return h('div', { class: 'choices' }, buttons);
}

async function advance() {
  quiet();
  at += 1;
  if (at >= groups.length) { finish(); return; }
  const group = groups[at];
  const first = questions.indexOf(group[0]);
  const { part } = group[0];
  $('count').textContent = `${first + group.length}/${questions.length}`;
  const next = h('button', { class: 'btn btn-ink', id: 'next', disabled: true, onclick: advance }, at === groups.length - 1 ? '채점하기' : '다음');
  stage.replaceChildren(h('section', { class: 'sheet question' },
    h('div', { class: 'q-label' }, h('span', {}, `Part ${part}`)),
    h('p', { class: 'text-soft small' }, PARTS[part]),
    ...group.flatMap((q, i) => [
      h('p', { class: 'q-prompt en', lang: part === 2 ? null : 'en' }, part === 2 ? `${first + i + 1}번` : `${first + i + 1}. ${q.prompt}`),
      choiceList(q, first + i + 1),
    ]),
    voiceOk || group[0].files ? null : h('div', { class: 'transcript' }, group[0].audio.map((l) => h('p', { class: 'en', lang: 'en' }, l.text))),
    h('div', { class: 'toolbar' }, next)));
  scrollTo(0, 0);
  announce('듣는 중입니다.');
  const mine = turn;
  await new Promise((done) => { setTimeout(done, 700); });
  if (mine !== turn) return;
  await play(group[0]);
  if (mine !== turn) return;
  next.disabled = false;
  // 음성이 없으면 읽어야 하므로 시간을 더 준다.
  countdown((part === 2 ? 5 : 8 * group.length) * (voiceOk || group[0].files ? 1 : 3));
}

async function finish() {
  quiet();
  running = false;
  announce('');
  $('count').textContent = '';
  stage.replaceChildren(h('section', { class: 'sheet' }, h('p', {}, '채점하고 있습니다.')));
  try {
    result(await api(url, { answers: questions.map((q) => ({ key: q.key, answer: q.given })) }));
  } catch (err) {
    stage.replaceChildren(h('section', { class: 'sheet' }, h('p', { class: 'text-red' }, `채점하지 못했습니다. ${err.message}`),
      h('button', { class: 'btn btn-ink', onclick: finish }, '다시 채점하기')));
  }
}

function result(r) {
  if (r.correct / r.total >= 0.8) sound.fanfare();
  const wrong = r.results.filter((x) => !x.correct);
  const rows = [2, 3, 4].map((part) => {
    const mine = r.results.filter((x) => x.part === part);
    return h('li', {}, h('span', {}, h('strong', {}, `Part ${part}`)), h('span', {}, `${mine.filter((x) => x.correct).length}/${mine.length} 정답`));
  });
  stage.replaceChildren(h('section', { class: 'sheet question' },
    h('h2', {}, 'LC를 끝냈습니다'),
    h('p', { class: 'result-score' }, `${r.correct}/${r.total}`),
    h('ul', { class: 'slow-list' }, rows),
    h('p', {}, `오늘 ${num(r.today.answered)}문제를 풀었습니다. 틀린 문제는 `, h('a', { href: '/notes' }, '오답 노트'), '에 모아 두었습니다.'),
    h('div', { class: 'toolbar' }, h('a', { class: 'btn btn-lg btn-ink', href: '/reading/' + size }, '이어서 RC 보기'), h('a', { class: 'btn btn-lg btn-outline-ink', href: '/mock' }, '모의고사 화면으로')),
    wrong.length ? h('h3', { class: 'mt-4' }, `틀린 문제 ${wrong.length}개`) : null,
    h('ul', { class: 'result-list' }, wrong.map((x) => h('li', {},
      h('p', { class: 'text-soft' }, `${r.results.indexOf(x) + 1}번, Part ${x.part}`),
      x.part === 2 ? null : h('p', { class: 'en', lang: 'en' }, x.prompt),
      h('p', {}, h('strong', {}, '정답: '), h('span', { class: 'en', lang: 'en' }, x.answer), h('span', { class: 'text-soft' }, x.given === null ? ' (답하지 못함)' : ` (내 답: ${x.given})`)),
      ...details(x, { given: x.given }))))));
  scrollTo(0, 0);
}

async function start() {
  try {
    [{ questions }, voiceOk] = await Promise.all([api(url), hasVoice()]);
  } catch (err) {
    stage.replaceChildren(h('section', { class: 'sheet' }, h('p', { class: 'text-red' }, err.message), h('a', { class: 'btn btn-ink', href: '/mock' }, '돌아가기')));
    return;
  }
  questions.forEach((q) => { q.given = null; });
  groups = [];
  for (const q of questions) {
    if (q.group && groups.at(-1)?.[0].group === q.group) groups.at(-1).push(q);
    else groups.push([q]);
  }
  const begin = h('button', { class: 'btn btn-lg btn-ink', onclick: () => { running = true; advance(); } }, '시작하기');
  stage.replaceChildren(h('section', { class: 'sheet' },
    h('h2', {}, `${questions.length}문제를 이어서 풉니다`),
    h('p', {}, '음성은 한 번만 나옵니다. 음성이 끝나면 마킹 시간이 흐르고 저절로 넘어가며, 지난 문제로는 돌아갈 수 없습니다.'),
    voiceOk ? null : h('p', { class: 'notice notice-red' }, '이 브라우저에는 영어 음성이 없어 일부 문제를 글로 보여 드립니다. 크롬이나 엣지에서 보면 소리로 풉니다.'),
    begin));
  begin.focus();
}

window.addEventListener('beforeunload', (e) => { if (running) e.preventDefault(); });
window.addEventListener('pagehide', quiet);
start();
