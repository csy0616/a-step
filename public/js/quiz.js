/** 단계 시험과 모든 양치기, 게임, 복습을 이 화면에서 진행한다. */
import { h, api, penMark, sheep, num } from './dom.js';
import { speak, stop as stopVoice, hasVoice, castVoices } from './speech.js';
import * as player from './player.js';
import { details, segment as group, REASONS } from './explain.js';
import { passageView, blankNumber } from './passage.js';
import * as sound from './sound.js';

const root = document.querySelector('.quiz');
const box = document.querySelector('#stage');
const hud = document.querySelector('#hud');
const track = document.querySelector('#time-track');
const banner = document.querySelector('#banner');
const { mode, step, unit, stage, tag, accent, next: nextLesson, nextTitle } = root.dataset;
const useTimer = root.dataset.timer === '1';
const goal = Number(root.dataset.goal);

const isExam = mode === 'stage';
const isGame = mode === 'sprint' || mode === 'survival';
/** 시간 제한 없이 가볍게 하는 게임 */
const isEasy = ['fork', 'steps', 'where'].includes(mode);
/** 녹음 파일이나 글만 쓰는 연습. 브라우저 음성을 기다리지 않는다. */
const usesFiles = isEasy || ['grammar', 'accent', 'linker', 'lesson'].includes(mode);
const PART5_SECONDS = 20;
const ACCENT_NAMES = { nz: '뉴질랜드', uk: '영국', us: '미국', au: '호주' };
const SPRINT_SECONDS = 60;
const EXAM_SECONDS = { meaning: 10, term: 10, listen: 12, blank: 20, grammar: 30, order: 60 };
/** 끝나면 이 연습을 고른 화면으로 돌아간다. */
const home = root.dataset.home || ({ grammar: '/reading', part2: '/listening', part3: '/listening', part4: '/listening', accent: '/listening', linker: '/opic', lesson: '/learn', notes: '/notes' }[mode] ?? '/drill');
const LETTERS = ['A', 'B', 'C', 'D'];

let queue = [];
let index = 0;
let answers = [];
let recent = [];
let combo = 0;
let comboUnbroken = false; // 앞 묶음에서 콤보가 이어졌는지
let comboBroken = false; // 자리를 비워 다음 답부터 콤보를 다시 세야 하는지
let points = 0;
let lives = 3;
let todayCount = Number(root.dataset.answered);
let voiceOk = true;
let playing = false;
let current = null;
let sprintEnd = 0;
let frame = 0;
let playedGroup = null;
let groupAccent = null; // 한 담화는 세 문제 동안 같은 발음으로 듣는다
let speed = 1; // 2배속 계단의 지금 속도
let shownAt = 0;

const multiplier = (c) => (c >= 20 ? 4 : c >= 10 ? 3 : c >= 5 ? 2 : 1);
const normalize = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f.,!?;:"“”]/g, '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();
const same = (a, b) => a !== null && normalize(a) === normalize(b);
function stopSpeech() {
  stopVoice();
  player.stop();
}
const isRoutine = mode === 'routine';
const url = isExam ? `/api/stage/${unit}/${stage}` : isRoutine ? `/api/routine/${step}` : `/api/drill/${mode}`;

function getUrl() {
  if (isExam || isRoutine) return url;
  const q = new URLSearchParams();
  if (localStorage.getItem('scope') === 'all') q.set('scope', 'all');
  if (tag) q.set('tag', tag);
  if (accent) q.set('accent', accent);
  if (recent.length) q.set('exclude', recent.slice(-150).join(','));
  return `${url}?${q}`;
}

// 화면 위쪽 ---------------------------------------------------------------

function drawHud() {
  const comboEl = combo >= 2 ? h('span', { class: 'combo' }, h('b', {}, String(combo)), ` 콤보${multiplier(combo) > 1 ? `, 점수 ${multiplier(combo)}배` : ''}`) : h('span');
  let left;
  if (mode === 'survival') {
    left = h('span', { class: 'lives', role: 'img', 'aria-label': `남은 목숨 ${lives}개` }, [0, 1, 2].map((i) => sheep(i < lives ? '' : 'lost')));
  } else if (mode === 'steps') left = h('span', { class: 'speed-now' }, `${speed.toFixed(1)}배속`);
  else if (mode === 'sprint') left = h('span', { id: 'sprint-left' }, `${SPRINT_SECONDS}초`);
  else left = h('span', {}, `${Math.min(index + 1, queue.length)}/${queue.length}`);
  const right = h('span', {}, isExam ? '' : isGame ? `${num(points)}점`
    : `오늘 ${num(todayCount + answers.length)}/${num(goal)}`);
  hud.replaceChildren(left, comboEl, right);
}

function setTimer(seconds, onEnd) {
  cancelAnimationFrame(frame);
  track.hidden = !seconds;
  if (!seconds) return;
  const bar = track.firstElementChild;
  const end = performance.now() + seconds * 1000;
  const tick = () => {
    const rest = Math.max(0, end - performance.now()) / (seconds * 1000);
    bar.style.transform = `scaleX(${rest})`;
    track.classList.toggle('low', rest < 0.3);
    if (rest > 0) frame = requestAnimationFrame(tick);
    else onEnd();
  };
  tick();
}

function secondsFor(q) {
  if (!useTimer) return 0;
  if (isExam) return EXAM_SECONDS[q.type] ?? 0;
  if (mode === 'survival') return Math.max(2.5, 8 - answers.length * 0.2) * (q.type === 'blank' ? 1.8 : 1);
  return 0;
}

/** 문법 양치기는 실제 시험의 20초를 몸에 익히는 연습이라, 시간이 지나도 끊지 않고 알려만 준다. */
function pace(q) {
  if (mode !== 'grammar' || !useTimer) return false;
  setTimer(PART5_SECONDS, () => announce('20초가 지났습니다. 시험이라면 하나를 고르고 넘어갈 때입니다.'));
  return true;
}

function announce(message) {
  banner.textContent = message;
  banner.hidden = !message;
}

// 문제 그리기 ---------------------------------------------------------------

/** 녹음 파일이 있는 문제(Part 4, 발음 듣기, 듣기 게임) */
function fileControls(q) {
  const accents = Object.keys(q.files);
  if (!q.group || q.group !== playedGroup) {
    groupAccent = accents.includes(accent) ? accent : accents[Math.floor(Math.random() * accents.length)];
  }
  let rate = mode === 'steps' ? speed : player.savedRate();
  const play = () => player.play(q.files[groupAccent], rate);
  if (!q.group || q.group !== playedGroup) play();
  playedGroup = q.group ?? null;
  return [
    h('div', { class: 'audio-row' },
      h('button', { class: 'btn btn-sm btn-ink', id: 'replay', onclick: play }, '다시 듣기'),
      isEasy ? null : group('빠르기', player.SPEEDS.map((s) => [s, `${s}배`]), rate, (value) => {
        rate = value;
        player.saveRate(value);
        if (player.isPlaying()) player.setRate(value); else play();
      }),
      accents.length > 1 ? group('발음', accents.map((a) => [a, ACCENT_NAMES[a]]), groupAccent, (value) => { groupAccent = value; play(); }) : null),
  ];
}

function audioControls(q) {
  const text = h('div', { class: 'transcript', hidden: true }, q.audio.map((l) => h('p', { class: 'en', lang: 'en' }, l.text)));
  if (!voiceOk) {
    if (q.type === 'meaning') return [];
    // 받아쓰기와 문장 만들기는 글로 보여 주면 답이 드러나므로 뜻만 보고 풀게 한다.
    if (q.input || q.tiles) return [h('p', { class: 'q-sub' }, '이 브라우저에는 영어 음성이 없습니다. 우리말 뜻을 보고 풀어 보세요.')];
    text.hidden = false;
    return [h('p', { class: 'q-sub' }, '이 브라우저에는 영어 음성이 없어 글로 보여 드립니다.'), text];
  }
  const cast = castVoices(q.audio);
  const play = async (rate) => speak(q.audio, { rate, cast: await cast });
  const row = h('div', { class: 'audio-row' },
    h('button', { class: 'btn btn-sm btn-outline-ink', id: 'replay', onclick: () => play(1) }, q.autoplay ? '다시 듣기' : '듣기'),
    h('button', { class: 'btn btn-sm btn-outline-ink', onclick: () => play(0.75) }, '천천히 듣기'),
    q.type === 'meaning' ? null : h('button', { class: 'btn btn-sm btn-quiet', onclick: (e) => { text.hidden = false; e.target.hidden = true; } }, '글로 보기'));
  if (q.autoplay && q.group !== playedGroup) play(1);
  if (q.group) playedGroup = q.group;
  return [row, text];
}

function choiceArea(q) {
  const isEnglish = !['meaning', 'listen', 'where'].includes(q.type);
  const buttons = q.choices.map((text, i) => h('button', {
    class: `choice ${isEnglish ? 'en' : ''}`, lang: isEnglish ? 'en' : null, onclick: () => submit(text),
  }, h('span', { class: 'bubble' }, LETTERS[i]), h('span', { class: 'choice-text' }, q.hideChoices && voiceOk ? '' : text)));
  return {
    el: h('div', { class: 'choices' }, buttons),
    pickByNumber: (n) => buttons[n]?.disabled === false && buttons[n].click(),
    lock(given, correct, reveal) {
      buttons.forEach((b, i) => {
        b.disabled = true;
        b.querySelector('.choice-text').textContent = q.choices[i];
        if (q.choices[i] === given) {
          b.querySelector('.bubble').classList.add('filled');
          if (reveal) b.append(penMark(correct));
        }
        if (reveal && q.choices[i] === q.answer) { b.classList.add('is-answer'); b.append(h('span', { class: 'verdict' }, '정답')); }
      });
    },
  };
}

function tileArea(q) {
  const line = h('div', { class: 'answer-line', 'aria-label': '만든 문장' });
  const pool = h('div', { class: 'tiles' });
  const done = h('button', { class: 'btn btn-ink', disabled: true, onclick: () => submit(textOf(line)) }, '문장 완성');
  const textOf = (el) => [...el.children].map((t) => t.textContent).join(' ');
  for (const word of q.tiles) {
    pool.append(h('button', {
      class: 'tile', lang: 'en',
      onclick(e) {
        const tile = e.currentTarget;
        (tile.parentElement === pool ? line : pool).append(tile);
        done.disabled = pool.children.length > 0;
        if (pool.children.length === 0) done.focus();
      },
    }, word));
  }
  return {
    el: h('div', {}, line, pool, done),
    lock() { done.hidden = true; [...line.children, ...pool.children].forEach((t) => { t.disabled = true; }); },
  };
}

function inputArea(q) {
  const input = h('input', { class: 'spell-input', lang: 'en', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': '들은 단어 쓰기' });
  const hint = h('button', { type: 'button', class: 'btn btn-quiet', onclick: () => { hint.replaceWith(h('span', { class: 'q-sub' }, q.hint)); input.focus(); } }, '힌트 보기');
  const form = h('form', { onsubmit: (e) => { e.preventDefault(); if (input.value.trim()) submit(input.value); } }, input,
    h('div', { class: 'toolbar' }, h('button', { class: 'btn btn-ink' }, '제출하기'), hint));
  return { el: form, focus: () => input.focus(), lock() { input.disabled = true; form.querySelector('.toolbar').hidden = true; } };
}

function showQuestion() {
  const q = queue[index];
  const area = q.tiles ? tileArea(q) : q.input ? inputArea(q) : choiceArea(q);
  current = { q, area, answered: false };
  announce('');
  const english = ['meaning', 'blank', 'grammar', 'talk', 'part3', 'part4', 'part5', 'part7', 'accent', 'linker'].includes(q.type) || (q.type === 'lesson' && !/[가-힣]/.test(q.prompt));
  box.classList.toggle('is-golden', Boolean(q.golden));
  box.replaceChildren(...[
    h('div', { class: 'q-label' }, h('span', {}, q.title ? `${q.label}, ${q.title}` : q.label), q.golden ? h('span', { class: 'golden-tag' }, '황금 문제 +50') : null),
    q.passage ? passageView(q.passage.docs, blankNumber(q.prompt)) : null,
    h('p', { class: `q-prompt ${english ? 'en' : ''} ${['meaning', 'term'].includes(q.type) ? 'big' : ''}`, lang: english ? 'en' : null }, q.prompt),
    q.sub ? h('p', { class: 'q-sub' }, q.sub) : null,
    ...(q.files ? fileControls(q) : q.audio && !isGame ? audioControls(q) : []),
    area.el,
  ].filter(Boolean));
  area.focus?.();
  drawHud();
  shownAt = performance.now();
  if (mode !== 'sprint' && !pace(q)) setTimer(secondsFor(q), () => submit(null));
}

// 답 처리 -----------------------------------------------------------------

function submit(given) {
  if (!playing || current.answered) return;
  current.answered = true;
  const { q, area } = current;
  answers.push({ key: q.key, answer: given, reset: comboBroken, ms: Math.round(performance.now() - shownAt) });
  comboBroken = false;
  recent.push(q.key.split(':')[1]);
  if (mode !== 'sprint') setTimer(0);

  if (isExam) {
    area.lock(given, null, false);
    setTimeout(advance, given === null ? 0 : 180);
    return;
  }

  const ok = same(given, q.answer);
  combo = ok ? combo + 1 : 0;
  if (ok) {
    points += 10 * multiplier(combo) + (q.golden ? 50 : 0);
    sound.correct(combo);
  } else {
    sound.wrong();
    lives -= 1;
  }
  if (mode === 'steps') speed = Math.min(2, Math.max(1, Math.round((speed + (ok ? 0.1 : -0.1)) * 10) / 10));
  area.lock(given, ok, true);
  drawHud();

  if (isGame) { setTimeout(advance, ok ? 220 : 900); return; }
  const explainAlways = ['response', 'part2', 'order', 'grammar', 'part5', 'part6', 'part7', 'linker', 'lesson'].includes(q.type) && mode !== 'grammar' && !isEasy && !q.isSort;
  if (ok && !explainAlways) { setTimeout(advance, isEasy ? 700 : 480); return; }
  if (!q.group) stopSpeech(); // 담화는 다음 문제를 위해 끝까지 들려준다
  showExplanation(q, ok, given);
}

function showExplanation(q, ok, given) {
  const answer = answers.at(-1);
  const next = h('button', { class: 'btn btn-ink', onclick: advance }, '다음 문제');
  const shown = q.tiles || q.input ? h('p', {}, h('strong', {}, ok ? '맞았습니다. ' : '정답: '), h('span', { class: 'en', lang: 'en' }, q.answer)) : null;
  box.append(h('div', { class: 'explain' }, shown, ...details(q, { correct: ok, given }),
    ok ? null : h('div', { class: 'why' }, h('span', {}, '왜 틀렸나요?'), group('틀린 이유', REASONS, null, (value) => { answer.reason = value; })), next));
  next.focus();
}

async function advance() {
  if (!playing) return;
  if (mode === 'survival' && lives <= 0) { finish(); return; }
  index += 1;
  if (isGame && queue.length - index < 8) refill();
  if (index >= queue.length) { finish(); return; }
  showQuestion();
}

let refilling = false;
async function refill() {
  if (refilling || answers.length > 220) return;
  refilling = true;
  try {
    const have = new Set(queue.map((q) => q.key));
    queue.push(...(await api(getUrl())).questions.filter((q) => !have.has(q.key)));
  } catch { /* 못 받아 오면 남은 문제까지만 진행한다 */ }
  refilling = false;
}

// 끝내기 ------------------------------------------------------------------

async function finish() {
  if (!playing) return;
  playing = false;
  cancelAnimationFrame(frame);
  track.hidden = true;
  stopSpeech();
  box.classList.remove('is-golden');
  box.replaceChildren(h('p', {}, '채점하고 있습니다.'));
  try {
    const body = { answers, continued: comboUnbroken };
    const saved = await api(url, body);
    if (isExam) showExamResult(saved);
    else showDrillResult(saved);
    answers = [];
  } catch (err) {
    const retry = h('button', { class: 'btn btn-ink', onclick: () => { playing = true; finish(); } }, '다시 저장하기');
    box.replaceChildren(h('p', { class: 'text-red' }, `결과를 저장하지 못했습니다. ${err.message}`),
      h('div', { class: 'toolbar' }, retry, h('button', { class: 'btn btn-outline-ink', onclick: () => location.reload() }, '처음부터 다시')));
  }
}

const flock = (answered) => h('div', { class: 'earned' }, Array.from({ length: Math.floor(answered / 10) }, () => sheep()));

function showExamResult(r) {
  const { answered: total, correct: score } = r;
  const wrong = r.results.filter((x) => !x.correct);
  if (r.passed) sound.fanfare();
  const again = h('button', { class: `btn btn-lg ${r.passed ? 'btn-outline-ink' : 'btn-ink'}`, onclick: () => { index = 0; start(); } }, r.passed ? '한 번 더 풀기' : '다시 도전하기');
  const need = Math.ceil(total * 0.8);
  hud.replaceChildren();
  box.replaceChildren(...[
    h('h2', {}, r.passed ? '통과했습니다' : `통과까지 ${need - score}개 모자랍니다`),
    h('p', { class: 'result-score' }, `${score}/${total}`),
    flock(total),
    h('p', {}, `${num(r.points)}점을 얻었고 오늘 ${num(r.today.answered)}문제를 풀었습니다.`),
    h('div', { class: 'toolbar' },
      r.passed && r.next ? h('a', { class: 'btn btn-lg btn-ink', href: `/unit/${r.next.unit}/${r.next.id}` }, `다음 단계: ${r.next.name}`) : null,
      again,
      r.passed ? null : h('a', { class: 'btn btn-lg btn-outline-ink', href: `/unit/${unit}/${stage}` }, '다시 공부하기'),
      h('a', { class: 'btn btn-lg btn-quiet', href: '/today' }, '오늘 화면으로')),
    wrong.length ? h('h3', { class: 'mt-4' }, `틀린 문제 ${wrong.length}개`) : null,
    h('ul', { class: 'result-list' }, wrong.map((x) => h('li', {},
      h('p', {}, h('strong', {}, '정답: '), x.answer),
      h('p', { class: 'text-soft' }, x.given === null ? '답하지 못함' : `내 답: ${x.given}`),
      ...details(x, { given: x.given })))),
  ].filter(Boolean));
  box.querySelector('a.btn-ink, button.btn-ink')?.focus({ preventScroll: true });
  scrollTo(0, 0);
}

function showDrillResult(r) {
  todayCount = r.today.answered;
  const spent = answers.reduce((sum, a) => sum + a.ms, 0) / Math.max(1, answers.length) / 1000;
  const title = r.record?.isRecord ? '최고 기록입니다' : mode === 'survival' ? '늑대에게 잡혔습니다' : mode === 'sprint' ? '60초가 끝났습니다' : `${r.answered}문제를 풀었습니다`;
  const reached = r.today.answered >= goal && r.today.answered - r.answered < goal;
  if (r.record?.isRecord || reached) sound.fanfare();
  const more = (mode === 'review' && r.due === 0) || (isRoutine && nextLesson) ? null
    : h('button', { class: 'btn btn-lg btn-ink', onclick: () => start() }, isGame ? '한 판 더' : mode === 'review' ? `남은 복습 ${r.due}개 풀기` : isEasy || isRoutine || (mode === 'lesson' && tag) ? '한 번 더' : mode === 'part3' ? '대화 3개 더' : mode === 'part4' ? '담화 3개 더' : '20문제 더');
  const best = { fork: `이번 최고 연속은 ${r.bestCombo}, 내 기록은 ${r.record?.best}연속입니다.`, steps: `${(r.record?.best / 100).toFixed(1)}배속까지 알아들은 것이 내 기록입니다.`, where: `내 기록은 ${r.record?.best}/15입니다.` }[mode];
  hud.replaceChildren();
  box.replaceChildren(...[
    h('h2', {}, title),
    h('p', { class: 'result-score' }, isGame ? `${num(r.points)}점` : `${r.correct}/${r.answered}`),
    flock(r.answered),
    h('p', {}, isGame
      ? `${r.correct}문제를 맞혔고 최고 콤보는 ${r.bestCombo}입니다. 내 최고 기록은 ${num(r.record.best)}점입니다.`
      : `${num(r.points)}점을 얻었습니다. 오늘 ${num(r.today.answered)}문제, 목표는 ${num(goal)}문제입니다.`),
    best ? h('p', {}, best) : null,
    mode === 'grammar' ? h('p', {}, `한 문제에 평균 ${spent.toFixed(1)}초 걸렸습니다. ${spent <= PART5_SECONDS ? '시험 속도 안에 들어왔습니다.' : `시험 속도인 ${PART5_SECONDS}초까지 ${(spent - PART5_SECONDS).toFixed(1)}초 줄여 봅시다.`} `, h('a', { href: '/reading' }, '느린 유형 보기')) : null,
    reached ? h('p', { class: 'notice' }, '오늘 목표를 채웠습니다.') : null,
    r.routine ? h('p', { class: 'notice' }, r.routine.finished
      ? `오늘 루틴 네 칸을 모두 끝냈습니다. 황금 양 한 마리, 연속 ${r.routine.streak}일째입니다.`
      : `연속 ${r.routine.streak}일째입니다. 남은 칸은 ${r.routine.steps.filter((s) => !s.done).map((s) => s.name).join(', ')}.`) : null,
    r.level.nextName ? h('p', { class: 'text-soft' }, `${r.level.nextName}까지 ${num(r.level.toNext)}점`) : null,
    mode === 'notes' && r.correct ? h('p', {}, '두 번 이어서 맞힌 문제는 정리됨으로 옮겨집니다.') : null,
    r.correct < r.answered && !['notes', 'match'].includes(mode) ? h('p', {}, `틀린 문제는 `, h('a', { href: '/notes' }, '오답 노트'), '에 모아 두었습니다.') : null,
    h('div', { class: 'toolbar' }, more,
      nextLesson ? h('a', { class: `btn btn-lg ${isRoutine ? 'btn-ink' : 'btn-outline-ink'}`, href: nextLesson }, `다음: ${nextTitle}`) : null,
      h('a', { class: `btn btn-lg ${more ? 'btn-outline-ink' : 'btn-ink'}`, href: home }, isRoutine ? '루틴 판으로' : mode === 'notes' ? '오답 노트로' : mode === 'lesson' ? (root.dataset.home && home !== '/learn' ? '설명 다시 보기' : '학습 목록으로') : '다른 모드 고르기')),
  ].filter(Boolean));
  (more ?? box.querySelector('a.btn') ?? box.querySelector('a')).focus({ preventScroll: true });
}

// 시작과 입력 ---------------------------------------------------------------

function runSprint() {
  sprintEnd = performance.now() + SPRINT_SECONDS * 1000;
  track.hidden = false;
  const tick = () => {
    if (!playing) return;
    const rest = Math.max(0, sprintEnd - performance.now());
    track.firstElementChild.style.transform = `scaleX(${rest / (SPRINT_SECONDS * 1000)})`;
    track.classList.toggle('low', rest < 10000);
    const label = document.querySelector('#sprint-left');
    if (label) label.textContent = `${Math.ceil(rest / 1000)}초`;
    if (rest <= 0) finish();
    else frame = requestAnimationFrame(tick);
  };
  tick();
}

async function start() {
  box.replaceChildren(h('p', {}, '문제를 준비하고 있습니다.'));
  // 양치기는 묶음이 바뀌어도 콤보가 이어진다. 게임과 시험은 매번 0부터 센다.
  comboUnbroken = !isExam && !isGame && combo > 0;
  if (!comboUnbroken) combo = 0;
  comboBroken = false;
  answers = [];
  index = 0;
  points = 0;
  lives = 3;
  playedGroup = null;
  speed = 1;
  try {
    const [data, ok] = await Promise.all([api(getUrl()), usesFiles ? true : hasVoice()]);
    voiceOk = ok;
    queue = data.questions;
  } catch (err) {
    box.replaceChildren(h('p', { class: 'text-red' }, err.message), h('a', { class: 'btn btn-ink', href: '/today' }, '오늘 화면으로'));
    return;
  }
  if (!queue.length && mode === 'notes') {
    box.replaceChildren(h('h2', {}, '다시 풀 문제가 없습니다'), h('p', {}, '틀린 문제가 생기면 오답 노트에 저절로 모입니다.'),
      h('a', { class: 'btn btn-lg btn-ink', href: '/notes' }, '오답 노트로'));
    return;
  }
  if (!queue.length) {
    box.replaceChildren(h('h2', {}, '오늘 복습할 문제가 없습니다'), h('p', {}, '틀린 문제는 오늘 바로, 맞힌 문제는 하루 뒤부터 간격을 늘려 다시 나옵니다.'),
      h('a', { class: 'btn btn-lg btn-ink', href: '/drill/mix' }, '섞어 풀기'));
    return;
  }
  playing = true;
  showQuestion();
  if (mode === 'sprint') runSprint();
}

document.addEventListener('keydown', (e) => {
  if (!playing || e.target.tagName === 'INPUT' || e.metaKey || e.ctrlKey || e.altKey) return;
  const n = '1234'.indexOf(e.key) >= 0 ? Number(e.key) - 1 : 'abcd'.indexOf(e.key.toLowerCase());
  if (n >= 0 && e.key.length === 1 && !current.answered) current.area.pickByNumber?.(n);
  if (e.key.toLowerCase() === 'r') document.querySelector('#replay')?.click();
});

/** 화면을 떠날 때 푼 만큼은 남긴다. 시험은 끝까지 봐야 기록된다. */
function savePartial() {
  if (isExam || !playing || !answers.length) return null;
  playing = false;
  const body = JSON.stringify({ answers, continued: comboUnbroken });
  answers = [];
  return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true }).catch(() => {});
}
document.querySelector('#quit').addEventListener('click', async () => {
  stopSpeech();
  await savePartial();
  location.href = isExam ? '/today' : home;
});
window.addEventListener('pagehide', () => { stopSpeech(); savePartial(); });

// 딴짓 방지: 다른 탭으로 가면 콤보가 끊긴다.
document.addEventListener('visibilitychange', () => {
  if (!playing || isExam || isGame) return;
  if (document.hidden) {
    if (combo >= 2) root.dataset.left = String(combo);
  } else if (root.dataset.left) {
    announce(`자리를 비운 사이 ${root.dataset.left}콤보가 끊겼습니다. 다시 쌓아 봅시다.`);
    delete root.dataset.left;
    combo = 0;
    comboBroken = true;
    drawHud();
  }
});

const mute = document.querySelector('#mute');
const drawMute = () => { mute.textContent = sound.isMuted() ? '효과음 켜기' : '효과음 끄기'; mute.setAttribute('aria-pressed', sound.isMuted()); };
mute.addEventListener('click', () => { sound.setMuted(!sound.isMuted()); drawMute(); });
drawMute();
start();
