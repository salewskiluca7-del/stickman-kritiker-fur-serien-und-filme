"""Ton für William Marshal (synthetisch) + Mischung.  python sfx.py stimme_final.wav mix.wav"""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
from scipy.signal import butter, sosfilt
SR = 44100; DUR = 65.3; OFF = 0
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
CUTS = [11, 27, 40, 49, 59, 73, 95, 113, 127, 147, 161, 174, 178, 188, 198]
S = {i + 2: W(w) - .2 for i, w in enumerate(CUTS)}; S[1] = 0; END = WJ[-1][2] + 1.3
def klirr(t0, db=-14, hell=1.0):
    d = .55; x = np.zeros(int(d * SR))
    for f, k in ((1870, 7), (2630, 9), (3410, 11), (4720, 14), (5890, 17), (2210, 8)):
        f *= hell * rng.uniform(.97, 1.03); x += tone(f, d) * dec(d, k) * rng.uniform(.5, 1)
    x = x / 4 + bp(noise(d), 2000, 9000) * dec(d, 45) * 1.2 + lp(noise(d), 400) * dec(d, 30) * .6
    add(x * env(len(x), .001, .05), t0, db)
def amboss(t0, db=-10):
    d = 1.6; x = sum(tone(f, d) * dec(d, k) * a for f, k, a in ((880, 3, 1), (1410, 4, .8), (2340, 5.5, .6), (3120, 7, .4), (4410, 9, .3)))
    x = x / 2.5; add(x, t0, db); add(bp(noise(.05), 1500, 8000) * dec(.05, 50) * 1.5, t0, db); thud(t0, db - 4, 140)
def huf(t0, db, hart=1.0): d = .09; add(tone(np.linspace(140, 70, int(d * SR)), d) * dec(d, 40) * .8 + bp(noise(d), 600, 2500) * dec(d, 70) * .5 * hart, t0, db + rng.uniform(-2, 1))
def galopp(a, b, db, rate=2.3):
    t = a
    while t < b: [huf(t + o, db) for o in (0, .075, .16)]; t += 1 / rate * rng.uniform(.95, 1.05)
def schritt(a, b, db, rate=3.2):
    t = a
    while t < b: huf(t, db, .6); t += 1 / rate
def menge(a, b, db, auf=None):
    d = b - a; n = int(d * SR); x = np.zeros(n)
    for lo, hi in ((250, 700), (600, 1400), (1200, 2800)):
        m = lp(np.abs(rng.standard_normal(n)), 3) * 4; x += bp(noise(d), lo, hi) * (0.6 + m)
    e = env(n, .4, .5)
    if auf is not None: e = e * np.interp(np.arange(n) / SR + a, *auf)
    add(x * e / 3, a, db)
def jubel(t0, d, db): n = int(d * SR); x = bp(noise(d), 500, 3500) * (np.linspace(0, 1, n) ** .5) * dec(d, 1.2); add(x + hp(noise(d), 3000) * dec(d, 3) * .3, t0, db)
def blech(t0, m, d, db):
    n = int(d * SR); f = hz(m) * (1 + .006 * tone(5.5, d) * np.linspace(0, 1, n))
    x = lp(saw(f, d) + .5 * saw(f * 2.003, d), 1800 + 1200 * min(1, d)) * env(n, .04, .12); M(x, t0, db)
def fanfare(t0, db=-18, ms=((62, .18), (62, .18), (69, .36), (66, .18), (69, .7))):
    t = t0
    for m, d in ms: blech(t, m, d + .05, db); blech(t, m - 12, d + .05, db - 6); t += d
def jingle(t0, db=-20, n=10):
    for k in range(n): pling(t0 + k * .045 + rng.uniform(0, .02), rng.uniform(2600, 4200), db - k * .6)
def klick(t0, db=-24): d = .03; add(bp(noise(d), 1500, 5000) * dec(d, 80), t0, db)
def tick(t0, db=-24, f=2400): d = .05; add(tone(f, d) * dec(d, 60) + bp(noise(d), 3000, 8000) * dec(d, 90) * .4, t0, db)
def knistern(t0, d, db): n = int(d * SR); x = noise(d) * (np.random.rand(n) > .985); add(hp(x, 2000) * 3 * env(n, .02, .1), t0, db)
def blatt(t0, db=-24): d = .12; add(bp(noise(d), 1000, 5000) * env(int(d * SR), .01, .08), t0, db)
def krach(t0, db=-10): boom(t0, db, 1.4); add(bp(noise(.4), 400, 4000) * dec(.4, 9), t0, db - 2); [add(bp(noise(.05), 1500, 6000) * dec(.05, 60), t0 + k * .03 + rng.uniform(0, .02), db - 4) for k in range(8)]

# ---------------- Musik: mittelalterlich (Bordun, Laute, Rahmentrommel)
B = .5
def trommel(a, b, db=0, dicht=1):
    for k, t0 in enumerate(np.arange(a, b - .1, B / 2)):
        j = k % 8
        if j in (0, 3, 6) or (dicht > 1 and j == 7): doum(t0, -16 + db)
        if j in (2, 4) or (dicht and j in (5,)): tek(t0, -24 + db)
def laute(a, b, db, mel, step=B / 2):
    t, k = a, 0
    while t < b - .1:
        m = mel[k % len(mel)]
        if m: M(pluck(hz(m), .9, .994) * .8, t, db)
        t += step; k += 1
def bordun(a, b, db, grund=38): d = b - a; n = int(d * SR); x = sum(saw(hz(grund + o) * (1 + .002 * j), d) for o in (0, 7, 12) for j in (-1, 1)) / 6; M(lp(x, 700) * env(n, .5, .6), a, db)
MEL = [62, 0, 65, 67, 69, 67, 65, 64, 62, 0, 60, 62, 64, 65, 64, 60, 62, 0, 65, 67, 69, 72, 71, 69, 67, 65, 64, 62, 64, 0, 62, 0]
MEL_T = [57, 0, 60, 0, 62, 0, 60, 57, 55, 0, 57, 0, 53, 0, 55, 0]
bordun(0, S[3], -27); trommel(0, S[3], 1, 2); laute(0, S[3], -21, MEL)
bordun(S[3], S[5], -28, 33); laute(S[3], S[5], -22, MEL_T, B / 2)
bordun(S[5], S[10], -27); trommel(S[5], S[10], 0, 2); laute(S[5], S[10], -21, MEL)
bordun(S[10], S[12], -26, 31)
for k, t0 in enumerate(np.arange(S[10], S[12], B * 2)): doum(t0, -18)
bordun(S[12], S[15], -26, 38); trommel(S[12], S[15], 1, 2); laute(S[12], S[15], -20, MEL)
bordun(S[15], END, -26, 38); laute(S[15], END - .4, -21, MEL); trommel(S[15], S[16], 2, 2)
for t0 in np.arange(S[15], S[16], B * 4): M(lp(sum(saw(hz(m), B * 4) for m in (50, 57, 62, 66)) / 4, 1500) * env(int(B * 4 * SR), .2, .3), t0, -27)

# ---------------- Effekte
# Hook
fanfare(0.02, -19)
menge(0, S[3], -24, ([0, 2, 3.6, 4, 9], [1.2, 1, 1.3, .6, .5]))
fall = W(5) + .05
for c in range(-1, 3):
    t0 = fall - .62 + c * .62
    if 0 < t0 < fall + .01: klirr(t0, -13)
for c in range(6): klirr(.2 + (c + .6) * .7, -24, .9); klirr(.45 + (c + .6) * .75, -26, 1.1)
thud(fall + .25, -13, 110); jubel(fall + .1, 2.5, -19)
galopp(0, 3.6, -25, 2.6)
pop(W(3) - .12, -14, 300, 900); boom(W(3) - .12, -17, 1.2)
jingle(W(7) - .1, -18, 16); pop(W(8) - .08, -15, 500, 1100)
# Name / England
whoosh(S[2] - .25, .4, -21); pop(W(14) - .12, -15, 400, 900)
whoosh(S[2] + 2.1, .6, -20); pop(W(21) - .1, -16, 500, 1000); pop(W(23) - .12, -15, 300, 800)
# Jüngerer Sohn
whoosh(S[3] - .25, .4, -22); pop(W(30) - .1, -18, 600, 1100); stempel(W(35) - .1, -11); stempel(W(38) - .1, -11)
# Schwert + Pferd
whoosh(S[4] - .25, .4, -22); add(hp(noise(.5), 2500) * np.linspace(0, 1, int(.5 * SR)) * dec(.5, 3), W(45) - .35, -18)
pling(W(45) - .02, 2093, -17); pling(W(45) + .04, 3136, -21); pop(W(45) - .1, -16, 400, 900)
schritt(W(46) - .3, W(46) + .7, -18, 3.0); add(bp(noise(.6), 300, 1500) * dec(.6, 5), W(48) - .05, -22); pop(W(48) - .1, -16, 500, 1000)
# Tjost / nicht wie im Film
stoss = W(54) - .05
add(bp(noise(S[6] - S[5]), 300, 6000) * .15, S[5], -26)   # Filmprojektor-Rauschen
for t0 in np.arange(S[5], S[6], 1 / 24 * 2): klick(t0, -32)
galopp(S[5], stoss, -17, 2.8); krach(stoss, -9); jubel(stoss + .05, 2, -20)
stempel(W(54) - .05, -12); stempel(W(58) - .1, -11)
# Massenschlacht
menge(S[6], S[7], -20)
t = S[6]
while t < S[7]: klirr(t, -22 + rng.uniform(-6, 2), rng.uniform(.85, 1.15)); t += rng.uniform(.07, .22)
galopp(S[6], S[7], -22, 3.2); galopp(S[6] + .2, S[7], -25, 2.7)
pop(W(61) - .1, -16, 400, 900); boom(W(65) - .1, -15, 1.3); pop(W(65) - .1, -14, 300, 800); whoosh(W(70) - .5, .6, -19)
# Geheimnis
whoosh(S[7] - .25, .4, -21); menge(S[7], S[8], -26)
pop(W(77) - .12, -15, 300, 700); add(tone(np.linspace(900, 600, int(.3 * SR)), .3) * dec(.3, 8), W(77), -26)
fang = W(80) - .05
for t0 in (fang - .7, fang): klirr(t0, -13)
stempel(fang, -11); thud(fang + .1, -15, 100)
pop(W(86) - .1, -14, 400, 900); add(bp(noise(.5), 300, 1500) * dec(.5, 5), W(86), -20)
pop(W(88) - .1, -14, 500, 1000); klirr(W(88), -22, 1.3)
pop(W(90) - .1, -14, 600, 1100); jingle(W(90), -17, 12); pop(W(92) - .1, -15, 300, 900)
# Maschine
whoosh(S[8] - .25, .4, -20); menge(S[8], S[9], -22, ([S[8], W(112), W(112) + .3, S[9]], [.8, 1.2, 1.5, 1.2]))
for c in range(12):
    t0 = S[8] + (c + .6) * .62
    if t0 < S[9]: klirr(t0, -14); thud(t0 + .05, -22, 120)
for c in range(10):
    t0 = S[8] + .25 + (c + .6) * .744
    if t0 < S[9]: klirr(t0, -19, 1.1)
pop(W(98) - .1, -14, 300, 900)
for k in range(10): blatt(W(101) + k * (S[9] - W(101) - .4) / 10, -22)
pop(W(106) - .1, -16, 600, 1100)
for k, t0 in enumerate(np.linspace(W(107), W(112), 26)): tick(t0, -21, 2000 + k * 40)
pling(W(112), 1568, -15); pling(W(112) + .05, 2349, -18); jubel(W(112), 2, -19)
# Helm steckt fest
whoosh(S[9] - .25, .4, -21); fest = W(121) - .15
for c in range(8):
    t0 = S[9] - .1 + (c + .6) * .72
    if S[9] < t0 < fest: klirr(t0, -12, .8); thud(t0, -14, 160)
for k in range(6): add(bp(noise(.12), 300, 1200) * env(int(.12 * SR), .02, .05), fest + .2 + k * .35, -22)   # Zerren
stempel(W(123) - .1, -11); add(tone(np.linspace(600, 300, int(.5 * SR)), .5) * dec(.5, 4) * .5, W(123), -24)
# Schmiede
whoosh(S[10] - .25, .4, -21)
add(lp(noise(S[11] - S[10]), 900) * .5, S[10], -26)   # Glut-Rauschen
knistern(S[10], S[11] - S[10], -22)
schritt(S[10], S[10] + 1.6, -22, 2.6)
pop(W(133) - .1, -15, 300, 800); pop(W(139) - .1, -16, 400, 900)
for h in (W(141), W(143), W(144) - .02): amboss(h, -9)
ab = W(146) - .05; amboss(ab, -14); whoosh(ab, .6, -16, 600, 4000); pop(ab, -13, 400, 1300)
for k in range(3): pling(ab + .2 + k * .12, [2637, 3136, 3951][k], -22)
# 500
whoosh(S[11] - .25, .5, -19); menge(S[11], S[12], -19); fanfare(S[11] + .1, -20)
for k, t0 in enumerate(np.linspace(W(150), W(159), 34)): tick(t0, -22, 1800 + k * 30)
boom(W(159) - .05, -13, 1.6); jubel(W(159), 2.5, -15)
# Halle
whoosh(S[12] - .25, .5, -20); schritt(S[12], S[13], -24, 2.2)
stempel(W(164) - .12, -13); whoosh(W(166), .3, -20, 1000, 5000); pop(W(170) - .1, -14, 400, 1000)
# Fünf Könige
for i in range(5): blech(W(175) - .1 + i * (W(177) - W(175) + .1) / 4, [62, 66, 69, 74, 78][i], .2, -17); pop(W(175) - .1 + i * (W(177) - W(175) + .1) / 4, -17, 500 + i * 100, 1000 + i * 150)
pop(W(177) - .1, -15, 300, 800)
# Mit 70 in die Schlacht
whoosh(S[14] - .25, .5, -19); galopp(S[14], S[15], -14, 2.6); galopp(S[14] + .1, S[15], -20, 2.4); galopp(S[14] + .2, S[15], -22, 2.8)
add(lp(noise(S[15] - S[14]), 600) * .6, S[14], -24)
fanfare(S[14] + .05, -19, ((57, .2), (62, .2), (66, .2), (69, .8)))
stempel(W(180) - .12, -11); pop(W(185) - .1, -15, 400, 900)
# Held
whoosh(S[15] - .3, .6, -18); boom(S[15], -15, 2.2); menge(S[15], S[16] + .3, -19); jubel(S[15] + .2, 3, -17)
fanfare(W(193) - .15, -16, ((62, .2), (66, .2), (69, .2), (74, 1.0)))
pop(W(196) - .1, -15, 500, 1100)
# CTA
whoosh(S[16] - .25, .4, -21); menge(S[16], END, -27); pop(S[16] + .05, -15, 400, 900); pop(W(201) - .1, -16, 500, 1000); pop(W(204) - .1, -16, 600, 1100)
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
