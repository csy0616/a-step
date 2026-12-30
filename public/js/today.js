// CSP를 지키려고 인라인 스타일 대신 여기서 크기를 넣는다.
document.querySelectorAll('[data-height]').forEach((el) => { el.style.height = `${el.dataset.height}%`; });
document.querySelectorAll('[data-width]').forEach((el) => { el.style.width = `${el.dataset.width}%`; });

const scope = document.querySelector('#scope-all');
if (scope) {
  scope.checked = localStorage.getItem('scope') === 'all';
  scope.addEventListener('change', () => localStorage.setItem('scope', scope.checked ? 'all' : 'open'));
}
