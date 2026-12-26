"""Ton für Joker (synthetisch) + Mischung.  python sfx.py stimme_final.wav mix.wav"""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
from scipy.signal import butter, sosfilt
SR = 44100; DUR = 63.0; OFF = 0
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


CUTS = [20, 33, 41, 50, 70, 79, 90, 101, 111, 125, 133, 145, 152, 163, 172]
S = {i + 2: W(w) - .2 for i, w in enumerate(CUTS)}; S[1] = 0; END = WJ[-1][2] + 1.3
def glocke(t0, db=-20, f=1800):
    for k, ff in enumerate((f, f * 1.26, f * 1.5)):
        d = .5; add((tone(ff, d) + .3 * tone(ff * 2.7, d)) * dec(d, 9) * env(int(d * SR), .002, .1), t0 + k * .06, db - k * 2)
def wind_(a, b, db, lo=200, hi=1400):
    d = b - a; n = int(d * SR); k = np.linspace(0, 1, n); x = bp(noise(d), lo, hi) * (.6 + .4 * np.sin(k * 9) ** 2)
    add(x * env(n, .4, .6), a, db)
def flatter(a, b, db):
    t = a
    while t < b: d = .025; add(bp(noise(d), 1500, 5000) * dec(d, 90), t, db + rng.uniform(-4, 1)); t += rng.uniform(.02, .06)
def wasser(a, b, db): d = b - a; n = int(d * SR); add(lp(noise(d), 500) * (1 + .4 * tone(.3, d)) * env(n, .5, .5), a, db)
def ruder(t0, db): d = .7; n = int(d * SR); add(bp(noise(d), 300, 1500) * np.sin(np.linspace(0, np.pi, n)) ** 2, t0, db)
def glitchS(t0, db=-14):
    for k in range(9): d = rng.uniform(.02, .07); add(np.sign(tone(rng.uniform(200, 2500), d)) * .5 * env(int(d * SR), .002, .005), t0 + k * .055, db)

# ---------------- Musik: d-moll, geheimnisvoll, Spieluhr + Pad
DM = [[50, 57, 62, 65], [46, 53, 58, 62], [48, 55, 60, 64], [45, 52, 57, 61]]
sl = 4.4; t = 0; k = 0
while t < END:
    pad(DM[k % 4], t, min(END, t + sl + .3), -27, 1400, 1.2); t += sl; k += 1
box = [74, 77, 81, 79, 77, 74, 73, 76]
def spieluhr(a, b, db):
    t, k = a, 0
    while t < b: f = hz(box[k % len(box)]); d = 1.0; M((tone(f, d) + .25 * tone(f * 4.01, d)) * dec(d, 5) * env(int(d * SR), .002, .1), t, db); t += .55; k += 1
spieluhr(0, S[3], -24); spieluhr(S[6], S[7], -25); spieluhr(S[9], S[11], -26); spieluhr(S[15], END - .5, -24)
for t0 in np.arange(S[11], S[15], .55 * 2): kick(t0, -26)
for t0 in np.arange(S[16], END - .8, .55): kick(t0, -22); hat(t0 + .275, -32)

# ---------------- Effekte
for i in range(3, 17): whoosh(S[i] - .25, .35, -22)
riser(0, 1.3, -26, 150, 1500); glocke(W(5) - .05, -20)
pop(W(13) - .1, -15, 400, 900)
# Klinik
for t0 in np.arange(S[2] + .2, S[3], .9): piep(t0, -30, 900)
pop(W(24) - .1, -17)
# EKG
d = W(40) + .25 - S[3]; add(tone(1000, d) * env(int(d * SR), .01, .02), S[3], -28)
for t0 in np.arange(W(40) + .3, S[4], .8): piep(t0, -24, 1000); herz(t0, -16)
stempel(W(36) - .1, -13)
# Fluss
wasser(S[4], S[5] + .2, -28); pling(W(47) - .1, 1320, -21); thud(W(49) - .1, -15, 90)
# Karten + Wind
for t0 in np.arange(S[5] + .3, W(61), .7): d = .06; add(bp(noise(d), 1200, 4000) * dec(d, 50), t0, -30)
wind_(W(61) - .4, W(68), -15); flatter(W(61) - .1, W(66) + .4, -24)
glocke(W(69) - .1, -18); boom(W(69) - .1, -20, 1.5)
# Fragezeichen
pop(W(74) - .1, -16, 500, 900); pop(W(76), -17, 600, 1000)
# Manga
stempel(S[7] + .05, -14); d = .25; add(bp(noise(d), 2000, 7000) * dec(d, 15), S[7], -20); pop(W(86) - .1, -15)
# Weg zum Licht + Treffen
wasser(S[8], S[13] + 1, -30)
for t0 in np.arange(S[8] + .3, S[8] + 2.9, .5): d = .06; add(lp(noise(d), 900) * dec(d, 50), t0, -28)
pling(W(97) - .1, 1320, -21)
riser(W(104), W(109), -24, 100, 900); boom(W(109) - .05, -14, 2.2); glocke(W(109), -19, 1500)
# Gott / Teufel
pop(W(112) - .1, -17)
pling(W(120) - .1, 1760, -17); pling(W(120), 2640, -20)
boom(W(124) - .1, -13, 1.8); d = .9; add(lp(saw(np.linspace(80, 50, int(d * SR)), d), 400) * dec(d, 3), W(124) - .1, -20)
# Führer + Boot
pop(W(132) - .1, -15); glocke(W(132), -22)
for t0 in np.arange(S[12] + .4, S[14], 1.6): ruder(t0, -24)
pop(W(143) - .1, -16, 400, 800); pop(W(147) - .1, -15); pling(W(147) + .1, 880, -21)
# Game over
stempel(W(160) - .1, -11); d = .3; add(bp(noise(d), 1000, 5000) * np.linspace(1, 0, int(d * SR)), W(162) - .2, -18)
# wartet
wind_(S[15], S[16], -30, 150, 700); pop(W(168) - .1, -16); glocke(W(171) - .1, -21, 1500)
# Staffel 3
boom(S[16] + .05, -14, 2.0); stempel(W(174) - .1, -12)
glitchS(W(180) - .05, -13); zap(W(180), -20, .6); pop(W(181), -14, 300, 700); boom(W(182), -15, 2.5)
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
