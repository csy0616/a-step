/** 문장 학습: 오늘 문장을 하나씩 또는 이어서 듣는다. */
import { speak, stop, hasVoice } from './speech.js';

const lines = [...document.querySelectorAll('[data-say]')];
const all = document.querySelector('#all');
const say = (el) => ({ speaker: 'W', text: el.dataset.say });

document.querySelectorAll('[data-play]').forEach((button, i) => button.addEventListener('click', () => speak([say(lines[i])])));
all.addEventListener('click', () => speak(lines.map(say), { rate: 0.95 }));
hasVoice().then((ok) => {
  if (ok) return;
  all.hidden = true;
  document.querySelectorAll('[data-play]').forEach((b) => { b.hidden = true; });
});
window.addEventListener('pagehide', stop);
