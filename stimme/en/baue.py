# Stufe 3: wählt je Satz die beste Variante, setzt sie mit Pausen zusammen, misst die Wortzeiten satzweise
import json, re, os, glob, difflib, subprocess, sys, numpy as np, soundfile as sf
from faster_whisper import WhisperModel
from hoeren import hoeren
SR = 24000; L = sorted((s for f in glob.glob('saetze/liste*.json') for s in json.load(open(f))), key=lambda s: s['nr']); N = {}; [N.update(json.load(open(f))) for f in glob.glob('saetze/note*.json')]
PAUSE = {'.': .21, '?': .27, '!': .23}; ABS = .3; EXTRA = dict(json.load(open('pausen.json'))) if os.path.exists('pausen.json') else {}
M = WhisperModel('medium', device='cpu', compute_type='int8', cpu_threads=4); ZAHL = dict(zip('1 2 3 4 5 6 7 8 9 10'.split(), 'one two three four five six seven eight nine ten'.split())); norm = lambda s: (lambda q: ZAHL.get(q, q))(re.sub(r'[^a-z0-9]', '', s.lower()))
teile, W, t, rms, warn = [], [], 0, [], []
for i, s in enumerate(L):
    d = {f: len(np.load(f)) / SR for f in s['var']}; med = np.median(list(d.values()))
    note = {f: 3 * N[f][0] + N[f][1] + .4 * N[f][2] - .8 * abs(d[f] / med - 1) for f in s['var']}; b = max(note, key=note.get)
    if N[b][0] < .99 or N[b][2] < .35: warn.append((i, s['satz'], 'gehört: ' + N[b][3], round(N[b][2], 2)))
    s['a'] = np.load(b); rms.append(np.sqrt(np.mean(s['a'] ** 2)))
ziel = np.median(rms); H = hoeren(M, [s['a'] for s in L], SR, 5)
for i, s in enumerate(L):
    a = s['a'] * np.clip(ziel / rms[i], .75, 1.35); ist = [w for w in H[i] if norm(w[0])]; soll = s['satz'].split(); D = len(a) / SR
    T0 = [None] * len(soll); T1 = [None] * len(soll)
    for p, q, n in difflib.SequenceMatcher(None, [norm(w) for w in soll], [norm(w[0]) for w in ist], autojunk=False).get_matching_blocks():
        for k in range(n): T0[p + k] = min(max(ist[q + k][1], 0), D - .05); T1[p + k] = min(max(ist[q + k][2], .05), D)
    T0[0] = 0.0; T1[-1] = D; k = 1  # Satzanfang und -ende sind exakt bekannt; Lücken nach Wortlänge füllen
    while k < len(soll):
        if T0[k] is None:
            e = k
            while e < len(soll) and T0[e] is None: e += 1
            v = T1[k - 1] if T1[k - 1] else T0[k - 1]; n = T0[e] if e < len(soll) else D; G = [len(w) for w in soll[k - (T1[k - 1] is None):e]]; c = v
            for j, w in zip(range(k - (T1[k - 1] is None), e), G): T0[j] = c; c += (n - v) * w / sum(G); T1[j] = c
            k = e
        k += 1
    for k in range(len(soll)):
        if k and T0[k] <= T0[k - 1]: T0[k] = T0[k - 1] + .06
        if T1[k] is None or T1[k] <= T0[k]: T1[k] = T0[k] + .08
        W.append([soll[k], round(t + T0[k], 3), round(t + T1[k], 3)])
    letzter = i == len(L) - 1; p = 0 if letzter else ABS if L[i + 1]['absatz'] != s['absatz'] else PAUSE.get(s['satz'][-1], .24)
    if not letzter: p = EXTRA.get(s['satz'], p)
    teile += [a, np.zeros(int(p * SR))]; t += (len(a) + int(p * SR)) / SR
v = np.concatenate(teile).astype('float32'); sf.write('k.wav', v, SR); subprocess.run('ffmpeg -y -loglevel error -i k.wav -ar 44100 stimme_final.wav', shell=True, check=True); json.dump(W, open('woerter.json', 'w'))
print('Länge', round(len(v) / SR, 2), 'Sätze', len(L), 'Wörter', len(W)); print('PRÜFEN:' if warn else 'alle Sätze klar verstanden'); [print('  ', *w) for w in warn]
