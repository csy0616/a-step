"""음성 파일을 만든다. 완성된 파일이 public/audio에 들어 있으므로 평소에는 돌릴 필요가 없다.

1) accent: VCTK 녹음(실제 사람)을 다듬어 mp3로 바꾸고, 높낮이 곡선을 뽑는다.
2) part4:  db/content/part4.js의 담화를 Piper로 읽는다.

준비: pip install piper-tts praat-parselmouth, ffmpeg, node
실행: python scripts/build-audio.py 녹음폴더 vctk.onnx
      녹음폴더에는 "p335-025.bin"처럼 "화자-문장번호" 이름의 원본 녹음이 있어야 한다.
"""
import json
import subprocess
import sys
import wave
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'audio'
LOUD = 'loudnorm=I=-18:TP=-2'
WORDS_PER_MINUTE = 160

# 담화의 성별에 맞춰 읽는 사람. 코퍼스에 뉴질랜드 남성이 없어 남성 담화는 호주 발음으로 대신한다.
VOICES = {
    'F': {'nz': 'p335', 'uk': 'p257', 'us': 'p294'},
    'M': {'au': 'p374', 'uk': 'p258', 'us': 'p360'},
}


def encode(source, target, filters, bitrate):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(source), '-af', filters,
                    '-ac', '1', '-ar', '24000', '-b:a', bitrate, str(target)], check=True)


def spoken_part(path):
    """앞뒤의 조용한 부분을 뺀 구간(초). 녹음마다 잡음 크기가 달라 가장 큰 소리를 기준으로 잰다."""
    import numpy as np
    rate, hop = 16000, 160
    pcm = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(path), '-af', 'highpass=f=90', '-ac', '1',
                          '-ar', str(rate), '-f', 's16le', '-'], check=True, capture_output=True).stdout
    samples = np.frombuffer(pcm, np.int16).astype(float)
    frames = samples[:len(samples) // hop * hop].reshape(-1, hop)
    level = 10 * np.log10(np.convolve((frames ** 2).mean(axis=1), np.ones(5) / 5, 'same') + 1)
    loud = np.flatnonzero(level > level.max() - 32)
    return max(0, loud[0] * hop / rate - 0.12), loud[-1] * hop / rate + 0.2


def content(name):
    code = f"process.stdout.write(JSON.stringify(require('./db/content/{name}')))"
    return json.loads(subprocess.run(['node', '-e', code], cwd=ROOT, check=True, capture_output=True, text=True).stdout)


def pitch_curve(path):
    """40ms 간격의 높이. 사람마다 다른 목소리 높이를 맞추려고 그 문장의 중앙값에서 몇 반음 떨어졌는지로 적는다."""
    import numpy as np
    import parselmouth
    wav = path.with_suffix('.wav')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(path), str(wav)], check=True)
    sound = parselmouth.Sound(str(wav))
    wav.unlink()
    hz = sound.to_pitch_ac(time_step=0.04, pitch_floor=70, pitch_ceiling=380).selected_array['frequency']
    voiced = hz[hz > 0]
    middle = np.median(voiced)
    points = [round(float(12 * np.log2(f / middle)), 1) if f > 0 else None for f in hz]
    # 갈라지는 소리에서 한 옥타브씩 튀는 값은 잘못 잰 것이므로 버린다.
    points = [p if p is not None and abs(p) <= 9 else None for p in points]
    return {'seconds': round(sound.duration, 2), 'points': points}


def build_accent(raw):
    out = OUT / 'accent'
    out.mkdir(parents=True, exist_ok=True)
    files = sorted(raw.glob('*.bin'))
    with ThreadPoolExecutor(4) as pool:
        list(pool.map(lambda f: encode(
            f, out / f'{f.stem}.mp3', 'atrim={:.2f}:{:.2f},asetpts=PTS-STARTPTS,{}'.format(*spoken_part(f), LOUD), '48k'), files))
    shared = {row[0] for row in content('accents')['SHARED']}
    curves = {f.stem: pitch_curve(out / f'{f.stem}.mp3') for f in files if f.stem.split('-')[1] in shared}
    (out / 'pitch.json').write_text(json.dumps(curves, separators=(',', ':')))


def build_part4(model):
    from piper_tts import PiperVoice, SynthesisConfig
    voice = PiperVoice.load(str(model))
    ids = json.loads(Path(f'{model}.json').read_text())['speaker_id_map']
    out = OUT / 'part4'
    out.mkdir(parents=True, exist_ok=True)

    def synthesize(path, text, speaker, length_scale):
        with wave.open(str(path), 'wb') as f:
            voice.synthesize_wav(text, f, syn_config=SynthesisConfig(speaker_id=ids[speaker], length_scale=length_scale))
        with wave.open(str(path)) as f:
            return f.getnframes() / f.getframerate()

    def read(no, text, accent, speaker):
        wav = out / f'{no}-{accent}.wav'
        # 사람마다 말하는 속도가 달라, 한 번 재 본 뒤 모두 1분에 160단어로 맞춘다.
        seconds = synthesize(wav, text, speaker, 1)
        synthesize(wav, text, speaker, len(text.split()) / WORDS_PER_MINUTE * 60 / seconds)
        encode(wav, wav.with_suffix('.mp3'), LOUD, '48k')
        wav.unlink()

    for no, talk in enumerate(content('part4'), 1):
        for accent, speaker in VOICES[talk['speaker']].items():
            read(no, talk['text'], accent, speaker)


if __name__ == '__main__':
    build_accent(Path(sys.argv[1]))
    build_part4(Path(sys.argv[2]))
