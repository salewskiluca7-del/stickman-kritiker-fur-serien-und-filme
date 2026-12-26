"""Ton für Parfum (synthetisch) + Mischung.  python sfx.py stimme_final.wav mix.wav"""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
from scipy.signal import butter, sosfilt
SR = 44100; DUR = 55.6; OFF = 0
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
CUTS = [17, 34, 49, 56, 72, 84, 101, 105, 112, 118, 135, 142, 155, 167]
S = {i + 2: W(w) - .2 for i, w in enumerate(CUTS)}; S[1] = 0; END = WJ[-1][2] + 1.3
def klick(t0, db=-24): d = .03; add(bp(noise(d), 1500, 5000) * dec(d, 80), t0, db)
def tick(t0, db=-26): d = .05; add(tone(2400, d) * dec(d, 60) + bp(noise(d), 3000, 8000) * dec(d, 90) * .4, t0, db)
def regen(a, b, db): d = b - a; n = int(d * SR); add(lp(hp(noise(d), 800), 6000) * env(n, .3, .3), a, db)
def drohn(a, b, db, f=55): d = b - a; n = int(d * SR); add((tone(f, d) + .5 * tone(f * 1.5, d) + .3 * tone(f * 2.02, d)) * env(n, .6, .6) * (1 + .2 * tone(.3, d)), a, db)
def riser(t0, d, db): n = int(d * SR); add(hp(noise(d), 1200) * np.linspace(0, 1, n) ** 2 + tone(np.linspace(200, 1200, n), d) * .2 * np.linspace(0, 1, n), t0, db)
def glocke(t0, db=-18): d = 3.0; add((tone(110, d) + .6 * tone(220 * 1.19, d) + .4 * tone(330 * 1.33, d)) * dec(d, 1.2), t0, db)
def herzschlag(t0, db=-16):
    for k in (0, .22): d = .18; add(tone(np.linspace(80, 45, int(d * SR)), d) * dec(d, 18), t0 + k, db - k * 10)
def hupe(t0, d=.9, db=-16): n = int(d * SR); add(np.sign(tone(392, d) + tone(466, d)) * .25 * env(n, .02, .1), t0, db)
def reifen(t0, d=1.2, db=-22): n = int(d * SR); add(bp(noise(d), 1800, 4500) * env(n, .1, .2), t0, db)
def kasse(t0, db=-15): pling(t0, 2093, db); pling(t0 + .08, 2637, db - 2)

# ---------------- Musik
B = 60 / 92
# Hook + Ende: lockerer Lo-Fi-Beat im Wohnzimmer
def lofi(a, b, db=0):
    for k, t0 in enumerate(np.arange(a, b - .2, B / 2)):
        j = k % 8
        if j in (0, 5): kick(t0, -19 + db)
        if j in (4,): hat(t0, -24 + db)
        if k % 2: hat(t0, -32 + db)
    for k, t0 in enumerate(np.arange(a, b - .2, B * 4)):
        pad([[62, 65, 69, 72], [58, 62, 65, 69], [60, 64, 67, 71], [57, 60, 64, 67]][k % 4], t0, min(b, t0 + B * 4 + .2), -28 + db, 1400, .25)
lofi(0, S[2] - .1)
# Geschichte: dunkle Spannung
drohn(S[2], S[3], -24, 49); drohn(S[5], S[8], -23, 46); drohn(S[11], S[13], -24, 49)
for t0 in np.arange(S[2], S[3], B * 2): glocke(t0, -30)
# Leben-Montage: treibender Beat
for k, t0 in enumerate(np.arange(S[8], S[11], B / 2)):
    if k % 2 == 0: kick(t0, -17)
    hat(t0, -28); 
    if k % 4 == 2: d = .15; M(bp(noise(d), 1200, 6000) * dec(d, 20), t0, -22)
# Twist: Hoffnungs-Pad
pad([60, 64, 67, 72], S[11], S[12], -26, 2400, .4)
# Zimmer: trauriges Klavier
for k, t0 in enumerate(np.arange(S[3], S[5], B)):
    m = [69, 72, 76, 72, 67, 71, 74, 71][k % 8]; d = 1.2; M((tone(hz(m), d) + .3 * tone(hz(m) * 2, d)) * dec(d, 3), t0, -27)
lofi(S[13], END, 1)

# ---------------- Effekte
for t0 in np.arange(.3, W(9) - .2, .62): klick(t0, -26)
whoosh(W(9) - .3, .5, -20); riser(W(12), S[2] - W(12), -22); boom(S[2], -15, 2.0)
glocke(S[2] + .05, -16)
for i in range(12): tick(W(27) - .1 + i * .7 / 12, -22)
pop(W(27) - .1, -16, 400, 800); boom(W(33) - .1, -17, 1.6); pop(W(31) - .1, -17, 300, 600)
# Zimmer
whoosh(S[3] - .25, .4, -22); regen(S[3], S[5], -30)
pop(W(37) - .1, -17, 500, 900)
for w in (44, 46, 48): thud(W(w) - .1, -14, 150)
# Licht geht aus
for k in range(5): klick(W(55) - .5 + k * .1, -20)
thud(W(55), -18, 90)
# Tod
boom(S[5], -14, 2.2); glocke(S[5] + .1, -15); drohn(S[5], S[6], -22, 41)
pop(W(61) - .1, -16, 200, 400); boom(W(66) - .1, -18, 1.0)
d = .35; add(bp(noise(d), 2000, 7000) * dec(d, 12), W(66) - .05, -18)   # Herz bricht
# Strafe
whoosh(S[6] - .25, .5, -20); riser(W(77), W(82) - W(77), -22)
for i in range(12): tick(W(82) - .1 + i * .7 / 12, -18); 
boom(W(82) - .1, -13, 2.0)
# neuer Körper
riser(S[7] + .2, W(91) - S[7] - .3, -22); boom(W(91) - .05, -15, 1.4); pop(W(93) - .1, -17, 600, 1100)
for k in range(8): herzschlag(W(95) - .1 + k * .55, -17)
# Leben
whoosh(S[8] - .25, .4, -18); kasse(S[8] + .05, -14)
whoosh(S[9] - .25, .4, -18); pling(S[9] + .05, 1046, -17); pling(S[9] + .25, 1318, -18)   # Schulgong
whoosh(S[10] - .25, .4, -18); reifen(S[10] + .3, 1.6, -20); hupe(S[10] + .6, 1.2, -17); boom(S[11] - .1, -15, 1.0)
# Twist
stempel = W(122) - .1; thud(stempel, -14, 160); pop(stempel, -15, 300, 700)
for k in range(5): pling(W(126) - .1 + k * .06, 1568 * 2 ** (k / 5), -20 - k)
pop(W(131) - .1, -15, 500, 1000); [herzschlag(W(133) + k * .6, -16) for k in range(5)]
# nicht leicht
boom(S[12], -15, 1.6); pop(W(140) - .1, -16, 200, 400)
# Wohnzimmer
whoosh(S[13] - .2, .5, -19); pop(W(145) - .1, -15, 500, 1000); kasse(W(153) - .1, -16)
boom(S[14], -16, 1.4); glocke(S[14] + .05, -18); pop(W(165) - .1, -15, 600, 1200)
pop(S[15] + .05, -15, 500, 1000); pop(W(173) - .1, -16, 400, 900); pop(W(174), -16, 500, 1000); pop(W(175), -16, 600, 1100)
for i in range(3, 16): whoosh(S[i] - .25, .3, -24)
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
