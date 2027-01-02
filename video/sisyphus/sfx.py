"""Ton für Protein-Pulver-Erklärvideo (synthetisch) + Mischung.  python sfx.py stimme_final.wav mix.wav"""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
from scipy.signal import butter, sosfilt
SR = 44100; DUR = json.load(open('woerter.json'))[-1][2] + 1.25; OFF = 0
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
EZ = DUR - 1.25
def stich(t0, db=-6): whoosh(t0 - .12, .3, db - 6); klirr(t0, db - 6); thud(t0, db); boom(t0, db - 5, 1.2)
def luke(t0, db=-13): stempel(t0, db); whoosh(t0, .4, db - 3); klirr(t0 + .3, db - 9)
marimba(.05, W(1), 138, -14, G3); drohn(W(1), W(2), -17, 36); marimba(W(2), W(6), 122, -15, G3); spann(W(6), W(8), -17, 36, 120); drohn(W(8), W(9), -20, 40); marimba(W(9), W(13), 100, -17, G2); marimba(W(14), W(17), 134, -14, G3); spann(W(17), W(18), -17, 40, 140); marimba(W(18), W(19), 138, -15, G3); spann(W(19), W(21), -16, 38, 140); marimba(W(21), W(22), 104, -18, G2); drohn(W(22), W(23), -20, 38); marimba(W(23), W(27), 96, -18, G2); marimba(W(28), W(31), 138, -14, G3); drohn(W(31), W(33), -19, 36); spann(W(33), W(35), -19, 36, 100); spann(W(35), W(37), -17, 40, 132); drohn(W(37), W(38), -20, 38); marimba(W(38), DUR - .15, 146, -15, G3)
menge(.05, W(1), -25); klirr(.1, -15); [klick(.25 + .3 * k, -19) for k in range(4)]; lacher(.15, -23, 360, 4); pop(.87, -12, 400, 1200); pling(.9, 1175, -17); pling(1.0, 1568, -18); whoosh(W(1) + .25, .4, -14); boom(W(1) + .62, -11, 1.2); thud(W(1) + .62, -9); thud(W(1) + .97, -17)
glocke(W(2) + .1, -20); funkel(W(2) + .5, -19); [klirr(W(3) + .15 + .33 * k, -27) for k in range(3)]; schritte(W(4), W(4) + 1.6, -20, .2); quiek(W(4) + .25, -20); quiek(W(4) + .95, -22); riesel(W(4), W(4) + .4, -24); platsch(W(5) - .08, -14); zischel(W(5) + .3, -23, .4); bruell(W(5) + .9, .5, -17)
zap(W(6) + .03, -12); donner(W(6) + .05, -12, 1.6); zap(W(6) + .53, -16); [zisch(W(6) + .2 + .45 * k, -22, .35) for k in range(2)]; schritte(W(7), W(7) + 1.5, -18, .36); drohn(W(7), W(8), -18, 44); glocke(W(7) + .3, -20)
whoosh(W(8) - .1, .6, -17); [klirr(W(8) + .3 + .35 * k, -20) for k in range(4)]; knistern(W(8), 1.4, -26); funkel(W(9) + .75, -18); pop(W(9) + .4, -20, 500, 900); klirr(W(10) + .2, -22); klirr(W(10) + .7, -24); wabbel(W(11) + .15, -23); [(whoosh(W(12) + .02 + .25 * k, .18, -21), klirr(W(12) + .1 + .25 * k, -20 - 2 * k)) for k in range(4)]; stempel(W(13) + .1, -7); klirr(W(13) + .12, -9); klick(W(13) + .11, -6)
[thud(W(14) + .08 + .2 * k, -19, 130) for k in range(7)]; [klirr(W(14) + .1 + .4 * k, -25) for k in range(3)]; whoosh(W(15) + .12, .3, -15); thud(W(15) + .42, -9); boom(W(15) + .42, -13, .8); pop(W(15) + .93, -12, 300, 1000); lacher(W(15) + 1.05, -21, 420, 4); [(whoosh(W(16) - .05 + .3 * k, .14, -20), tap(W(16) + .04 + .3 * k, -16)) for k in range(4)]; wabbel(W(16) + .9, -22)
bruell(W(17) + .1, 1.1, -17); [thud(W(17) + .05 + .314 * k, -13) for k in range(5)]; [zisch(W(17) + .15 + .5 * k, -21, .35) for k in range(3)]; [(klirr(W(18) + .06 + .72 * k, -15), thud(W(18) + .2 + .72 * k, -17), pop(W(18) + .4 + .72 * k, -18, 300, 900)) for k in range(2)]; [(thud(W(18) + 1.45 + .17 * k, -20), pop(W(18) + 1.55 + .17 * k, -22, 300 + 50 * k, 800 + 60 * k)) for k in range(4)]
whoosh(W(19) + .25, .25, -15); boom(W(19) + .5, -11, 1.0); klirr(W(19) + .5, -12); stempel(W(19) + .5, -11); whoosh(W(19) + .7, .5, -18); [thud(W(20) + .05 + .145 * k, -20, 170) for k in range(12)]; drohn(W(20), W(21), -19, 46); riser(W(20) + .2, 1.5, -20); quiek(W(20) + .3, -22)
zischel(W(21) + .2, -24, .5); pop(W(21) + 1.15, -13, 400, 1100); quietsch(W(21) + 1.2, W(21) + 1.32, -27); whoosh(W(22) + .12, .3, -17); thud(W(22) + .44, -9); glocke(W(22) + .5, -17); funkel(W(22) + .6, -20)
[quietsch(W(23) + 1.5 + .28 * k, W(23) + 1.62 + .28 * k, -25) for k in range(2)]; [tropf(W(23) + .2 + .17 * k, -23) for k in range(10)]; [tropf(W(24) + .1 + .2 * k, -23) for k in range(8)]; wuerg(W(24) + 1.45, -20); tap(W(25) + .1, -20); tap(W(25) + .5, -20); wabbel(W(25) + .9, -23); pop(W(26) + .2, -13, 400, 1100); pling(W(26) + .6, 1047, -25)
wuerg(W(27) + .55, -20); wuerg(W(27) + 1.55, -19); zart(W(27), W(28), -19, [(57, 60, 64, 69), (53, 57, 60, 65)]); schritte(W(28), W(28) + 1.3, -19, .25); lacher(W(28) + .85, -19, 400, 4); [klick(W(29) + .06 * k, -23) for k in range(20)]; moewe(W(29) + .2, -24); welle(W(29), W(30), -25, 1); funkel(W(29) + 1.15, -18)
menge(W(30), W(30) + 1.2, -24); pop(W(30) + .2, -20, 400, 1000); pling(W(30) + .35, 784, -20); pling(W(30) + .6, 988, -20); pling(W(30) + .85, 1175, -20); whoosh(W(31) + .05, .5, -20); tap(W(31) + .72, -14); tap(W(31) + .9, -14); glocke(W(31) + .9, -23); drohn(W(32), W(33), -18, 41); boom(W(32) + .05, -15, 1.2); tropf(W(32) + 1.2, -21)
[pop(W(33) + .42 + .13 * k, -18, 400 + 90 * k, 900 + 130 * k) for k in range(4)]; whoosh(W(33) + .4, .9, -19); klick(W(34) + .2, -15); klick(W(34) + .35, -15); maschine(W(35), W(36) - .05, -21); [quietsch(W(35) + .2 + .4 * k, W(35) + .32 + .4 * k, -24) for k in range(3)]; maschine(W(36), W(37) + .3, -22); riser(W(36) + .2, 1.1, -18); pling(W(36) + .9, 1319, -20)
wabbel(W(37) + .3, -17); [thud(W(37) + .5 + .1 * k, -15 + .5 * k, 110) for k in range(11)]; maschine(W(37) + .5, W(38), -15); boom(W(37) + 1.55, -13, .8); [(maschine(W(38) + .52 * k, W(38) + .3 + .52 * k, -19), thud(W(38) + .34 + .52 * k, -12), thud(W(38) + .44 + .52 * k, -13)) for k in range(2)]
pop(W(39) + .2, -14, 400, 1100); maschine(W(39), DUR - .1, -23); [klick(W(39) + .4 + .05 * k, -19) for k in range(21)]; lacher(EZ + .1, -16, 240, 5); pling(EZ + .25, 1175, -16); boom(EZ + .3, -14, 1.0); [thud(EZ + .1 + .33 * k, -20) for k in range(3)]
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
