"""Geräusche für 'What if your plane was about to explode?' (alles synthetisch) + Mischung mit der Stimme.
Aufruf:  python sfx.py zeiten.json stimme.wav ausgabe.wav
"""
import sys, json, os
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

SR = 44100
DUR = float(os.environ.get('DUR', 71.0))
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



def pling(t0, f, db=-20, d=.5): add((tone(f, d) + .4 * tone(f * 2, d)) * dec(d, 9), t0, db)
def riser(t0, d, db=-22, f0=200, f1=1200): n = int(d * SR); add((tone(np.geomspace(f0, f1, n), d) * .3 + bp(noise(d), 800, 6000) * .5) * np.linspace(0, 1, n) ** 2, t0, db)
def herz(t0, db=-16):
    for o in (0, .22): d = .18; add(lp(tone(np.geomspace(70, 40, int(d * SR)), d) * dec(d, 18), 200), t0 + o, db - (4 if o else 0))
def klick(t0, db=-16): add(bp(noise(.02), 2000, 8000) * dec(.02, 300), t0, db); add(bp(noise(.03), 800, 3000) * dec(.03, 120), t0 + .025, db - 4)
def wind(d, lo, hi, flat=.5):
    n = int(d * SR); x = bp(noise(d), lo, hi); m = 1 + flat * lp(noise(d), 3) * 8; return x * np.clip(m, .2, 2)
def motor(d, f=92, sputter=False):
    n = int(d * SR); tt = np.arange(n) / SR
    x = sum(np.sign(np.sin(2 * np.pi * f * k * tt + k)) / k ** 1.3 for k in (1, 2, 3)) * .4 + lp(noise(d), 300) * .5
    x = lp(x, 900) * (1 + .25 * np.sin(2 * np.pi * f / 2 * tt))
    if sputter:
        g = np.repeat(np.where(rng.random(int(d * 9) + 2) < .25, .25, 1.0), SR // 9 + 1)[:n]; x *= lp(g, 30)
    return x
def knistern(d, dichte=60):
    n = int(d * SR); x = np.zeros(n); idx = rng.integers(0, n, int(d * dichte)); x[idx] = rng.uniform(-1, 1, len(idx))
    return bp(x, 1500, 7000) * 3 + lp(noise(d), 250) * .6
def boom(t0, db, d=4.0):
    n = int(d * SR); x = lp(noise(d), 180) * dec(d, 1.1) * 1.4 + tone(np.geomspace(55, 28, n), d) * dec(d, 1.8) + bp(noise(d), 600, 5000) * dec(d, 9) * .6
    add(x * env(n, .003, .5), t0, db)

# --- Musik-Bett: tiefe, spannungsgeladene Fläche, nach der Öffnung ruhiger
seg(0, 50.2, lambda d: lp(sum(tone(f, d) * (1 + .3 * tone(.11 + i * .05, d)) for i, f in enumerate((41.2, 61.7, 82.4, 87.3))) / 4, 320), -25, .5, .3)
seg(50.4, 71, lambda d: lp(sum(tone(f, d) * (1 + .3 * tone(.09 + i * .05, d)) for i, f in enumerate((55, 82.4, 110, 138.6))) / 4, 500), -27, 2.0, 1.5)
# --- Hook (aussen): Motor, Feuer, Wind, Schlag auf "explode"
seg(0, 3.35, lambda d: motor(d, 95, True), -17, .05, .15)
seg(0, 3.35, lambda d: knistern(d, 90), -22, .05, .15)
seg(0, 3.35, lambda d: wind(d, 300, 2500), -24, .05, .15)
riser(.6, 1.2, -22, 120, 900); boom(1.84, -12, 2.2)
# --- Kabine 3.3 - 33.9: Motor gedämpft, Kabinenrauschen
seg(3.3, 33.9, lambda d: lp(motor(d, 92), 500), -20, .1, .2)
seg(3.3, 33.9, lambda d: lp(noise(d), 700), -30, .1, .2)
seg(6.6, 9.0, lambda d: bp(noise(d), 2500, 8000), -34, .8, .3)     # Zischen (Rauch)
# aussen: Motor brennt
seg(8.75, 10.3, lambda d: motor(d, 96, True), -15, .05, .1)
seg(8.75, 10.3, lambda d: wind(d, 300, 3000), -22, .05, .1)
add(bp(noise(1.2), 200, 2500) * np.linspace(0, 1, int(1.2 * SR)) ** .5 * dec(1.2, 1.5), 8.95, -14)   # Stichflamme
seg(9.0, 10.3, lambda d: knistern(d, 120), -18, .1, .1)
# Feuer-Knistern leise in der Kabine danach
seg(10.3, 33.9, lambda d: lp(knistern(d, 50), 2500), -30, .3, .3)
# Motor stottert ab 9.8
seg(10.3, 33.9, lambda d: motor(d, 88, True) * .6, -24, .2, .2)
# Warnton (piep piep)
for tt in np.arange(10.0, 33.7, .5): add(lp(tone(2400, .2) + tone(2900, .2) * .4, 5000) * env(int(.2 * SR), .005, .03), tt, -34)
# Herzschlag 15.4 - 20.6
for tt in np.arange(15.45, 20.6, .435): herz(tt, -12)
# Atmen
add(bp(noise(1.4), 400, 2500) * np.sin(np.linspace(0, np.pi, int(1.4 * SR))), 23.38, -22)
add(bp(noise(1.1), 300, 1800) * np.sin(np.linspace(0, np.pi, int(1.1 * SR))) ** .7, 24.88, -21)
# Gurte
for tt in (27.2, 27.9, 28.5): add(bp(noise(.15), 500, 3000) * env(int(.15 * SR), .02, .08), tt, -26)
klick(29.16, -12); klick(29.19, -15)
add(bp(noise(.35), 700, 4000) * np.linspace(1, .3, int(.35 * SR)), 29.78, -18); add(bp(noise(.3), 700, 4000) * np.linspace(1, .3, int(.3 * SR)), 30.2, -20)
# Tür auf: Klack + Windgebrüll
add(lp(noise(.12), 1200) * dec(.12, 30), 31.95, -12); klick(31.97, -14)
seg(32.0, 33.95, lambda d: wind(d, 150, 4000, .8) * np.linspace(.4, 1, int(d * SR)), -12, .25, .1)
# Sprung + Freifall: Windrauschen
whoosh(33.6, .5, -14, 300, 5000)
seg(33.9, 36.4, lambda d: wind(d, 200, 3500, .6), -17, .1, .1)
seg(36.4, 49.95, lambda d: wind(d, 120, 5000, 1.0) + lp(noise(d), 120) * 1.5, -11, .05, .05)
# Zählen: tiefe Puls-Schläge
for k in range(5): add(lp(tone(np.geomspace(90, 45, int(.25 * SR)), .25) * dec(.25, 12), 300), 46.26 + k * .23, -14)
whoosh(47.44, .45, -12, 400, 6000)
# Öffnung: Flattern, dann Ruck, dann Stille
seg(49.6, 50.22, lambda d: bp(noise(d), 200, 2000) * (np.sin(2 * np.pi * 28 * np.arange(int(d * SR)) / SR) > 0), -16, .05, .02)
boom(50.22, -10, 1.0); add(bp(noise(.08), 1000, 6000) * dec(.08, 40), 50.22, -10)
seg(50.3, 71, lambda d: bp(noise(d), 200, 1400) * (1 + .5 * tone(.2, d)), -34, 1.0, 2.0)
# Explosion über dir
riser(53.6, 1.2, -26, 100, 700); boom(54.84, -6, 4.5)
for k in range(6): add(bp(noise(.2), 2000, 7000) * dec(.2, 20), 55.6 + k * .37 + rng.uniform(0, .2), -30)   # Trümmer
# Steuern: Schirm-Rascheln, Leinen-Knarzen
seg(56.2, 65.3, lambda d: bp(noise(d), 300, 2500) * np.clip(1 + 3 * lp(noise(d), 2), 0, 3), -32, .3, .3)
for tt in (57.25, 60.25): add(bp(noise(.4), 400, 1800) * env(int(.4 * SR), .05, .2), tt, -24)
# Landung
add(lp(noise(.4), 300) * dec(.4, 10) * 2, 65.36, -8); add(lp(tone(np.geomspace(80, 40, int(.3 * SR)), .3) * dec(.3, 12), 400), 65.36, -10)
add(bp(noise(.9), 300, 3500) * env(int(.9 * SR), .05, .4), 65.84, -18)
# Ende
for i, f in enumerate((220, 277.2, 329.6)): pling(67.6 + i * .3, f, -26, 2.5)
boom(69.52, -16, 2.0)
# Schnitte
for t0 in (3.3, 6.55, 15.4, 21.3, 26.1, 39.4, 45.3, 53.3, 56.2, 61.6, 67.4): whoosh(t0 - .22, .26, -26, 300, 4000)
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
