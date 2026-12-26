"""Ton für Bugorski (synthetisch) + Mischung.  python sfx.py stimme_final.wav mix.wav"""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
from scipy.signal import butter, sosfilt
SR = 44100; DUR = 75.0; OFF = 0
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

WJ = json.load(open('woerter.json')); W = lambda i: WJ[i][1]
CUTS = [17, 19, 30, 43, 55, 68, 81, 94, 99, 107, 117, 121, 133, 139, 145, 151, 158, 164]
S = {i + 2: W(w) - .2 for i, w in enumerate(CUTS)}; S[1] = 0; END = DUR
HOOK2 = W(9) - .15; KUT = W(37) - .25

# ---------------- MUSIK (d-moll, 109 BPM, Achtel .275)
Dm = [38, 34, 36, 33]            # d, b, c, a (Bass)
ARP1 = [62, 65, 69, 74, 69, 65]; ARP2 = [62, 65, 70, 74, 70, 65]
# Hook: dunkler Puls, Riser in den Strahl
pad([50, 53, 57], 0, HOOK2, -30, 900, .3)
bass([38], 0, HOOK2, -24)
for t0 in np.arange(0, HOOK2, .55): kick(t0, -17)
# "…und arbeitet weiter": kurzer, trockener Witz
M(pluck(hz(62), .4), HOOK2 + .05, -18); M(pluck(hz(65), .4), HOOK2 + .2, -19); M(pluck(hz(69), .6), HOOK2 + .35, -18)
# Exposition: treibend
bass(Dm, S[2], S[5], -23)
arp(ARP1, S[3], S[5], -30)
for t0 in np.arange(S[2], S[5], .55): kick(t0, -18); hat(t0 + .275, -30)
pad([50, 57, 62], S[2], S[4], -33, 1400)
pad([46, 53, 58], S[4], S[5], -32, 1400)
# Sicherheit versagt: Spannung, Riser
bass([38, 39], S[5], S[6], -22, .1375)
for t0 in np.arange(S[5], S[6], .275): kick(t0, -19 + 3 * ((t0 - S[5]) > 3))
riser(S[5] + 1.5, S[6], -18)
# Strahl: volle Wucht
bass([38, 34], S[6], S[7], -23, .1375); arp(ARP2, S[6], S[7], -30, .06875, 3500)
for t0 in np.arange(S[6], S[7], .275): kick(t0, -18); hat(t0 + .1375, -29)
pad([50, 53, 57, 62], S[6], S[7], -28, 2500, .1)
# Blitz: Stille + Tinnitus, dann weicher Pad
pad([62, 65, 69], W(76) - .2, S[8], -31, 1100, .6)
# Dosis: tiefer Drone + Herzschlag
pad([38, 45, 50], S[8], S[9], -26, 600, .4)
for t0 in np.arange(S[8] + .3, S[9], .9): herz(t0, -15)
# Arbeitet weiter: verschmitzt
M(pluck(hz(62), .4), S[9] + .1, -19)
for k, m in enumerate((74, 72, 69, 65, 62)): M(pluck(hz(m), .4), W(96) + k * .12, -21)
bass([38], S[9] + .7, S[10], -24)
# Nacht: unheimlich
pad([50, 53, 56, 61], S[10], S[11], -27, 900, .6)
for t0 in np.arange(S[10] + .2, S[11], .9): herz(t0, -18)
# Moskau: ernst
pad([46, 50, 53], S[11], S[12], -25, 1000)
for t0 in np.arange(S[11], S[12], .55): kick(t0, -22)
# Stirbt nicht: Aufhellung nach Dur
pad([50, 54, 57, 62], W(119) - .1, S[13], -26, 2400, .15)
for k, m in enumerate((62, 66, 69, 74)): M(pluck(hz(m), 1.4), W(120) + k * .07, -19)
# Folgen: ruhig, warm
pad([46, 53, 58, 62], S[13], S[14], -27, 1200); pad([48, 55, 60, 64], S[14], S[15], -26, 1500)
arp([62, 65, 69, 72], S[14], S[16], -28, .275, 2000)
bass([34, 36], S[15], S[17], -24)
pad([50, 54, 57, 62], S[15], S[17], -27, 1800)
arp([62, 66, 69, 74], S[16], S[17], -29, .1375)
for t0 in np.arange(S[16], S[17], .55): kick(t0, -21); hat(t0 + .275, -32)
# Geheim: zurückgenommen
pad([38, 45, 50, 53], S[17], S[18], -28, 700); for_t = None
for t0 in np.arange(S[17] + .2, S[18], 1.1): M(pluck(hz(38), .8, .995), t0, -21)
# Jahrzehnte + Finale: groß, d-moll → D-Dur
bass([34, 36, 38], S[18], END - 1, -23)
arp(ARP1, S[18], S[19], -28)
for t0 in np.arange(S[18], END - 2.4, .55): kick(t0, -17); hat(t0 + .275, -29)
pad([46, 53, 58, 62], S[18], S[19], -27, 2000)
pad([50, 57, 62, 65], S[19], W(172), -26, 2500)
arp(ARP2, S[19], W(172), -26, .1375, 3200)
pad([50, 54, 57, 62, 66], W(172) - .05, END, -24, 3000, .1)
M(pluck(hz(38), 3, .999), W(172), -15); kick(W(172), -11)

# ---------------- ATMOSPHÄRE
TUN = [(0, HOOK2), (S[3], S[4]), (KUT, S[5]), (S[6], S[9]), (S[19], END)]
for a, b in TUN: summen(a, b, -36)
def raum(a, b, db): d = b - a; add(lp(noise(d), 350) * env(int(d * SR), .2, .2), a, db)
for a, b in [(HOOK2, S[2]), (S[4], KUT), (S[5], S[6]), (S[9], S[10]), (S[13], S[16]), (S[17], S[18])]: raum(a, b, -40)
# Außen: Vögel + Wind
def vogel(t0, db=-30):
    for j in range(rng.integers(2, 5)): dd = .08; f = np.linspace(rng.uniform(3200, 4400), rng.uniform(2400, 3200), int(dd * SR)); add(tone(f, dd) * env(int(dd * SR), .01, .03), t0 + j * .11, db)
for a, b in [(S[2], S[3]), (S[16], S[17]), (S[18], S[19])]:
    d = b - a; add(lp(noise(d), 500) * env(int(d * SR), .3, .3), a, -38)
    for t0 in np.arange(a + .3, b - .4, 1.3): vogel(t0 + rng.uniform(0, .4))
# Geräte-Klicken im Kontrollraum
for a, b in [(S[4], KUT), (S[5], S[6])]:
    for t0 in np.arange(a + .2, b, .45): d = .02; add(bp(noise(d), 2000, 6000) * dec(d, 150), t0 + rng.uniform(0, .2), -34)
# Geiger
geiger(S[6], S[7], -30, 8); geiger(S[8], S[9], -26, lambda t: 6 + 60 * np.clip((t - S[8]) / 3.5, 0, 1))
geiger(0, HOOK2, -36, 4)
# Krankenhaus-Monitor
for t0 in np.arange(S[11] + .2, S[14], .75): piep(t0, -27)
# Uhr nachts
for t0 in np.arange(S[10] + .1, S[11], .5): d = .03; add(bp(noise(d), 2000, 5000) * dec(d, 120), t0, -32)

# ---------------- GERÄUSCHE
whoosh(0, 1.2, -24, 150, 1800, False)
zap(W(7) - .1, -17); pop(W(7) - .1, -16, 400, 900)
whoosh(HOOK2 - .2, .35, -22, 300, 4000); pop(W(14) - .1, -16); pop(W(16), -14, 500, 1300)
for k in range(2, 20):
    if k in S: whoosh(S[k] - .2, .35, -23, 300, 4000)
whoosh(KUT - .2, .35, -23, 300, 4000)
pop(W(17), -15, 400, 900); stempel(W(18) - .1, -14)
pop(W(19), -15); pop(W(22) - .1, -16); pop(W(26) - .1, -15)
# Störung: Fehlerbrummen
d = KUT - W(33); add(np.sign(tone(120, d)) * .3 * (tone(6, d) > 0) * env(int(d * SR), .02, .1), W(33), -30); stempel(W(33) - .1, -15)
pop(W(42) - .3, -17)
# Sicherheit aus, Strahl an
stempel(W(48), -13)
for t0 in np.arange(W(48), W(51), .25): d = .05; add(tone(1500, d) * env(int(d * SR), .005, .02), t0, -28)
stempel(W(52) - .05, -11); alarm(W(52), S[6] + .3, -27)
# Strahl kommt
d = 1.5; n = int(d * SR); add(tone(np.geomspace(80, 2400, n), d) * np.linspace(0, 1, n) ** 2 * .5 + hp(noise(d), 1500) * np.linspace(0, 1, n) ** 2 * .5, W(56) - .1, -18)
zap(W(59) - .1, -20)
boom(W(65), -12, 2.0); zap(W(65), -15, 1.0); thud(W(67) - .1, -12, 200)
# Blitz
bz = W(71) - .05
boom(bz, -10, 3); d = .8; add(hp(noise(d), 800) * dec(d, 5), bz, -14)
tinnitus(bz + .05, W(76) + .4, -24)
pop(W(74) - .1, -14, 400, 1000); pling(W(78) - .1, 880, -20); pling(W(78), 1320, -22)
# Dosis
for k in range(5): d = .04; add(tone(2000 + k * 300, d) * env(int(d * SR), .005, .02), W(82) + k * .4, -26)
stempel(W(84) - .05, -11)
pop(W(95), -14, 700, 1200); pop(W(96) - .05, -15)
for t0 in np.arange(W(96), S[10], .16): d = .05; add(bp(noise(d), 2500, 6000) * dec(d, 40), t0, -32)   # Kratzen des Stifts
# Nacht
riser(W(102), S[11] - .05, -24, 100, 1200); pop(W(101) - .1, -17, 300, 700)
# Moskau
pop(W(110) - .1, -15); stempel(W(116) - .05, -10); boom(W(116), -16, 1.5)
# stirbt nicht
d = .3; add(bp(noise(d), 1000, 5000) * np.linspace(1, 0, int(d * SR)), W(120), -18)   # Durchstreichen
pling(W(120) + .15, 1320, -18); pling(W(120) + .25, 1760, -19)
# Folgen
pop(W(125) - .1, -15, 400, 800); pop(W(127) - .1, -15, 300, 700)
pop(W(135) - .1, -15, 600, 1200); pling(W(135) + .3, 1760, -20)
pop(W(142) - .15, -15); stempel(W(144), -14)
for t0 in np.arange(S[16] + .3, S[17] - .3, .47): d = .06; add(lp(noise(d), 900) * dec(d, 50), t0, -27)   # Schritte
pop(W(147) - .1, -15)
d = .5; add(bp(noise(d), 800, 3000) * env(int(d * SR), .05, .2), S[17] + .05, -22)   # Akte rutscht
stempel(W(157) - .05, -10)
for k in range(10): d = .03; add(bp(noise(d), 1500, 4000) * dec(d, 60), W(160) - .2 + k * .2, -24)   # Kalender blättert
pop(W(162) - .1, -15)
pop(W(165) - .1, -15); zap(W(169), -24, .5)
pop(W(173) - .1, -14, 400, 1000); boom(W(173), -14, 2.5)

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
