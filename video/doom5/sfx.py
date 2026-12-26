"""Ton für Protein-Pulver-Erklärvideo (synthetisch) + Mischung.  python sfx.py stimme_final.wav mix.wav"""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
from scipy.signal import butter, sosfilt
SR = 44100; DUR = json.load(open('woerter.json'))[-1][2] + 1.55; OFF = 0
rng = np.random.default_rng(11); mix = np.zeros(int(SR * DUR)); mus = np.zeros(int(SR * DUR))
WJ = json.load(open('zeit.json')); W = lambda i: WJ[i][1] + OFF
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
END = DUR - .1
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

def marimba(a, b, bpm, db, riff, trommel=True):   # verspielter Groove: Zupfer, Bass, Snap
    B = 60 / bpm / 2
    for k, t0 in enumerate(np.arange(a, b - .08, B)):
        m = riff[k % len(riff)]
        if m: d = .5; M((tone(hz(m), d) + .35 * tone(hz(m) * 4, d) * dec(d, 30)) * dec(d, 9) + pluck(hz(m), d) * .35, t0, db - 3)
        if k % 4 == 0: d = .28; M(lp(saw(hz(riff[0] - 24 if (k // 8) % 2 == 0 else riff[0] - 29), d), 420) * dec(d, 6), t0, db - 1)
        if trommel:
            if k % 8 in (0, 5): kick(t0, db + 1)
            if k % 8 == 4: tek(t0, db - 5); M(bp(noise(.1), 900, 5000) * dec(.1, 30), t0, db - 6)
            hat(t0, db - (14 if k % 2 else 18))
G1 = [60, 0, 64, 67, 0, 64, 69, 67, 60, 0, 64, 67, 72, 0, 69, 67]; G2 = [65, 0, 69, 72, 0, 69, 74, 72, 67, 0, 71, 74, 0, 71, 76, 74]; G3 = [57, 0, 60, 64, 0, 60, 65, 64, 57, 0, 60, 64, 69, 0, 67, 64]
def gluck(a, b, db):   # Flüssigkeit läuft
    t = a
    while t < b - .1: d = .09; f = rng.uniform(260, 620); add(tone(np.linspace(f, f * 1.7, int(d * SR)), d) * dec(d, 30), t, db + rng.uniform(-4, 1)); t += rng.uniform(.05, .13)
    d = b - a; add(bp(noise(d), 500, 3500) * env(int(d * SR), .1, .15), a, db - 9)
def muh(t0, db=-13): d = .85; n = int(d * SR); f = np.concatenate([np.linspace(150, 185, n // 3), np.linspace(185, 135, n - n // 3)]); x = saw(f, d); add((lp(x, 520) * 1.2 + bp(x, 700, 1100) * .7) * env(n, .12, .25), t0, db)
def quiek(t0, db=-17): d = .28; n = int(d * SR); f = np.concatenate([np.linspace(700, 1300, n // 2), np.linspace(1300, 800, n - n // 2)]); add(bp(saw(f, d), 700, 3800) * env(n, .02, .1), t0, db)
def wabbel(t0, db=-15): d = .6; n = int(d * SR); q = np.arange(n) / SR; add(tone(210 + 90 * np.sin(2 * np.pi * 9 * q) * np.exp(-q * 3), d) * dec(d, 5), t0, db)
def riesel(a, b, db): d = b - a; add(hp(noise(d), 4500) * env(int(d * SR), .12, .2), a, db)
def schritte(a, b, db, st=.27): [thud(x, db, 150) for x in np.arange(a, b - .05, st)]
def menge(a, b, db): d = b - a; n = int(d * SR); add(bp(noise(d), 350, 1300) * (1 + .5 * tone(5.3, d)) * env(n, .15, .2), a, db)
def maschine(a, b, db): d = b - a; n = int(d * SR); add((lp(saw(58, d), 260) + .5 * lp(noise(d), 400)) * (1 + .3 * tone(4, d)) * env(n, .15, .2), a, db)
def schnitt(k, db=-21): whoosh(K(k) - .2, .32, db)
# Musik
def quietsch(a, b, db, st=.45):
    for x in np.arange(a, b - .1, st): d = .22; n = int(d * SR); add(bp(saw(np.linspace(rng.uniform(300, 380), rng.uniform(420, 520), n), d), 500, 1800) * env(n, .06, .1), x, db); thud(x + .05, db + 5, 95)
def pfeife(t0, db): d = .45; n = int(d * SR); add(tone(2300 + 160 * np.sign(tone(24, d)), d) * env(n, .01, .08), t0, db)
def bimmel(t0, db, n=6):
    for k in range(n): d = .3; add((tone(1500, d) + .6 * tone(2260, d) + .4 * tone(3480, d)) * dec(d, 13), t0 + k * .15, db - (k % 2) * 3)
def jog(a, b, db, st=.285): [thud(x, db, 140) for x in np.arange(a, b - .05, st)]; maschine(a, b, db - 12)
def st(i, db=-9, v=.05): stempel(W(i) - v, db)
def zischel(t0, db=-20, d=.6): n = int(d * SR); add(hp(noise(d), 4500) * env(n, .08, .3) * (1 + .7 * tone(23, d)), t0, db)
def sang(t0, noten, db=-19, st=.34):   # weiche Singstimme als Melodie ("ah"), eigene Tonfolge
    for k, m in enumerate(noten):
        d = st * 1.25; n = int(d * SR); q = np.arange(n) / SR; f = hz(m) * (1 + .012 * np.sin(2 * np.pi * 5.6 * q)); x = saw(f, d); add((bp(x, 600, 1100) + .5 * bp(x, 1100, 1700) + .25 * lp(x, 600)) * env(n, .06, .14), t0 + k * st, db)
MEL = [69, 72, 76, 74, 72, 69, 71, 67, 69]
def laser(t0, d=.5, db=-15): n = int(d * SR); add((bp(noise(d), 900, 3200) + .4 * saw(110, d)) * (1 + .8 * tone(37, d)) * env(n, .01, d * .4), t0, db)
def amboss(t0, db=-15): klirr(t0, db); thud(t0, db + 3)
def ladung(a, b, db): d = b - a; n = int(d * SR); f = np.geomspace(90, 760, n); add((lp(saw(f, d), 1800) * .5 + tone(f * 2, d) * .3) * np.linspace(.2, 1, n) * (1 + .5 * tone(13, d)) * env(n, .1, .05), a, db)

def bruell(t0, d, db):  # tiefes Hai-/Monstergrollen
    n = int(d * SR); q = np.arange(n) / SR; add(lp(saw(62 + 9 * np.sin(2 * np.pi * 5 * q), d) + .8 * noise(d), 520) * (1 + .6 * tone(19, d)) * env(n, .12, d * .4), t0, db)
def ticken(a, b, db=-22, dt=.12):
    for k in range(int((b - a) / dt)): klick(a + k * dt, db)
spann(0, W(2) - .1, -12, 38, 100); zart(W(2) - .1, W(3) - .1, -14, [[45, 52, 57, 60]], .3); marimba(W(3) - .1, W(6) - .1, 118, -13, G3); marimba(W(6) - .1, W(8) - .15, 132, -13, G2); zart(W(8) - .1, W(11) - .1, -14, [[57, 60, 64, 69], [53, 57, 60, 65]], .3); marimba(W(11) - .1, W(15) - .15, 126, -12, G2); spann(W(15), W(17) - .1, -15, 38, 108); marimba(W(17) - .1, W(19) - .1, 138, -13, G1); spann(W(19) - .05, W(22), -12, 38, 156); drohn(W(22), W(24), -13, 38); spann(W(22), W(24) - .1, -13, 41, 168)
drohn(W(24), W(26), -17, 45); marimba(W(26), W(30) - .15, 108, -14, G3); spann(W(30) - .1, W(33), -11, 38, 160); drohn(W(33), W(36), -16, 45); zart(W(34), W(36) - .1, -15, [[45, 52, 57, 60]], .3); drohn(W(36) - .1, W(37) + .3, -14, 41); pad([45, 52, 57, 64], W(37) + .3, W(39) - .1, -15, 1500, .3); spann(W(39), W(41) + .2, -13, 38, 132); marimba(W(42) - .1, W(44) - .1, 118, -14, G1); marimba(W(44) - .1, W(48) - .1, 144, -12, G2); drohn(W(48), W(50), -14, 45); pad([57, 64, 69, 76], W(48), W(50) + .1, -18, 1800, .5); spann(W(49) - .1, W(50) + .2, -13, 38, 150)
whoosh(0, .9, -12); welle(0, W(1), -20, 1.2); boom(.08, -8, 1.6); thud(.42, -8); klirr(.45, -18); funkel(W(1) + .3, -21); whoosh(W(2) - .15, .5, -17)
whoosh(W(3) - .25, .4, -17); [klick(W(3) + .1 + k * .17, -20) for k in range(3)]; lacher(W(4) + .35, -14, 170, 6); [klirr(W(4) + .4 + k * .22, -27) for k in range(4)]
whoosh(W(5) - .25, .9, -13); [(laser(W(6) + .05 + k * .42 - .22, .3, -14), boom(W(6) + .05 + k * .42, -7, 1.6), donner(W(6) + .08 + k * .42, -15, 1.1)) for k in range(3)]; riesel(W(6) + .3, W(7) + .5, -21); lacher(W(7), -13, 130, 6)
whoosh(W(8) - .25, 1.1, -13); welle(W(8) - .1, W(9) + .5, -19, 1.2); glocke(W(8) + .1, -18); schritte(W(9), W(10) - .2, -24); [quiek(W(10) + .1 + k * .28, -26) for k in range(4)]; bimmel(W(10), -21, 6); [pop(W(10) + .1 + .15 * k, -24, 500 + 50 * k, 1000) for k in range(6)]
whoosh(W(11) - .1, 1.1, -11); [thud(W(11) + .05 + k * .17, -18, 130) for k in range(6)]; whoosh(W(12) - .2, 1.0, -15); funkel(W(12) + .6, -20); whoosh(W(13) - .2, .4, -17); [stempel(W(13) + .12 + k * .175, -15) for k in range(3)]; maschine(W(13), W(14), -23); whoosh(W(14) - .2, .7, -14); glocke(W(14) + .3, -15); funkel(W(14) + .4, -17)
whoosh(W(15) - .25, .35, -20); pfeife(W(16) - .3, -26); quietsch(W(16) + .25, W(16) + .7, -24, .28); whoosh(W(17) - .25, .4, -16); [(hammer(W(17) + .37 + k * .62, -10), thud(W(17) + .37 + k * .62, -5), whoosh(W(17) + .4 + k * .62, .4, -15, auf=False)) for k in range(4)]; lacher(W(18), -23, 200, 5)
whoosh(W(19) - .25, .35, -18); laser(W(19) + .1, .4, -12); boom(W(19) + .32, -7, 1.6); knistern(W(19) + .3, W(22) - W(19) - .4, -15); zisch(W(19) + .35, -17, 1.2); welle(W(20) - .1, W(21), -16, 1.4); hammer(W(20) + .32, -9); whoosh(W(20) + .3, .8, -10)
whoosh(W(21) - .2, W(22) - W(21) + .2, -10); ticken(W(21) - .1, W(22), -20, .085); [bimmel(W(21) + .2 + .4 * k, -25, 3) for k in range(2)]; platsch(W(22) - .05, -9); gluck(W(22) + .25, W(23) + .5, -19); bruell(W(22) + .2, W(23) + .6 - W(22), -11); riser(W(22) + .1, W(23) + .55 - W(22), -17); boom(W(23) + .64, -4, 1.7); hammer(W(23) + .64, -11); klirr(W(23) + .66, -17); gluck(W(23) + .8, W(24), -20)
zisch(W(24) - .1, -22, 1.0); [klatsch_(W(24) + .1 + .19 * k) for k in range(3)] if 'klatsch_' in globals() else [pop(W(24) + .1 + .19 * k, -21, 300, 500) for k in range(3)]; pfeife(W(25) + .1, -25); whoosh(W(26) - .1, .6, -18); pling(W(26) + .4, 1318, -18)
whoosh(W(27) - .25, .4, -20); schritte(W(28) - .1, W(29) + .4, -19); [klirr(W(28) + .1 + .3 * k, -29) for k in range(5)]; quietsch(W(28) + .3, W(28) + .7, -26, .28); laser(W(29) + .75, .5, -20); funkel(W(29) + .76, -17); boom(W(29) + .78, -14, 1.2)
whoosh(W(30) - .25, .8, -12); [whoosh(W(30) + .1 + k * .1, .5, -18) for k in range(4)]; [(laser(W(31) + k * .42, .35, -13), boom(W(31) + .02 + k * .42, -8, 1.3)) for k in range(4)]; donner(W(31) + .5, -10, 1.8); [thud(W(31) + .7 + .1 * k, -13 + k % 3) for k in range(7)]; ladung(W(32) - .15, W(32) + .32, -14); laser(W(32) - .1, .5, -11); boom(W(32) + .32, -4, 2.0); whoosh(W(32) + .35, W(33) + .28 - W(32) - .35, -11); boom(W(33) + .28, -3, 1.8); thud(W(33) + .28, -3); riesel(W(33) + .35, W(33) + 1.6, -17); [thud(W(33) + .75 + .22 * k, -20, 170) for k in range(3)]
quietsch(W(34), W(34) + .5, -25, .28); schritte(W(34) + .1, W(35), -20); drohn(W(35), W(36), -20, 49); whoosh(W(36) - .25, .5, -19); riser(W(36), W(37) + .42 - W(36), -17); whoosh(W(37) + .3, .7, -9); boom(W(37) + .42, -4, 2.0); klirr(W(37) + .45, -13); funkel(W(37) + .5, -14); glocke(W(38) - .02, -13); boom(W(38), -9, 1.6)
platsch(W(39) - .1, -15); gluck(W(39) + .1, W(41), -20); bruell(W(39) + .1, .9, -17); ladung(W(40), W(41) + .28, -14); wabbel(W(40) + .4, -16); wabbel(W(40) + .8, -15); boom(W(41) + .28, -4, 2.0); platsch(W(41) + .32, -8); whoosh(W(41) + .28, .8, -11)
whoosh(W(42) - .25, .5, -18); d = (W(43) + .75 - W(42) - .35 - .3) / 4.4; [(whoosh(W(42) + .4 + k * d, .25, -18), hammer(W(42) + .75 + k * d, -13), pling(W(42) + .77 + k * d, 1046 * 1.12 ** k, -18)) for k in range(5)]; glocke(W(42) + .85 + 4 * d, -15)
whoosh(W(44) - .2, W(45) - W(44), -14); schritte(W(44), W(48) - .2, -17); [bruell(W(45) + .1 + .35 * k, .5, -16 - 2 * k) for k in range(2)]; [whoosh(x, .45, -14) for x in (W(45) - .2, W(46) - .25, W(46) + .4, W(47) - .1, W(47) + .5)]; bimmel(W(47) + .2, -23, 5)
whoosh(W(48) - .25, .5, -14); thud(W(48) + .05, -10); boom(W(49) - .1, -13, 1.4); ladung(W(50) - .35, W(51) + .1, -13); welle(W(50) - .3, W(51) + .1, -17, 1.8); h = W(51) + .12; laser(h - .05, .4, -10); thud(h, -1, 170); boom(h, -3, 2.2); donner(h + .05, -8, 1.8); klirr(h + .03, -13); glocke(h + .02, -14); riesel(h + .2, h + 1.6, -18); whoosh(h + .3, 1.2, -13)
# ---------------- Mischung
v, vsr = sf.read(sys.argv[1]); v = v.mean(1) if v.ndim > 1 else v
assert vsr == SR, vsr
v = v / (np.sqrt(np.mean(v[np.abs(v) > 1e-3] ** 2)) + 1e-9) * .12
vv = np.zeros(len(mix)); n = min(len(v), len(mix)); vv[:n] = v[:n]
k = int(.12 * SR); q = np.convolve(np.abs(vv), np.ones(k) / k, mode='same'); vv = vv * np.clip((q / (np.percentile(q[q > 1e-3], 65) + 1e-9) + .05) ** -.35, .9, 1.7) * 1.06
k = int(.15 * SR); venv = np.convolve(np.abs(vv), np.ones(k) / k, mode='same')
venv = np.clip(venv / (np.percentile(venv[venv > 1e-4], 60) + 1e-9), 0, 1); venv = np.convolve(venv, np.ones(k) / k, mode='same')
mus *= env(len(mus), .05, .8)
out = (mix * .62 + mus * 1.15) * (1 - .74 * venv) + vv
out = np.tanh(out * 1.2) / 1.2
sf.write(sys.argv[2], np.stack([out, out], 1).astype('float32'), SR); print('ok', len(out) / SR, 'peak', np.abs(out).max())
