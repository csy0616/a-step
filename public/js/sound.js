/** 효과음. 소리 파일 없이 브라우저에서 바로 만든다. */
let ctx = null;
let muted = localStorage.getItem('muted') === '1';

export const isMuted = () => muted;
export function setMuted(value) {
  muted = value;
  localStorage.setItem('muted', value ? '1' : '0');
}

function tone(freq, start, length, type = 'triangle') {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const at = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(0.08, at + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(at);
  osc.stop(at + length);
}

function play(notes) {
  if (muted) return;
  try {
    ctx ??= new AudioContext();
    ctx.resume();
    notes.forEach((n) => tone(...n));
  } catch { /* 소리를 못 내도 학습은 이어간다 */ }
}

/** 콤보가 쌓일수록 음이 높아진다. */
export const correct = (combo) => play([[440 * 2 ** (Math.min(combo, 20) / 12), 0, 0.14]]);
export const wrong = () => play([[170, 0, 0.2, 'sawtooth']]);
export const fanfare = () => play([[523, 0, 0.15], [659, 0.12, 0.15], [784, 0.24, 0.3]]);
