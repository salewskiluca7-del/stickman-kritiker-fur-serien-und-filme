"""Geräusche für 'Der Raum – Teil 3' (alles synthetisch) + Mischung mit der Stimme.
Aufruf:  python sfx.py zeiten.json stimme.wav ausgabe.wav
"""
import sys, json, os
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

SR = 44100
DUR = float(os.environ.get('DUR', 57.0))
Z = json.load(open(sys.argv[1]))
z = lambda n: Z[n - 1]
w = lambda n, i: Z[n - 1]['woerter'][i]['s']
rng = np.random.default_rng(7)
mix = np.zeros(int(SR * DUR))

def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
def env(n, a=.01, r=.1):
    e = np.ones(n); ai, ri = min(int(a * SR), n), min(int(r * SR), n)
    if ai: e[:ai] = np.linspace(0, 1, ai)
    if ri: e[-ri:] *= np.linspace(1, 0, ri)
    return e
def add(x, t0, db):
    i = int(t0 * SR); x = x[:max(0, len(mix) - i)]; mix[i:i + len(x)] += x * 10 ** (db / 20)
def tone(f, d):
    n = int(d * SR); ph = 2 * np.pi * np.cumsum(np.broadcast_to(f, (n,))) / SR; return np.sin(ph)
noise = lambda d: rng.standard_normal(int(d * SR))
dec = lambda d, k: np.exp(-np.arange(int(d * SR)) / SR * k)
def seg(t0, t1, fn, db, a=.3, r=.3):
    d = t1 - t0; x = fn(d); add(x * env(len(x), a, r), t0, db)
Ze = lambda n: z(n)['ende']; Zs = lambda n: z(n)['start']
pad = lambda d, fs: sum(tone(f, d) * (1 + .3 * tone(.13 + i * .07, d)) for i, f in enumerate(fs)) / len(fs)
def schritte(t0, t1, rate, db, art='stein'):
    t = t0
    while t < t1:
        d = .09
        x = lp(noise(d), 400) * dec(d, 35) if art == 'holz' else (bp(noise(d), 900, 4000) * dec(d, 30) if art == 'kies' else bp(noise(d), 150, 1800) * dec(d, 45))
        add(x, t, db + rng.uniform(-2, 1)); t += 1 / rate * rng.uniform(.95, 1.05)
def hupe(t0, d=.45, db=-14): add(lp(tone(415, d) + tone(523, d) * .8, 2600) * env(int(d * SR), .01, .06) * .5, t0, db)
def whoosh(t0, d, db, lo=300, hi=3000, auf=True):
    n = int(d * SR); e = np.linspace(0, 1, n) ** 2 if auf else np.linspace(1, 0, n) ** 2
    add(bp(noise(d), lo, hi) * e * env(n, .01, .05), t0, db)
def schlag(t0, db, f0=70, f1=34, d=1.8): add(tone(np.linspace(f0, f1, int(d * SR)), d) * dec(d, 2.2) + lp(noise(d), 260) * dec(d, 6) * .4, t0, db)

W_ = w

def klavier(f, d=2.5): return sum(tone(f * h, d) * (.6 / h) for h in (1, 2, 3)) * dec(d, 1.8) * env(int(d * SR), .005, .3)
def knarren(t0, d=.6, db=-16):
    n = int(d * SR); f = 90 + 40 * np.sin(np.linspace(0, 3, n)) + 25 * rng.standard_normal(n).cumsum() / np.sqrt(n)
    x = bp(np.sign(tone(f, d)) * (1 + .5 * noise(d)), 300, 2500); add(x * env(n, .05, .2), t0, db)
def klirr(t0, db=-20):
    for j, f in enumerate((3100, 4700, 6200)): add(tone(f + rng.uniform(-80, 80), .5) * dec(.5, 10) * .4, t0 + j * .012, db)
S8, S12, S15, S20, S21 = Zs(8) - .1, Zs(12) - .05, Zs(15) - .1, Zs(20) - .1, Zs(21) - .1
END = Ze(23) + .15

# --- Halle: Raumton + Uhr (außer in Rückblenden / Vorstellung)
for a, b in [(0, S8), (S12, S20), (S21, DUR)]:
    seg(a, b, lambda d: lp(noise(d), 200) * 1.2, -42, .2, .2)
    for tt in np.arange(a + .3, b - .1, 1.0): add(hp(noise(.015), 3000) * dec(.015, 200), tt, -33)
# Hook: Titel-Schlag, Knarren, Spannungsfläche
schlag(.04, -15)
knarren(w(1, 2) - .02, .7, -13)
seg(0, S8, lambda d: lp(pad(d, (55, 82.4, 110, 155.6)), 500) * np.linspace(.6, 1.2, int(d * SR)), -31, .8, .3)
# Bruder kommt näher (Holzschritte)
schritte(Zs(2) - .6, Zs(2) + 4.2, 1.6, -22, 'holz')
# „Hallo, Bruder“: tiefer Schlag
schlag(w(5, 4) - .05, -11, 58, 28, 2.2); add(sum(tone(f, 2.5) for f in (1046.5, 1568)) / 2 * dec(2.5, 1.2) * env(int(2.5 * SR), .2, .5), w(5, 4), -32)
add(tone(1800, .05) * dec(.05, 60), Zs(6) + .05, -28)                      # Handy
schlag(Zs(7) - .1, -14, 50, 28, 1.8)                                         # Zwillinge

# --- Rückblende (sepia): Übergang, Brummen, Spieluhr, Regen, Tür
whoosh(S8 - .5, .55, -16, 400, 6000)
seg(S8, S12, lambda d: lp(noise(d), 180) * 3 + .25 * tone(50, d), -37, .3, .1)
for i, f in enumerate([1318.5, 1568, 1760, 1568, 1318.5, 1174.7, 1318.5, 1046.5, 1174.7, 987.8, 1046.5, 880, 987.8]):
    tt = S8 + .3 + i * .42
    if tt < Zs(10) - .2: add((tone(f, .9) + tone(f * 2.01, .9) * .3) * dec(.9, 6), tt, -27 - i * .4)
seg(Zs(10) - .1, Zs(11), lambda d: hp(noise(d), 1500) * .8 + lp(noise(d), 600) * .4, -25, .3, .2)   # Regen
for k in range(2): add(klavier(110, 3) * .7 + tone(220, 3) * dec(3, 1.5) * .3, Zs(10) + .2 + k * 1.1, -27)  # ferne Glocke
schritte(Zs(11), Zs(11) + 1.0, 2.2, -24, 'holz')
schlag(W_(11, 5), -8, 75, 30, 1.6); add(lp(noise(.25), 900) * dec(.25, 18), W_(11, 5), -10)        # Tür knallt zu
whoosh(S12 - .35, .4, -18, 300, 4000, False)

# --- Gegenwart: Fotos, Porträt (Kerze), Testament (Papier), Schlüssel
seg(S12, DUR, lambda d: lp(pad(d, (58.3, 87.3, 116.5, 174.6)), 600), -32, .6, .3)
for i, f in enumerate((220, 261.6, 329.6)): add(klavier(f), Zs(12) + i * .22, -28)
seg(Zs(13) - .1, Zs(14), lambda d: bp(noise(d), 300, 1200) * (1 + .5 * lp(noise(d), 4) * 20), -38, .2, .2)  # Kerze
for i, f in enumerate((196, 233.1, 293.7)): add(klavier(f, 3), Zs(13) + i * .3, -28)
add(bp(noise(.45), 1500, 6000) * env(int(.45 * SR), .05, .2), Zs(14) + .05, -25)                   # Papier
klirr(Zs(14) + .6, -24)
# Übergabe
klirr(W_(17, 1) + .1, -20); klirr(W_(17, 5) + .15, -18)
add(lp(noise(.12), 500) * dec(.12, 25), W_(17, 5) + .15, -22)
for i, f in enumerate((174.6, 220, 261.6, 349.2)): add(klavier(f), Zs(18) + i * .2, -27)
schlag(W_(18, 7) - .05, -14, 55, 30, 1.8) if len(Z[17]['woerter']) > 7 else None
for i, f in enumerate((146.8, 174.6, 220)): add(klavier(f, 3), Zs(19) + i * .3, -28)

# --- Vorstellung (kalt): tiefer Drone, Gang-Schritte
whoosh(S20 - .4, .45, -17, 300, 5000)
seg(S20, S21, lambda d: lp(tone(41, d) * .8 + noise(d) * .5, 200) + tone(2637, d) * .05, -26, .2, .2)
schritte(S20 + .1, S21 - .1, 1.8, -24, 'holz')
whoosh(S21 - .35, .4, -19, 300, 4000, False)

# --- Ende: Klavierphrasen, Schlag zur Endkarte
for n, noten in [(21, (220, 261.6, 329.6)), (22, (196, 246.9, 293.7)), (23, (174.6, 220, 261.6, 329.6))]:
    for i, f in enumerate(noten): add(klavier(f, 3), Zs(n) - .05 + i * .25, -26)
schlag(END + .75, -9, 52, 26, 3.0)
for i, f in enumerate((130.8, 164.8, 196, 261.6)): add(klavier(f, 4.5), END + .8 + i * .45, -25)
seg(END + .7, DUR, lambda d: lp(pad(d, (65.4, 98, 130.8, 196)), 800), -29, 1.0, 1.5)
# --- Stimme drauf, Geräusche darunter ducken
v, vsr = sf.read(sys.argv[2]); v = v.mean(1) if v.ndim > 1 else v
if vsr != SR:
    x = np.linspace(0, len(v), int(len(v) * SR / vsr), endpoint=False); v = np.interp(x, np.arange(len(v)), v)
v = v / (np.sqrt(np.mean(v[np.abs(v) > 1e-3] ** 2)) + 1e-9) * 0.12
vv = np.zeros(len(mix)); vv[:min(len(v), len(mix))] = np.abs(v[:len(mix)])
k = int(.15 * SR); venv = np.convolve(vv, np.ones(k) / k, mode='same')
venv = np.clip(venv / (np.percentile(venv[venv > 1e-4], 60) + 1e-9), 0, 1)
k2 = int(.25 * SR); venv = np.convolve(venv, np.ones(k2) / k2, mode='same')
out = mix * (1 - .5 * venv); out[:len(v)] += v[:len(out)]
out = np.tanh(out * 1.2) / 1.2
sf.write(sys.argv[3], np.stack([out, out], 1).astype('float32'), SR)
print('Mix fertig:', sys.argv[3], f'{len(out) / SR:.1f}s')
