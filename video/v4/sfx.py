"""Geräuschkulisse für 'Traum' synthetisieren (kein Sample nötig, alles berechnet) und mit der Stimme mischen.

Aufruf:  python sfx.py zeiten.json beats.json stimme.wav ausgabe.wav
"""
import sys, json
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

SR = 44100
import os
DUR = float(os.environ.get('DUR', 62.3))
Z = json.load(open(sys.argv[1])); B = json.load(open(sys.argv[2]))
z = lambda n: Z[n - 1]
rng = np.random.default_rng(3)
mix = np.zeros(int(SR * DUR))
t_all = np.arange(len(mix)) / SR


def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
def env(n, a=.01, r=.1):
    e = np.ones(n); ai, ri = int(a * SR), int(r * SR)
    if ai: e[:ai] = np.linspace(0, 1, ai)
    if ri: e[-ri:] = np.linspace(1, 0, ri)
    return e
def add(x, t0, db):
    i = int(t0 * SR); x = x[:max(0, len(mix) - i)]; mix[i:i + len(x)] += x * 10 ** (db / 20)
def tone(f, d, kind='sin'):
    t = np.arange(int(d * SR)) / SR; ph = 2 * np.pi * np.cumsum(np.broadcast_to(f, t.shape)) / SR
    return np.sin(ph) if kind == 'sin' else np.sign(np.sin(ph)) * .6
noise = lambda d: rng.standard_normal(int(d * SR))

impact = z(7)['ende'] - .1
dark0, wake = z(8)['start'] - .05, z(11)['start']
s1 = z(20)['start'] - .3; s2, s3, s4 = s1 + 1.15, s1 + 2.3, z(21)['start'] - .1

# --- Morgen: warmer Pad-Akkord + Vögel (Anfang und Ende)
def morgen(t0, t1):
    d = t1 - t0; p = sum(tone(f, d) for f in (130.8, 196, 261.6, 329.6)) / 4
    add(lp(p, 900) * env(len(p), .8, .8), t0, -30)
    for k in range(int(d * 1.3)):
        tc = t0 + rng.uniform(0, d - .4); f0 = rng.uniform(2600, 4200)
        c = tone(np.linspace(f0, f0 * 1.25, int(.09 * SR)), .09) * env(int(.09 * SR), .01, .05)
        for j in range(rng.integers(2, 4)): add(c, tc + j * .12, -36)
morgen(0, z(6)['start'] - .3)
morgen(z(27)['start'] - .3, DUR)

# --- Straße: Verkehr, Schritte, Motor, Hupe, Reifen, Aufprall
st0 = z(6)['start'] - .3
add(lp(noise(impact - st0), 400) * env(int((impact - st0) * SR), .3, .05), st0, -34)
for k in np.arange(st0 + .1, impact - .2, .42):
    add(lp(noise(.08), 300) * env(int(.08 * SR), .002, .06), k, -24)
d = impact - (impact - 2.2); f = np.linspace(70, 140, int(d * SR))
add(lp(tone(f, d, 'sq') + .3 * noise(d), 600) * np.linspace(0, 1, int(d * SR)) ** 2, impact - 2.2, -34)
h = (tone(440, .55, 'sq') + tone(554, .55, 'sq')) * env(int(.55 * SR), .01, .05); add(lp(h, 2500), impact - .85, -27)
add(bp(noise(.5), 2500, 5000) * env(int(.5 * SR), .05, .1), impact - .35, -33)
boom = tone(np.linspace(80, 35, int(1.2 * SR)), 1.2) * np.exp(-np.arange(int(1.2 * SR)) / SR * 3.5)
add(boom + lp(noise(1.2), 900) * np.exp(-np.arange(int(1.2 * SR)) / SR * 8) * .8, impact, -6)
add(hp(noise(.25), 3000) * np.exp(-np.arange(int(.25 * SR)) / SR * 20), impact, -16)  # Glas/Splitter

# --- Dunkelheit: tiefes Dröhnen
d = wake - dark0 + .6; dr = (tone(42, d) + .5 * tone(63, d)) * env(int(d * SR), 1.0, 1.2)
add(dr, dark0, -24)
# Aufwachen: Whoosh
w = bp(noise(1.2), 300, 3000) * np.linspace(0, 1, int(1.2 * SR)) ** 2 * env(int(1.2 * SR), .01, .15); add(w, wake - .9, -26)

# --- Krankenhaus: Raumton, Monitor-Pieps, Flatline
for a, b in ((wake, s1), (z(22)['start'] - .3, z(27)['start'] - .3)):
    add(lp(noise(b - a), 250) * env(int((b - a) * SR), .4, .3), a, -40)
for bt in B['beats']:
    if dark0 < bt < z(27)['start']:
        if s1 - .1 < bt < z(22)['start'] - .3: continue  # nicht während Enthüllung / Erinnerungen
        add(tone(1000, .11) * env(int(.11 * SR), .004, .04), bt, -27)
f0, f1 = B['flatline']; add(tone(1000, f1 - f0) * env(int((f1 - f0) * SR), .01, .5), f0, -27)

# --- Enthüllung "31 Jahre": tiefer Schlag
hit = z(19)['start'] - .15
add(tone(np.linspace(60, 30, int(2.5 * SR)), 2.5) * np.exp(-np.arange(int(2.5 * SR)) / SR * 1.4), hit, -10)
add(lp(noise(2.5), 500) * np.exp(-np.arange(int(2.5 * SR)) / SR * 2.5), hit, -22)

# --- Erinnerungen zerfallen: Whooshes + Grollen
for tt in (s1 + .3, s2 + .15, s3 + .15, s4):
    w = bp(noise(1.0), 200, 2500) * np.sin(np.linspace(0, np.pi, int(1.0 * SR))) ** 2; add(w, tt, -22)
d = z(22)['start'] - s1; add(lp(noise(d), 120) * env(int(d * SR), .5, .8), s1, -22)

# --- Fremde Welt: schwebende Glasklänge
a, b = z(23)['start'] - .2, z(25)['start'] - .2; d = b - a
sh = sum(tone(f, d) * (0.6 + .4 * np.sin(2 * np.pi * (1.5 + i * .7) * np.arange(int(d * SR)) / SR)) for i, f in enumerate((880, 1108, 1318, 1661)))
add(sh / 4 * env(int(d * SR), .6, .6), a, -32)

# --- Mischen mit Stimme
v, vsr = sf.read(sys.argv[3], dtype='float64')
if v.ndim > 1: v = v.mean(1)
if vsr != SR:
    x = np.linspace(0, len(v), int(len(v) * SR / vsr), endpoint=False); v = np.interp(x, np.arange(len(v)), v)
v = v / (np.sqrt(np.mean(v[np.abs(v) > 1e-3] ** 2)) + 1e-9) * 0.12   # Stimme auf festen Pegel
vv = np.zeros(len(mix)); vv[:min(len(v), len(mix))] = np.abs(v[:len(mix)])
k = int(.15 * SR); venv = np.convolve(vv, np.ones(k) / k, mode='same')
venv = np.clip(venv / (np.percentile(venv[venv > 1e-4], 60) + 1e-9), 0, 1)
k2 = int(.25 * SR); venv = np.convolve(venv, np.ones(k2) / k2, mode='same')      # weich
duck = 1 - .55 * venv                                                             # bis ca. -7 dB unter der Stimme
out = mix * duck; out[:len(v)] += v[:len(out)]
out = np.tanh(out * 1.2) / 1.2                                       # sanft begrenzen
sf.write(sys.argv[4], np.stack([out, out], 1).astype('float32'), SR)
print('Mix fertig:', sys.argv[4], f'{len(out) / SR:.1f}s')
