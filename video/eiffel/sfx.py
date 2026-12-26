"""Ton für 'Der Mann, der den Eiffelturm zweimal verkaufte' (alles synthetisch) + Mischung mit der Stimme.  python sfx.py stimme.wav mix.wav"""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR = 44100; DUR = 84.9; OFF = .15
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
CUTS = [9, 23, 25, 36, 41, 51, 61, 80, 85, 93, 100, 105, 124, 140, 148, 163, 174, 189, 200]
S = {i + 2: W(w) - .2 for i, w in enumerate(CUTS)}
S[2] = WJ[8][2] + OFF + .35
END = DUR
def accordion(m, d, db, t0, vib=5.5):
    n = int(d * SR); f = hz(m) * (1 + .004 * np.sin(2 * np.pi * vib * np.arange(n) / SR))
    x = saw(f, d) + .7 * saw(f * 1.006, d) + .4 * np.sign(tone(f * .5, d))
    x = lp(x, 2200) * (1 + .18 * np.sin(2 * np.pi * vib * np.arange(n) / SR)) * env(n, .03, .08)
    M(x * .25, t0, db)
B = .40                                    # Walzer: Viertel
AM = [57, 59, 60, 62, 64, 65, 67, 69, 71, 72, 74, 76]   # a-moll (harm.)
AM[6] = 68
MEL = [[7, 6, 7, 4, -1, 4, 2], [5, 4, 5, 2, -1, 2, 0], [4, 3, 4, 7, 6, 4, 3], [2, 1, 2, 0, -1, 0, -1]]
DUR_ = [1, .5, .5, 1, 1, 1, 3]
AKK = [[45, 52, 57, 60], [50, 53, 57, 62], [52, 56, 59, 64], [45, 52, 57, 60]]
def walzer(a, b, db_m=-22, db_b=-20, melodie=True, start=0, tempo=1.0):
    t, i = a, start; bb = B / tempo
    while t < b - .3:
        ak = AKK[i % 4]
        for takt in range(2):
            t2 = t + takt * 3 * bb
            if t2 > b - .2: break
            M(pluck(hz(ak[0] - 12 * (takt % 2 == 0)), .8, .997), t2, db_b)
            for k in (1, 2): accordion(ak[2] if k == 1 else ak[3], bb * .7, db_b - 7, t2 + k * bb)
        if melodie:
            tt = t
            for st, dd in zip(MEL[i % 4], DUR_):
                if st >= 0 and tt < b - .2: accordion(AM[st] + 12, dd * bb * .95, db_m, tt)
                tt += dd * bb
        t += 6 * bb; i += 1
def pizz(t0, m, db=-20): M(pluck(hz(m), .35, .99), t0, db)
def schleich(a, b, db=-19, start=0):     # Schleich-Pizzicato (Gauner-Motiv)
    seq = [57, 0, 60, 0, 64, 63, 62, 0, 57, 0, 60, 0, 59, 0, 0, 0]
    t = a; k = start
    while t < b - .1:
        m = seq[k % 16]
        if m: pizz(t, m, db); 
        if k % 4 == 0: M(pluck(hz(45), .5, .995), t, db - 1)
        t += .2; k += 1
def drone(a, b, db, m1=33, m2=40, f=380):
    d = b - a; M(lp(saw(hz(m1), d) + saw(hz(m2) * 1.003, d), f) * env(int(d * SR), .4, .4), a, db)
def snare(t0, db): d = .15; M(bp(noise(d), 1200, 6000) * dec(d, 30), t0, db)
def kick(t0, db): d = .3; M(tone(np.linspace(120, 45, int(d * SR)), d) * dec(d, 12), t0, db)

# ---------------- MUSIK
schleich(0, S[2] + .1, -20)
kick(W(4), -12); kick(W(8), -13)
walzer(S[2], S[4], -24, -22, start=0)
drone(S[4], S[5], -27, 33, 34, 500)                     # rostiger Turm
for t0 in np.arange(S[4] + .2, S[5] - .2, 1.2): kick(t0, -20)
schleich(S[5], S[6], -21, 4)
walzer(S[6], S[8], -23, -21, start=1, tempo=1.1)         # Fälschen, Hotel
walzer(S[8], S[9], -27, -24, melodie=False, start=2)     # Salon (leise, Geheimnis)
drone(S[8], S[9], -33, 45, 52, 600)
drone(S[9], S[10], -25, 33, 40, 700)                     # 7000 Tonnen
for k in range(3): kick(W(80) + k * .45, -14 + k)
schleich(S[10], W(89) - .05, -22)
riot = W(89) - .05
for t0 in np.arange(riot, S[11], .2): snare(t0, -19 + 4 * ((t0 - riot) // .2 % 2 == 0)); 
for t0 in np.arange(riot, S[11], .4): kick(t0, -13)
drone(riot, S[11], -24, 33, 34, 900)
walzer(S[11], S[13], -24, -22, start=0)
schleich(S[13], S[14], -21, 0)
walzer(S[14], S[16], -23, -21, start=2)
for k, m in enumerate((69, 72, 76, 81)): M(pluck(hz(m), 1.2), W(128) + k * .06, -20)
walzer(S[16], S[17], -22, -20, start=0, tempo=1.15)      # Zug nach Wien
walzer(S[17], S[18], -28, -24, melodie=True, start=3, tempo=.8)   # peinlich
schleich(S[18], S[19], -20, 0)
chase = S[19]
for t0 in np.arange(chase, S[20], .15): snare(t0, -24 + 3 * (int((t0 - chase) / .15) % 2 == 0))
for t0 in np.arange(chase, S[20], .3): kick(t0, -16)
schleich(chase, S[20], -21, 8)
t, i = S[20] + .2, 0
walzer(S[20] + .2, END - 2.5, -24, -22, start=0, tempo=.85)
for k, m in enumerate((57, 60, 64, 69)): accordion(m, 2.4, -22, W(216) + k * .05)
M(pluck(hz(33), 2.6, .999), W(216), -16); kick(W(216), -12)

# ---------------- ATMOSPHÄRE
def strasse(a, b, db):
    d = b - a; x = lp(noise(d), 700) * (1 + .3 * tone(.11, d)); add(x * env(int(d * SR), .2, .2), a, db)
    t = a
    while t < b - .3:
        for j in range(rng.integers(2, 4)): dd = .07; f = np.linspace(rng.uniform(3000, 4200), rng.uniform(2200, 3000), int(dd * SR)); add(tone(f, dd) * env(int(dd * SR), .01, .03), t + j * .1, db + 2)
        t += rng.uniform(1.2, 2.6)
def salonton(a, b, db):
    d = b - a; add(lp(noise(d), 300) * env(int(d * SR), .2, .2), a, db)
    for t0 in np.arange(a + .1, b - .05, 1.0): dd = .03; add(bp(noise(dd), 2000, 5000) * dec(dd, 120), t0, db + 8)  # Uhr
for k in (2, 3, 5): strasse(S[k], S[k + 1], -36)
strasse(0, S[2], -38); strasse(S[4], S[5], -38)
for k in (6, 8, 10, 11, 13, 14, 15, 18): salonton(S[k], S[k + 1], -40)
strasse(S[7], S[8], -36); strasse(S[12], S[13], -36); strasse(S[17], S[18], -36); strasse(S[19], S[20], -36)
# Menge bei "riot"
d = S[11] - riot; add(bp(noise(d), 300, 1800) * (1 + .5 * tone(3.1, d)) * env(int(d * SR), .1, .2), riot, -22)
for k in range(6): dd = .4; add(saw(np.linspace(rng.uniform(250, 380), rng.uniform(180, 260), int(dd * SR)), dd) * env(int(dd * SR), .03, .15) * .3, riot + .1 + k * .22, -26)
# Bahnhof: Dampf, Zischen
d = S[17] - S[16]; add(hp(noise(d), 2500) * (.4 + .6 * np.abs(tone(1.1 + np.linspace(0, 2.5, int(d * SR)), d))) * env(int(d * SR), .2, .3), S[16], -30)
for t0 in np.arange(W(156), S[17], .5): dd = .2; add(bp(noise(dd), 400, 2000) * dec(dd, 12), t0 - (t0 - W(156)) * .2, -24)

# ---------------- GERÄUSCHE
def stempel(t0, db=-12): thud(t0, db, 160); add(bp(noise(.05), 800, 3000) * dec(.05, 60), t0, db - 6)
def muenzklang(t0, n=6, db=-22):
    for k in range(n): clink(t0 + k * .09 + rng.uniform(0, .04), db - rng.uniform(0, 5), rng.uniform(3200, 4600))
def ding(t0, db=-16): pling(t0, 1760, db); pling(t0 + .08, 2637, db - 3)
def pfeife(t0, d=.9, db=-16): n = int(d * SR); f = 2800 * (1 + .05 * np.sign(tone(28, d))); add((tone(f, d) + .3 * bp(noise(d), 2400, 3400)) * env(n, .02, .1), t0, db)
def zugpfiff(t0, d=1.2, db=-20): n = int(d * SR); add(sum(tone(f, d) for f in (520, 660, 780)) * env(n, .08, .3) / 3, t0, db)
whoosh(0, .9, -24, 200, 2500, False)
stempel(W(4)); pop(W(8), -14, 500, 1200); pop(W(8) + .12, -15, 700, 1500)
for k in range(2, 21):
    if k in S: whoosh(S[k] - .2, .35, -23, 300, 4000)
pop(S[2] + .12, -16, 500, 1100); pop(W(10) - .3, -16, 600, 1300); stempel(W(11), -16); pop(W(13), -15, 500, 1200)
add(bp(noise(.3), 1500, 5000) * env(int(.3 * SR), .02, .1), S[3] + .05, -22)       # Zeitung raschelt
stempel(W(29), -15); muenzklang(W(35)); pop(W(35), -15)
ding(W(40) - .15)
for h in (W(42), W(43) + .1, W(44)): stempel(h, -14)
pop(W(49), -16); pop(W(50), -15)
pop(W(53), -15); pop(W(59), -16)
pop(W(66), -17, 900, 600); d = .8; add(hp(noise(d), 3000) * env(int(d * SR), .1, .4), W(66), -28)   # "Shhh"
stempel(W(71), -14); stempel(W(78) + .1, -14)
for k in range(12): clink(W(80) + k * .1, -28, 1800 + k * 60)
pop(W(84), -16)
pop(W(85), -16); stempel(W(92), -11)
pop(W(95), -15); pop(W(99), -14, 300, 900)
pop(W(102), -15, 800, 1400); pop(W(104), -16)
pop(W(113), -16); muenzklang(W(121), 4, -24); stempel(W(123), -14)
ding(W(128) - .1); pop(W(130), -16); pop(W(133) + .25, -15, 600, 1500)
muenzklang(W(141) + .1, 8, -21); pop(W(143), -16); pop(W(145), -15)
zugpfiff(W(154) - .3); pop(W(156), -15); muenzklang(W(159) + .2, 5, -24)
pop(W(167), -16, 400, 800); stempel(W(170), -15)
pop(W(175), -16); stempel(W(188), -13)
pfeife(W(196), 1.0, -15); pfeife(S[20] - 1.2, .6, -19)
pop(W(199), -14)
for t0 in np.arange(W(197) - .1, S[20], .19): dd = .06; add(lp(noise(dd), 900) * dec(dd, 50), t0, -26)   # Schritte
pop(W(204), -17); pop(W(215), -14, 300, 900); clink(W(215) + .05, -18, 2500)

# ---------------- Mischung
v, vsr = sf.read(sys.argv[1]); v = v.mean(1) if v.ndim > 1 else v
v = v / (np.sqrt(np.mean(v[np.abs(v) > 1e-3] ** 2)) + 1e-9) * .12
vv = np.zeros(len(mix)); i0 = int(OFF * SR); n = min(len(v), len(mix) - i0); vv[i0:i0 + n] = v[:n]
k = int(.15 * SR); venv = np.convolve(np.abs(vv), np.ones(k) / k, mode='same')
venv = np.clip(venv / (np.percentile(venv[venv > 1e-4], 60) + 1e-9), 0, 1); venv = np.convolve(venv, np.ones(k) / k, mode='same')
mus *= env(len(mus), .05, .8)
out = (mix + mus) * (1 - .45 * venv) + vv
out = np.tanh(out * 1.2) / 1.2
sf.write(sys.argv[2], np.stack([out, out], 1).astype('float32'), SR); print('ok', len(out) / SR, 'peak', np.abs(out).max())
