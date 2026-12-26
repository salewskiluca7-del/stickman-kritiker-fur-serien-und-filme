"""Ton für Parfum (synthetisch) + Mischung.  python sfx.py stimme_final.wav mix.wav"""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
from scipy.signal import butter, sosfilt
SR = 44100; DUR = 25.8; OFF = 0
rng = np.random.default_rng(11); mix = np.zeros(int(SR * DUR)); mus = np.zeros(int(SR * DUR))
WJ = json.load(open('woerter.json')); W = lambda i: WJ[i][1] + OFF
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
def env(n, a=.01, r=.1):
    e = np.ones(n); ai, ri = min(int(a * SR), n), min(int(r * SR), n)
    if ai: e[:ai] = np.linspace(0, 1, ai)
    if ri: e[-ri:] *= np.linspace(1, 0, ri)
    return e
def add(x, t0, db, ziel=None):
    ziel = mix if ziel is None else ziel
    i = int(t0 * SR)
    if i < 0: x = x[-i:]; i = 0
    x = x[:max(0, len(ziel) - i)]; ziel[i:i + len(x)] += x * 10 ** (db / 20)
def M(x, t0, db): add(x, t0, db, mus)
def tone(f, d): n = int(d * SR); return np.sin(2 * np.pi * np.cumsum(np.broadcast_to(f, (n,))) / SR)
def saw(f, d): n = int(d * SR); ph = np.cumsum(np.broadcast_to(f, (n,))) / SR; return 2 * (ph % 1) - 1
noise = lambda d: rng.standard_normal(int(d * SR))
dec = lambda d, k: np.exp(-np.arange(int(d * SR)) / SR * k)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def pluck(f, d=1.0, g=.996):
    n = int(d * SR); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p); out = np.zeros(n + p)
    for k in range(0, n, p):
        out[k:k + p] = buf; buf = .5 * (buf + np.roll(buf, -1)) * g
    return out[:n] * env(n, .002, .05)
def doum(t0, db): d = .5; M(tone(np.linspace(110, 55, int(d * SR)), d) * dec(d, 9) + lp(noise(d), 300) * dec(d, 30) * .4, t0, db)
def tek(t0, db): d = .08; M(bp(noise(d), 1800, 6000) * dec(d, 55), t0, db)
def whoosh(t0, d, db, lo=300, hi=3000, auf=True):
    n = int(d * SR); e = np.linspace(0, 1, n) ** 2 if auf else np.linspace(1, 0, n) ** 2
    add(bp(noise(d), lo, hi) * e * env(n, .01, .05), t0, db)
def pop(t0, db=-16, f0=500, f1=1100): add(tone(np.linspace(f0, f1, int(.08 * SR)), .08) * dec(.08, 40), t0, db)
def pling(t0, f, db=-20): add((tone(f, .6) + .4 * tone(f * 2, .6) + .15 * tone(f * 3, .6)) * dec(.6, 8), t0, db)
def thud(t0, db, f0=120): d = .3; add(tone(np.linspace(f0, 50, int(d * SR)), d) * dec(d, 14) + lp(noise(d), 500) * dec(d, 25) * .5, t0, db)
def boom(t0, db, d=2.5): add(tone(np.linspace(70, 38, int(d * SR)), d) * dec(d, 1.8) + lp(noise(d), 180) * dec(d, 3) * .8, t0, db)
def stempel(t0, db=-12): thud(t0, db, 160); add(bp(noise(.05), 800, 3000) * dec(.05, 60), t0, db - 6)
def kick(t0, db): d = .3; M(tone(np.linspace(120, 45, int(d * SR)), d) * dec(d, 12), t0, db)
def hat(t0, db): d = .05; M(hp(noise(d), 6000) * dec(d, 80), t0, db)
def riser(a, b, db, lo=200, hi=4000):
    d = b - a; n = int(d * SR); k = np.linspace(0, 1, n)
    x = bp(noise(d), lo, hi) * k ** 2 + tone(np.linspace(hz(40), hz(64), n), d) * k ** 3 * .4
    add(x * env(n, .05, .02), a, db)
def zap(t0, db=-14, d=.7):
    n = int(d * SR); f = np.geomspace(3000, 120, n); add((np.sign(tone(f, d)) * .5 + tone(f * 1.5, d)) * dec(d, 5) * env(n, .002, .1) + hp(noise(d), 3000) * dec(d, 9) * .4, t0, db)
def summen(a, b, db, f=100):   # Beschleuniger-Brummen
    d = b - a; n = int(d * SR); x = sum(tone(f * k, d) / k for k in (1, 2, 3, 5)) * (1 + .15 * tone(.7, d)) + lp(noise(d), 200) * .4
    add(x * env(n, .3, .3), a, db)
def geiger(a, b, db, rate):
    t = a
    while t < b:
        dd = .004; add(hp(noise(dd), 2000) * dec(dd, 900), t, db + rng.uniform(-3, 2))
        r = rate(t) if callable(rate) else rate; t += rng.exponential(1 / r)
def herz(t0, db=-12):
    for k, g in ((0, 0), (.16, -4)): d = .14; add(tone(np.linspace(70, 42, int(d * SR)), d) * dec(d, 18), t0 + k, db + g)
def piep(t0, db=-22, f=1000): d = .12; add(tone(f, d) * env(int(d * SR), .005, .03), t0, db)
def alarm(a, b, db):
    t = a
    while t < b - .1: d = .35; add(np.sign(tone(np.linspace(700, 950, int(d * SR)), d)) * .4 * env(int(d * SR), .01, .05), t, db); t += .5
def pad(ms, a, b, db, f=1800, att=.8):
    d = b - a; n = int(d * SR)
    x = sum(saw(hz(m) * (1 + .0025 * j), d) for m in ms for j in (-1, 1)) / (2 * len(ms))
    M(lp(x, f) * env(n, att, min(1.0, d / 2)), a, db)
def arp(ms, a, b, db, step=.1375, f=2600):
    t, k = a, 0
    while t < b - .05:
        m = ms[k % len(ms)]; d = .22; n = int(d * SR); M(lp(saw(hz(m), d) + .5 * np.sign(tone(hz(m), d)), f) * dec(d, 14) * env(n, .003, .02) * .5, t, db); t += step; k += 1
def bass(ms, a, b, db, step=.275):
    t, k = a, 0
    while t < b - .05:
        m = ms[(k // 8) % len(ms)]; d = .24; n = int(d * SR); M(lp(saw(hz(m), d), 500) * env(n, .005, .08) * (1 if k % 2 == 0 else .7), t, db); t += step; k += 1
def tinnitus(a, b, db): d = b - a; n = int(d * SR); add(tone(6200, d) * np.linspace(1, 0, n) ** 1.5 * env(n, .01, .3), a, db)



We = lambda i: WJ[i][2]
CUTS = [6, 11, 16, 26, 32, 37, 41, 48, 57, 68]
S = {i + 2: W(w) - .2 for i, w in enumerate(CUTS)}; S[1] = 0; END = WJ[-1][2] + 1.3
def ding(t0, db=-16):
    for f, k in ((1318, 0), (1046, .35)): d = 1.2; add((tone(f, d) + .3 * tone(f * 2.76, d)) * dec(d, 4), t0 + k, db)
def tuer(t0, db=-22): d = .7; n = int(d * SR); add(lp(noise(d), 600) * np.sin(np.linspace(0, np.pi, n)) + tone(70, d) * .3 * env(n, .05, .2), t0, db)
def fliege(a, b, db):
    d = b - a; n = int(d * SR); f = 210 + 25 * np.sin(np.linspace(0, d * 9, n)) + 15 * np.sin(np.linspace(0, d * 23, n))
    add(np.sign(tone(f, d)) * .3 * (1 + .5 * tone(2.3, d)) * env(n, .2, .2), a, db)
def spray(t0, db=-18): d = .45; n = int(d * SR); add(hp(noise(d), 3500) * env(n, .01, .3) * np.linspace(1, .4, n), t0, db)
def kasse(t0, db=-14):
    pling(t0, 2093, db); pling(t0 + .08, 2637, db - 2); d = .15; add(bp(noise(d), 2000, 6000) * dec(d, 25), t0, db - 6)
def glanz(t0, db=-20):
    for k in range(5): pling(t0 + k * .05, 1760 * 2 ** (k / 6), db - k)
def snare(t0, db): d = .18; M(bp(noise(d), 1200, 6000) * dec(d, 20) + tone(190, d) * dec(d, 30) * .5, t0, db)
def sub(t0, m, db, d=.5): M(tone(np.linspace(hz(m) * 1.5, hz(m), int(d * SR)), d) * dec(d, 4) * env(int(d * SR), .002, .1), t0, db)

# ---------------- Musik: ab "fix" moderner Beat (BPM 100), vorher nur Fahrstuhl-Gedudel
for i, t0 in enumerate(np.arange(.2, S[3] - .2, .3)):
    m = [72, 76, 79, 76, 74, 77, 81, 77][i % 8]; d = .28; M((tone(hz(m), d) + .2 * tone(hz(m) * 2, d)) * dec(d, 7), t0, -31)
B = 60 / 100; st0 = W(15) - .05
for k, t0 in enumerate(np.arange(st0, END - .3, B / 2)):
    j = k % 8
    if j in (0, 3, 6): kick(t0, -17)
    if j in (2, 6): snare(t0, -21)
    hat(t0, -31 if k % 2 else -28)
    if j == 0: sub(t0, [40, 36, 38, 35][(k // 8) % 4], -20, .9)
for k, t0 in enumerate(np.arange(st0, END - .3, B * 4)):
    pad([[64, 67, 71, 74], [60, 64, 67, 71], [62, 65, 69, 72], [59, 62, 66, 69]][k % 4], t0, t0 + B * 4 + .2, -27, 1800, .3)

# ---------------- Effekte
ding(.05); tuer(.2)
fliege(.6, S[3] - .3, -30)
pop(0.05, -16, 300, 600); boom(W(3) - .1, -17, 1.2); pop(W(3) - .1, -14, 600, 1100)
d = .3; add(bp(noise(d), 300, 1200) * env(int(d * SR), .02, .1), W(1), -26)   # Würgen
pop(W(6) - .1, -16); pop(W(8) - .1, -16, 400, 800)
# Lösung
d = .45; n = int(d * SR); add(np.sign(tone(np.linspace(900, 200, n), d)) * .3 * env(n, .005, .1), S[3] - .05, -22)   # Plattenkratzer
for i, w in enumerate((13, 14, 15)): thud(W(w) - .1, -16, 140 + i * 30)
glanz(W(15) - .1, -17); boom(W(15) - .05, -16, 1.6)
pop(W(16) - .1, -15); pop(W(21) - .1, -15, 500, 1000); pop(W(23) - .1, -14, 700, 1300)
for w in (26, 32, 38): spray(W(w) - .25, -17); glanz(W(w) - .05, -21)
pop(W(30) - .1, -16); pop(W(35) - .1, -16)
whoosh(S[8] - .25, .4, -20); pling(W(46) - .1, 1320, -18); pling(W(46), 1760, -19)
for k in range(6): pling(W(48) + k * .18, [1568, 1760, 1976, 2093, 2349, 2637][k], -25)   # Glöckchen
pop(W(50) - .1, -15); pop(W(52) - .1, -15, 600, 1200)
kasse(W(62) - .15, -13); pop(W(65) - .1, -15)
whoosh(S[11] - .25, .4, -19); pop(S[11] + .05, -13, 400, 1000); pop(W(71), -15, 700, 1200); pop(W(69), -16, 300, 700)
for i in range(3, 12): whoosh(S[i] - .25, .3, -23)
# ---------------- Mischung
v, vsr = sf.read(sys.argv[1]); v = v.mean(1) if v.ndim > 1 else v
assert vsr == SR, vsr
v = v / (np.sqrt(np.mean(v[np.abs(v) > 1e-3] ** 2)) + 1e-9) * .12
vv = np.zeros(len(mix)); n = min(len(v), len(mix)); vv[:n] = v[:n]
k = int(.15 * SR); venv = np.convolve(np.abs(vv), np.ones(k) / k, mode='same')
venv = np.clip(venv / (np.percentile(venv[venv > 1e-4], 60) + 1e-9), 0, 1); venv = np.convolve(venv, np.ones(k) / k, mode='same')
mus *= env(len(mus), .05, .8)
out = (mix + mus * 1.25) * (1 - .45 * venv) + vv
out = np.tanh(out * 1.2) / 1.2
sf.write(sys.argv[2], np.stack([out, out], 1).astype('float32'), SR); print('ok', len(out) / SR, 'peak', np.abs(out).max())
