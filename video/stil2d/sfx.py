"""Geräusche für 'Der Raum – 2D-Stiltest' (alles synthetisch) + Mischung mit der Stimme.
Aufruf:  python sfx.py zeiten.json stimme.wav ausgabe.wav
"""
import sys, json, os
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

SR = 44100
DUR = float(os.environ.get('DUR', 12.0))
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
def boing(t0, db=-15): d = .5; add(tone(180 + 90 * np.sin(np.linspace(0, 18, int(d * SR))) * np.exp(-np.linspace(0, 4, int(d * SR))), d) * dec(d, 6), t0, db)
def pling(t0, f, db=-20): add((tone(f, .5) + .4 * tone(f * 2, .5)) * dec(.5, 9), t0, db)
# leichte Comic-Musik: Pizzicato-Basslinie + Glockenspiel
seg(0, 12, lambda d: lp(noise(d), 200) * 1.2, -40, .2, .3)
bass = [110, 130.8, 146.8, 130.8]
for i, tt in enumerate(np.arange(.0, 11.7, .52)): add(lp(tone(bass[i % 4], .3) * dec(.3, 12), 600), tt, -27)
for i, tt in enumerate(np.arange(.26, 6.4, 1.04)): pling(tt, [659, 784, 880, 784, 988, 880][i % 6], -31)
# Brummen der Glühbirne
seg(0, 10.6, lambda d: tone(100, d) * .3 + tone(200, d) * .15, -40, .3, .3)
pop(.02, -14); whoosh(0, .7, -20, 300, 3000)
for t0 in (6.62, 8.62, 9.62, 10.68): whoosh(t0 - .22, .26, -17, 400, 5000)
schlag(6.62, -20, 90, 50, .4)
for i, t0 in enumerate((8.76, 8.98, 9.2, 9.4)): pop(t0, -14, 500 + i * 120, 1000 + i * 200)
whoosh(9.62, .24, -20, 600, 4000, False)
boing(9.86, -13); add(lp(noise(.25), 700) * dec(.25, 14), 9.86, -16)
for k in range(4): add(lp(noise(.06), 900) * dec(.06, 50), 10.12 + k * .224, -22)
seg(10.68, 11.05, lambda d: hp(noise(d), 1500), -24, .02, .02)
seg(11.5, 11.58, lambda d: hp(noise(d), 1500), -26, .01, .01)
for i, f in enumerate((523, 659, 784, 1047)): pling(11.05 + i * .09, f, -22)
# --- Stimme drauf, Geräusche darunter ducken
v, vsr = sf.read(sys.argv[2]); v = v.mean(1) if v.ndim > 1 else v
if vsr != SR:
    x = np.linspace(0, len(v), int(len(v) * SR / vsr), endpoint=False); v = np.interp(x, np.arange(len(v)), v)
v = v / (np.sqrt(np.mean(v[np.abs(v) > 1e-3] ** 2)) + 1e-9) * 0.12
vv = np.zeros(len(mix)); vv[:min(len(v), len(mix))] = np.abs(v[:len(mix)])
k = int(.15 * SR); venv = np.convolve(vv, np.ones(k) / k, mode='same')
venv = np.clip(venv / (np.percentile(venv[venv > 1e-4], 60) + 1e-9), 0, 1)
k2 = int(.25 * SR); venv = np.convolve(venv, np.ones(k2) / k2, mode='same')
out = mix * (1 - .5 * venv); out[:len(v)] += v[:len(out)]
out = np.tanh(out * 1.2) / 1.2
sf.write(sys.argv[3], np.stack([out, out], 1).astype('float32'), SR)
print('Mix fertig:', sys.argv[3], f'{len(out) / SR:.1f}s')
