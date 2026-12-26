"""Ton für 'Caesar und die Piraten' (alles synthetisch) + Mischung mit der Stimme.  python sfx.py stimme.wav mix.wav"""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR = 44100; DUR = 62.9; OFF = .15
rng = np.random.default_rng(7); mix = np.zeros(int(SR * DUR)); mus = np.zeros(int(SR * DUR))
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
def whoosh(t0, d, db, lo=300, hi=3000, auf=True):
    n = int(d * SR); e = np.linspace(0, 1, n) ** 2 if auf else np.linspace(1, 0, n) ** 2
    add(bp(noise(d), lo, hi) * e * env(n, .01, .05), t0, db)
def pop(t0, db=-16, f0=500, f1=1100): add(tone(np.linspace(f0, f1, int(.08 * SR)), .08) * dec(.08, 40), t0, db)
def pling(t0, f, db=-20): add((tone(f, .6) + .4 * tone(f * 2, .6) + .15 * tone(f * 3, .6)) * dec(.6, 8), t0, db)
def thud(t0, db, f0=120): d = .3; add(tone(np.linspace(f0, 50, int(d * SR)), d) * dec(d, 14) + lp(noise(d), 500) * dec(d, 25) * .5, t0, db)
def clink(t0, db, f=2600): d = .4; add(sum(tone(f * k, d) * dec(d, 12 + 6 * k) / k for k in (1, 2.76, 5.4)), t0, db)
def clang(t0, db): d = .9; add(sum(tone(f, d) * dec(d, 5 + i * 2) for i, f in enumerate((1180, 1730, 2410, 3370))) + hp(noise(d), 3000) * dec(d, 30), t0, db)
def boing(t0, db=-15): d = .5; add(tone(200 + 100 * np.sin(np.linspace(0, 20, int(d * SR))) * np.exp(-np.linspace(0, 4, int(d * SR))), d) * dec(d, 6), t0, db)
def boom(t0, db, d=2.5): add(tone(np.linspace(70, 38, int(d * SR)), d) * dec(d, 1.8) + lp(noise(d), 180) * dec(d, 3) * .8, t0, db)
def clap(t0, db): d = .12; add(bp(noise(d), 900, 3200) * dec(d, 45), t0, db)
def lachen(t0, db, n=5, f=520, dt=.16):
    for k in range(n): d = .13; add(tone(np.linspace(f, f * .8, int(d * SR)), d) * (1 + .6 * tone(14, d)) * dec(d, 9) + bp(noise(d), 600, 2000) * dec(d, 10) * .4, t0 + k * dt + rng.uniform(-.02, .02), db)
def doum(t0, db): d = .5; M(tone(np.linspace(110, 55, int(d * SR)), d) * dec(d, 9) + lp(noise(d), 300) * dec(d, 30) * .4, t0, db)
def tek(t0, db): d = .08; M(bp(noise(d), 1800, 6000) * dec(d, 55), t0, db)
def horn(t0, m, d, db):
    n = int(d * SR); f = hz(m) * (1 + .004 * tone(5.5, d)); x = lp(saw(f, d) + .5 * saw(f * 1.005, d), 1400)
    M(x * env(n, .12, .3), t0, db)

# ---------------- Zeiten
S2, S3, S4, S5, S6, S7 = W(12) - .2, W(23) - .1, W(28) - .2, W(38) - .2, W(41) - .2, W(51) - .2
S8, S9, S10, S11, S12, S13 = W(65) - .2, W(68) - .2, W(75) - .2, W(86) - .2, W(93) - .2, W(104) - .2
S14, S15, S16, S16b, S17, S18, END = W(118) - .2, W(124) - .2, W(133) - .2, W(145) - .2, W(149) - .2, W(155) - .2, DUR
SH, STILL = W(80) - .25, W(81) + .45
B = .6  # 100 bpm
# Skala D phrygisch-dominant
SK = [62, 63, 66, 67, 69, 70, 72, 74, 75, 78, 79, 81]
MOTIV = [[4, 5, 4, 3, 2, 1, 2], [0, 1, 2, 3, 4, 3, 2], [4, 6, 7, 6, 5, 4, 3], [2, 1, 0, 1, 2, 2, 0]]
RH = [0, 1, 1.5, 2, 3, 3.5, 4]  # in Schlägen, Takt = 4

def lauten_takt(t0, idx, db=-24, okt=0):
    for k, st in enumerate(MOTIV[idx % 4]):
        M(pluck(hz(SK[st] + 12 * okt), .9, .996), t0 + RH[k] * B, db)
def bass_takt(t0, idx, db=-20):
    M(pluck(hz([50, 50, 51, 48][idx % 4]), 2.0, .9985), t0, db)
    M(pluck(hz([57, 57, 58, 55][idx % 4]), 1.2, .997), t0 + 2 * B, db - 4)
def trommel_takt(t0, db=-20, dicht=False):
    doum(t0, db); tek(t0 + B, db - 6); tek(t0 + 1.5 * B, db - 9); doum(t0 + 2 * B, db - 2); tek(t0 + 3 * B, db - 6)
    if dicht: tek(t0 + 2.5 * B, db - 8); tek(t0 + 3.5 * B, db - 8); doum(t0 + 3.5 * B, db - 5)

def abschnitt(a, b, db_l=-25, db_b=-21, db_t=-21, dicht=False, laute=True, start=0):
    t, i = a, start
    while t < b - .3:
        if laute: lauten_takt(t, i, db_l)
        bass_takt(t, i, db_b); trommel_takt(t, db_t, dicht)
        t += 4 * B; i += 1

# ---------------- MUSIK
# Hook: Drone + Schläge
d = S2; M(lp(saw(hz(38), d) + saw(hz(45) * 1.003, d), 400) * env(int(d * SR), .4, .3), 0, -30)
HK = W(5) - .1
for t0 in (0, HK, 2.9): doum(t0, -16)
doum(HK + .02, -14); M(pluck(hz(74), 1.5), HK, -20); M(pluck(hz(75), 1.5), HK + .15, -22)
# Seereise, Entern, Lösegeld (Kinnlade: kurzer Stopp)
abschnitt(S2, S3, -24, -21, -23)
abschnitt(S3, S4, -24, -20, -18, dicht=True, start=2)
abschnitt(S4, W(50) + .45, -25, -21, -22, start=0)
abschnitt(W(50) + 1.0, S10, -25, -21, -22, start=1)
# Party: schneller, Klatschen
t = S10
while t < SH:
    doum(t, -16); tek(t + .15, -21); tek(t + .3, -19); tek(t + .45, -22)
    M(pluck(hz(SK[rng.integers(3, 9)]), .5), t, -24); t += .6
for k in range(14): clap(S10 + k * .3 + rng.uniform(0, .04), -24)
lachen(S10 + .2, -30, 6, 480); lachen(S10 + .9, -31, 5, 600)
# Gedichte: sanfte Laute allein
t, i = S11 + .2, 0
while t < S13 - .5:
    lauten_takt(t, i, -27, okt=0); M(pluck(hz(50), 2.4, .9985), t, -25); t += 4 * B; i += 1
# Versprechen: unheilvoller Drone, langsame Doums
d = W(115) - .1 - S13; M(lp(saw(hz(38), d) + saw(hz(39) * 1.002, d), 350) * env(int(d * SR), .5, .1), S13, -27)
for t0 in np.arange(S13, W(115) - .3, 2 * B): doum(t0, -20)
# Lachen der Piraten: verspielt
abschnitt(S14, S16, -24, -21, -22, start=2)
# Flotte: Kriegstrommeln + Horn
t = S16
while t < S17 - .2:
    doum(t, -14); doum(t + B, -18); tek(t + 1.5 * B, -19); doum(t + 2 * B, -14); doum(t + 2.5 * B, -19); tek(t + 3 * B, -18); doum(t + 3.5 * B, -17); t += 4 * B
horn(S16 + .05, 50, 1.4, -21); horn(S16 + 1.5, 57, .7, -21); horn(S16 + 2.3, 55, 1.8, -21)
horn(S16 + 4.8, 50, 1.0, -22); horn(S16 + 5.9, 57, 1.6, -21)
for k in range(16): M(pluck(hz(SK[[0, 4, 3, 4, 2, 4, 1, 0][k % 8]]), .4), S16 + 2.4 + k * B / 2, -26)
# Dämmerung + Schluss
d = S18 - S17; M(lp(saw(hz(38), d + 2.5) + saw(hz(45) * 1.002, d + 2.5), 380) * env(int((d + 2.5) * SR), .3, 1.5), S17, -27)
for k, m in enumerate((62, 66, 69, 74)): M(pluck(hz(m), 2.5, .9988), W(161) + k * .06, -22)
M(pluck(hz(38), 2.5, .999), W(161), -18); doum(W(161), -13)

# ---------------- ATMOSPHÄRE
def wellen(a, b, db):
    d = b - a; x = lp(noise(d), 600) * (1 + .6 * tone(.17, d) + .3 * tone(.41, d)) + .25 * bp(noise(d), 2000, 6000) * (.5 + .5 * tone(.23, d))
    add(x * env(int(d * SR), .3, .3), a, db)
wellen(0, S8, -31); wellen(S8, S10, -36); wellen(S11, S13 + 3, -38); wellen(S14, END, -33)
for t0 in (2.2, 5.6, 7.4, 21.5, 23.6, 27.6, 33.5, 47.0, 50.2):
    for k in range(3):
        d = .18; f = np.linspace(2400, 1700, int(d * SR)) * (1 + .03 * tone(30, d)); add(tone(f, d) * env(int(d * SR), .02, .08), t0 + k * .25, -38)
# Grillen nach SHHH
t = STILL - .3
while t < S11 + .3:
    d = .05
    for j in range(3): add(tone(4600, d) * env(int(d * SR), .005, .02), t + j * .07, -36)
    t += .55

# ---------------- GERÄUSCHE
whoosh(0, 1.2, -22, 200, 2500, False)
clang(W(5) - .1, -24); pop(W(5) - .1, -14, 500, 1300)
whoosh(S2 - .25, .3, -21, 500, 5000); pop(W(13), -15, 600, 1300)
add(lp(noise(S3 - S2), 900) * (.6 + .4 * tone(.8, S3 - S2)), S2, -40)  # Bugwelle
# Piraten preschen heran
whoosh(S3 - .25, .3, -20, 400, 5000)
for k in range(5): add(bp(noise(.25), 300, 1500) * dec(.25, 10), S3 + .1 + k * .26, -27)  # Ruder
lachen(S3 + .2, -27, 4, 330, .2)  # Kriegsgeschrei
add(bp(noise(1.3), 400, 2500) * (1 + .5 * tone(7, 1.3)) * env(int(1.3 * SR), .05, .3), S3, -30)
MITTE = S3 + 1.35; whoosh(MITTE - .2, .25, -18, 400, 5000)
for i in range(3): thud(MITTE + i * .18 + .5, -17, 130)
clang(MITTE + .75, -24)
# 20 Talente
whoosh(S4 - .2, .25, -22, 500, 5000); pop(W(30), -14, 600, 1300)
for k in range(9): clink(W(31) + k * .06 + rng.uniform(0, .04), -26, rng.uniform(3000, 4600))
# Caesar lacht
whoosh(S5 - .2, .25, -22, 500, 5000); pop(W(40), -16, 700, 1300); pop(W(40) + .25, -16, 800, 1500)
# Twenty? / who I am / fifty
whoosh(S6 - .2, .25, -22, 500, 5000)
for i, f in enumerate((1568, 2093, 2637)): pling(W(46) + i * .05, f, -24)
pop(W(50), -12, 500, 1200)
for k in range(9): clink(W(50) + .05 + k * .05 + rng.uniform(0, .03), -25, rng.uniform(3000, 4800))
# Kinnlade: Pfeife nach unten + Boing
d = .55; add(tone(np.linspace(1600, 500, int(d * SR)), d) * env(int(d * SR), .02, .1), W(50) + .45, -24); boing(W(50) + .75, -20)
# Begleiter rudern los
whoosh(S7 - .2, .3, -22, 400, 4000)
for k in range(int((S8 - S7) / .9)): add(bp(noise(.35), 250, 1200) * dec(.35, 8), S7 + .3 + k * .9, -30)
# 38 Tage: Ticks
whoosh(S8 - .2, .35, -20, 300, 4000)
for k in range(38): add(bp(noise(.02), 1500, 5000) * dec(.02, 120), S8 + .15 + (S9 - S8 - .3) * k / 37, -28)
pling(S9 - .25, 1047, -22)
# Thron
whoosh(S9 - .2, .25, -22, 500, 5000)
for k in range(6): whoosh(S9 + .4 + k * .45, .2, -36, 600, 2500)  # Palmwedel
# Party → Plattenkratzer → SHHH
whoosh(S10 - .2, .25, -22, 500, 5000)
d = .35; add(bp(noise(d), 800, 4000) * np.linspace(1, 0, int(d * SR)) + .4 * saw(np.linspace(900, 120, int(d * SR)), d) * dec(d, 4), SH, -18)
d = .65; add(hp(noise(d), 2500) * env(int(d * SR), .05, .25), W(81) - .05, -17)
pop(STILL + .2, -20, 400, 700)
# Gedichte
whoosh(S11 - .2, .3, -24, 300, 3000)
for k in range(3): d = .9; add(lp(noise(d), 400) * np.sin(np.linspace(0, np.pi, int(d * SR))), S11 + .5 + k * 1.3, -34)  # Schnarchen
# nicht geklatscht
whoosh(S12 - .2, .25, -22, 500, 5000)
for k in range(6): clap(S12 + .3 + k * .5 + rng.uniform(0, .05), -27)
pop(W(97), -20, 400, 700)
whoosh(W(99) - .35, .25, -20, 500, 5000)
thud(W(103), -13, 90); add(lp(noise(.3), 1200) * dec(.3, 10), W(103), -18); pop(W(103), -14, 400, 900)
for k in range(int((S13 - (W(103) + .55)) / .05)): clap(W(103) + .55 + k * .05 + rng.uniform(0, .02), -25)  # hektisch
# Versprechen
whoosh(S13 - .2, .3, -23, 300, 3000)
boom(W(115) - .1, -11); whoosh(W(115) - .6, .55, -20, 150, 1500)
# Lachen
whoosh(S14 - .2, .25, -22, 500, 5000)
for k in range(4): lachen(S14 + .1 + k * .55, -24 - k, 6, 440 + k * 70, .13)
# Lösegeld, Truhe
whoosh(S15 - .2, .25, -22, 500, 5000)
d = .7; add(bp(noise(d), 300, 1400) * (1 + tone(19, d)) * dec(d, 3), S15 + .3, -26)  # Deckel knarrt
for k in range(12): clink(S15 + .6 + k * .07, -27, rng.uniform(3200, 5000))
for i, f in enumerate((1319, 1568, 2093)): pling(S15 + .7 + i * .08, f, -24)
# Flotte
whoosh(S16 - .3, .4, -18, 200, 4000)
for k in range(int((S16b - S16) / .8)): add(bp(noise(.4), 250, 1200) * dec(.4, 7), S16 + .2 + k * .8, -28)
add(lp(noise(S16b - S16), 900) * env(int((S16b - S16) * SR), .2, .3), S16, -32)
# Gefangennahme
whoosh(S16b - .2, .25, -20, 500, 5000); pop(S16b + .4, -14, 500, 1200)
for k in range(8): thud(S16b + .2 + k * .28, -25, 100)  # Marsch
clang(S16b + .3, -27)
# Dämmerung
whoosh(S17 - .3, .5, -22, 150, 2000); boom(S17, -15, 3.0)
# Schluss
whoosh(S18 - .25, .3, -23, 300, 3000)
for i, f in enumerate((1568, 2093)): pling(W(161) + .02 + i * .05, f, -26)

# ---------------- Mischung
v, vsr = sf.read(sys.argv[1]); v = v.mean(1) if v.ndim > 1 else v
v = v / (np.sqrt(np.mean(v[np.abs(v) > 1e-3] ** 2)) + 1e-9) * .12
vv = np.zeros(len(mix)); i0 = int(OFF * SR); n = min(len(v), len(mix) - i0); vv[i0:i0 + n] = v[:n]
k = int(.15 * SR); venv = np.convolve(np.abs(vv), np.ones(k) / k, mode='same')
venv = np.clip(venv / (np.percentile(venv[venv > 1e-4], 60) + 1e-9), 0, 1); venv = np.convolve(venv, np.ones(k) / k, mode='same')
mus *= env(len(mus), .05, .6)
out = (mix + mus) * (1 - .45 * venv) + vv
out = np.tanh(out * 1.2) / 1.2
sf.write(sys.argv[2], np.stack([out, out], 1).astype('float32'), SR); print('ok', len(out) / SR, 'peak', np.abs(out).max())
