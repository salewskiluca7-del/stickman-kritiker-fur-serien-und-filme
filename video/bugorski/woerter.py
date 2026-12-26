import sys, re, json, difflib, numpy as np, soundfile as sf
from faster_whisper import WhisperModel
norm = lambda w: re.sub(r"[^a-zäöüß0-9]", "", w.lower()).replace("1978","neunzehnhundertachtundsiebzig")
soll = open('text.txt').read().split()
a, sr = sf.read('stimme.wav', dtype='float32')
x = np.linspace(0, len(a), int(len(a) * 16000 / sr), endpoint=False); a16 = np.interp(x, np.arange(len(a)), a).astype('float32')
segs, _ = WhisperModel("medium", device="cpu", compute_type="int8").transcribe(a16, language='de', word_timestamps=True, beam_size=5)
ist = [w for s in segs for w in s.words if norm(w.word)]
# Bindestrich-Wörter für den Abgleich aufspalten
sollN = []; idx = []
for i, w in enumerate(soll):
    for p in re.split(r'[-]', w):
        if norm(p): sollN.append(norm(p)); idx.append(i)
istN = [norm(w.word) for w in ist]
sm = difflib.SequenceMatcher(None, sollN, istN, autojunk=False)
t0 = [None] * len(soll); t1 = [None] * len(soll)
for a_, b_, n in sm.get_matching_blocks():
    for k in range(n):
        i = idx[a_ + k]; w = ist[b_ + k]
        t0[i] = w.start if t0[i] is None else t0[i]; t1[i] = w.end
# Lücken interpolieren
for i in range(len(soll)):
    if t0[i] is None:
        j = i - 1; prev = t1[j] if j >= 0 and t1[j] else 0
        k = i + 1
        while k < len(soll) and t0[k] is None: k += 1
        nxt = t0[k] if k < len(soll) else prev + .5
        n = k - i; m = i - (i - 1) - 1
        t0[i] = prev + (nxt - prev) * 0.1; t1[i] = min(nxt, t0[i] + .3)
print(sum(1 for i in range(len(soll)) if t0[i] is not None), len(soll), 'matched blocks', sum(n for *_, n in sm.get_matching_blocks()), len(sollN))
json.dump([[w, round(t0[i], 3), round(t1[i], 3)] for i, w in enumerate(soll)], open('woerter.json', 'w'))
