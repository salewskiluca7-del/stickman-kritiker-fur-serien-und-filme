"""Ton für Pilz (synthetisch) + Mischung.  python sfx.py stimme_final.wav mix.wav"""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
from scipy.signal import butter, sosfilt
SR = 44100; DUR = 68.3; OFF = 0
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
CUTS = [20, 30, 46, 64, 70, 74, 84, 99, 112, 130, 135, 150, 165, 189, 198]
S = {i + 2: W(w) - .2 for i, w in enumerate(CUTS)}; S[1] = 0; END = WJ[-1][2] + 1.3
def dschungel(a, b, db):
    d = b - a; n = int(d * SR); x = bp(noise(d), 2500, 7000) * (.5 + .5 * np.abs(tone(.4, d))) * .3 + lp(noise(d), 400) * .4
    add(x * env(n, .4, .4), a, db)
    t = a
    while t < b - .5:   # Vogelrufe
        f0 = rng.uniform(1800, 3200); dd = rng.uniform(.12, .3); add(tone(np.linspace(f0, f0 * rng.uniform(.6, 1.4), int(dd * SR)), dd) * env(int(dd * SR), .02, .05), t, db - 6 + rng.uniform(-4, 2)); t += rng.uniform(.6, 2.2)
def krabbeln(a, b, db, rate=22):
    t = a
    while t < b: dd = .012; add(bp(noise(dd), 3000, 9000) * dec(dd, 300), t, db + rng.uniform(-5, 0)); t += rng.exponential(1 / rate)
def glitzer(a, b, db):
    t = a
    while t < b: f = rng.uniform(2500, 6000); dd = .25; add(tone(f, dd) * dec(dd, 18), t, db + rng.uniform(-6, 0)); t += rng.uniform(.04, .12)
def knack(t0, db): dd = .06; add(hp(noise(dd), 1500) * dec(dd, 70), t0, db); add(tone(np.linspace(900, 300, int(.04 * SR)), .04) * dec(.04, 60), t0, db - 4)
def wachsen(a, b, db):
    d = b - a; n = int(d * SR); x = lp(noise(d), 900) * (1 + .6 * tone(3, d)) * np.linspace(.3, 1, n) + tone(np.geomspace(60, 140, n), d) * .5
    add(x * env(n, .2, .2), a, db)

# ---------------- Musik: geheimnisvoll, e-moll, Marimba-Puls
EM = [[52, 59, 64, 67], [48, 55, 60, 64], [50, 57, 62, 66], [47, 54, 59, 63]]
sl = 4.4; t = 0; k = 0
while t < END:
    pad(EM[k % 4], t, min(END, t + sl + .3), -28, 1300, 1.2); t += sl; k += 1
mel = [76, 79, 83, 81, 79, 76, 74, 78]
def marimba(a, b, db, step=.275):
    t, k = a, 0
    while t < b: f = hz(mel[k % len(mel)] - (12 if k % 2 else 0)); d = .5; M((tone(f, d) + .3 * tone(f * 3.9, d)) * dec(d, 9) * env(int(d * SR), .002, .05), t, db); t += step; k += 1
marimba(0, S[4], -26, .55); marimba(S[4], S[8], -25); marimba(S[9], S[12], -26)
for t0 in np.arange(S[4], S[8], .55): kick(t0, -25)
for t0 in np.arange(S[9], S[11], .55): kick(t0, -26); hat(t0 + .275, -33)
marimba(S[13], S[15], -27, .55); marimba(S[15], END - .4, -24)

# ---------------- Effekte
dschungel(0, S[11], -30)
riser(0, 1.2, -27, 150, 1500)
for i in range(3, 17): whoosh(S[i] - .25, .35, -22)
pop(W(12) - .1, -14, 400, 1000); boom(W(19) - .1, -18, 1.4); pop(W(19) - .1, -16, 300, 700)
pop(W(24) - .1, -18, 500, 900)
krabbeln(W(25) - .2, S[3], -27); pop(W(29) - .1, -15)
# Spore
d = W(37) - S[3]; add(tone(np.geomspace(2400, 900, int(d * SR)), d) * env(int(d * SR), .3, .1) * .3, S[3], -26)
pling(W(37), 1760, -18); thud(W(37), -20, 200)
d = We(45) - W(42) + .3; add(lp(noise(d), 700) * np.linspace(0, 1, int(d * SR)) * (1 + .5 * tone(9, d)), W(42), -24)
pop(W(34) - .1, -16); pop(W(43) - .1, -15, 400, 800)
# Kontrolle
krabbeln(S[4], S[5], -27, 30)
for t0 in np.arange(W(51), S[5], .23): knack(t0 + rng.uniform(0, .1), -27)
pop(W(54) - .1, -15, 300, 700); pop(W(63) - .1, -15)
# Nest, Klettern, Biss
krabbeln(S[5], S[8], -26, 26); pop(W(68) - .1, -16); pop(W(70) - .1, -16, 500, 1000)
knack(W(76) - .05, -12); thud(W(76) - .05, -14, 180); stempel(W(81) - .1, -11)
# Tod + Wachstum
d = 1.2; add(tone(np.linspace(300, 120, int(d * SR)), d) * dec(d, 3), W(87) - .1, -22)
for k in range(6): add(tone(1200, .05) * env(int(.05 * SR), .005, .02), W(88) + k * .25, -28)   # Zeitraffer-Ticken
wachsen(W(92) - .1, We(98) + .2, -19); pop(W(98) - .1, -17)
# Sporenregen
glitzer(S[9], S[10] - .2, -26); pop(W(101) - .1, -15, 500, 1000); pop(W(110) - .1, -15)
# Ameisen wehren sich
krabbeln(S[10], S[11], -25, 34); pop(W(116) - .1, -15); pling(W(121), 990, -20); pop(W(127) - .1, -15)
# Fossil
pop(W(134) - .1, -15); for_ = [pling(W(139) - .1 + i * .15, 1320 + i * 220, -20) for i in range(3)]
for k in range(14): add(tone(1600 + k * 40, .03) * env(int(.03 * SR), .003, .01), W(146) - .1 + k * .085, -27)
boom(W(147), -16, 1.8)
# Uns?
pop(W(153) - .1, -15, 300, 700); stempel(W(156) - .1, -11)
pop(W(159) - .1, -16); pop(W(161) - .1, -15, 600, 300)
# Hitze
riser(W(177) - .3, W(183), -21, 80, 1200); d = W(188) - W(177); add(lp(noise(d), 300) * np.linspace(0, 1, int(d * SR)), W(177), -24)
pop(W(172) - .1, -16); pop(W(183) - .1, -14, 300, 600); boom(W(188), -16, 1.5)
# Küche
pop(W(193) - .1, -15); pling(W(200) - .1, 1320, -19); pling(W(200), 1760, -21)
d = .5; add(bp(noise(d), 500, 2000) * env(int(d * SR), .05, .2), W(204), -24)   # Schlürfen
pop(W(204) - .1, -14, 400, 1000)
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
