const planner = document.querySelector('.planner');
const input = document.querySelector('#days');
const out = document.querySelector('#days-out');
const text = document.querySelector('#plan-out');
const total = Number(planner.dataset.total);

function update() {
  const days = Number(input.value);
  const perDay = Math.ceil(total / days);
  out.value = days;
  text.textContent = days > total
    ? '하루 한 단계씩 하고, 남는 날에는 복습합니다.'
    : `하루 ${perDay}단계, 단계 시험만 약 ${perDay * 12}문제입니다. 나머지는 양치기로 채웁니다.`;
}

input.addEventListener('input', update);
planner.querySelectorAll('[data-days]').forEach((b) => b.addEventListener('click', () => {
  input.value = b.dataset.days;
  update();
}));
update();

// 고른 점수와 레벨에 무엇이 필요한지 바로 보여 준다.
document.querySelectorAll('.goal-about').forEach((about) => {
  const options = [...document.querySelectorAll(`input[name="${about.dataset.for}"]`)];
  const show = () => { about.textContent = options.find((o) => o.checked)?.dataset.about ?? ''; };
  options.forEach((o) => o.addEventListener('change', show));
  show();
});
