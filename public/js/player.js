/** 녹음 파일 재생. 목소리 높이는 그대로 두고 빠르기만 바꾼다. */
export const SPEEDS = [0.75, 1, 1.25, 1.5, 1.75, 2];

let audio = null;
export function stop() {
  audio?.pause();
  audio = null;
}

export function play(src, rate = 1) {
  stop();
  audio = new Audio(src);
  audio.preservesPitch = true;
  audio.playbackRate = rate;
  // 자동 재생이 막히면 듣기 버튼을 누르면 된다.
  audio.play().catch(() => {});
  return audio;
}

/** 재생 중에 속도를 바꾸면 처음부터 다시 듣지 않아도 된다. */
export function setRate(rate) {
  if (audio) audio.playbackRate = rate;
}
export const isPlaying = () => Boolean(audio && !audio.paused && !audio.ended);

export function savedRate() {
  const rate = Number(localStorage.getItem('rate'));
  return SPEEDS.includes(rate) ? rate : 1;
}
export const saveRate = (rate) => localStorage.setItem('rate', String(rate));
