/** 음성 인식(Web Speech API). 말하는 동안 계속 onText를 부른다. */
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
export const canListen = Boolean(Recognition);

const FATAL = { 'not-allowed': '마이크를 쓸 수 있게 허용해 주세요.', 'service-not-allowed': '이 브라우저에서 음성 인식이 꺼져 있습니다.', 'audio-capture': '마이크를 찾지 못했습니다.', network: '음성 인식 서버에 연결하지 못했습니다.' };

/** 기기 안에서 인식할 수 있으면 음성을 밖으로 보내지 않는다. */
let local = null;
async function onDevice() {
  local ??= (async () => {
    try {
      return await Recognition.available({ langs: ['en-US'], processLocally: true }) === 'available';
    } catch { return false; }
  })();
  return local;
}

/**
 * @param {{onText:(text:string, final:boolean)=>void, onReady?:()=>void, onError:(message:string)=>void}} handlers
 * @returns 멈추는 함수
 */
export function listen({ onText, onReady, onError }) {
  let live = true;
  let settled = '';
  let recognition = null;

  async function open() {
    const processLocally = await onDevice();
    if (!live) return;
    recognition = new Recognition();
    recognition.lang = 'en-US';
    recognition.continuous = true;
    recognition.interimResults = true;
    if (processLocally) recognition.processLocally = true;
    let current = '';
    recognition.onstart = () => { if (live) onReady?.(); };
    recognition.onresult = (e) => {
      if (!live) return;
      // 처음부터 다시 모아야 안드로이드에서 같은 말이 겹쳐 쌓이지 않는다.
      current = [...e.results].map((r) => r[0].transcript).join(' ');
      onText(`${settled} ${current}`.trim(), e.results[e.results.length - 1].isFinal);
    };
    recognition.onerror = (e) => {
      if (!live || !FATAL[e.error]) return;
      live = false;
      onError(FATAL[e.error]);
    };
    // 말이 잠깐 끊기면 저절로 꺼지므로, 듣는 중이면 이어서 다시 켠다.
    recognition.onend = () => {
      if (!live) return;
      settled = `${settled} ${current}`.trim();
      setTimeout(() => { if (live) open(); }, 150);
    };
    recognition.start();
  }
  open();
  return () => {
    live = false;
    try { recognition?.abort(); } catch { /* 이미 꺼져 있음 */ }
  };
}
