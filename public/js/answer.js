/** 오픽 답변 만들기. 1단계는 한 칸씩, 2단계는 말머리만, 3단계는 질문만 보고 말한다. */
import { h, api, num } from './dom.js';
import { speak, stop as stopSpeech, hasVoice } from './speech.js';
import { canListen, listen } from './listen.js';
import { LINKERS, findLinkers } from './answer.mjs';

const STEPS = JSON.parse(document.querySelector('main').dataset.frame);
const setup = document.querySelector('#setup');
const stage = document.querySelector('#stage');
const LIMIT = 150;
const TARGET = { 1: 60, 2: 60, 3: 90 };
let stopAll = () => {};

/** 말머리에서 화면에 보여 준 표현을 실제로 말했는지 본다. */
const plain = (s) => s.toLowerCase().replace(/[^a-z' ]/g, ' ').replace(/\s+/g, ' ').trim();

function starterList(step, level) {
  return h('ul', { class: 'starters' }, step[2].map(([en, ko]) => h('li', { 'data-phrase': plain(en) },
    h('span', { class: 'en', lang: 'en' }, en), level === 1 ? h('span', { class: 'text-soft' }, ko) : null)));
}

async function begin(level) {
  const { value: id, dataset: q } = document.querySelector('[name="question"]:checked');
  const useMic = canListen && document.querySelector('#use-mic').checked;
  setup.hidden = true;
  stage.hidden = false;
  let step = 0;
  let startedAt = 0;
  let firstAt = null;
  let transcript = '';
  let timer = 0;
  let stopListening = () => {};
  let closed = false;

  const time = h('strong', { class: 'match-time' }, '0초');
  const bar = h('span');
  const status = h('p', { class: 'say-state', role: 'status' });
  const used = h('div', { class: 'chip-row used', 'aria-live': 'polite' });
  const cards = STEPS.map((s, i) => h('li', { class: 'cue' }, h('h3', {}, `${i + 1}. ${s[0]}`),
    level === 1 ? h('p', {}, s[1]) : null, level < 3 ? starterList(s, level) : null));
  const next = h('button', { class: 'btn btn-lg btn-ink', onclick: () => (step < STEPS.length - 1 ? move(step + 1) : finish()) });
  const end = h('button', { class: 'btn btn-lg btn-outline-ink', onclick: () => finish() }, '답변 끝내기');
  const seconds = () => Math.floor((performance.now() - startedAt) / 1000);

  function move(n) {
    step = n;
    cards.forEach((c, i) => { c.classList.toggle('now', i === n); c.classList.toggle('past', i < n); });
    next.textContent = n < STEPS.length - 1 ? `다음 칸: ${STEPS[n + 1][0]}` : '답변 끝내기';
    end.hidden = n === STEPS.length - 1 && level < 3;
    cards[n].scrollIntoView({ block: 'nearest' });
  }

  function onText(text) {
    transcript = text;
    firstAt ??= performance.now();
    status.textContent = '';
    used.replaceChildren(...findLinkers(text).map((l) => h('span', { class: 'chip on' }, l.phrase)));
    const said = ` ${plain(text)} `;
    stage.querySelectorAll('[data-phrase]').forEach((li) => li.classList.toggle('hit', said.includes(` ${li.dataset.phrase} `)));
  }

  function run() {
    if (closed) return;
    startedAt = performance.now();
    status.textContent = useMic ? '지금 첫마디를 꺼내세요' : '소리 내어 말하세요';
    if (level < 3) move(0);
    timer = setInterval(() => {
      time.textContent = `${seconds()}초`;
      bar.style.width = `${Math.min(100, (seconds() / TARGET[level]) * 100)}%`;
      if (level === 3 && useMic && firstAt === null && seconds() >= 5) status.textContent = '"Well, let me think about that." 이 한마디로 시작해도 됩니다.';
      if (seconds() >= LIMIT) finish();
    }, 250);
    if (useMic) {
      stopListening = listen({ onText, onError: (message) => { status.textContent = `${message} 시간만 재면서 이어 갑니다.`; } });
    }
    [next, end].forEach((b) => { b.disabled = false; });
  }

  stopAll = () => { closed = true; clearInterval(timer); stopListening(); stopSpeech(); };

  async function finish() {
    if (closed || !startedAt) return;
    const total = Math.max(1, seconds());
    stopAll();
    stage.replaceChildren(h('p', {}, '답변을 정리하고 있습니다.'));
    const body = { level, seconds: total, firstMs: firstAt === null ? null : Math.round(firstAt - startedAt), transcript: transcript ? transcript.slice(0, 5000) : null };
    let saved = null;
    let error = '';
    try { saved = await api(`/api/answers/${id}`, body); } catch (err) { error = err.message; }
    result({ level, id, q, total, firstMs: body.firstMs, transcript, saved, error });
  }

  const showQuestion = h('button', { class: 'btn btn-quiet', onclick: (e) => { questionText.hidden = false; e.currentTarget.hidden = true; } }, '질문 글로 보기');
  const questionText = h('div', { hidden: level === 3 }, h('p', { class: 'en q-prompt', lang: 'en' }, q.en), h('p', { class: 'text-soft' }, q.ko));
  [next, end].forEach((b) => { b.disabled = true; });
  stage.replaceChildren(...[
    questionText, level === 3 ? showQuestion : null,
    h('div', { class: 'recording' }, time, h('div', { class: 'rec-track' }, bar), h('span', { class: 'text-soft' }, `목표 ${TARGET[level]}초`)),
    status, used,
    level < 3 ? h('ol', { class: 'cues' }, cards) : null,
    h('div', { class: 'toolbar' }, level < 3 ? next : null, end, h('button', { class: 'btn btn-lg btn-quiet', onclick: back }, '질문 다시 고르기')),
  ].filter(Boolean));
  stage.scrollIntoView({ block: 'start' });

  if (await hasVoice()) {
    status.textContent = '질문을 들어 보세요. 끝나면 바로 시작합니다.';
    await speak([{ speaker: 'W', text: q.en }]);
  } else {
    questionText.hidden = false;
    status.textContent = '질문을 읽으세요. 곧 시작합니다.';
    await new Promise((done) => { setTimeout(done, 4000); });
  }
  run();
}

function back() {
  stopAll();
  stage.hidden = true;
  setup.hidden = false;
  setup.scrollIntoView({ block: 'start' });
}

/** 숫자마다 다음에 무엇을 하면 되는지 한 줄로 알려 준다. */
function advice({ level, total, firstMs, review }) {
  const tips = [];
  if (total < TARGET[level]) tips.push(`목표까지 ${TARGET[level] - total}초 남았습니다. 이유(because)나 예(for example)를 한 문장만 더 붙여 보세요.`);
  if (firstMs !== null && firstMs > 5000) tips.push('첫마디가 늦었습니다. 답이 떠오르지 않아도 "Well, let me think about that."으로 먼저 입을 여세요.');
  if (review) {
    const missing = Object.keys(LINKERS).filter((use) => use !== '대안과 부탁' && !review.linkers.some((l) => l.use === use));
    if (review.kinds < 3 && missing.length) tips.push(`이번에는 ${missing.slice(0, 2).join(', ')} 쪽 연결어가 없었습니다. ${missing.slice(0, 2).map((use) => LINKERS[use][0]).join(', ')} 같은 말을 하나씩 넣어 보세요.`);
    if (review.ands >= 6 && review.ands > review.linkers.length) tips.push(`and를 ${review.ands}번 썼습니다. 몇 개는 On top of that이나 After that으로 바꿔 보세요.`);
    if (['경험', '비교'].some((k) => document.title.startsWith(k)) && review.past < 4) tips.push(`과거형 동사가 ${review.past}개뿐입니다. 지난 일을 말할 때 was, went, had처럼 바꿨는지 확인하세요.`);
  }
  return tips.length ? tips : ['길이, 첫마디, 연결어가 모두 좋습니다. 다음 단계로 올라가 보세요.'];
}

function result({ level, q, total, firstMs, transcript, saved, error }) {
  const review = saved?.review ?? null;
  const previous = saved?.previous;
  const fact = (name, value, before) => h('div', {}, h('dt', {}, name), h('dd', {}, value), before ? h('small', { class: 'text-soft' }, `지난번 ${before}`) : null);
  const sample = h('p', { class: 'en sample', lang: 'en' }, highlight(q.sample));
  const nextLevel = level < 3 ? h('button', { class: 'btn btn-lg btn-ink', onclick: () => begin(level + 1) }, `${level + 1}단계로`) : null;
  stage.replaceChildren(...[
    h('h2', {}, `${total}초 동안 말했습니다`),
    error ? h('p', { class: 'text-red' }, `기록을 저장하지 못했습니다. ${error}`) : null,
    h('dl', { class: 'facts' },
      fact('답변 길이', `${total}초`, previous && `${previous.seconds}초`),
      firstMs === null ? null : fact('첫마디까지', `${(firstMs / 1000).toFixed(1)}초`, previous?.first_ms != null && `${(previous.first_ms / 1000).toFixed(1)}초`),
      review ? fact('말한 단어', `${num(review.words)}개`, previous?.words != null && `${previous.words}개`) : null,
      review ? fact('연결어', `${review.linkers.length}가지`, previous?.linkers != null && `${previous.linkers}가지`) : null),
    h('h3', { class: 'mt-4' }, '다음에는 이렇게'),
    h('ul', {}, advice({ level, total, firstMs, review }).map((t) => h('li', {}, t))),
    transcript ? h('details', {}, h('summary', {}, '알아들은 내용 보기'), h('p', { class: 'en', lang: 'en' }, highlight(transcript))) : null,
    h('h3', { class: 'mt-4' }, '예시 답변'),
    h('p', { class: 'text-soft' }, '색칠한 말이 연결어와 부사입니다. 하나만 골라 내 답변에 넣어 보세요.'),
    sample,
    h('div', { class: 'toolbar' }, nextLevel,
      h('button', { class: `btn btn-lg ${nextLevel ? 'btn-outline-ink' : 'btn-ink'}`, onclick: () => begin(level) }, '같은 단계 다시'),
      h('button', { class: 'btn btn-lg btn-outline-ink', onclick: () => speak([{ speaker: 'W', text: q.sample }]) }, '예시 듣기'),
      h('button', { class: 'btn btn-lg btn-quiet', onclick: back }, '질문 다시 고르기')),
  ].filter(Boolean));
  stage.scrollIntoView({ block: 'start' });
}

/** 글 속의 연결어를 찾아 표시한다. */
function highlight(text) {
  const phrases = findLinkers(text).map((l) => l.phrase).sort((a, b) => b.length - a.length);
  if (!phrases.length) return [text];
  const pattern = new RegExp(`\\b(${phrases.join('|')})\\b`, 'gi');
  return text.split(pattern).map((part, i) => (i % 2 ? h('mark', {}, part) : part));
}

document.querySelectorAll('[data-level]').forEach((b) => b.addEventListener('click', () => begin(Number(b.dataset.level))));
if (!canListen) {
  const box = document.querySelector('#use-mic');
  box.checked = false;
  box.disabled = true;
  box.parentElement.append(' 이 브라우저는 지원하지 않아 시간만 잽니다.');
}
window.addEventListener('pagehide', () => stopAll());
