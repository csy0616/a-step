/** 스스로 점검한 것을 바로 저장한다. */
import { api } from './dom.js';

const status = document.querySelector('#check-status');
const done = document.querySelector('#opic-done');

document.querySelector('#self-checks').addEventListener('change', async (e) => {
  const box = e.target;
  box.disabled = true;
  try {
    await api('/api/goal/checks', { id: box.dataset.check, done: box.checked });
    done.textContent = Number(done.textContent) + (box.checked ? 1 : -1);
    status.textContent = '';
  } catch (err) {
    box.checked = !box.checked;
    status.textContent = `저장하지 못했습니다. ${err.message}`;
  }
  box.disabled = false;
});
