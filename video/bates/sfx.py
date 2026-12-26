"""Ton für From-Empfehlung (synthetisch) + Mischung.  python sfx.py stimme_final.wav mix.wav"""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
from scipy.signal import butter, sosfilt
SR = 44100; DUR = 62.6; OFF = 0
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
CUTS = [19, 41, 58, 73, 91, 102, 118, 128, 136, 153, 177]
S = {i + 2: W(w) - .2 for i, w in enumerate(CUTS)}; S[1] = 0; END = WJ[-1][2] + 4.1
def klick(t0, db=-24): d = .03; add(bp(noise(d), 1500, 5000) * dec(d, 80), t0, db)
def tick(t0, db=-24, f=2400): d = .05; add(tone(f, d) * dec(d, 60) + bp(noise(d), 3000, 8000) * dec(d, 90) * .4, t0, db)
def regen(a, b, db): d = b - a; n = int(d * SR); add(lp(hp(noise(d), 700), 6500) * env(n, .3, .3), a, db)
def drohn(a, b, db, f=55): d = b - a; n = int(d * SR); add((tone(f, d) + .5 * tone(f * 1.5, d) + .3 * tone(f * 2.02, d)) * env(n, .6, .6) * (1 + .2 * tone(.3, d)), a, db)
def riser(t0, d, db): n = int(d * SR); add(hp(noise(d), 1200) * np.linspace(0, 1, n) ** 2 + tone(np.linspace(200, 1200, n), d) * .2 * np.linspace(0, 1, n), t0, db)
def knistern(t0, d, db): n = int(d * SR); x = noise(d) * (np.random.rand(n) > .985); add(hp(x, 2000) * 3 * env(n, .02, .1), t0, db)
def zupf(t0, f, db): d = .6; add((tone(f, d) + .4 * tone(f * 2, d)) * dec(d, 8), t0, db)
def glocke(t0, db=-18): d = 3.0; add((tone(110, d) + .6 * tone(220 * 1.19, d) + .4 * tone(330 * 1.33, d)) * dec(d, 1.2), t0, db)

B = 60 / 88
def lofi(a, b, db=0):
    for k, t0 in enumerate(np.arange(a, b - .2, B / 2)):
        j = k % 8
        if j in (0, 5): kick(t0, -19 + db)
        if j == 4: hat(t0, -24 + db)
        if k % 2: hat(t0, -32 + db)
    for k, t0 in enumerate(np.arange(a, b - .2, B * 4)):
        pad([[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]][k % 4], t0, min(b, t0 + B * 4 + .2), -28 + db, 1400, .25)
def spieluhr(a, b, db):
    mel = [76, 79, 83, 81, 79, 76, 74, 76, 72, 74, 76, 71]
    for k, t0 in enumerate(np.arange(a, b - .5, B)):
        m = mel[k % len(mel)]; d = 1.4; M((tone(hz(m), d) + .25 * tone(hz(m) * 2.76, d) + .1 * tone(hz(m) * 5.4, d)) * dec(d, 4.5), t0, db)
def grillen(a, b, db):
    d = b - a; n = int(d * SR); tt = np.arange(n) / SR
    g = tone(4300, d) * (np.sin(2 * np.pi * 28 * tt) > .3) * (np.sin(2 * np.pi * .9 * tt) > 0)
    add(g * env(n, .5, .5), a, db)
def wind(a, b, db): d = b - a; n = int(d * SR); add(bp(noise(d), 200, 900) * (1 + .5 * tone(.17, d)) * env(n, .8, .8), a, db)
def klopf(t0, db=-8): d = .18; add(lp(noise(d), 700) * dec(d, 35) + tone(np.linspace(180, 90, int(d * SR)), d) * dec(d, 30), t0, db)
def kichern(t0, db=-24):
    for k in range(5): d = .09; add(bp(noise(d), 1200, 3200) * np.sin(np.linspace(0, np.pi, int(d * SR))) * tone(9, d), t0 + k * .13, db - k)
def fluester(a, b, db): d = b - a; n = int(d * SR); x = bp(noise(d), 2000, 7000) * (np.abs(tone(3.1, d)) ** 2) * (np.abs(tone(.7, d)) ** 3); add(x * env(n, .2, .3), a, db)
def motor(a, b, db): d = b - a; n = int(d * SR); add(lp(saw(np.full(n, 42.0) + 3 * tone(.5, d), d), 400) * env(n, .3, .5), a, db)
def schimmer(t0, d, db): n = int(d * SR); x = sum(tone(f, d) * (1 + tone(5 + i, d)) * .5 for i, f in enumerate([880, 1320, 1760, 2217])); add(x * env(n, .3, .6) / 4, t0, db)

def streicher(a, b, db, m=(45, 52, 57)):
    d = b - a; n = int(d * SR)
    x = sum(lp(saw(hz(f) * (1 + .003 * tone(5 + i, d)), d), 1400) for i, f in enumerate(m)) / len(m)
    M(x * env(n, .8, .8), a, db)
def stab(t0, db=-16):   # schrille Streicher-Stiche (eigene Synthese)
    d = .35; M(hp(saw(np.full(int(d * SR), hz(88)) * (1 + .01 * tone(7, d)), d), 900) * dec(d, 6), t0, db)
def donner(t0, db=-14): d = 2.5; add(lp(noise(d), 260) * (dec(d, 1.5) + .6 * dec(d, 6)), t0, db)
def schrei(t0, db=-18): d = .8; add(bp(saw(np.linspace(900, 1300, int(d * SR)), d), 700, 3000) * env(int(d * SR), .02, .3) * (1 + .3 * tone(7, d)), t0, db)
def tuer(t0, db=-16): d = .9; add(bp(saw(np.linspace(180, 260, int(d * SR)) * (1 + .05 * noise(d) * 0 + .02 * tone(23, d)), d), 300, 2000) * env(int(d * SR), .05, .3), t0, db)

# ---------------- Musik
lofi(0, S[2] - .1)
drohn(S[2], S[6], -27, 49)
spieluhr(S[3], S[6], -30)
streicher(S[5], S[11], -27, (41, 48, 53))
spieluhr(S[8], S[9] - .3, -27)
pad([45, 52, 57, 60], S[9], S[10], -26, 800, .3)
streicher(S[10], S[11], -24, (38, 45, 50, 53))
lofi(S[11], END, 1)

# ---------------- Effekte
for t0 in np.arange(.3, W(10) - .2, .62): klick(t0, -26)
pop(W(6) - .1, -18, 400, 800)
whoosh(W(11) - .3, .5, -20); riser(W(12), S[2] - W(12), -22); pop(W(15) - .1, -15, 500, 1100); boom(S[2], -17, 1.6)
motor(S[2], W(29) - .2, -24); wind(S[2], S[5], -32)
pop(W(24) - .1, -17, 400, 800); whoosh(W(29) - .35, .4, -21); pop(W(33) - .1, -17, 300, 700); pop(W(38) - .1, -17, 500, 1000)
whoosh(S[3] - .25, .4, -22); donner(W(48) - .1, -16); stab(W(48) - .1, -18); pop(W(55) - .1, -17, 400, 800)
whoosh(S[4] - .25, .4, -22); pop(W(61) - .1, -16, 500, 1000)
nT = W(63) - .15; boom(nT, -16, 1.4); grillen(nT, S[5], -33); tuer(W(67), -17)
schrei(W(71) - .05, -15); stab(W(71) - .1, -12); stempel(W(71) - .05, -12)
whoosh(S[5] - .25, .4, -22); fluester(W(79), S[6], -23); pop(W(84) - .1, -17, 300, 600); stempel(W(87) - .05, -12)
whoosh(S[6] - .25, .4, -22); riser(S[6], W(99) - S[6] - .1, -21); stab(W(99) - .1, -12); boom(W(99) - .1, -16, 1.4)
whoosh(S[7] - .25, .4, -22); pop(W(104) - .1, -15, 600, 1200)
aus = W(110) - .1; zap(aus - .4, -16, .5); boom(aus, -12, 1.6); stempel(aus, -12)
grillen(W(112) - .1, S[8], -32)
for k in range(3): pop(W(113) - .1 + k * .15, -16, 500 + k * 150, 1000 + k * 150)
whoosh(S[8] - .25, .4, -22); stab(W(127) - .1, -11); stempel(W(127) - .05, -11); boom(W(127) - .05, -16, 1.2)
whoosh(S[9] - .25, .4, -22); pop(W(132) - .1, -17, 400, 800); stab(W(135) - .1, -15); pop(W(135) - .1, -15, 300, 600)
whoosh(S[10] - .25, .5, -20); donner(W(142), -13); donner(W(149), -14)
for k in range(4): stab(W(144) - .1 + k * .14, -14 - k)
stempel(W(150) - .05, -11)
whoosh(S[11] - .25, .5, -18); glocke(S[11] + .05, -18); boom(S[11], -18, 1.6); pop(W(165) - .1, -14, 500, 1100); pop(W(167) - .1, -15, 600, 1200)
pop(S[12] + .05, -15, 500, 1000); pop(W(179) - .1, -16, 400, 900); pop(W(181) - .1, -16, 600, 1100)
for i in range(3, 12): whoosh(S[i] - .25, .3, -25)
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
