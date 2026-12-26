"""Geräusche für 'Der Raum – Kreatin-Werbung' (alles synthetisch) + Mischung mit der Stimme.
Aufruf:  python sfx.py zeiten.json stimme.wav ausgabe.wav
"""
import sys, json, os
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

SR = 44100
DUR = float(os.environ.get('DUR', 88.0))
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
# --- Musik
beat(0, 10.12)
melodie(0, 10.12, [523, 0, 659, 784, 0, 659, 587, 0], -31)
seg(10.12, 22.75, lambda d: lp(pad(d, (55, 65.4, 82.4, 98)), 500), -27, .3, .3)              # traurige Fläche (a-Moll)
for k in range(5): pling(10.4 + k * 2.4, [440, 392, 349, 330, 294][k], -27, 1.6)
seg(22.75, 27.7, lambda d: lp(pad(d, (58.3, 69.3, 87.3)), 600) * np.linspace(.6, 1.3, int(d * SR)), -29, .2, .1)
for tt in np.arange(22.9, 26.3, .3125): hat(tt, -32)
riser(25.0, 1.36, -22)
beat(27.7, 43.05, -4, voll=False)
melodie(27.7, 43.05, [392, 0, 0, 523, 0, 0, 440, 0], -32, .3125)
seg(27.7, 43.05, lambda d: lp(pad(d, (65.4, 98, 130.8)), 500), -33, .3, .3)
beat(43.05, 50.75, -1)
riser(50.75, 1.7, -19, 120, 1500)
seg(50.75, 52.45, lambda d: lp(noise(d), 120) * np.linspace(.3, 1.2, int(d * SR)), -22, .1, .02)
beat(52.45, 66.0, 0)
melodie(52.45, 66.0, [523, 659, 784, 1047, 0, 784, 659, 0], -30)
riser(65.0, 1.0, -21)
beat(66.0, 86.9, 0)
melodie(67.15, 86.9, [659, 784, 880, 0, 784, 659, 523, 0], -30)
schlag(86.9, -12, 70, 35, 1.8); ding(86.95, -16)
# --- Schnitte
for t0 in SCH: whoosh(t0 - .2, .24, -21, 400, 5000)
# --- Ereignisse
for tt in np.arange(.675, 4.6, 1.35): klonk(tt, -26)
t = 3.1
while t < 4.3: add(bp(noise(.03), 2000, 6000) * dec(.03, 70), t, -26); t += .06
ton_gleit(4.82, 1.5, 300, 900, -27); ton_gleit(10.22, 2.4, 700, 220, -27)
for a, b in [(6.56, 6.9), (7.24, 7.58), (46.66, 46.95), (46.95, 47.3), (69.8, 70.15), (70.3, 70.65)]: gleiten(a, b - a); klonk(b, -15)
for t0 in (6.62, 7.3, 46.7, 69.85): pop(t0, -15)
for t0 in (8.34, 9.12): [pling(t0 + i * .05, f, -24) for i, f in enumerate((1568, 2093, 2637))]
seg(13.0, 15.95, lambda d: hp(noise(d), 1500) * .7, -27, .3, .3)                             # Regen
seg(13.6, 15.95, lambda d: tone(900 + 200 * np.sin(np.linspace(0, 6, int(d * SR))), d) * .3 + bp(noise(d), 300, 1200) * .6, -30, .4, .4)
for a, b in [(16.2, 18.6), (20.3, 22.0)]: seg(a, b, lambda d: bp(noise(d), 2000, 6000) * (np.sin(2 * np.pi * 27 * np.arange(int(d * SR)) / SR) > 0), -31, .1, .1)
ton_gleit(18.76, .7, 400, 180, -20)                                                           # „wah“ bei −5 kg
gleiten(18.8, .6, -22); schlag(19.9, -18, 90, 50, .5)
klonk(22.0, -20)
for t0 in (23.05, 23.6, 24.15, 24.7, 25.25, 25.8, 26.36): whoosh(t0, .18, -26, 1500, 7000, False)
ding(26.36, -15)
whoosh(30.0, .55, -14, 200, 3000); schlag(30.55, -16, 80, 40, .9)
pop(30.65, -16); pop(32.46, -14, 600, 1300)
ton_gleit(33.9, 2.7, 900, 200, -24)
for tt in np.arange(33.9, 36.95, 1 / 3): add(hp(noise(.012), 3000) * dec(.012, 300), tt, -24)
add(np.sign(tone(220, .5)) * env(int(.5 * SR), .01, .05) * .3, 36.3, -24)
for j in range(14): pling(37.5 + j * .12 + .7, 1800 + 300 * (j % 4), -30, .2)
add(bp(noise(.3), 2000, 8000) * dec(.3, 8), 39.7, -20)
ton_gleit(40.0, 1.9, 250, 1300, -24); ding(41.9, -17)
for tt in (43.35, 43.85, 44.35, 44.85): klonk(tt, -25)
ding(44.35, -18); ding(44.85, -17)
riser(48.9, .9, -21, 300, 1800)
schlag(52.45, -9, 70, 30, 1.6); add(bp(noise(.8), 300, 4000) * dec(.8, 5), 52.45, -12)
for j in range(8): add(lp(noise(.08), 1500) * dec(.08, 40), 52.6 + j * .09, -22)
add(hp(noise(.02), 2000) * dec(.02, 150), 53.95, -16); ding(54.25, -17)
schlag(54.95, -14, 100, 50, .6); [pling(55.3 + i * .06, f, -24) for i, f in enumerate((2093, 2637, 3136))]
for t0 in (57.52, 58.3, 59.62): pop(t0, -14)
add(bp(noise(.4), 800, 4000) * env(int(.4 * SR), .05, .2), 62.3, -26)
seg(63.08, 63.6, lambda d: bp(noise(d), 300, 2500) * (1 + .5 * np.sin(np.arange(int(d * SR)) / SR * 60)), -24, .05, .1)
seg(63.7, 65.0, lambda d: bp(noise(d), 600, 4000) * (np.sin(2 * np.pi * 7.5 * np.arange(int(d * SR)) / SR) > .3), -22, .05, .05)
for k in range(3): add(lp(tone(220, .12) * dec(.12, 20), 800), 65.15 + k * .17, -24)
whoosh(66.0, .5, -18, 300, 6000); pop(66.18, -15); pop(66.5, -15)
pling(67.8, 1760, -26, 1.2)
add(bp(noise(.15), 1000, 6000) * dec(.15, 20), 72.2, -18); [pling(72.25 + i * .08, f, -21) for i, f in enumerate((784, 988, 1175, 1568))]
pling(74.45, 2093, -22)
for j in range(4): klonk(76.85 + j * .28, -21 - j)
add(lp(noise(.1), 900) * dec(.1, 30), 79.3, -14); pop(79.32, -15, 300, 700)
add(bp(noise(.15), 1000, 6000) * dec(.15, 20), 81.06, -19); ding(81.1, -20)
pop(84.9, -15); pop(86.5, -14)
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
