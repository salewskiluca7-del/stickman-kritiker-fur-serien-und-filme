"""Ton für den 3D/2D-Stiltest 'Bäcker' (alles synthetisch) + Mischung mit der Stimme.  python sfx.py stimme.wav mix.wav"""
import sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR = 44100; DUR = 13.0; OFF = .15
rng = np.random.default_rng(3); mix = np.zeros(int(SR * DUR))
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
def tone(f, d): n = int(d * SR); return np.sin(2 * np.pi * np.cumsum(np.broadcast_to(f, (n,))) / SR)
noise = lambda d: rng.standard_normal(int(d * SR))
dec = lambda d, k: np.exp(-np.arange(int(d * SR)) / SR * k)
def pluck(f, d=1.2, hell=.5):
    n = int(d * SR); p = int(SR / f); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * (.994 + .004 * hell)
    return out
def whoosh(t0, d, db, lo=300, hi=3000, auf=True):
    n = int(d * SR); e = np.linspace(0, 1, n) ** 2 if auf else np.linspace(1, 0, n) ** 2
    add(bp(noise(d), lo, hi) * e * env(n, .01, .05), t0, db)
def pop(t0, db=-16, f0=500, f1=1100): add(tone(np.linspace(f0, f1, int(.08 * SR)), .08) * dec(.08, 40), t0, db)
def pling(t0, f, db=-20): add((tone(f, .6) + .4 * tone(f * 2, .6) + .15 * tone(f * 3, .6)) * dec(.6, 8), t0, db)
def thud(t0, db, f0=120): d = .3; add(tone(np.linspace(f0, 50, int(d * SR)), d) * dec(d, 14) + lp(noise(d), 500) * dec(d, 25) * .5, t0, db)
def clink(t0, db, f=2600): d = .4; add(sum(tone(f * k, d) * dec(d, 12 + 6 * k) / k for k in (1, 2.76, 5.4)), t0, db)
def boing(t0, db=-15): d = .5; add(tone(200 + 100 * np.sin(np.linspace(0, 20, int(d * SR))) * np.exp(-np.linspace(0, 4, int(d * SR))), d) * dec(d, 6), t0, db)

# --- Musik: Laute (Karplus-Strong) in D-Dorisch, 120 bpm
B = .5
mel = [74, 76, 77, 79, 81, 79, 77, 76, 74, 72, 74, 76, 77, 76, 74, 69, 74, 77, 81, 79, 77, 76, 74, 74]
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
for i, m in enumerate(mel):
    t = .0 + i * B
    if t > 12.3: break
    add(pluck(hz(m), .9, .8), t, -25)
    if i % 2 == 1: add(pluck(hz(m) * 1.5, .5, .2), t + B / 2, -33)
for i, t in enumerate(np.arange(0, 12.6, B * 2)):
    add(pluck(hz([50, 50, 45, 48][i % 4]), 1.4, .1), t, -21)
    add(bp(noise(.06), 5000, 11000) * dec(.06, 60), t + B, -34)          # Schellen
    add(bp(noise(.04), 6000, 12000) * dec(.04, 80), t + B * 1.5, -38)
# --- Atmosphäre: Marktgemurmel + Vögel
add(bp(noise(DUR), 250, 1400) * (1 + .4 * tone(.3, DUR)) * env(int(DUR * SR), .5, .5), 0, -42)
for t0 in (.7, 1.9, 4.1, 9.2, 11.9):
    d = .12; add(tone(np.linspace(3600, 5200, int(d * SR)), d) * env(int(d * SR), .01, .05), t0, -40); add(tone(np.linspace(4200, 3300, int(d * SR)), d) * env(int(d * SR), .01, .05), t0 + .15, -42)
# --- Geräusche
whoosh(0, .8, -21, 200, 2500); pop(.03, -18)
t = .1
while t < 2.6: add(bp(noise(.08), 200, 2200) * dec(.08, 45), t, -27 + rng.uniform(-2, 1)); t += .37
for t0 in (2.95, 5.35, 8.45, 10.85): whoosh(t0 - .2, .24, -21, 500, 5000)
thud(3.72, -19, 160); clink(3.74, -24, 2900)
add(bp(noise(.35), 900, 2500) * dec(.35, 6) * (1 + tone(23, .35)), 3.8, -30)        # Waage knarzt
clink(4.78, -22, 2400); pop(4.95, -15, 700, 1400)
for k in range(11): clink(6.0 + rng.uniform(0, .5), -26, rng.uniform(3200, 4600))      # Münzen
thud(6.02, -13, 90); add(lp(noise(.2), 900) * dec(.2, 15), 6.02, -17)                  # Stempel
whoosh(6.45, .3, -16, 300, 4000)
add(lp(noise(1.85), 700) * (1 + .5 * np.abs(tone(11.5, 1.85))) * env(int(1.85 * SR), .05, .2), 6.6, -20)   # Schlitten schrammt
add(bp(noise(1.85), 2000, 6000) * env(int(1.85 * SR), .05, .2), 6.6, -36)
for k in range(5): add(tone(np.linspace(520, 420, int(.18 * SR)), .18) * (1 + .6 * tone(14, .18)) * dec(.18, 8), 6.9 + k * .3, -32)   # Gelächter-Tupfer
whoosh(9.5, .45, -20, 600, 4000, False); thud(9.95, -15, 140); boing(9.97, -16)
pop(9.78, -14, 600, 1300); [pling(9.8 + i * .07, f, -21) for i, f in enumerate((587, 740, 880, 1175))]
for i, f in enumerate((523, 659, 784)): pling(11.45 + i * .08, f, -23)
# --- Stimme + Ducking
v, vsr = sf.read(sys.argv[1]); v = v.mean(1) if v.ndim > 1 else v
v = v / (np.sqrt(np.mean(v[np.abs(v) > 1e-3] ** 2)) + 1e-9) * .12
vv = np.zeros(len(mix)); i0 = int(OFF * SR); n = min(len(v), len(mix) - i0); vv[i0:i0 + n] = v[:n]
k = int(.15 * SR); venv = np.convolve(np.abs(vv), np.ones(k) / k, mode='same')
venv = np.clip(venv / (np.percentile(venv[venv > 1e-4], 60) + 1e-9), 0, 1); venv = np.convolve(venv, np.ones(k) / k, mode='same')
out = mix * (1 - .45 * venv) + vv
out = np.tanh(out * 1.2) / 1.2
sf.write(sys.argv[2], np.stack([out, out], 1).astype('float32'), SR); print('ok', len(out) / SR)
