"""Geräusche für 'Der Raum – Teil 2' (alles synthetisch) + Mischung mit der Stimme.
Aufruf:  python sfx.py zeiten.json stimme.wav ausgabe.wav
"""
import sys, json, os
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

SR = 44100
DUR = float(os.environ.get('DUR', 58.4))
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

Ts = w(2, 1) - .05
t6, t9 = Zs(6) - .12, Zs(9) - .1
t11b = w(11, 3) - .1
tF = w(12, 2) + .05
t17 = Zs(17) - .1
t19 = Zs(19) - .1

# --- Stadt-Atmosphäre: Verkehr, Menge, ferne Hupen
for a, b in [(0, t6), (t9, t11b + .05)]:
    seg(a, b, lambda d: lp(noise(d), 260) * 2.2 + .35 * bp(noise(d), 500, 2200) * (0.7 + 0.3 * np.sin(2 * np.pi * .21 * np.arange(int(d * SR)) / SR)), -27, .3, .15)
    seg(a, b, lambda d: bp(noise(d), 250, 1400) * lp(np.abs(noise(d)), 6) * 3, -36, .3, .15)
for tt in (4.4, 6.9, 19.2, 23.0): hupe(tt, .3, -33)
# Hook: Titel-Schlag, Autos rauschen vorbei
schlag(.04, -15)
whoosh(0, .6, -16, 200, 2500, False); whoosh(.55, .5, -14, 200, 2800); whoosh(1.05, .7, -17, 150, 2000, False)
# Taxi: Reifenquietschen, Hupe
seg(Ts - .9, Ts, lambda d: bp(noise(d), 2200, 5500) * .6 + .4 * tone(np.linspace(2600, 1900, int(d * SR)), d), -22, .05, .05)
hupe(w(2, 1) - .02, .38, -11); hupe(w(2, 1) + .48, .55, -11)
schritte(Zs(3) - .08, Zs(4) - .1, 1.0, -26)
add(tone(1800, .05) * dec(.05, 60), Zs(5) + .1, -30)                     # Handy-Tick

# --- Musikalische Fläche (Spannung, dann Wärme im Haus)
seg(0, t6, lambda d: lp(pad(d, (55, 82.4, 110, 164.8)), 500), -32, 1.0, .4)
seg(t6 - .2, t9 + .2, lambda d: lp(pad(d, (51.9, 77.8, 103.8, 155.6, 207.6)), 800) * np.linspace(.7, 1.4, int(d * SR)), -27, .3, .3)
seg(t9, t17, lambda d: lp(pad(d, (58.3, 87.3, 116.5, 174.6)), 600), -31, .5, .3)
seg(Zs(18) - .12, DUR, lambda d: lp(pad(d, (65.4, 98, 130.8, 164.8, 196)), 900), -31, 1.5, 1.2)

# --- Erinnerung: Übergang, Raumbrummen, Porzellan, Feld
whoosh(Zs(6) - .55, .55, -16, 400, 6000); whoosh(t9 - .45, .5, -17, 400, 6000)
seg(t6, t9, lambda d: lp(noise(d), 180) * 3 + .25 * tone(50, d), -36, .3, .2)
seg(t6, t9, lambda d: tone(3520, d) * .3, -44, .6, .4)                    # leiser Ton im Ohr
add(bp(noise(.3), 1200, 5000) * dec(.3, 12), t6 + .5, -30)                # Tablett schleift
ping = lambda: (tone(2350, .8) * .6 + tone(3720, .8) * .35 + tone(5200, .8) * .2) * dec(.8, 7)
add(ping(), t6 + .95, -22); add(ping() * .6, t6 + 1.05, -28)
seg(Zs(8) - .12, t9, lambda d: sum(tone(f, d) for f in (440, 660, 880, 1320)) / 4 * np.linspace(0, 1, int(d * SR)) ** 2, -30, .2, .05)
for k in range(9): add(ping() * .4, Zs(8) + k * .24, -34 + k * .6)

# --- Wiedersehen: Schreck, Lieferwagen, Rennen
schlag(w(9, 2) - .05, -12, 60, 30, 1.6); add(tone(1760, 1.2) * dec(1.2, 2.5) * .4, w(9, 2) - .05, -30)
seg(t9 + .3, Zs(11) + 1.0, lambda d: lp(noise(d) * (1 + .5 * tone(32, d)), 180) * np.concatenate([np.linspace(.3, 1, int(d * SR * .55)), np.linspace(1, .3, int(d * SR) - int(d * SR * .55))]), -20, .3, .3)
whoosh(Zs(10) + .05, 1.0, -15, 150, 2200)
schritte(Zs(11) - .05, t11b, 3.4, -18)
seg(Zs(11) + .2, t11b, lambda d: bp(noise(d), 500, 2000) * (np.sin(2 * np.pi * 1.7 * np.arange(int(d * SR)) / SR) > .3), -30, .1, .05)

# --- Stadtrand: Wind, Vögel, Schritte, Keuchen
seg(t11b, Zs(12) - .12, lambda d: lp(noise(d), 500) * (0.6 + 0.4 * np.sin(2 * np.pi * .2 * np.arange(int(d * SR)) / SR) ** 2), -30, .1, .1)
schritte(t11b, t11b + 1.4, 3.0, -19, 'kies')
for k in range(4): add(bp(noise(.35), 500, 1800) * env(int(.35 * SR), .05, .2), t11b + 1.5 + k * .55, -27)
for tt in (t11b + .4, t11b + 1.7): add(tone(np.linspace(4200, 3300, int(.12 * SR)), .12) * env(int(.12 * SR), .01, .04) * .4, tt, -34)

# --- Großküche: Abzug, Blubbern, Rühren, Kelle fällt
seg(Zs(12) - .12, t17, lambda d: lp(noise(d), 300) * 2 + .2 * tone(120, d), -33, .1, .2)
t = Zs(12) - .12
while t < t17 - .1:
    add(lp(tone(rng.uniform(180, 420), .05) * dec(.05, 50), 900), t, -34); t += rng.uniform(.05, .18)
for k in range(5): add(tone(2900, .12) * dec(.12, 40) * .3, Zs(12) + k * .39, -34)
add((tone(890, 1.2) * .5 + tone(1410, 1.2) * .4 + tone(2650, 1.2) * .25) * dec(1.2, 5), tF + .5, -12); add(hp(noise(.05), 2000) * dec(.05, 50), tF + .5, -14)
add((tone(890, .6) * .5 + tone(1410, .6) * .4) * dec(.6, 9), tF + .68, -20)
schlag(w(12, 2) - .05, -15, 55, 32, 1.4)
# Schreiben
t0, t1 = Zs(16) + .13, Ze(16) - .05
t = t0
while t < t1:
    d = rng.uniform(.08, .18); add(bp(noise(d), 2500, 7000) * env(int(d * SR), .01, .03) * (1 + .4 * np.sin(np.arange(int(d * SR)) / SR * 220)), t, -27); t += d + rng.uniform(.02, .07)
add(bp(noise(.35), 800, 3000) * env(int(.35 * SR), .05, .15), Ze(16) - .05, -26)

# --- TAG 2
schlag(t17, -10, 62, 30, 2.0)
# --- Villa: Vögel, Kies
seg(Zs(18) - .12, t19, lambda d: lp(noise(d), 400) * .8, -36, .3, .2)
for k in range(10):
    tt = Zs(18) + k * .27 + rng.uniform(0, .1); f = rng.uniform(3000, 4800)
    add(tone(np.linspace(f, f * rng.uniform(.75, 1.2), int(.1 * SR)), .1) * env(int(.1 * SR), .01, .04) * .35, tt, -32)
schritte(Zs(18) - .05, t19, 1.5, -22, 'kies')
# --- Halle: Raumton, Uhr, Holzschritte, Klavier
seg(t19, DUR, lambda d: lp(noise(d), 200) * 1.2, -42, .3, 1.0)
for tt in np.arange(t19 + .3, DUR - 1, 1.0): add(hp(noise(.015), 3000) * dec(.015, 200), tt, -34)
schritte(t19 + .05, Ze(19) + .1, 1.0, -23, 'holz')
def klavier(f, d=2.5): return sum(tone(f * h, d) * (.6 / h) for h in (1, 2, 3)) * dec(d, 1.8) * env(int(d * SR), .005, .3)
for n, noten in [(20, (261.6, 329.6, 392)), (21, (220, 261.6, 329.6)), (22, (174.6, 220, 261.6, 349.2))]:
    for i, f in enumerate(noten): add(klavier(f), Zs(n) - .05 + i * .18, -27)
# "bist du": tiefer Schlag + hoher Ton
schlag(w(24, 0) - .05, -9, 58, 28, 2.4); add(sum(tone(f, 3.0) for f in (1046.5, 1568)) / 2 * dec(3.0, 1.0) * env(int(3 * SR), .2, .5), w(24, 0), -30)
for i, f in enumerate((196, 246.9, 293.7, 392)): add(klavier(f, 3.2), Zs(25) + .1 + i * .35, -28)
for i, f in enumerate((164.8, 196, 246.9)): add(klavier(f, 3.5), Zs(26) + .2 + i * .4, -28)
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
