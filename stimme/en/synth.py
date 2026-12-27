# Stufe 1: spricht jeden Satz einzeln in mehreren Varianten. Aufruf im Projektordner: synth.py <stimme> <tempo> <teil> <teile>
import json, re, sys, os, numpy as np, torch
from kokoro import KPipeline
stimme, tempo = sys.argv[1], float(sys.argv[2]); t0, T0 = int(sys.argv[3]), int(sys.argv[4]); torch.set_num_threads(2); torch.manual_seed(1)
ers = json.load(open('sprech.json')) if os.path.exists('sprech.json') else []
p = KPipeline(lang_code='a'); p.load_voice(stimme); pack = p.voices[stimme]
def trimm(a, weich, sr=24000):  # weich: Satz endet stimmhaft, dann ist leises Zischen am Ende ein Fehler der Stimme
    f = sr // 200; e = np.array([np.sqrt(np.mean(a[i:i + f] ** 2)) for i in range(0, len(a) - f, f)]); k = np.where(e > max(.0025, e.max() * .012))[0]; h = np.where(e > e.max() * .06)[0]; k = k[k <= h[-1] + (4 if weich else 60)]
    s = max(0, k[0] * f - int(.02 * sr)); t = min(len(a), (k[-1] + 1) * f + int(.06 * sr)); b = a[s:t].copy(); r = int(.012 * sr); b[:r] *= np.linspace(0, 1, r); r = int(.04 * sr); b[-r:] *= np.linspace(1, 0, r); return b
os.makedirs('saetze', exist_ok=True); L = []; nr = -1
for ab, zeile in enumerate(open('anzeige.txt').read().strip().split('\n')):
    for satz in re.split(r'(?<=[.!?])\s+', zeile.strip()):
        nr += 1
        if nr % T0 != t0: continue
        laut = satz
        for a, b in ers: laut = re.sub(r'(?<![\w])' + re.escape(a) + r'(?![\w])', lambda m: b, laut)
        gr = p.g2p(laut); tok = gr[1] if isinstance(gr, tuple) else gr; ps = gr[0] if isinstance(gr[0], str) else ' '.join(x[1] for x in p.en_tokenize(tok)); ps = ps.strip()
        if 'ˈ' not in ps and 'ˌ' in ps: k = ps.rindex('ˌ'); ps = ps[:k] + 'ˈ' + ps[k + 1:]  # ohne Hauptton klingt der Satz tonlos
        ids = p.p2ii(ps); n = len(ids); V = []
        # der Stil-Index steuert die Satzmelodie: sehr kleine Werte klingen gehetzt, deshalb Untergrenze
        for d, v in [(0, 1), (0, .95), (22, 1), (45, .97), (80, 1)]:
            a = p.model(ids, pack[min(max(n - 1, 28) + d, len(pack) - 1)], tempo * v); a = trimm(np.asarray(a).squeeze(), re.sub(r'[^\w]', '', ps)[-1] in 'nmŋlɹiuOAIWYɔɑɐəvdbɡ'); fn = f'saetze/{nr:03d}_{len(V)}.npy'; np.save(fn, a.astype('float32')); V.append(fn)
        L.append(dict(nr=nr, satz=satz, absatz=ab, laut=ps, var=V)); print(nr, satz, '|', ps, flush=True)
json.dump(L, open(f'saetze/liste{t0}.json', 'w'))
