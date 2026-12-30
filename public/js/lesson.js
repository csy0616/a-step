/** 문법 강의를 한 단계씩 넘기며 배우고, 배운 자리를 바로 채워 본다. */
import { h, penMark } from './dom.js';

const steps = [...document.querySelectorAll('.lesson-page .step')];
const bar = document.querySelector('#step-bar');
const label = document.querySelector('#step-label');
const back = document.querySelector('#step-back');
const next = document.querySelector('#step-next');
const all = document.querySelector('#step-all');
let now = 0;
let showAll = localStorage.getItem('lesson-all') === '1';

// 빈칸 ---------------------------------------------------------------------

const normalize = (s) => s.toLowerCase().replace(/[‘’]/g, "'").replace(/[.,!?]/g, '').replace(/\s+/g, ' ').trim();

/** 글자를 써 넣는 빈칸. 두 번 틀리면 답을 보여 준다. */
function blank(answer, hint, onDone) {
  let misses = 0;
  const input = h('input', {
    class: 'fill en', lang: 'en', size: Math.max(answer.length, (hint ?? '').length, 4) + 1, placeholder: hint,
    autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': hint ? `빈칸, 힌트 ${hint}` : '빈칸',
  });
  const box = h('span', { class: 'blank-box' }, input);
  const close = (correct) => {
    box.replaceChildren(h('mark', { class: correct ? '' : 'missed' }, answer));
    if (correct) box.append(penMark(true));
    onDone?.(correct);
  };
  input.addEventListener('input', () => box.classList.remove('wrong'));
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.isComposing || !input.value.trim()) return;
    e.preventDefault();
    if (normalize(input.value) === normalize(answer)) { close(misses === 0); focusNext(box); return; }
    misses += 1;
    if (misses === 2) { close(false); focusNext(box); return; }
    box.classList.add('wrong');
    input.value = '';
    input.placeholder = `${answer[0]}로 시작`;
  });
  box.reveal = () => { if (box.contains(input)) close(false); };
  return box;
}
function focusNext(box) {
  const rest = [...box.closest('.step').querySelectorAll('input.fill')];
  const after = rest.find((i) => box.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_FOLLOWING) ?? rest[0];
  (after ?? next).focus({ preventScroll: Boolean(after) });
}

/** 예문의 형광펜 자리를 빈칸으로 바꾼다. 다시 누르면 처음 모습으로 돌아온다. */
for (const list of document.querySelectorAll('.step .example-list')) {
  const original = [...list.querySelectorAll('p.en')].map((p) => [p, [...p.childNodes].map((n) => n.cloneNode(true))]);
  if (!list.querySelector('mark')) continue;
  let on = false;
  const button = h('button', { type: 'button', class: 'btn btn-outline-ink', 'aria-pressed': 'false', onclick() {
    on = !on;
    button.textContent = on ? '예문 다시 보기' : '예문을 빈칸으로 바꿔 외우기';
    button.setAttribute('aria-pressed', String(on));
    list.classList.toggle('quizzing', on);
    if (!on) { original.forEach(([p, nodes]) => p.replaceChildren(...nodes.map((n) => n.cloneNode(true)))); return; }
    list.querySelectorAll('mark').forEach((m) => m.replaceWith(blank(m.textContent)));
    list.querySelector('input.fill').focus();
  } }, '예문을 빈칸으로 바꿔 외우기');
  list.after(button);
}

const practice = document.querySelector('#blanks');
if (practice) {
  const boxes = [...practice.querySelectorAll('[data-answer]')];
  const score = document.querySelector('#blank-score');
  const reveal = document.querySelector('#blank-reveal');
  let done = 0;
  let right = 0;
  const count = (correct) => {
    done += 1;
    right += correct ? 1 : 0;
    score.textContent = done === boxes.length ? `${boxes.length}개 가운데 ${right}개를 한 번에 맞혔습니다.` : `${done}/${boxes.length}`;
    if (done === boxes.length) reveal.hidden = true;
  };
  const made = boxes.map((slot) => {
    const el = blank(slot.dataset.answer, slot.dataset.hint, count);
    slot.replaceWith(el);
    return el;
  });
  reveal.hidden = false;
  reveal.addEventListener('click', () => made.forEach((b) => b.reveal()));
}

// 단계 넘기기 ----------------------------------------------------------------

function draw(focus) {
  steps.forEach((s, i) => { s.hidden = !showAll && i !== now; });
  bar.hidden = false;
  document.querySelector('#step-nav').hidden = showAll;
  label.textContent = showAll ? '모두 펼쳐 보는 중' : `${now + 1}/${steps.length} ${steps[now].dataset.title}`;
  all.textContent = showAll ? '한 단계씩 보기' : '한 번에 모두 보기';
  dots.forEach((d, i) => {
    d.classList.toggle('filled', !showAll && i < now);
    d.classList.toggle('current', !showAll && i === now);
    if (i === now) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
  });
  back.hidden = now === 0;
  next.hidden = now === steps.length - 1;
  if (!next.hidden) next.textContent = `다음: ${steps[now + 1].dataset.title}`;
  if (focus) {
    const heading = steps[now].querySelector('h2');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    bar.scrollIntoView({ block: 'start' });
  }
}
const go = (i) => { now = Math.min(Math.max(i, 0), steps.length - 1); draw(true); };
const dots = steps.map((s, i) => h('button', { type: 'button', class: 'bubble', 'aria-label': `${i + 1}단계 ${s.dataset.title}`, onclick() {
  if (showAll) s.scrollIntoView({ block: 'start' }); else go(i);
} }));
document.querySelector('#step-dots').replaceChildren(...dots);
back.addEventListener('click', () => go(now - 1));
next.addEventListener('click', () => go(now + 1));
all.addEventListener('click', () => {
  showAll = !showAll;
  localStorage.setItem('lesson-all', showAll ? '1' : '0');
  draw(false);
});
draw(false);
