import { api } from './dom.js';
import { speak, stop as stopSpeech, hasVoice } from './speech.js';

const TARGET = 60;
const LIMIT = 120;
const status = document.querySelector('#speak-status');
const wantTranscript = document.querySelector('#use-transcript');
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let active = null;

function say(message) {
  status.textContent = message;
  status.hidden = !message;
}
if (!Recognition) {
  wantTranscript.disabled = true;
  wantTranscript.parentElement.append(' 이 브라우저는 지원하지 않습니다.');
}

document.querySelectorAll('.patterns [data-say]').forEach((b) => b.addEventListener('click', () => speak([{ speaker: 'W', text: b.dataset.say }])));

document.querySelectorAll('.prompt').forEach((section) => {
  const $ = (sel) => section.querySelector(sel);
  const act = (name) => $(`[data-act="${name}"]`);
  const showQuestion = () => { $('.question-text').hidden = false; act('show').hidden = true; };

  act('show').addEventListener('click', showQuestion);
  act('listen').addEventListener('click', async () => {
    if (!(await hasVoice())) {
      say('이 브라우저에는 영어 음성이 없어 질문을 글로 보여 드립니다.');
      showQuestion();
      return;
    }
    speak([{ speaker: 'W', text: section.dataset.question }]);
  });
  act('sample').addEventListener('click', () => speak([{ speaker: 'W', text: $('.sample').textContent }]));
  act('stop').addEventListener('click', () => active?.finish());

  act('record').addEventListener('click', async () => {
    if (active) { say('지금 하는 답변을 먼저 끝내 주세요.'); return; }
    active = { finish() {} };
    stopSpeech();
    say('');
    let stream = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      say('마이크를 쓸 수 없어 시간만 잽니다. 소리 내어 답해 보세요.');
    }

    const chunks = [];
    let recorder = null;
    if (stream && window.MediaRecorder) {
      recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.start();
    }

    let transcript = '';
    let recognition = null;
    let ended = false;
    if (stream && Recognition && wantTranscript.checked) {
      recognition = new Recognition();
      recognition.lang = 'en-US';
      recognition.continuous = true;
      recognition.interimResults = true;
      let settled = '';
      recognition.onresult = (e) => {
        let interim = '';
        for (let i = e.resultIndex; i < e.results.length; i += 1) {
          if (e.results[i].isFinal) settled += `${e.results[i][0].transcript} `;
          else interim += e.results[i][0].transcript;
        }
        transcript = (settled + interim).trim();
        $('.live-text').textContent = transcript;
      };
      // 말이 잠깐 끊기면 받아쓰기가 저절로 꺼지므로 답변 중에는 다시 켠다.
      recognition.onend = () => { if (!ended) try { recognition.start(); } catch { /* 이미 켜져 있음 */ } };
      recognition.onerror = (e) => { if (['not-allowed', 'network', 'service-not-allowed'].includes(e.error)) recognition.onend = null; };
      recognition.start();
    }

    const begin = performance.now();
    $('.recording').hidden = false;
    $('.after').hidden = true;
    $('.live-text').textContent = '';
    act('record').disabled = true;
    act('stop').focus();
    const seconds = () => Math.floor((performance.now() - begin) / 1000);
    const timer = setInterval(() => {
      $('.rec-time').textContent = `${seconds()}초`;
      $('.rec-track span').style.width = `${Math.min(100, (seconds() / TARGET) * 100)}%`;
      if (seconds() >= LIMIT) active?.finish();
    }, 250);

    active.finish = async () => {
      const total = Math.max(1, seconds());
      active = null;
      ended = true;
      clearInterval(timer);
      recognition?.stop();
      if (recorder) {
        await new Promise((done) => { recorder.onstop = done; recorder.stop(); });
        const audio = $('audio');
        if (audio.src) URL.revokeObjectURL(audio.src);
        audio.src = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType }));
        audio.hidden = false;
      }
      stream?.getTracks().forEach((t) => t.stop());
      $('.recording').hidden = true;
      $('.after').hidden = false;
      act('record').disabled = false;
      act('record').textContent = '다시 답변하기';
      showQuestion();

      const words = transcript.split(/\s+/).filter(Boolean).length;
      let text = `${total}초 동안 말했습니다.`;
      if (total < TARGET) text += ` 목표까지 ${TARGET - total}초 남았습니다. 예시 답변에서 문장 하나를 가져와 늘려 보세요.`;
      if (words) text += ` 인식된 단어는 ${words}개, 1분에 ${Math.round((words / total) * 60)}단어 속도입니다.`;
      $('.after-stats').textContent = text;

      try {
        const saved = await api(`/api/speaking/${section.dataset.prompt}`, { seconds: total, transcript });
        if (saved.counted) $('.done-mark').hidden = false;
        else say('20초보다 짧아서 완료로 세지 않았습니다. 이유나 예를 하나 더 붙여 보세요.');
        if (saved.passed) document.querySelector('#stage-done').hidden = false;
      } catch (err) {
        say(`기록을 저장하지 못했습니다. ${err.message}`);
      }
    };
  });
});
