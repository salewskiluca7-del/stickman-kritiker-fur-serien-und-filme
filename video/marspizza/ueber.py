# Untertitel (wachsende Zeile, kleingeschrieben, Farbe je Sprecher, FREAKING rot) und App-Rahmen; schreibt fertige 1080x1920-Bilder nach stdout
import json, sys, math
from PIL import Image, ImageDraw, ImageFont
W = json.load(open('woerter.json')); S = open('skript.txt').read().split(); Z = json.load(open('zeit.json')); import re
M = {i: int(m[1]) for i, w in enumerate(S) if (m := re.match(r'\{(\d+)\}', w))}
GELB, PINK, LILA, MINT, WEISS = '#ffe23d', '#ff9ad8', '#c9a6ff', '#7dffcf', '#ffffff'
FARBE = {4: '#ff9a4a', 12: MINT, 13: MINT, 14: MINT, 16: GELB, 21: GELB, 24: GELB, 33: GELB, 38: GELB, 44: GELB, 45: GELB, 46: GELB, 48: LILA, 52: MINT}
OBEN = {5, 40, 42, 43, 46}   # dort stört der Text unten
OBEN = {42, 43}
G = []  # Gruppen: [(wort, a), ...], farbe, oben
for i, (w, a, b) in enumerate(W):
    if i in M: G.append([[], FARBE.get(M[i], WEISS), M[i] in OBEN])
    G[-1][0].append((w, a))
H = []
for g, f, o in G:  # höchstens 4 Wörter pro Zeile
    n = max(1, math.ceil(len(g) / 4)); q = math.ceil(len(g) / n)
    for k in range(0, len(g), q): H.append((g[k:k + q], f, o))
F = {s: ImageFont.truetype('/dev/shm/fonts/fredoka.ttf', s) for s in range(20, 84)}; FR = {s: ImageFont.truetype('/dev/shm/fonts/lucky.ttf', s) for s in range(20, 100)}
def wort(w, farbe, s):
    rot = 'freaking' in w.lower(); t = re.sub(r'[.,:;]', '', w); t = t.upper() if rot else t.lower(); f = (FR if rot else F)[int(s * (1.12 if rot else 1))]; b = f.getbbox(t, stroke_width=9); im = Image.new('RGBA', (b[2] - b[0] + 16, int(s * 2.1)), (0, 0, 0, 0)); d = ImageDraw.Draw(im); y = int(s * 1.5)
    d.text((8 - b[0], y + 5), t, font=f, fill=(0, 0, 0, 120), stroke_width=9, stroke_fill=(0, 0, 0, 120), anchor='ls'); d.text((8 - b[0], y), t, font=f, fill='#ff2a45' if rot else farbe, stroke_width=8, stroke_fill='#3a0010' if rot else '#15131c', anchor='ls')
    return im.rotate(3, Image.BICUBIC, expand=False) if rot else im
def text(im, t):
    c = None
    for h in H:
        if h[0][0][1] - .04 <= t: c = h
    if not c or t > W[-1][2] + .6: return
    g, f, o = c; s = 78; ims = [wort(w, f, s) for w, _ in g]; L = sum(x.width - 20 for x in ims)
    if L > 960: s = int(s * 960 / L); ims = [wort(w, f, s) for w, _ in g]; L = sum(x.width - 20 for x in ims)
    x = (1080 - L) / 2 - 10; y = (.115 if o else .715) * 1920
    for p, (w, a) in zip(ims, g):
        k = (t - a + .04) / .11
        if k >= 0:
            q = min(1, .7 + .36 * k) if k < 1 else 1; q = 1.06 if .8 < k < 1.3 else q; r = p if q == 1 else p.resize((int(p.width * q), int(p.height * q)), Image.BICUBIC); im.alpha_composite(r, (max(0, int(x + (p.width - r.width) / 2)), int(y - r.height / 2)))
        x += p.width - 20
RAHMEN = [(Z[7][1], Z[8][1], '29:12 LEFT', '#7dffcf'), (Z[24][1], Z[25][1], '211 DAYS LATE', '#ff5a5a'), (Z[37][1], Z[39][1], '212 DAYS LATE', '#ff5a5a')]
fk = ImageFont.truetype('/dev/shm/fonts/fredoka.ttf', 46)
def rahmen(im, t):
    for a, b, s, c in RAHMEN:
        if a - .06 <= t < b - .06:
            o = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(o); l = (255, 255, 255, 215); x0, x1, y0, y1 = 62, 1018, 250, 1650
            for X, e in ((x0, 1), (x1, -1)):
                for Y, v in ((y0, 1), (y1, -1)): d.line([(X, Y + 110 * v), (X, Y), (X + 110 * e, Y)], fill=l, width=8, joint='curve')
            if int(t * 2.5) % 2 == 0: d.ellipse((100, 303, 126, 329), fill='#ff3b3b')
            d.text((140, 316), 'DELIVERY', font=fk, fill=l, anchor='lm', stroke_width=4, stroke_fill='#15131c'); d.text((980, 316), s, font=fk, fill=c, anchor='rm', stroke_width=4, stroke_fill='#15131c'); im.alpha_composite(o)
def bild(n, quelle):
    im = Image.open(quelle).convert('RGB').resize((1080, 1920), Image.LANCZOS).convert('RGBA'); t = n / 30; rahmen(im, t); text(im, t); return im.convert('RGB')
if __name__ == '__main__':
    a, b = int(sys.argv[1]), int(sys.argv[2])
    for n in range(a, b): sys.stdout.buffer.write(bild(n, f'/dev/shm/fr/f_{n:05d}.jpg').tobytes())
