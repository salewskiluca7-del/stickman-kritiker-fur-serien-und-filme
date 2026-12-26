"""Geräusche für 'The 33-Year Cycle' (alles synthetisch) + Mischung mit der Stimme.
Aufruf:  python sfx.py zeiten.json stimme.wav ausgabe.wav
"""
import sys, json, os
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

SR = 44100
DUR = float(os.environ.get('DUR', 79.0))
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


SCH = [4.62, 6.45, 8.05, 10.12, 13.0, 15.95, 18.65, 20.1, 22.75, 27.7, 30.55, 37.3, 43.05, 46.5, 47.8, 50.75, 53.62, 54.55, 61.0, 66.0, 67.15, 69.5, 71.4, 73.9, 75.25, 78.55, 82.6]
def pop(t0, db=-16, f0=500, f1=1100): add(tone(np.linspace(f0, f1, int(.08 * SR)), .08) * dec(.08, 40), t0, db)
def pling(t0, f, db=-20, d=.5): add((tone(f, d) + .4 * tone(f * 2, d)) * dec(d, 9), t0, db)
SCH = [3.5, 6.1, 9.45, 12.2, 14.3, 17.35, 20.6, 25.25, 28.45, 31.75, 36.3, 42.65, 45.5, 51.8, 57.45, 62.95, 65.5, 68.65, 71.85, 74.95]
def pling(t0, f, db=-20, d=.5): add((tone(f, d) + .4 * tone(f * 2, d)) * dec(d, 9), t0, db)
def pop(t0, db=-16, f0=500, f1=1100): add(tone(np.linspace(f0, f1, int(.08 * SR)), .08) * dec(.08, 40), t0, db)
def riser(t0, d, db=-22, f0=200, f1=1200): n = int(d * SR); add((tone(np.geomspace(f0, f1, n), d) * .3 + bp(noise(d), 800, 6000) * .5) * np.linspace(0, 1, n) ** 2, t0, db)
def herz(t0, db=-16):
    for o in (0, .22): d = .18; add(lp(tone(np.geomspace(70, 40, int(d * SR)), d) * dec(d, 18), 200), t0 + o, db - (4 if o else 0))
def tick(t0, db=-28, f=3000): add(bp(noise(.015), f, f * 2) * dec(.015, 250), t0, db)
def blatt(t0, db=-24): d = .25; add(bp(noise(d), 1500, 6000) * env(int(d * SR), .05, .15), t0, db)
def glitch(t0, d=.5, db=-16):
    n = int(d * SR); x = np.sign(tone(np.repeat(rng.uniform(80, 1200, 40), n // 40 + 1)[:n], d)) * (rng.random(n) > .3)
    add(bp(x, 200, 6000) * (np.sin(np.arange(n) / SR * 2 * np.pi * 23) > 0) * env(n, .01, .1), t0, db)
# --- Dunkle Grundfläche (Drone) durchgehend, mit langsamer Schwebung
seg(0, 79, lambda d: lp(pad(d, (36.7, 55, 73.4, 77.8)), 300), -24, 1.0, 2.0)
seg(0, 79, lambda d: lp(noise(d), 140) * (1 + .4 * tone(.07, d)), -32, 1.0, 2.0)
# Uhr-Ticken in ruhigen Stücken
for a, b in [(0, 2.2), (28.45, 36.3), (42.65, 57.4), (62.95, 65.5)]:
    for k, tt in enumerate(np.arange(a, b, .5)): tick(tt, -30 if k % 2 else -27, 2500 if k % 2 else 3200)
# Schnitte
for t0 in SCH: whoosh(t0 - .2, .26, -24, 300, 4000)
# Hook
pling(.05, 220, -24, 2.5); herz(.9, -20); herz(1.8, -19)
glitch(2.2, .6, -14); riser(1.4, .85, -24, 150, 900); schlag(2.28, -13, 90, 30, 2.0)
seg(2.3, 3.6, lambda d: bp(noise(d), 3000, 9000), -30, .02, 1.0)
# Regen + Mutter
seg(3.5, 6.2, lambda d: hp(noise(d), 1200) * .8, -24, .3, .5)
add(lp(noise(.2), 600) * dec(.2, 12), 3.55, -24)
for k in range(3): pling(6.4 + k * .9, [330, 294, 262][k], -27, 1.8)
# Höhle: Tropfen, Hall, Atem
for tt in np.arange(9.5, 12.2, 1 / 1.2): add(tone(np.geomspace(1800, 900, int(.05 * SR)), .05) * dec(.05, 60), tt + .45, -24); add(tone(1200, .4) * dec(.4, 8) * .2, tt + .55, -34)
herz(9.6, -15); herz(10.4, -17)
seg(9.7, 12.4, lambda d: lp(noise(d), 300) * (1 + .5 * tone(.3, d)), -30, .5, .4)
# Wald: Wind, Eule, Schritte im Laub
seg(12.2, 14.4, lambda d: bp(noise(d), 300, 1200) * (1 + .6 * tone(.4, d)), -27, .4, .4)
for t0 in (12.6, 13.0): add(lp(tone(380, .35) * env(int(.35 * SR), .05, .2), 900), t0, -30)
schritte(12.5, 14.3, 3.3, -26, 'kies')
schritte(14.35, 15.9, 3.6, -24, 'stein')
herz(15.75, -16); pling(15.75, 196, -24, 2.2)
# Auto der 80er + Walkman-Musik
seg(17.4, 19.4, lambda d: lp(tone(55 + 8 * np.sin(np.linspace(0, 40, int(d * SR))), d) + .5 * lp(noise(d), 500), 700) * np.sin(np.linspace(0, np.pi, int(d * SR))), -18, .1, .1)
seg(18.8, 20.6, lambda d: bp(np.sign(tone(330 * (1 + .5 * (tone(2, d) > 0)), d)), 1500, 4000), -36, .3, .3)
# Zeitung
blatt(20.7, -20); schlag(21.98, -20, 120, 60, .5)
add(bp(noise(.35), 600, 3000) * np.linspace(0, 1, int(.35 * SR)) ** 2, 22.85, -18); schlag(23.18, -11, 75, 30, 1.8); herz(23.5, -14); herz(24.3, -15)
# Zeitstrahl
pop(25.9, -18); pling(25.95, 523, -24); whoosh(26.78, .6, -22, 500, 3000)
# Archiv / Wand
add(lp(noise(.3), 900) * dec(.3, 10), 28.9, -18)
for k in range(10): blatt(30.4 + k * .17, -26)
for j, tt in enumerate((33.2, 33.45, 33.7)): add(lp(noise(.05), 1200) * dec(.05, 50), tt, -18)
schlag(34.56, -18, 110, 55, .5)
# 1960 / 1993 / 2026
for t0 in (36.46, 37.68, 39.12): schlag(t0, -14, 80, 35, 1.2); pling(t0 + .02, 110, -22, 1.5)
riser(39.6, .85, -22, 150, 800); [pling(40.44 + i * .46, f, -22, 1.0) for i, f in enumerate((440, 523))]
pling(41.6, 659, -22, 1.4)
# Bibliothek
seg(42.65, 45.5, lambda d: lp(noise(d), 600) * .4, -34, .3, .3)
# Sonne/Mond
for t0 in (45.6, 45.9): whoosh(t0, .5, -24, 600, 3000)
schlag(46.84, -18, 140, 70, .4); pling(46.9, 880, -22)
for j in range(33): add(lp(noise(.03), 2000) * dec(.03, 70), 49.3 + j * .068 + .25, -26)
riser(52.3, 2.4, -22, 150, 1400); schlag(54.8, -12, 80, 35, 1.6)
for i, f in enumerate((220, 277, 330, 440)): pling(55.6 + i * .25, f, -24, 2.0)
# Höhle öffnet sich
seg(58.3, 63.0, lambda d: lp(tone(55, d) + tone(82.5, d) * .6 + tone(110 * (1 + .01 * tone(5, d)), d) * .4, 900), -18, 1.2, .5)
seg(58.6, 63.0, lambda d: bp(noise(d), 400, 3000) * (1 + .8 * tone(1.5, d)), -28, 1.0, .5)
schlag(59.32, -14, 70, 30, 2.0); pop(60.66, -18, 300, 600); pop(61.5, -18, 600, 1200)
# Kalender
for k in range(8): tick(63.2 + k * .14, -22, 2200)
schlag(64.38, -14, 100, 45, 1.0)
# Name, Warten, Stimme
herz(66.6, -20); herz(67.4, -19); herz(68.2, -20)
pling(68.7, 147, -30, 3.0); pling(68.72, 175, -34, 3.0)
for k in range(5): herz(71.9 + k * .55, -21 - k * .5)
riser(72.4, 1.2, -28, 100, 1400); schlag(73.64, -19, 80, 32, 1.4)
riser(74.0, 1.0, -26, 80, 2000)
schlag(75.08, -7, 60, 26, 3.5); add(bp(noise(2.5), 80, 1200) * dec(2.5, 1.5), 75.08, -16)
for i, f in enumerate((73.4, 110, 146.8)): pling(75.12 + i * .02, f, -18, 3.5)
glitch(76.7, .35, -20); pop(76.8, -18, 400, 900)
for t0 in (57.52, 58.3, 59.62): pop(t0, -14)
add(bp(noise(.4), 800, 4000) * env(int(.4 * SR), .05, .2), 62.3, -26)
seg(63.08, 63.6, lambda d: bp(noise(d), 300, 2500) * (1 + .5 * np.sin(np.arange(int(d * SR)) / SR * 60)), -24, .05, .1)
seg(63.7, 65.0, lambda d: bp(noise(d), 600, 4000) * (np.sin(2 * np.pi * 7.5 * np.arange(int(d * SR)) / SR) > .3), -22, .05, .05)
for k in range(3): add(lp(tone(220, .12) * dec(.12, 20), 800), 65.15 + k * .17, -24)
whoosh(66.0, .5, -18, 300, 6000); pop(66.18, -15); pop(66.5, -15)
pling(67.8, 1760, -26, 1.2)
add(bp(noise(.15), 1000, 6000) * dec(.15, 20), 72.2, -18); [pling(72.25 + i * .08, f, -21) for i, f in enumerate((784, 988, 1175, 1568))]
pling(74.45, 2093, -22)
# --- Stimme drauf, Geräusche darunter ducken
v, vsr = sf.read(sys.argv[2]); v = v.mean(1) if v.ndim > 1 else v
if vsr != SR:
    x = np.linspace(0, len(v), int(len(v) * SR / vsr), endpoint=False); v = np.interp(x, np.arange(len(v)), v)
v = v / (np.sqrt(np.mean(v[np.abs(v) > 1e-3] ** 2)) + 1e-9) * 0.12
vv = np.zeros(len(mix)); vv[:min(len(v), len(mix))] = np.abs(v[:len(mix)])
k = int(.15 * SR); box = lambda a, k: np.convolve(a, np.ones(k) / k, mode='same') if False else (lambda c: (c[k:] - c[:-k]) / k)(np.concatenate([np.zeros(k // 2 + 1), np.cumsum(np.concatenate([a, np.zeros(k)]))]))[:len(a)]
venv = box(vv, k)
venv = np.clip(venv / (np.percentile(venv[venv > 1e-4], 60) + 1e-9), 0, 1)
k2 = int(.25 * SR); venv = box(venv, k2)
out = mix * (1 - .5 * venv); out[:len(v)] += v[:len(out)]
out = np.tanh(out * 1.2) / 1.2
sf.write(sys.argv[3], np.stack([out, out], 1).astype('float32'), SR)
print('Mix fertig:', sys.argv[3], f'{len(out) / SR:.1f}s')
