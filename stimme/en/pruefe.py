# Stufe 2 (parallel): hört jede Variante ab und bewertet sie. pruefe.py <teil> <teile>
import json, sys, re, glob, difflib, numpy as np
from faster_whisper import WhisperModel
from hoeren import hoeren
t, T = int(sys.argv[1]), int(sys.argv[2]); L = sorted((s for f in glob.glob('saetze/liste*.json') for s in json.load(open(f))), key=lambda s: s['nr']); M = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=2)
ZAHL = dict(zip('1 2 3 4 5 6 7 8 9 10'.split(), 'one two three four five six seven eight nine ten'.split())); norm = lambda s: [ZAHL.get(q, q) for q in re.sub(r'[^a-z0-9 ]', '', s.lower().replace('-', ' ')).split()]; R = {}
F = [(s, fn) for v in range(5) if v % T == t for s in L for fn in s['var'][v:v + 1]]  # je Durchgang dieselbe Variante aller Sätze
for (s, fn), W in zip(F, hoeren(M, [np.load(fn) for _, fn in F])):
    ist = norm(' '.join(w[0].strip() for w in W)); soll = norm(s['satz']); m = difflib.SequenceMatcher(None, soll, ist, autojunk=False).ratio(); pr = [w[3] for w in W] or [0]
    R[fn] = [m, float(np.mean(pr)), float(min(pr)), ' '.join(ist)]
json.dump(R, open(f'saetze/note{t}.json', 'w'))
