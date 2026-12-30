/** 학습 목록에서 원하는 묶음으로 바로 내려간다. */
document.querySelectorAll('[data-jump]').forEach((button) => button.addEventListener('click', () => {
  const target = document.getElementById(button.dataset.jump);
  target.scrollIntoView({ block: 'start' });
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
}));
