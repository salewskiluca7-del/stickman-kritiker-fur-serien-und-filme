# prüft jede Aufnahme mit Whisper (de): Wortfehler + Tempo
import numpy as np, re, glob, difflib, json, sys, soundfile as sf
from faster_whisper import WhisperModel
E = open('einheiten.txt').read().split('\n'); m = WhisperModel('medium', device='cpu', compute_type='int8', cpu_threads=2)
def lade(f): a, sr = sf.read(f, dtype='float32'); return np.interp(np.linspace(0, len(a), int(len(a) * 16000 / sr), endpoint=False), np.arange(len(a)), a).astype('float32')
n = lambda s: re.sub(r'[^a-zäöüß0-9 ]', '', s.lower().replace('-', '').replace('zweihundert','200').replace('hundert','100')).replace(' ', ''); R = json.load(open(f'wahl{sys.argv[1]}.json')) if glob.glob(f'wahl{sys.argv[1]}.json') else {}
for f in sorted(glob.glob('teile/*.wav')):
    k = f[6:-4]
    if k in R or int(k[-1]) % 2 != int(sys.argv[1]): continue
    i = int(k[:2]); s, _ = m.transcribe(lade(f), language='de', beam_size=5); t = ' '.join(x.text for x in s); d = sf.info(f).duration; q = difflib.SequenceMatcher(None, n(E[i]), n(t), autojunk=False).ratio(); R[k] = [round(q, 3), round(len(E[i]) / d, 1), t.strip()]; print(k, *R[k], flush=True); json.dump(R, open(f'wahl{sys.argv[1]}.json', 'w'))
