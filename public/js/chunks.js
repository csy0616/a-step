/** 긴 문장 끊어 읽기: 진짜 동사를 먼저 찾고, 맞히면 덩어리마다 뜻과 역할이 보인다. */
import { speak } from './speech.js';
import * as sound from './sound.js';

const DEFAULT_REASON = { 주어: '이 덩어리는 주어입니다.', 목적어: '이 덩어리는 동사의 목적어입니다.', 보어: '이 덩어리는 주어를 설명하는 보어입니다.', 꾸밈말: '이 덩어리는 꾸밈말입니다. 묶어서 건너뛰세요.' };
const total = document.querySelectorAll('.chunk-line').length;
let solved = 0;

document.querySelector('main').addEventListener('click', (e) => {
  const say = e.target.closest('[data-say]');
  if (say) { speak([{ speaker: 'W', text: say.dataset.say }]); return; }
  const chunk = e.target.closest('button.chunk');
  const line = chunk?.closest('.chunk-line');
  if (!chunk || line.classList.contains('open')) return;
  const note = line.querySelector('.chunk-note');
  if (chunk.dataset.role !== '동사') {
    sound.wrong();
    chunk.classList.add('miss');
    note.textContent = chunk.dataset.why || DEFAULT_REASON[chunk.dataset.role];
    return;
  }
  solved += 1;
  sound.correct(1);
  line.classList.add('open');
  line.querySelectorAll('.chunk').forEach((b) => { b.classList.remove('miss'); b.disabled = true; });
  line.querySelectorAll('.chunk small, .chunk-ko').forEach((el) => { el.hidden = false; });
  note.textContent = '';
  document.querySelector('#chunk-count').textContent = `${solved}/${total}문장`;
});
