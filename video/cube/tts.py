import sys, numpy as np, soundfile as sf
from kokoro import KPipeline
voice, speed, out = sys.argv[1], float(sys.argv[2]), sys.argv[3]
p = KPipeline(lang_code='a')
txt = open('text.txt').read().strip().split('\n') if len(sys.argv) < 5 else [sys.argv[4]]
parts = []
for para in txt:
    for _, _, a in p(para, voice=voice, speed=speed):
        parts.append(np.asarray(a)); parts.append(np.zeros(int(24000 * .28)))
    parts.append(np.zeros(int(24000 * .35)))
sf.write(out, np.concatenate(parts), 24000)
