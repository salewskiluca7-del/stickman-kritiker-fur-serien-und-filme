"""Ton für 'Der König, der jeden Tag Gift trank' (alles synthetisch) + Mischung mit der Stimme.  python sfx.py stimme.wav mix.wav"""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR = 44100; DUR = 73.2; OFF = .15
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
def whoosh(t0, d, db, lo=300, hi=3000, auf=True):
    n = int(d * SR); e = np.linspace(0, 1, n) ** 2 if auf else np.linspace(1, 0, n) ** 2
    add(bp(noise(d), lo, hi) * e * env(n, .01, .05), t0, db)
def pop(t0, db=-16, f0=500, f1=1100): add(tone(np.linspace(f0, f1, int(.08 * SR)), .08) * dec(.08, 40), t0, db)
def pling(t0, f, db=-20): add((tone(f, .6) + .4 * tone(f * 2, .6) + .15 * tone(f * 3, .6)) * dec(.6, 8), t0, db)
def thud(t0, db, f0=120): d = .3; add(tone(np.linspace(f0, 50, int(d * SR)), d) * dec(d, 14) + lp(noise(d), 500) * dec(d, 25) * .5, t0, db)
def clink(t0, db, f=2600): d = .4; add(sum(tone(f * k, d) * dec(d, 12 + 6 * k) / k for k in (1, 2.76, 5.4)), t0, db)
def boom(t0, db, d=2.5): add(tone(np.linspace(70, 38, int(d * SR)), d) * dec(d, 1.8) + lp(noise(d), 180) * dec(d, 3) * .8, t0, db)
def doum(t0, db): d = .5; M(tone(np.linspace(110, 55, int(d * SR)), d) * dec(d, 9) + lp(noise(d), 300) * dec(d, 30) * .4, t0, db)
def tek(t0, db): d = .08; M(bp(noise(d), 1800, 6000) * dec(d, 55), t0, db)
def schluck(t0, db=-16):
    for k in range(2):
        d = .16; f = np.linspace(260, 120, int(d * SR)); add(tone(f, d) * env(int(d * SR), .01, .06) + lp(noise(d), 400) * dec(d, 20) * .5, t0 + k * .22, db - k * 3)
def blub(t0, db=-26):
    d = rng.uniform(.05, .09); f = np.linspace(rng.uniform(250, 400), rng.uniform(700, 1100), int(d * SR)); add(tone(f, d) * np.sin(np.linspace(0, np.pi, int(d * SR))), t0, db)
def blubbern(a, b, db=-28, rate=7):
    t = a
    while t < b: blub(t, db + rng.uniform(-4, 2)); t += rng.exponential(1 / rate)
def tropf(t0, db=-16): d = .25; add(tone(np.linspace(900, 2200, int(d * SR)), d) * dec(d, 22), t0, db)
def wackel(t0, db=-18, d=.7): add(tone(300 + 120 * np.sin(np.linspace(0, 60, int(d * SR))), d) * env(int(d * SR), .02, .2) * .6 + bp(noise(d), 500, 1500) * env(int(d * SR), .02, .2) * .3, t0, db)
def shimmer(t0, db=-20, d=1.6):
    for k, m in enumerate((86, 90, 93, 98, 102)): add(tone(hz(m), d) * dec(d, 3) * env(int(d * SR), .01 + k * .04, .2), t0 + k * .05, db - k)
def shing(t0, db): d = 1.0; add(sum(tone(np.linspace(f, f * 1.02, int(d * SR)), d) * dec(d, 4 + i) for i, f in enumerate((2200, 3300, 4700))) * .5 + hp(noise(d), 4000) * dec(d, 12) * np.linspace(1, 0, int(d * SR)), t0, db)
def drone(a, b, db, m1=38, m2=45, f=380):
    d = b - a; M(lp(saw(hz(m1), d) + saw(hz(m2) * 1.003, d), f) * env(int(d * SR), .4, .4), a, db)

# ---------------- Zeiten (wie szene.html)
S2, S3, S4, S5, S6, S7, S8, S9 = (W(i) - .2 for i in (11, 26, 34, 48, 57, 67, 81, 88))
S10, S11, S12, S13, S14, S15, S16, S17 = (W(i) - .2 for i in (99, 107, 112, 119, 131, 137, 141, 156))
END = DUR
B = .58
SK = [62, 63, 66, 67, 69, 70, 72, 74, 75, 78, 79, 81]   # D phrygisch-dominant
MOTIV = [[0, 2, 3, 4, 3, 2, 1], [4, 5, 4, 3, 2, 3, 2], [7, 6, 5, 4, 5, 4, 3], [2, 3, 2, 1, 0, 1, 0]]
RH = [0, 1, 1.5, 2, 3, 3.5, 4]
def lauten_takt(t0, idx, db=-24, okt=0):
    for k, st in enumerate(MOTIV[idx % 4]): M(pluck(hz(SK[st] + 12 * okt), .9, .996), t0 + RH[k] * B, db)
def bass_takt(t0, idx, db=-20):
    M(pluck(hz([50, 51, 50, 48][idx % 4]), 2.0, .9985), t0, db); M(pluck(hz([57, 58, 57, 55][idx % 4]), 1.2, .997), t0 + 2 * B, db - 4)
def trommel_takt(t0, db=-20, dicht=False):
    doum(t0, db); tek(t0 + B, db - 6); tek(t0 + 1.5 * B, db - 9); doum(t0 + 2 * B, db - 2); tek(t0 + 3 * B, db - 6)
    if dicht: tek(t0 + 2.5 * B, db - 8); tek(t0 + 3.5 * B, db - 8); doum(t0 + 3.5 * B, db - 5)
def abschnitt(a, b, db_l=-25, db_b=-21, db_t=-21, dicht=False, laute=True, start=0, trommel=True):
    t, i = a, start
    while t < b - .3:
        if laute: lauten_takt(t, i, db_l)
        bass_takt(t, i, db_b)
        if trommel: trommel_takt(t, db_t, dicht)
        t += 4 * B; i += 1

# ---------------- MUSIK
# Hook: dunkler Drone, Schlag beim Schluck, schiefer Akkord beim Grünwerden
drone(0, S2 + .3, -29, 38, 39)
doum(0, -16); doum(W(7), -15); doum(W(10), -15)
for k, m in enumerate((62, 63, 69)): M(pluck(hz(m), 1.6), W(8) + k * .07, -22)
# Pontus: majestätisch
abschnitt(S2, S3, -23, -20, -21, start=0)
for t0 in (W(16), W(21)): doum(t0, -14)
# Bankett: nervös, leiser
abschnitt(S3, S4, -26, -22, -24, start=1, laute=True)
# Rückblende: gedämpfte Laute allein (wird unten tiefpassgefiltert)
rueck = np.zeros_like(mus)
t, i = S4, 2
while t < S5 - .2:
    for k, st in enumerate(MOTIV[i % 4]): add(pluck(hz(SK[st]), 1.2, .997), t + RH[k] * B * 1.25, -25, rueck)
    add(pluck(hz(50), 2.6, .9988), t, -23, rueck); t += 5 * B; i += 1
d = S5 - S4; add(lp(saw(hz(38), d) + saw(hz(44.9), d), 300) * env(int(d * SR), .3, .3), S4, -30, rueck)
i0, i1 = int(S4 * SR), int(S5 * SR); mus[i0:i1] += lp(rueck[i0:i1], 900)
# Idee + Montage: Uhrwerk-Rhythmus
drone(S5, S6, -32, 50, 57, 500)
M(pluck(hz(74), 1.2), W(51) - .05, -20); M(pluck(hz(78), 1.2), W(51) + .1, -21); M(pluck(hz(81), 1.6), W(51) + .25, -20)
abschnitt(S6, S8, -25, -21, -22, dicht=True, start=0)
# Labor: Drone + Laute
drone(S8, S10, -31, 38, 45, 450)
abschnitt(S8, S9, -27, -22, -26, start=1)
abschnitt(S9, W(98) + .55, -24, -20, -19, dicht=True, start=2)
# Schreiber + Immun: hell
abschnitt(S10, S12, -24, -21, -22, start=0)
# Römer: Kriegstrommeln
t = S12
while t < S13 - .2:
    doum(t, -15); doum(t + B, -19); tek(t + 1.5 * B, -20); doum(t + 2 * B, -15); doum(t + 2.5 * B, -20); tek(t + 3 * B, -19); doum(t + 3.5 * B, -18); t += 4 * B
drone(S12, S13 + .5, -27, 38, 39)
# Turmzimmer: traurige Laute, leiser Drone
drone(S13, S15, -30, 38, 45, 300)
t, i = S13 + .1, 3
while t < S14 + .5:
    for k, st in enumerate(MOTIV[i % 4]): M(pluck(hz(SK[st] - 12), 1.4, .997), t + RH[k] * B * 1.3, -26)
    t += 5.2 * B; i += 1
# nach "nothing happened": Stille + Grillen (s.u.), dann Immun-Akkord
for k, m in enumerate((62, 66, 69, 74)): M(pluck(hz(m), 2.0), W(140) + k * .05, -22)
# Leibwächter: Spannung
drone(S16, W(155) + .25, -26, 38, 39, 600)
for t0 in np.arange(S16 + .3, W(155) - .2, 2 * B): doum(t0, -19)
# Schluss: ruhiges Motiv, Endakkord
t, i = S17 + .3, 0
while t < END - 2.2:
    lauten_takt(t, i, -25); M(pluck(hz(50), 2.4, .9988), t, -23); t += 4 * B; i += 1
for k, m in enumerate((62, 66, 69, 74)): M(pluck(hz(m), 2.6, .9988), W(170) + k * .06, -21)
M(pluck(hz(38), 2.6, .999), W(170), -17); doum(W(170), -13)

# ---------------- ATMOSPHÄRE
def raum(a, b, db, hell=True):
    d = b - a; x = lp(noise(d), 300 if not hell else 500) * (1 + .3 * tone(.13, d)); add(x * env(int(d * SR), .2, .2), a, db)
def wellen(a, b, db):
    d = b - a; x = lp(noise(d), 600) * (1 + .6 * tone(.17, d) + .3 * tone(.41, d)) + .25 * bp(noise(d), 2000, 6000) * (.5 + .5 * tone(.23, d))
    add(x * env(int(d * SR), .3, .3), a, db)
def knistern(a, b, db=-30, rate=9):
    t = a
    while t < b: d = .01; add(hp(noise(d), 2000) * dec(d, 300), t, db + rng.uniform(-6, 2)); t += rng.exponential(1 / rate)
def grillen(a, b, db=-34):
    t = a
    while t < b:
        for j in range(3): d = .05; add(tone(4600, d) * env(int(d * SR), .005, .02), t + j * .07, db)
        t += .55
raum(0, S2, -38); knistern(0, S2, -33, 6)
wellen(S2, S3, -28)
for t0 in (S2 + .8, S2 + 2.9):
    for k in range(3): d = .18; f = np.linspace(2400, 1700, int(d * SR)) * (1 + .03 * tone(30, d)); add(tone(f, d) * env(int(d * SR), .02, .08), t0 + k * .25, -36)
raum(S3, S5, -38); knistern(S3, S5, -34, 5)
raum(S5, S8, -40, False); knistern(S5, S6, -34, 4)
blubbern(S8, S10, -31, 5); knistern(S8, S10, -32, 7)
raum(S10, S12, -38)
wellen(S12, S13, -36); knistern(S12, S13, -26, 12); grillen(S12, S13, -38)
knistern(S13, S17, -34, 4); grillen(S13, S17, -38)
grillen(W(136) + .1, W(140) - .2, -30)
raum(S17, END, -40)

# ---------------- GERÄUSCHE
whoosh(0, 1.0, -24, 200, 2500, False)
schluck(W(7), -14); pop(W(7) + .05, -16, 400, 900)
wackel(W(8), -17, 1.2)
d = .5; add(tone(np.linspace(500, 1300, int(d * SR)), d) * env(int(d * SR), .02, .1), W(10) - .05, -22)  # "ding" beim Lächeln
# Außen
whoosh(S2 - .25, .5, -20, 200, 3000)
pop(W(12), -16, 600, 1200); pop(W(16) + .05, -14, 500, 1300)
whoosh(W(21) - .45, .4, -21, 300, 4000); pop(W(21), -14, 600, 1300); pop(W(24), -15, 500, 1100)
# Bankett
whoosh(S3 - .2, .25, -22, 500, 5000)
for k in range(5): clink(S3 + .3 + k * .7 + rng.uniform(0, .2), -30, rng.uniform(2600, 3600))
schluck(W(27) + .15, -21)
d = .5; add(tone(np.linspace(700, 640, int(d * SR)), d) * (1 + .5 * tone(6, d)) * env(int(d * SR), .03, .2), W(31), -26)  # nervöses Summen
pop(W(33) - .05, -14, 300, 800)
# Rückblende
whoosh(S4 - .4, .6, -17, 150, 2000); add(tone(np.linspace(1800, 300, int(.7 * SR)), .7) * env(int(.7 * SR), .05, .3), S4 - .3, -28)
for k in range(4): clink(S4 + .4 + k * .5, -32, rng.uniform(2600, 3600))
clink(W(36) + .2, -26, 2900)
schluck(W(38) - .1, -22)
clink(W(41) + .2, -19, 2300); thud(W(41) + .3, -21, 150); clink(W(41) + .45, -24, 2200)
pop(W(41) + .1, -18, 300, 700)
boom(W(42) - .1, -18, 2.4)
pop(W(47) - .05, -14, 250, 600); pop(W(47), -16, 400, 900)
# Nacht, Idee
whoosh(S5 - .3, .4, -24, 200, 2500)
pling(W(51) - .05, 1568, -18); pling(W(51), 2093, -20); pop(W(55), -15, 500, 1200)
# Montage
Z = (S7 - S6) / 4
for n in range(4):
    c = S6 + n * Z
    whoosh(c - .12, .18, -24, 600, 5000)
    tropf(c + Z * .2, -17); tropf(c + Z * .32, -21)
    schluck(c + Z * .5, -19); wackel(c + Z * .63, -22, .3)
    pop(c + .02, -18, 600 + n * 100, 1200 + n * 150)
# Zeitlupe-Tropfen
SZ = W(72) - .15
whoosh(S7 - .25, .5, -20, 150, 2000)
d = 1.0; add(tone(np.linspace(1400, 500, int(d * SR)), d) * env(int(d * SR), .05, .1) * .4, S7, -28)
add(tone(np.linspace(300, 1400, int(.6 * SR)), .6) * dec(.6, 6), S7 + .9, -13)  # Pling in Zeitlupe
add(lp(noise(1.2), 200) * dec(1.2, 3), S7 + .9, -22)
pop(W(70) - .05, -15, 300, 700); d = .3; add(saw(np.linspace(180, 160, int(d * SR)), d) * dec(d, 8) * .4, W(70) + .2, -20)  # rotes X
# Immunität: drei Schlucke + steigende Töne
Z2 = (S8 - SZ) / 3
for n in range(3):
    schluck(SZ + n * Z2, -20); pling(SZ + n * Z2 + Z2 * .7, [1047, 1319, 1568][n], -21)
# Labor
whoosh(S8 - .2, .3, -22, 400, 4000)
schluck(W(83), -20); wackel(W(84) + .1, -16, .9)
d = .5; add(tone(np.linspace(900, 300, int(d * SR)), d) * (1 + tone(25, d)) * env(int(d * SR), .02, .2), W(84) + .2, -24)  # benommen
for k in range(4): add(bp(noise(.06), 2500, 6000) * dec(.06, 60), W(85) + k * .12, -30)  # Griffel kratzt
whoosh(W(86) - .35, .3, -22, 500, 5000)
for k in range(6): d = .12; add(bp(noise(d), 600, 2000) * dec(d, 30), W(86) + .2 + k * .18, -30)  # gluck gluck
pop(W(87), -17, 600, 1100)
# Super-Gegengift
whoosh(S9 - .2, .25, -22, 500, 5000)
pop(W(93) - .05, -14, 500, 1300)
blubbern(S9, W(98) + .9, -27, 14)
t0z = S9 + .2
starts = [t0z + i * .38 for i in range(8)] + [W(96) + (i - 8) * .09 for i in range(8, 34)]
for st in starts: whoosh(st, .5, -30, 800, 4000); add(lp(noise(.12), 900) * dec(.12, 25), st + .75, -27)  # platsch
pop(W(96), -12, 500, 1200)
G = W(98) + .55
d = 1.8; add(tone(np.linspace(200, 1200, int(d * SR)), d) * np.linspace(0, 1, int(d * SR)) ** 2 * .5, G - 1.8, -24)  # Anstieg
boom(G, -16, 1.8); shimmer(G, -15, 1.8)
pling(W(98) + 1.0, 2637, -20); shimmer(W(98) + .95, -22, 1.2)
# Schreiber
whoosh(S10 - .2, .3, -22, 400, 4000)
for k in range(int((S11 - S10) / .25)): add(bp(noise(.05), 2500, 6000) * dec(.05, 70), S10 + .2 + k * .25 + rng.uniform(0, .05), -33)
d = .5; add(bp(noise(d), 1500, 5000) * env(int(d * SR), .05, .2), W(105) - .25, -24)  # Rolle entrollt
pling(W(106) + .1, 1568, -18); pling(W(106) + .2, 2093, -20)
# Meuchler
whoosh(S11 - .2, .25, -22, 500, 5000)
for k in range(5): d = .08; add(tone(np.linspace(1500, 1100, int(d * SR)), d) * env(int(d * SR), .005, .03), S11 + .15 + k * .14, -28)  # gießen
schluck(W(110) - .2, -18)
d = .45; add(tone(np.linspace(600, 900, int(d * SR)), d) * env(int(d * SR), .01, .1), W(111) + .15, -24)
pop(W(111) + .1, -13, 600, 1400); pling(W(111) + .1, 2093, -20)
# Römer
whoosh(S12 - .35, .5, -19, 150, 2000); boom(S12, -17, 2.2)
for k in range(int((W(117) + .1 - S12) / .29)): thud(S12 + .1 + k * .29, -25, 95)
add(bp(noise(S13 - S12), 300, 1200) * .2, S12, -36)
pop(W(112), -16, 400, 900)
d = 1.2; M(lp(saw(hz(50), d) + .5 * saw(hz(50) * 1.005, d), 1300) * env(int(d * SR), .1, .3), W(115), -21)  # Horn
M(lp(saw(hz(57), .8) + .5 * saw(hz(57) * 1.005, .8), 1300) * env(int(.8 * SR), .1, .3), W(115) + 1.3, -21)
thud(W(117), -18, 80)
# Turm
whoosh(S13 - .3, .45, -24, 150, 2000)
d = .35; add(bp(noise(d), 800, 3000) * env(int(d * SR), .02, .1), W(124), -28)  # Phiole aus dem Gewand
pling(W(130) + .1, 2637, -24)
# Trinken, nichts passiert
whoosh(S14 - .2, .25, -24, 400, 3000)
schluck(W(132) - .1, -15)
d = 1.2; add(tone(np.linspace(150, 140, int(d * SR)), d) * env(int(d * SR), .2, .4) * .5, W(133) + .3, -28)  # Warten
pop(W(136) + .15, -20, 300, 500)
# Immun
whoosh(S15 - .2, .25, -22, 500, 5000)
for k in range(8): d = .05; add(bp(noise(d), 1200, 4000) * dec(d, 60), S15 + .2 + k * .1, -30)  # Schütteln
shimmer(W(140) - .05, -19, 1.4); pop(W(140), -15, 500, 1100)
# Leibwächter
whoosh(S16 - .2, .3, -24, 300, 3000)
d = .3; add(tone(np.linspace(240, 110, int(d * SR)), d) * env(int(d * SR), .01, .1), W(149) + .3, -16)  # Gulp
pop(W(149) + .3, -18, 500, 900)
SZ2 = W(153) - .1
whoosh(SZ2 - .2, .35, -20, 200, 3000)
shing(SZ2 + .15, -16)
d = .9; add(tone(np.linspace(80, 40, int(d * SR)), d) * dec(d, 4), W(155) + .25, -14)  # Schnitt ins Schwarze
# Schluss
whoosh(S17 - .2, .6, -26, 150, 1800, False)
shimmer(W(170), -24, 2.0)

# ---------------- Mischung
v, vsr = sf.read(sys.argv[1]); v = v.mean(1) if v.ndim > 1 else v
v = v / (np.sqrt(np.mean(v[np.abs(v) > 1e-3] ** 2)) + 1e-9) * .12
vv = np.zeros(len(mix)); i0 = int(OFF * SR); n = min(len(v), len(mix) - i0); vv[i0:i0 + n] = v[:n]
k = int(.15 * SR); venv = np.convolve(np.abs(vv), np.ones(k) / k, mode='same')
venv = np.clip(venv / (np.percentile(venv[venv > 1e-4], 60) + 1e-9), 0, 1); venv = np.convolve(venv, np.ones(k) / k, mode='same')
# Musik nach "nothing happened" und nach dem Schnitt ins Schwarze kurz aussetzen
stille = np.ones(len(mus))
for a, b in ((W(135), W(140) - .1), (W(155) + .3, S17 + .1)):
    ia, ib = int(a * SR), int(b * SR); r = int(.15 * SR); stille[ia:ib] = 0; stille[ia - r:ia] = np.linspace(1, 0, r); stille[ib:ib + r] = np.minimum(stille[ib:ib + r], np.linspace(0, 1, r))
mus *= stille * env(len(mus), .05, .8)
out = (mix + mus) * (1 - .45 * venv) + vv
out = np.tanh(out * 1.2) / 1.2
sf.write(sys.argv[2], np.stack([out, out], 1).astype('float32'), SR); print('ok', len(out) / SR, 'peak', np.abs(out).max())
