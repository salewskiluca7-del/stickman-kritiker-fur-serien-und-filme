"""Ton für Protein-Pulver-Erklärvideo (synthetisch) + Mischung.  python sfx.py stimme_final.wav mix.wav"""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
from scipy.signal import butter, sosfilt
SR = 44100; DUR = 77.2; OFF = 0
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
END = 77.1
def klick(t0, db=-24): d = .03; add(bp(noise(d), 1500, 5000) * dec(d, 80), t0, db)
def tick(t0, db=-24, f=2400): d = .05; add(tone(f, d) * dec(d, 60) + bp(noise(d), 3000, 8000) * dec(d, 90) * .4, t0, db)
def regen(a, b, db): d = b - a; n = int(d * SR); add(lp(hp(noise(d), 700), 6500) * env(n, .3, .3), a, db)
def drohn(a, b, db, f=55): d = b - a; n = int(d * SR); add((tone(f, d) + .5 * tone(f * 1.5, d) + .3 * tone(f * 2.02, d)) * env(n, .6, .6) * (1 + .2 * tone(.3, d)), a, db)
def riser(t0, d, db): n = int(d * SR); add(hp(noise(d), 1200) * np.linspace(0, 1, n) ** 2 + tone(np.linspace(200, 1200, n), d) * .2 * np.linspace(0, 1, n), t0, db)
def knistern(t0, d, db): n = int(d * SR); x = noise(d) * (np.random.rand(n) > .985); add(hp(x, 2000) * 3 * env(n, .02, .1), t0, db)
def zupf(t0, f, db): d = .6; add((tone(f, d) + .4 * tone(f * 2, d)) * dec(d, 8), t0, db)
def glocke(t0, db=-18): d = 3.0; add((tone(110, d) + .6 * tone(220 * 1.19, d) + .4 * tone(330 * 1.33, d)) * dec(d, 1.2), t0, db)

def beat(a, b, bpm, db=0, moll=True):
    B = 60 / bpm
    for k, t0 in enumerate(np.arange(a, b - .1, B / 2)):
        j = k % 8
        if j in (0, 3, 5): kick(t0, -16 + db)
        if j in (2, 6): add(bp(noise(.12), 900, 5000) * dec(.12, 28), t0, -22 + db, mus)
        hat(t0, (-27 if k % 2 else -31) + db)
    ch = [[57, 60, 64], [53, 57, 60], [55, 59, 62], [52, 55, 59]] if moll else [[60, 64, 67], [57, 60, 64], [65, 69, 72], [67, 71, 74]]
    for k, t0 in enumerate(np.arange(a, b - .1, B * 2)):
        c = ch[(k // 2) % 4]; d = min(B * 2, b - t0)
        M(lp(saw(hz(c[0] - 24), d), 300) * dec(d, 2.5), t0, -19 + db)
        for i, m in enumerate(c): M(pluck(hz(m), min(d, 1.2)) * .7, t0 + i * .02, -27 + db)
def klirr(t0, db=-18): d = .4; add((tone(1800, d) + .7 * tone(2630, d) + .5 * tone(3910, d)) * dec(d, 12) + bp(noise(d), 2000, 7000) * dec(d, 40) * .5, t0, db)
def schluck(t0, db=-16):
    for k in range(3): d = .12; add(tone(np.linspace(300, 120, int(d * SR)), d) * dec(d, 25), t0 + k * .22, db)
def wuerg(t0, db=-14): d = .6; add(bp(noise(d), 200, 1200) * (np.abs(tone(9, d)) ** 2) * dec(d, 4), t0, db)
def kasse(t0, db=-12): klirr(t0, db); pling(t0 + .12, 2093, db - 2); pling(t0 + .18, 2637, db - 3)
def tap(t0, db=-14): d = .05; add(bp(noise(d), 1000, 4000) * dec(d, 90) + tone(900, d) * dec(d, 70) * .5, t0, db)
def funkel(t0, db=-20):
    for k in range(6): pling(t0 + k * .07, 2093 * 2 ** (k / 6), db - k)

# ---------------- Musik
def zisch(t0, db, d=.8): n = int(d * SR); add(hp(noise(d), 3000) * env(n, .02, .4), t0, db)
def grunz(t0, db=-14): d = .35; add(bp(noise(d), 150, 900) * (np.abs(tone(28, d)) ** 2) * env(int(d * SR), .02, .1) * 2, t0, db)
def platsch(t0, db=-14): d = .5; add(lp(noise(d), 2500) * dec(d, 9), t0, db); thud(t0, db - 4, 90)
def tropf(t0, db=-16): d = .15; add(tone(np.linspace(700, 1500, int(d * SR)), d) * dec(d, 25), t0, db)
def welle(a, b, db, k=2):  # Wasserrauschen, anschwellend
    d = b - a; n = int(d * SR); add((lp(noise(d), 900) + .5 * bp(noise(d), 900, 4000)) * np.linspace(.05, 1, n) ** k * env(n, .1, .25), a, db)
def donner(t0, db, d=2.6): n = int(d * SR); add((lp(noise(d), 260) * 2 + .6 * lp(noise(d), 1200)) * dec(d, 1.7) * env(n, .01, .4), t0, db); boom(t0, db, d)
def lacher(t0, db, f=300, n=5):
    for k in range(n):
        d = .11; q = f * (1 - k * .03); x = saw(q * np.linspace(1.12, .9, int(d * SR)), d); add((bp(x, 600, 1200) + .5 * bp(x, 1800, 2900)) * env(len(x), .015, .05), t0 + k * .16, db)
def sirene(a, b, db): d = b - a; n = int(d * SR); t = np.arange(n) / SR; f = 520 + 170 * np.sin(2 * np.pi * t / 2.2 - 1.2); add(lp(np.sign(tone(f, d)) * .3 + tone(f, d) * .5, 1800) * env(n, .3, .3), a, db)
def moewe(t0, db): d = .35; n = int(d * SR); f = np.concatenate([np.linspace(1100, 1700, n // 3), np.linspace(1700, 1000, n - n // 3)]); add(bp(np.sign(tone(f, d)) * .4 + tone(f, d), 900, 4000) * env(n, .03, .15), t0, db)
def hammer(t0, db): d = .25; add((tone(1250, d) + .6 * tone(2130, d)) * dec(d, 26) + bp(noise(d), 1500, 5000) * dec(d, 70), t0, db)
def spann(a, b, db, m=38, bpm=126):  # Spannungs-Ostinato
    B = 60 / bpm / 2
    for k, t0 in enumerate(np.arange(a, b - .08, B)):
        d = .2; M(lp(saw(hz(m + (0, 0, 7, 0, 8, 0, 7, 3)[k % 8]), d), 700) * dec(d, 11) * env(int(d * SR), .004, .03), t0, db)
        if k % 4 == 0: doum(t0, db + 1)
        if k % 8 == 6: tek(t0, db - 8)
    pad([m + 12, m + 19, m + 24], a, b, db - 9, 900, .4)
def zart(a, b, db, ch, st=.42):
    for k, t0 in enumerate(np.arange(a, b - .2, st)): c = ch[int(k // 6) % len(ch)]; M(pluck(hz(c[(0, 1, 2, 3, 2, 1)[k % 6]]), 1.6) * .7, t0, db)
    for i, t0 in enumerate(np.arange(a, b - .2, st * 6)): pad(ch[i % len(ch)][:3], t0, min(b, t0 + st * 6 + .4), db - 4, 1300, .5)
K = lambda i: W(i) - .12
def laute(a, b, bpm, db, riff, trommel=True):   # Mittelalter-Tanz: Laute, Bordun, Handtrommel
    B = 60 / bpm / 2
    for k, t0 in enumerate(np.arange(a, b - .1, B)):
        m = riff[k % len(riff)]
        if m: M(pluck(hz(m), .9) * .9 + pluck(hz(m - 12), .9) * .4, t0, db)
        if trommel:
            if k % 6 in (0, 3): doum(t0, db - 1 if k % 6 == 0 else db - 5)
            if k % 6 in (2, 4, 5): tek(t0, db - 9)
        if k % 12 == 0: pad([38, 45, 50], t0, min(b, t0 + 12 * B + .2), db - 12, 700, .2)
R1 = [62, 0, 69, 67, 65, 67, 69, 0, 72, 69, 67, 65, 64, 0, 67, 65, 64, 60, 62, 0, 69, 62, 0, 0]
R2 = [74, 72, 69, 72, 0, 69, 67, 69, 65, 67, 64, 0, 65, 67, 69, 65, 64, 62, 60, 64, 62, 62, 0, 0]
spann(0, K(7), -15, 38, 132); laute(K(7), K(26), 150, -13, R1); spann(K(26), K(42), -16, 38, 126); spann(K(42), K(42) + .5, -14, 41, 138)
pad([38, 45, 50, 53], K(49), K(55), -20, 900); zart(K(55), K(67), -19, [[50, 57, 62, 65], [53, 57, 60, 65]])
riser(K(67), 1.5, -30); laute(K(72), K(85), 132, -16, R1); spann(K(85), K(97), -21, 38, 120); laute(K(97), K(124), 150, -14, R2)
laute(K(124), K(157), 164, -12, R1); spann(K(157), K(164), -15, 36, 120); laute(K(164), K(176), 132, -16, R2); laute(K(176) + .5, K(184), 160, -13, R2)
pad([36, 43, 48, 51], K(184), K(195), -19, 800); laute(K(195), K(217), 164, -12, R1); spann(K(217), K(231), -16, 36, 116)
zart(K(231), K(241), -17, [[60, 64, 67, 72], [57, 60, 64, 69], [53, 57, 60, 65]], .36); zart(K(241), K(249), -19, [[62, 65, 69, 74], [60, 64, 67, 72]], .28)
spann(K(249), K(254), -15, 38, 126); laute(K(254), END - .4, 150, -13, [62, 0, 69, 67, 65, 67, 69, 0, 72, 74, 74, 0, 74, 0, 0]); pad([50, 57, 62, 66, 69], W(258), END, -18, 1800, .6)

# ---------------- Effekte
def kanone(t0, db=-6): donner(t0, db, 1.6); add(lp(noise(.25), 2400) * dec(.25, 16), t0, db - 1)
def hufe(a, b, db, v=2.07):
    for q in np.arange(a, b - .05, 1 / v):
        for o, g in ((0, 0), (.1, -2), (.2, 1)):
            if q + o < b: add(tone(np.linspace(260, 110, int(.07 * SR)), .07) * dec(.07, 45) + lp(noise(.07), 900) * dec(.07, 60) * .6, q + o, db + g)
def schritte(a, b, db, st=.27): [thud(x, db, 150) for x in np.arange(a, b - .05, st)]
def zieh(t0, db=-18): d = .5; n = int(d * SR); add((tone(np.linspace(2400, 3600, n), d) * .4 + bp(noise(d), 3000, 8000) * .5) * env(n, .05, .25), t0, db)
def menge(a, b, db): d = b - a; n = int(d * SR); add(bp(noise(d), 350, 1300) * (1 + .5 * tone(5.3, d)) * env(n, .15, .2), a, db)
def horn(t0, db=-16, f=196): d = .8; n = int(d * SR); add(lp(saw(f, d) + .6 * saw(f * 1.5, d), 1100) * env(n, .06, .25), t0, db)
# Hook
zieh(0, -19); schritte(.05, 1, -21); menge(0, K(7), -27); kanone(.48, -9); whoosh(.55, .45, -13, 500, 4000); hammer(1.0, -9); boom(1.0, -8, 1.2); klirr(1.0, -14); [whoosh(1.05 + k * .22, .18, -20) for k in range(4)]
whoosh(K(7) - .2, .35, -20); knistern(K(7), 1.4, -22); riser(K(7), 1.0, -28); [klick(K(7) + 1.05 + k * .05, -13) for k in range(4)]; hammer(K(7) + 1.2, -9); stempel(K(7) + 1.18, -9)
whoosh(K(14) - .2, .4, -20); hufe(K(14), K(20), -15); welle(K(14), K(20), -34, .2)
whoosh(K(20) - .2, .4, -21); zieh(K(20) + .1, -20); horn(K(20) + .2, -21)
whoosh(K(26) - .2, .4, -21); menge(K(26), K(38), -21); stempel(W(27), -10); [kanone(K(26) + x, -20) for x in (.4, .7, 1.5)]; horn(K(35), -18, 220); schritte(K(35), K(38), -18, .23)
knistern(K(38), .42, -14); kanone(K(38) + .42, -5); whoosh(K(42), .5, -12, 400, 3800); hammer(K(42) + .5, -6); klirr(K(42) + .5, -11); boom(K(42) + .5, -6, 1.6); [hammer(K(42) + .62 + k * .09, -18 - k * 2) for k in range(5)]; tinnitus(K(42) + .9, K(49) + .4, -34)
drohn(K(49), K(55), -30); thud(K(49) + .05, -14); klirr(K(49) + .08, -20)
knistern(K(55), K(72) - K(55), -29); tropf(K(55) + .7, -20); pop(K(62) + .3, -22, 600, 300); whoosh(K(67) + .5, .4, -15); stempel(K(67) + .72, -11)
whoosh(K(72) - .2, .3, -21); knistern(K(72), K(100) - K(72), -25)
for t0 in np.arange(0, 80, 1 / 2.2):
    h = t0 + .62 / 2.2
    if K(72) < h < K(77): hammer(h, -10)
whoosh(K(77) - .2, .3, -21); funkel(K(77) + .3, -15); pling(W(82), 1568, -19)
[klick(K(85) + .36 + k * .13, -12) for k in range(4)]; [tick(K(85) + .4 + k * .13, -18) for k in range(4)]; klick(K(89) + .22, -5); hammer(K(89) + .23, -11); stempel(K(89) + .22, -11)
klick(K(92) + .52, -7); pop(K(92) + .52, -13); hammer(K(97), -9); zisch(K(97), -17, .4); klirr(K(97) + .02, -15); stempel(K(97), -9)
whoosh(K(100) - .1, .3, -21); [(hammer(K(100) + x, -10), thud(K(100) + x, -12)) for x in (.2, .87)]
hufe(K(106), K(111), -17); welle(K(106), K(111), -34, .2); knistern(K(111), K(124) - K(111), -31)
for t0 in np.arange(K(111) + .15, K(124) - .1, .24): d = .15; add(bp(noise(d), 3500, 8000) * env(int(d * SR), .03, .06), t0, -23)
whoosh(K(124) - .2, .4, -19); horn(K(124) + .1, -21); hufe(K(124), K(132), -15); menge(K(124) + .3, K(139), -23); [hufe(K(132) + x, K(139), -17) for x in (0, .07, .16)]; stempel(W(134), -9)
whoosh(K(139) - .2, .3, -21); zieh(K(139) + .1, -17); lacher(K(139) + .3, -19, 210, 6); klirr(W(141), -20); hufe(K(145), K(150), -16); whoosh(K(145) - .15, .3, -21); lacher(K(145) + .4, -22, 210, 5)
whoosh(K(150) - .2, .3, -21); [klirr(K(150) + .3 + k * .06, -29 + (k % 3)) for k in range(24)]; kasse(WJ[156][2] - .05, -13)
whoosh(K(157) - .2, .3, -21); stempel(K(157) + .05, -14); glocke(K(157), -21); stempel(K(162) + .12, -5); boom(K(162) + .12, -10, .8); stempel(W(163), -4); boom(W(163), -8, 1)
whoosh(K(164) - .2, .3, -21); [grunz(K(164) + x, -18) for x in (.15, .5, .85)]; whoosh(K(169) - .2, .4, -20); whoosh(K(176) - .1, .2, -14); stempel(K(176) + .1, -9); pop(K(176) + .08, -11)
[lacher(K(179) + .05 + i * .11, -20 - i, f, 9) for i, f in enumerate((240, 340, 470))]; pop(K(179) + .25, -15)
whoosh(K(184) - .1, .2, -18); [zieh(K(184) + x, -20) for x in (.05, .18, .3)]; hammer(K(188) + .21, -5); klirr(K(188) + .22, -10); boom(K(188) + .2, -9, 1.2); [tap(K(188) + .4 + k * .11, -18) for k in range(9)]; tropf(K(188) + 1.1, -24)
thud(K(195) + .02, -9, 180); hammer(K(195) + .02, -12); klirr(K(195) + .05, -17); boom(K(195) + .02, -14, 1); schritte(K(195) + .5, K(201), -16, .42)
whoosh(K(201) - .2, .3, -21); hufe(K(201), K(206), -15); stempel(W(202), -14); menge(K(206), K(210), -19); [zieh(K(206) + x, -21) for x in (.1, .5)]; drohn(K(206), K(210), -28)
whoosh(K(210) - .2, .3, -21); schritte(K(210), K(217), -17, .42); stempel(W(211), -15); horn(W(215) - .1, -25)
regen(K(217), K(231), -26); donner(K(217) + .35, -11); donner(K(217) + 1.5, -13); whoosh(K(224) + .05, .5, -11, 400, 3500); kanone(K(224) + .45, -15); whoosh(K(227) + .22, .22, -14); hammer(K(227) + .42, -6); klirr(K(227) + .43, -10)
knistern(K(231), K(241) - K(231), -21); d = .6; [add(lp(noise(d), 500) * env(int(d * SR), .25, .3), x, -25) for x in (K(236) + .9, K(236) + 1.45)]
whoosh(K(241) - .2, .4, -21); funkel(K(241) + .1, -19); [pop(K(241) + x, -23) for x in (.3, .6)]; funkel(K(245) + .1, -16); pling(W(248), 1760, -20)
regen(K(249), K(254), -28); knistern(K(249), .4, -15); kanone(K(249) + .4, -6)
whoosh(K(254) - .15, .4, -17); zieh(K(254) + .1, -14); stempel(K(254) + .45, -11); menge(WJ[258][2], END, -21); horn(WJ[258][2], -16, 220); welle(K(254), END, -36, .2)
# ---------------- Mischung
v, vsr = sf.read(sys.argv[1]); v = v.mean(1) if v.ndim > 1 else v
assert vsr == SR, vsr
v = v / (np.sqrt(np.mean(v[np.abs(v) > 1e-3] ** 2)) + 1e-9) * .12
vv = np.zeros(len(mix)); n = min(len(v), len(mix)); vv[:n] = v[:n]
k = int(.12 * SR); q = np.convolve(np.abs(vv), np.ones(k) / k, mode='same'); vv = vv * np.clip((q / (np.percentile(q[q > 1e-3], 65) + 1e-9) + .05) ** -.35, .9, 1.7) * 1.06
k = int(.15 * SR); venv = np.convolve(np.abs(vv), np.ones(k) / k, mode='same')
venv = np.clip(venv / (np.percentile(venv[venv > 1e-4], 60) + 1e-9), 0, 1); venv = np.convolve(venv, np.ones(k) / k, mode='same')
mus *= env(len(mus), .05, .8)
out = (mix + mus * 1.25) * (1 - .62 * venv) + vv
out = np.tanh(out * 1.2) / 1.2
sf.write(sys.argv[2], np.stack([out, out], 1).astype('float32'), SR); print('ok', len(out) / SR, 'peak', np.abs(out).max())
