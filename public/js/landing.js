import { h, penMark, sheep } from './dom.js';
import './planner.js';

const QUESTIONS = [
  { prompt: 'All ------- must submit two letters of recommendation.', choices: ['applications', 'applicants', 'apply', 'applicable'], answer: 'applicants', why: '추천서를 내는 주체는 사람이므로 "지원자"인 applicants입니다.' },
  { prompt: 'The hotel is ------- located near the station.', choices: ['convenient', 'convenience', 'conveniently', 'conveniences'], answer: 'conveniently', why: 'located를 꾸미는 자리이므로 부사입니다.' },
  { prompt: 'We look forward to ------- you at the event.', choices: ['see', 'seeing', 'seen', 'be seen'], answer: 'seeing', why: 'look forward to의 to는 전치사라서 -ing가 옵니다.' },
];
const box = document.querySelector('#demo');
let score = 0;

function show(i) {
  if (i === QUESTIONS.length) {
    box.replaceChildren(
      h('p', { class: 'q-prompt' }, `${QUESTIONS.length}문제 중 ${score}문제를 맞혔습니다.`),
      h('div', { class: 'earned' }, Array.from({ length: score }, () => sheep())),
      h('p', {}, '이런 문제가 유형을 바꿔 가며 계속 나옵니다. 가입하지 않아도 바로 이어서 풀 수 있습니다.'),
      h('button', { class: 'btn btn-outline-ink', onclick: () => { score = 0; show(0); } }, '다시 풀기'),
    );
    return;
  }
  const q = QUESTIONS[i];
  const choices = q.choices.map((text, n) => h('button', { class: 'choice en', lang: 'en', onclick: () => pick(text) },
    h('span', { class: 'bubble' }, 'ABCD'[n]), text));
  const explain = h('div', { class: 'explain', hidden: true });

  function pick(text) {
    const ok = text === q.answer;
    if (ok) score += 1;
    choices.forEach((b, n) => {
      b.disabled = true;
      if (q.choices[n] === text) { b.firstChild.classList.add('filled'); b.append(penMark(ok)); }
      if (q.choices[n] === q.answer) { b.classList.add('is-answer'); b.append(h('span', { class: 'verdict' }, '정답')); }
    });
    const next = h('button', { class: 'btn btn-ink', onclick: () => show(i + 1) }, i + 1 < QUESTIONS.length ? '다음 문제' : '결과 보기');
    explain.append(h('p', {}, q.why), next);
    explain.hidden = false;
    next.focus({ preventScroll: true });
  }
  box.replaceChildren(
    h('div', { class: 'q-label' }, h('span', {}, '지금 풀어 보세요'), h('span', {}, `${i + 1}/${QUESTIONS.length}`)),
    h('p', { class: 'q-prompt en', lang: 'en' }, q.prompt),
    h('div', { class: 'choices' }, choices), explain,
  );
}
show(0);
