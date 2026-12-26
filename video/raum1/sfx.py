"""Geräusche für 'Der Raum – Teil 1' (alles synthetisch) + Mischung mit der Stimme.
Aufruf:  python sfx.py zeiten.json stimme.wav ausgabe.wav
"""
import sys, json, os
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

SR = 44100
DUR = float(os.environ.get('DUR', 62.6))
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

# Zeitpunkte (wie im Video)
tk = w(4, 7) - .05                     # Klappe auf
t_zu = z(5)['start'] + 1.4             # Klappe zu
c0, c1, c2 = z(8)['start'] - .1, w(8, 1) - .08, w(8, 2) - .08
s_a, s_b = z(9)['start'] + .5, w(9, 6) + .5
gas0 = z(12)['start'] - .8
fall = z(13)['ende'] + .2
wach = z(14)['start'] + .55
ring = w(17, 5) - .05; abheb = z(18)['start'] - .05 + .55
knall = z(21)['ende'] + .05
roof0, roof1 = z(14)['start'] - .1, z(21)['start'] - .08

# --- Raum: Lüftungsbrummen + Netzbrummen (alle Raumszenen)
for t0, t1 in [(0, roof0), (roof1, knall)]:
    seg(t0, t1, lambda d: lp(noise(d), 180) * 3 + .25 * tone(50, d) + .12 * tone(100, d), -38, .4, .05)
# --- dunkle Klangfläche (Spannung), steigt beim Gas
pad = lambda d, fs: sum(tone(f, d) * (1 + .3 * tone(.13 + i * .07, d)) for i, f in enumerate(fs)) / len(fs)
seg(0, z(11)['start'], lambda d: lp(pad(d, (55, 82.4, 110, 164.8)), 500), -31, 1.5, 1.0)
seg(z(11)['start'] - .3, fall, lambda d: lp(pad(d, (51.9, 77.8, 103.8, 155.6)) * np.linspace(.6, 1.4, int(d * SR)), 700), -29, .8, .3)
seg(wach, roof1, lambda d: lp(pad(d, (130.8, 196, 246.9, 329.6, 392)), 1400), -32, 2.0, .4)   # weit, hell auf dem Dach
seg(knall + .1, DUR, lambda d: lp(pad(d, (41.2, 61.7, 82.4)), 300), -28, .3, 1.0)
# Einstieg: tiefer Schlag beim Titel
add(tone(np.linspace(70, 38, int(1.6 * SR)), 1.6) * dec(1.6, 2.5), .05, -14)

# --- Fernseher: gedämpftes Sprechen (Nachrichten), wenn an
def tv_sprache(d):
    x = bp(noise(d), 300, 2400); t = np.arange(len(x)) / SR
    silben = (np.sin(2 * np.pi * 4.3 * t + 2 * np.sin(2 * np.pi * .7 * t)) > -.2).astype(float)
    return lp(x * lp(silben, 15), 1800)
for t0, t1 in [(.0, z(2)['start'] - .12), (z(3)['start'] - .1, z(4)['start'] - .15), (z(7)['start'] - .15, c0)]:
    seg(t0, t1, tv_sprache, -35, .1, .1)
# Kanäle: Meer, Stadt, Umarmung (Musik)
seg(c0, c1, lambda d: lp(noise(d), 900) * (0.6 + 0.4 * np.sin(2 * np.pi * .35 * np.arange(int(d * SR)) / SR)), -30, .05, .05)
seg(c1, c2, lambda d: lp(noise(d), 500) * .8 + .3 * bp(noise(d), 800, 1400), -32, .05, .05)
add(lp(tone(440, .4) + tone(554, .4), 2000) * env(int(.4 * SR), .01, .05) * .3, c1 + .5, -36)   # Hupe im TV
seg(c2, z(9)['start'] - .05, lambda d: lp(sum(tone(f, d) * (.5 + .5 * np.sin(2 * np.pi * .5 * np.arange(int(d * SR)) / SR)) for f in (261.6, 329.6, 392, 523.3)) / 4, 2500), -32, .1, .2)
for t0 in (c0 - .15, c1 - .1, c2 - .1): add(bp(noise(.22), 1500, 7000) * env(int(.22 * SR), .005, .05), t0, -24)   # Rauschen beim Umschalten

# --- Klappe, Tablett, Klappe zu
klonk = lambda: (tone(310, .5) * .6 + tone(523, .5) * .4 + tone(1190, .5) * .25) * dec(.5, 9) + bp(noise(.5), 500, 3000) * dec(.5, 30)
add(klonk(), tk, -10)
seg(z(5)['start'] - .4, z(5)['start'] + .7, lambda d: bp(noise(d), 1200, 5000) * (.6 + .4 * np.abs(np.sin(np.arange(int(d * SR)) / SR * 40))), -24, .05, .1)   # Tablett schleift
add(klonk(), t_zu + .3, -8)
add(bp(noise(.06), 2000, 6000) * dec(.06, 60), z(5)['start'] + .75, -22)
# Knie auf Teppich
add(lp(noise(.12), 200) * dec(.12, 25), z(6)['start'] - .05, -14)

# --- Kratzen an der Wand
t = s_a
while t < s_b - .1:
    d = rng.uniform(.12, .2); add(bp(noise(d), 3500, 9000) * env(int(d * SR), .01, .04) * (1 + .5 * np.sin(np.arange(int(d * SR)) / SR * 300)), t, -29); t += d + rng.uniform(.03, .08)
# --- Zahl: tiefer Schlag
add(tone(np.linspace(60, 30, int(2.0 * SR)), 2.0) * dec(2.0, 1.8) + lp(noise(2.0), 300) * dec(2.0, 5) * .5, w(10, 2) + .2, -9)
# --- Abend: Glühbirne flackert (Summen), Gas zischt
seg(z(11)['start'] + .8, z(11)['ende'], lambda d: bp(noise(d), 100, 400) * (np.sin(np.arange(int(d * SR)) / SR * 2 * np.pi * 37) > .85), -26, .02, .05)
seg(gas0 + .6, fall, lambda d: hp(noise(d), 3500) * np.linspace(.3, 1, int(d * SR)), -30, .8, .3)
# --- Herzschlag, Fallen aufs Bett
for k, tb in enumerate(np.arange(z(13)['start'] - .1, fall, .78)):
    for j, o in enumerate((0, .16)): add(lp(tone(55, .15) * dec(.15, 18), 200), tb + o, -12 - j * 4)
add(lp(noise(.3), 250) * dec(.3, 12), fall - .1, -12)

# --- Dach: Wind, Stadt, Tauben, Handy
seg(wach - .3, roof1 + .1, lambda d: lp(noise(d), 600) * (0.6 + 0.4 * np.sin(2 * np.pi * .23 * np.arange(int(d * SR)) / SR) ** 2) + .25 * bp(noise(d), 1500, 3500), -27, 1.0, .15)
seg(wach, roof1 + .1, lambda d: lp(noise(d), 120) * 2, -34, 1.5, .15)                          # ferne Stadt
for tt in (wach + 3.5, wach + 9.2): add(lp(tone(415, .5) + tone(523, .5), 1800) * env(int(.5 * SR), .02, .1) * .5, tt, -40)   # ferne Hupe
for k in range(14): add(bp(noise(.05), 400, 1800) * dec(.05, 50), z(17)['start'] + .3 + k * .09, -24)   # Flügelschlag
# Vibrieren + Klingeln
seg(ring, abheb, lambda d: lp(tone(160, d) * (np.sin(2 * np.pi * 2.5 * np.arange(int(d * SR)) / SR) > 0), 400), -22, .01, .02)
for k, tr in enumerate(np.arange(ring + .05, abheb - .1, .18)):
    f = (1318.5, 1568, 1975.5, 1568)[k % 4]; add(tone(f, .15) * env(int(.15 * SR), .005, .06) * .5, tr, -24)
add(bp(noise(.05), 2000, 5000) * dec(.05, 60), abheb, -20)
seg(abheb + .1, roof1, lambda d: bp(noise(d), 300, 3400) * .4, -46, .1, .1)                  # Leitungsrauschen

# --- Tür knallt zu
add(lp(noise(1.6), 2000) * dec(1.6, 6) + (tone(70, 1.6) * .8 + tone(147, 1.6) * .5 + tone(311, 1.6) * .3) * dec(1.6, 3) , knall, -3)
add(hp(noise(.08), 2500) * dec(.08, 50), knall, -12)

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
