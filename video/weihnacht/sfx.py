"""Geräusche für 'Dejan Garz Bundle' (alles synthetisch) + Mischung mit der Stimme.
Aufruf:  python sfx.py zeiten.json stimme.wav ausgabe.wav
"""
import sys, json, os
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

SR = 44100
DUR = 210.0
Z = None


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
SCH = [3.95, 6.85, 8.45, 11.75, 14.8, 19.45, 22.95, 29.1, 38.4, 41.6, 48.05, 52.0, 65.3, 68.6, 72.95, 77.8, 81.6, 86.6, 90.75, 93.5, 99.0, 101.25,
  103.95, 107.8, 112.8, 114.7, 117.0, 118.95, 121.6, 125.95, 128.6, 132.2, 135.0, 137.25, 141.05, 146.3, 151.1, 155.85, 159.45, 163.95, 167.5, 170.05, 173.65,
  179.4, 182.45, 186.75, 188.9, 192.55, 198.95, 202.0]
def schelle(t0, db=-28): d = .12; add(bp(noise(d), 5000, 11000) * dec(d, 30) + (tone(5200, d) + tone(6900, d)) * dec(d, 40) * .3, t0, db)
def schellen(a, b, db=-30, bpm=120):
    q = 60 / bpm; t = a; n = 0
    while t < b - .05: schelle(t, db - (0 if n % 2 == 0 else 4)); schelle(t + q / 2, db - 6); t += q; n += 1
def glocke(t0, f, db=-24, d=1.2): add((tone(f, d) + .5 * tone(f * 2.76, d) * dec(d, 6) + .3 * tone(f * 5.4, d) * dec(d, 12)) * dec(d, 3.5), t0, db)
def pizz(t0, f, db=-28): d = .3; add((tone(f, d) + .3 * tone(2 * f, d)) * dec(d, 14), t0, db)
def kasse(t0, db=-16): [pling(t0 + i * .06, f, db, .7) for i, f in enumerate((1568, 2093, 2637, 3136))]; add(bp(noise(.08), 1500, 6000) * dec(.08, 40), t0, db)
# eigene, verspielte Weihnachtsmelodie (Pizzicato + Glockenspiel)
BPM = 120; q = 60 / BPM
BASS = [131, 98, 110, 87, 131, 98, 87, 98]
MEL = [523, 659, 784, 659, 698, 0, 587, 0, 523, 587, 659, 523, 494, 0, 392, 0, 440, 523, 659, 523, 587, 659, 698, 0, 659, 587, 523, 494, 523, 0, 0, 0]
def musik(a, b, db=0, mel=True):
    db += 3
    t, n = a, 0
    while t < b - .1:
        if n % 2 == 0: pizz(t, BASS[(n // 8) % 8], -24 + db)
        if n % 4 == 2: pizz(t, BASS[(n // 8) % 8] * 1.5, -28 + db)
        if mel and MEL[n % 32]: pling(t, MEL[n % 32] * 2, -31 + db, .35)
        t += q / 2 * 2; n += 1
    schellen(a, b, -33 + db)
musik(0, 77.8, 0); musik(81.6, 93.5, -1); musik(101.25, 132.2, 0); musik(135.0, 163.95, 0)
musik(163.95, 173.65, -3, False); musik(179.4, 202.0, 0); musik(202.0, 208.0, 2)
for i, f in enumerate((523, 659, 784, 1047)): glocke(.05 + i * .3, f, -20)
# Garten: leise Nacht
seg(93.5, 101.25, lambda d: lp(pad(d, (110, 165, 220)), 600), -32, .3, .5)
# Ruhe beim Essen: nur sanfte Glocke
glocke(176.9, 784, -24, 2.5); glocke(177.6, 988, -26, 2.5)
# Finale
for i, f in enumerate((523, 659, 784, 1047, 1319)): glocke(205.96 + i * .18, f, -18, 2.0)
glocke(207.2, 523, -18, 3.0); glocke(207.2, 784, -20, 3.0)
for t0 in SCH: whoosh(t0 - .2, .24, -24, 400, 5000)
# Pops für Schilder / Namenskarten
for t0 in (1.1, 5.3, 6.95, 8.6, 12.75, 18.0, 23.1, 27.45, 32.95, 39.1, 45.89, 50.4, 54.5, 54.6, 65.5, 68.8, 69.85, 70.6, 71.35, 75.45, 83.96, 84.6, 86.7, 88.9, 91.1,
           98.13, 99.2, 101.4, 105.4, 108.1, 111.33, 113.6, 116.37, 117.1, 120.35, 123.05, 124.0, 127.75, 135.2, 137.4, 139.55, 143.6, 148.2, 149.7, 153.2, 154.75,
           157.6, 160.9, 164.3, 165.65, 170.5, 172.45, 175.8, 177.0, 180.2, 182.6, 184.0, 186.85, 193.3, 194.95, 199.05, 200.16, 200.65, 201.48, 204.5): pop(t0, -17)
for j in range(5): pop(12.75 + j * .4, -18, 300, 200); add(lp(noise(.08), 900) * dec(.08, 40), 12.85 + j * .4, -16)  # Schlucken
for j in range(10): add(bp(noise(.06), 1500, 6000) * dec(.06, 40), 16.2 + j * .2, -20)   # Papier reißen
add(bp(noise(.5), 800, 7000) * dec(.5, 6), 18.0, -14)
for j in range(12): add(lp(noise(.06), 1200) * dec(.06, 30), 19.8 + j * .26, -22)  # mampf
for j in range(6): pling(25.2 + j * .3, 1568, -24, .4)
for j in range(8): ding(35.8 + j * .45, -22)
riser(38.4, 1.0, -24, 300, 1500); [pling(38.9 + i * .07, f, -20, .8) for i, f in enumerate((1568, 2093, 2637))]
for j in range(10): add(hp(noise(.012), 4000) * dec(.012, 300), 54.4 + j * .51, -20)
ton_gleit(67.0, .5, 300, 150, -22)
ton_gleit(69.8, .6, 400, 250, -26); ding(70.58, -16); [pling(71.34 + i * .06, f, -20, .5) for i, f in enumerate((1047, 1319, 1568, 2093))]
for j in range(6): pling(73.4 + j * .35, 1319 + 200 * (j % 2), -24, .2)
riser(78.0, 2.4, -24, 200, 1200); schlag(80.44, -10, 90, 35, 2.0); add(lp(noise(1.2), 1500) * dec(1.2, 3), 80.44, -12)
for j in range(8): klonk(80.7 + j * .15, -22)
schlag(84.6, -18, 140, 90, .4)
for j in range(4): pling(87.4 + j * .5, 1568, -24, .3)
ton_gleit(92.6, .5, 500, 900, -24)
for j in range(6): add(lp(noise(.1), 600) * dec(.1, 20), 95.0 + j * .27, -24)  # Schritte im Schnee
for j in range(10): add(bp(noise(.08), 300, 1500) * dec(.08, 20), 96.7 + j * .12, -24)  # Busch raschelt
ton_gleit(97.9, .8, 700, 200, -20)
for j in range(8): kasse(108.2 + j * .55, -26) if j % 3 == 0 else pling(108.2 + j * .55, 2093, -26, .3)
for j in range(5): klonk(115.0 + j * .32, -20)
for j in range(5): pop(117.09 + [0, .41, .76, 1.06, 1.36][j], -14, 400 + j * 100, 900 + j * 150)
ton_gleit(119.4, .5, 300, 700, -22)
ton_gleit(123.1, .7, 300, 120, -22); [glocke(123.9 + i * .1, f, -20) for i, f in enumerate((784, 988, 1175))]
for j in range(8): schlag(132.4 + j * .3, -20, 160, 80, .2); pop(132.4 + j * .3 + .1, -20, 1200, 600)
ton_gleit(131.4, .5, 600, 150, -20); schlag(131.9, -16, 120, 60, .5)
for j in range(10): pop(139.55 + j * .1, -18, 500 + j * 60, 1000 + j * 80)
for j in range(23): add(hp(noise(.012), 3000) * dec(.012, 300), 141.3 + j * .09, -22)
riser(147.0, 1.2, -22); [pling(148.2 + i * .07, f, -18, .8) for i, f in enumerate((1568, 2093, 2637, 3136))]
for j in range(10): add(lp(noise(.06), 1200) * dec(.06, 30), 157.4 + j * .2, -20)
ton_gleit(156.7, .4, 900, 400, -22)
for j in range(40): add(hp(noise(.012), 4000) * dec(.012, 300), 164.0 + j * (.25 if j < 7 else .12), -20)
for j in range(8): pling(167.6 + j * .18, 880 + 120 * (j % 3), -26, .2)
for j in range(14): add(lp(noise(.06), 1200) * dec(.06, 30), 175.6 + j * .24, -26)
schlag(190.1, -14, 130, 60, .5)
for j in range(10): add(hp(noise(.012), 4000) * dec(.012, 300), 194.95 + j * .3, -26)
for j in range(12): pop(199.05 + j * .25, -24, 300 + 100 * (j % 5), 700)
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
