/** 오답 노트: 틀린 이유, 메모, 정리 여부를 바로 저장한다. */
import { api } from './dom.js';

const status = document.querySelector('#note-status');
async function save(item, body, message) {
  try {
    await api(`/api/notes/${item.dataset.kind}/${item.dataset.id}`, body);
    status.textContent = message;
    return true;
  } catch (err) {
    status.textContent = `저장하지 못했습니다. ${err.message}`;
    return false;
  }
}

for (const item of document.querySelectorAll('.note-item')) {
  const reasons = [...item.querySelectorAll('[data-reason]')];
  reasons.forEach((button) => button.addEventListener('click', async () => {
    const off = button.getAttribute('aria-pressed') === 'true';
    if (!await save(item, { reason: off ? null : button.dataset.reason }, '틀린 이유를 저장했습니다.')) return;
    reasons.forEach((b) => b.setAttribute('aria-pressed', String(b === button && !off)));
  }));
  const memo = item.querySelector('textarea');
  memo.addEventListener('change', () => save(item, { memo: memo.value }, '메모를 저장했습니다.'));
  item.querySelector('[data-clear]').addEventListener('click', async (e) => {
    const cleared = e.currentTarget.dataset.clear === '1';
    if (!await save(item, { cleared }, cleared ? '정리됨으로 옮겼습니다.' : '다시 풀 문제로 옮겼습니다.')) return;
    item.remove();
  });
}
