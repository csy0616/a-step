import { speak, stop, hasVoice } from './speech.js';

const list = document.querySelector('#word-list');
hasVoice().then((ok) => {
  const notice = document.querySelector('#voice-notice');
  if (!ok && notice) notice.hidden = false;
});

document.addEventListener('click', (e) => {
  const button = e.target.closest('[data-say]');
  if (button) { stopAll(); speak([{ speaker: 'W', text: button.dataset.say }]); }
  const meaning = e.target.closest('button.meaning');
  if (meaning) meaning.classList.toggle('shown');
});

const hide = document.querySelector('#hide-meaning');
hide?.addEventListener('click', () => {
  const on = list.classList.toggle('hide-meaning');
  list.querySelectorAll('.shown').forEach((el) => el.classList.remove('shown'));
  hide.setAttribute('aria-pressed', on);
  hide.textContent = on ? '뜻 보이기' : '뜻 가리기';
});

const playAll = document.querySelector('#play-all');
let running = false;
function stopAll() {
  running = false;
  stop();
  list?.querySelector('.playing')?.classList.remove('playing');
  if (playAll) playAll.textContent = '전체 이어 듣기';
}
playAll?.addEventListener('click', async () => {
  if (running) { stopAll(); return; }
  running = true;
  playAll.textContent = '그만 듣기';
  for (const li of list.children) {
    list.querySelector('.playing')?.classList.remove('playing');
    li.classList.add('playing');
    li.scrollIntoView({ block: 'center', behavior: 'smooth' });
    const [term, example] = [...li.querySelectorAll('[data-say]')].map((b) => b.dataset.say);
    const finished = await speak([{ speaker: 'W', text: term }, { speaker: 'M', text: term }, { speaker: 'W', text: example }]);
    if (!finished || !running) break;
  }
  if (running) stopAll();
});
