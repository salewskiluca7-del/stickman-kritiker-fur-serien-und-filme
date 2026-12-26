"""Geräusche für 'Dejan Garz Bundle' (alles synthetisch) + Mischung mit der Stimme.
Aufruf:  python sfx.py zeiten.json stimme.wav ausgabe.wav
"""
import sys, json, os
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

SR = 44100
DUR = float(os.environ.get('DUR', 100.0))
Z = json.load(open(sys.argv[1]))
z = lambda n: Z[n - 1]
w = lambda n, i: Z[n - 1]['woerter'][i]['s']
rng = np.random.default_rng(7)
mix = np.zeros(int(SR * DUR))

def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
def env(n, a=.01, r=.1):
    e = np.ones(n); ai, ri = min(int(a * SR), n), min(int(r * SR), n)
    if ai: e[:ai] = np.linspace(0, 1, ai)
    if ri: e[-ri:] *= np.linspace(1, 0, ri)
    return e
def add(x, t0, db):
    i = int(t0 * SR); x = x[:max(0, len(mix) - i)]; mix[i:i + len(x)] += x * 10 ** (db / 20)
def tone(f, d):
    n = int(d * SR); ph = 2 * np.pi * np.cumsum(np.broadcast_to(f, (n,))) / SR; return np.sin(ph)
noise = lambda d: rng.standard_normal(int(d * SR))
dec = lambda d, k: np.exp(-np.arange(int(d * SR)) / SR * k)
def seg(t0, t1, fn, db, a=.3, r=.3):
    d = t1 - t0; x = fn(d); add(x * env(len(x), a, r), t0, db)
Ze = lambda n: z(n)['ende']; Zs = lambda n: z(n)['start']
pad = lambda d, fs: sum(tone(f, d) * (1 + .3 * tone(.13 + i * .07, d)) for i, f in enumerate(fs)) / len(fs)
def schritte(t0, t1, rate, db, art='stein'):
    t = t0
    while t < t1:
        d = .09
        x = lp(noise(d), 400) * dec(d, 35) if art == 'holz' else (bp(noise(d), 900, 4000) * dec(d, 30) if art == 'kies' else bp(noise(d), 150, 1800) * dec(d, 45))
        add(x, t, db + rng.uniform(-2, 1)); t += 1 / rate * rng.uniform(.95, 1.05)
def hupe(t0, d=.45, db=-14): add(lp(tone(415, d) + tone(523, d) * .8, 2600) * env(int(d * SR), .01, .06) * .5, t0, db)
def whoosh(t0, d, db, lo=300, hi=3000, auf=True):
    n = int(d * SR); e = np.linspace(0, 1, n) ** 2 if auf else np.linspace(1, 0, n) ** 2
    add(bp(noise(d), lo, hi) * e * env(n, .01, .05), t0, db)
def schlag(t0, db, f0=70, f1=34, d=1.8): add(tone(np.linspace(f0, f1, int(d * SR)), d) * dec(d, 2.2) + lp(noise(d), 260) * dec(d, 6) * .4, t0, db)


def pop(t0, db=-16, f0=500, f1=1100): add(tone(np.linspace(f0, f1, int(.08 * SR)), .08) * dec(.08, 40), t0, db)
def pling(t0, f, db=-20, d=.5): add((tone(f, d) + .4 * tone(f * 2, d)) * dec(d, 9), t0, db)
def ding(t0, db=-18): [pling(t0 + i * .07, f, db) for i, f in enumerate((1047, 1319, 1568))]
def klonk(t0, db=-16): add((tone(420, .5) * .5 + tone(1130, .5) * .35 + tone(2210, .5) * .2) * dec(.5, 11), t0, db); add(bp(noise(.04), 1000, 6000) * dec(.04, 60), t0, db)
def gleiten(t0, d=.3, db=-24): add(bp(noise(d), 1500, 5000) * env(int(d * SR), .05, .05), t0, db)
def riser(t0, d, db=-22, f0=200, f1=1200): n = int(d * SR); add((tone(np.geomspace(f0, f1, n), d) * .3 + bp(noise(d), 800, 6000) * .5) * np.linspace(0, 1, n) ** 2, t0, db)
def ton_gleit(t0, d, f0, f1, db): n = int(d * SR); add(tone(np.linspace(f0, f1, n), d) * env(n, .03, .1), t0, db)
def kick(t0, db): d = .25; add(tone(np.geomspace(140, 45, int(d * SR)), d) * dec(d, 14), t0, db)
def snare(t0, db): d = .18; add(bp(noise(d), 1500, 7000) * dec(d, 22) + tone(190, d) * dec(d, 30) * .4, t0, db)
def hat(t0, db): d = .04; add(hp(noise(d), 7000) * dec(d, 90), t0, db)
def beat(a, b, db=0, voll=True, bpm=96):
    q = 60 / bpm; t = a; n = 0
    bass = [55, 55, 65.4, 49]
    while t < b - .05:
        if n % 4 == 0: kick(t, -17 + db)
        if voll and n % 8 == 6: kick(t, -20 + db)
        if n % 4 == 2: snare(t, -21 + db)
        hat(t, -30 + db); hat(t + q / 2, -34 + db)
        if voll and n % 2 == 0: add(lp(tone(bass[(n // 8) % 4], q * 1.6), 300) * dec(q * 1.6, 3), t, -22 + db)
        t += q; n += 1
def melodie(a, b, noten, db=-29, schritt=.3125):
    t, i = a, 0
    while t < b - .1:
        f = noten[i % len(noten)]
        if f: pling(t, f, db, .35)
        t += schritt; i += 1
SCH = [3.2, 6.5, 12.45, 14.1, 19.0, 23.95, 31.7, 37.9, 44.8, 49.9, 58.5, 65.8, 69.3, 72.9, 79.9, 82.4, 90.3, 95.5]
def schelle(t0, db=-28): d = .12; add(bp(noise(d), 5000, 11000) * dec(d, 30) + (tone(5200, d) + tone(6900, d)) * dec(d, 40) * .3, t0, db)
def schellen(a, b, db=-30, bpm=112):
    q = 60 / bpm; t = a; n = 0
    while t < b - .05: schelle(t, db - (0 if n % 2 == 0 else 4)); schelle(t + q / 2, db - 6); t += q; n += 1
def glocke(t0, f, db=-24, d=1.2): add((tone(f, d) + .5 * tone(f * 2.76, d) * dec(d, 6) + .3 * tone(f * 5.4, d) * dec(d, 12)) * dec(d, 3.5), t0, db)
def schwups(t0, db=-22): add(bp(noise(.2), 2500, 8000) * np.linspace(1, 0, int(.2 * SR)) ** 2, t0, db)
def blubb(t0, db=-24, f=500): d = .09; add(tone(np.geomspace(f, f * 2.2, int(d * SR)), d) * dec(d, 25), t0, db)
def spruh(t0, d, db=-22): add(hp(noise(d), 3000) * env(int(d * SR), .02, .1), t0, db)
def kasse(t0, db=-16): [pling(t0 + i * .06, f, db, .7) for i, f in enumerate((1568, 2093, 2637, 3136))]; add(bp(noise(.08), 1500, 6000) * dec(.08, 40), t0, db)
# --- Musik: festliche, eigene Melodie mit Schellen
CH = [(262, 330, 392), (220, 262, 330), (175, 220, 262), (196, 247, 294)]
def akkorde(a, b, db=-31, q=60 / 112 * 4):
    t, n = a, 0
    while t < b - .1:
        for f in CH[n % 4]: add(lp(tone(f, q) * 0.4 + tone(f / 2, q) * .4, 1400) * env(int(q * SR), .03, .4), t, db)
        t += q; n += 1
mel = [784, 0, 659, 0, 698, 784, 880, 0, 784, 0, 659, 0, 587, 659, 523, 0]
seg(0, 3.2, lambda d: lp(pad(d, (98, 147, 196)), 700), -30, .02, .2)
glocke(0.05, 784, -22); glocke(1.34, 988, -22); glocke(2.4, 1175, -20)
for k in range(10): add(hp(noise(.012), 4000) * dec(.012, 300), 3.3 + k * .3, -24)   # Uhr tickt
melodie(6.5, 12.4, [523, 0, 494, 0, 440, 0, 392, 0], -32, .4)
pling(11.34, 196, -22, 1.2); ton_gleit(11.34, .6, 400, 250, -28)
riser(12.7, 1.4, -24, 200, 1500)
beat(14.1, 58.5, -3, bpm=112); schellen(14.1, 58.5, -31); akkorde(14.1, 58.5, -32)
melodie(14.1, 58.5, mel, -31, 60 / 112 / 2)
beat(58.5, 72.9, -5, voll=False, bpm=112); schellen(58.5, 72.9, -32); akkorde(58.5, 72.9, -31)
melodie(58.5, 72.9, mel, -30, 60 / 112 / 2)
beat(72.9, 95.5, -2, bpm=112); schellen(72.9, 95.5, -31); akkorde(72.9, 95.5, -32)
melodie(80.0, 95.5, mel, -31, 60 / 112 / 2)
schellen(95.5, 99.2, -28); akkorde(95.5, 99.5, -29)
for i, f in enumerate((523, 659, 784, 1047)): glocke(95.6 + i * .25, f, -20)
glocke(99.0, 523, -20, 2.0); glocke(99.0, 784, -22, 2.0)
# --- Schnitte
for t0 in SCH: whoosh(t0 - .2, .24, -23, 400, 5000)
# --- Ereignisse
for t0 in (6.54, 8.42, 10.32): pop(t0, -15)
for t0 in (7.6, 9.3): add(bp(noise(.25), 800, 3000) * dec(.25, 12), t0, -20); ton_gleit(t0, .25, 300, 150, -24)
pop(11.4, -16, 300, 600)
for j in range(5): pop(14.6 + [2, 0, 3, 1, 4][j] * .14, -15, 600, 1300)
ding(15.38, -16); glocke(15.4, 1568, -24)
for j in range(5): blubb(19.14 + j * .2, -17, 400 + j * 90)
gleiten(20.6, 1.2, -26); ding(21.2, -20)
for j in range(3): pop(22.78 + j * .18, -17); pling(23.1 + j * .15, 1568, -24, .3)
klonk(24.66, -22); for_ = [blubb(25.3 + j * .23, -26, 300 + 200 * R) for j, R in enumerate(np.random.default_rng(3).random(20))]
pling(27.3, 1760, -26, 1.5); ding(28.98, -21)
klonk(32.22, -22)
for j in range(7): blubb(34.3 + j * .12, -22, 900 - j * 40)
gleiten(36.9, .9, -20); ding(37.6, -22)
add(bp(noise(.3), 300, 2000) * env(int(.3 * SR), .05, .1), 38.5, -22); pop(39.2, -18, 300, 500)
for j in range(9): add(lp(noise(.05), 2000) * dec(.05, 50), 40.3 + j * .13, -22)
ding(41.5, -20); 
for k in range(8): add(hp(noise(.012), 4000) * dec(.012, 300), 42.9 + k * .15, -25)
blubb(46.0, -18, 700); ton_gleit(46.5, .6, 1200, 2400, -28); [pling(46.8 + i * .07, f, -22, .6) for i, f in enumerate((2093, 2637, 3136, 4186))]
ton_gleit(47.6, 1.5, 900, 1200, -32)
spruh(52.1, .3, -20); spruh(52.5, .3, -20)
seg(53.88, 54.5, lambda d: bp(noise(d), 500, 3000), -24, .05, .1)
add(bp(noise(.08), 1000, 4000) * dec(.08, 40), 54.52, -18); pop(55.1, -18, 800, 1400)
seg(56.08, 56.9, lambda d: tone(np.linspace(300, 900, int(d * SR)), d) * .5, -26, .05, .2)
for j in range(4): add(bp(noise(.3), 300, 2000) * dec(.3, 10), 57.0 + j * .32, -28); pop(57.3 + j * .32, -24, 900, 600)
schwups(59.6, -18); [pling(59.9 + i * .08, f, -21, .8) for i, f in enumerate((1568, 2093, 2637))]
pop(61.9, -17); pop(64.26, -18)
add(bp(noise(.4), 1000, 6000) * env(int(.4 * SR), .02, .2), 66.2, -18); ding(66.6, -16)
for j in range(4): pling(67.7 + j * .2, [784, 988, 1175, 1568][j], -24, .8)
pop(70.5, -18); glocke(70.9, 1319, -26)
for j in range(5): pling(74.42 + j * .17, 1047 * 2 ** (j / 12 * 2), -18, .4)
ding(75.4, -18)
for k in range(24): add(hp(noise(.01), 4000) * dec(.01, 300), 76.9 + k * .075, -24)
kasse(78.75, -16)
ton_gleit(80.2, .9, 500, 200, -26); pop(81.96, -15)
for j in range(6): pop(83.6 + j * .4, -22, 700, 1500)
kasse(83.5, -18); riser(86.8, 1.3, -22); schlag(88.1, -16, 90, 45, .8); ding(88.15, -16)
pop(90.82, -14, 400, 900); kasse(92.8, -16)
for k in range(8): add(hp(noise(.012), 4000) * dec(.012, 300), 93.7 + k * .25, -23)
schlag(95.72, -15, 80, 40, 1.2)
for j in range(3): pop(95.6 + j * .1, -18)
for j in range(12): add(bp(noise(.05), 3000, 9000) * dec(.05, 50), 97.2 + j * .08, -24)
# --- Stimme drauf, Geräusche darunter ducken
v, vsr = sf.read(sys.argv[2]); v = v.mean(1) if v.ndim > 1 else v
if vsr != SR:
    x = np.linspace(0, len(v), int(len(v) * SR / vsr), endpoint=False); v = np.interp(x, np.arange(len(v)), v)
v = v / (np.sqrt(np.mean(v[np.abs(v) > 1e-3] ** 2)) + 1e-9) * 0.12
vv = np.zeros(len(mix)); vv[:min(len(v), len(mix))] = np.abs(v[:len(mix)])
k = int(.15 * SR); box = lambda a, k: (lambda c: (c[k:] - c[:-k]) / k)(np.concatenate([np.zeros(k // 2 + 1), np.cumsum(np.concatenate([a, np.zeros(k)]))]))[:len(a)]
venv = box(vv, k)
venv = np.clip(venv / (np.percentile(venv[venv > 1e-4], 60) + 1e-9), 0, 1)
k2 = int(.25 * SR); venv = box(venv, k2)
out = mix * (1 - .5 * venv); out[:len(v)] += v[:len(out)]
out = np.tanh(out * 1.2) / 1.2
sf.write(sys.argv[3], np.stack([out, out], 1).astype('float32'), SR)
print('Mix fertig:', sys.argv[3], f'{len(out) / SR:.1f}s')
