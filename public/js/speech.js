/** 브라우저 음성(Web Speech API)으로 영어를 읽는다. 토익처럼 여러 나라 발음을 섞는다. */
const synth = window.speechSynthesis;
const ACCENTS = ['en-US', 'en-GB', 'en-AU', 'en-CA', 'en-NZ'];
const FEMALE = /female|samantha|victoria|karen|moira|tessa|zira|jenny|aria|sonia|natasha|clara|molly|libby|susan|hazel|google us english|uk english female/i;
const MALE = /\bmale|daniel|alex|fred|david|mark|guy|ryan|william|george|james|liam|mitchell|uk english male/i;

const voicesReady = new Promise((done) => {
  if (!synth) { done([]); return; }
  const collect = () => synth.getVoices().filter((v) => ACCENTS.includes(v.lang.replace('_', '-')));
  if (collect().length) { done(collect()); return; }
  const timeout = setTimeout(() => done(collect()), 1500);
  synth.addEventListener('voiceschanged', () => {
    if (collect().length) { clearTimeout(timeout); done(collect()); }
  });
});

export const hasVoice = async () => (await voicesReady).length > 0;

let playing = 0;
export function stop() {
  playing += 1;
  synth?.cancel();
}

const random = (list) => list[Math.floor(Math.random() * list.length)];

/** 화자마다 목소리를 하나씩 정해 한 대화 안에서는 바뀌지 않게 한다. */
export async function castVoices(lines) {
  const voices = await voicesReady;
  const cast = {};
  for (const speaker of new Set(lines.map((l) => l.speaker))) {
    const wanted = voices.filter((v) => (speaker === 'M' ? MALE : FEMALE).test(v.name) && !(speaker === 'M' && /female/i.test(v.name)));
    const taken = Object.values(cast);
    const pool = (wanted.length ? wanted : voices).filter((v) => !taken.includes(v));
    cast[speaker] = random(pool.length ? pool : voices);
  }
  return cast;
}

/** 끝까지 읽으면 true, 중간에 멈추면 false */
export async function speak(lines, { rate = 1, cast } = {}) {
  stop();
  const id = playing;
  const voices = cast ?? await castVoices(lines);
  for (const { speaker, text } of lines) {
    if (id !== playing) return false;
    if (!voices[speaker]) return false;
    await new Promise((done) => {
      const u = new SpeechSynthesisUtterance(text);
      u.voice = voices[speaker];
      u.lang = u.voice.lang;
      u.rate = rate;
      // 목소리가 하나뿐인 기기에서도 남녀가 구분되게 높이를 바꾼다.
      u.pitch = speaker === 'M' ? 0.8 : 1.05;
      u.onend = done;
      u.onerror = done;
      synth.speak(u);
    });
    if (id !== playing) return false;
    await new Promise((done) => { setTimeout(done, 250); });
  }
  return id === playing;
}
