# 50 Einstellungen. Jede baut ihre Kulisse und gibt bild(t,k) zurück (t = Sekunden ab Schnitt, k = 0..1)
import json
import welt as B; from welt import *
Z = [w[1] for w in json.load(open('zeit.json'))]; WO = json.load(open('woerter.json')); ENDE = WO[-1][2] + 1.25
Z = [0 if i == 0 else z - .06 for i, z in enumerate(Z[:-1])] + [ENDE]
SHOTS = []; A = 0.
def shot(a, b):
    def d(f): SHOTS.append((a, b, f)); return f
    return d
def sp(t):  # Mund folgt den Wörtern
    T = A + t
    for w, a, b in WO:
        if a - .03 < T < b + .02: return .3 + .6 * abs(sin((T - a) * 15 + 1.1))
    return 0.
TR = dict(hl=(-.21, -.44, .6), hr=(.21, -.44, .6), hl_a='faust', hr_a='faust')
def traegt(h, auf=False): return L.karton(h.w, (0, -.56, .64), (0, 0, 0), .9)
def muede(t): return dict(kopf=(3 * sin(t * 1.7), 4 + 7 * sin(t * 2.6), 5 * sin(t * 1.3)), lid=.56 + .13 * sin(t * 2.6))
def W(i, d=0): return Z[i] + d

@shot(W(0), W(1))
def hook1():
    strasse(); h = L.held(); traegt(h)
    def f(t, k):
        ph = t * 7; h.pose(t, (.0, .1 - t * .5, 0), 4, smile=.15, **TR, **muede(t + 1.75), **h.gang(ph)); fahrt(raus(t, -.25, 1.15), ((.5, -5.2, 4.6), (0, .6, 2.3), 24, -7), ((.0, -3.7, 1.25), (0, 0, 1.12), 27, 0))
    return f
@shot(W(1), W(2))
def hook2():
    startplatz((0, 15, 0), 1.25); h = L.held(); traegt(h); B.schild('SPACE PORT', (1.75, 5.5), '#2b56b8', 2.6, 2.2)
    def f(t, k): h.pose(t, (-.25, .2 + t * 1.25, 0), 180, **TR, **muede(t), **h.gang(t * 9)); fahrt(ez(t, -.5, 1.5), ((-.1, -3.3, .7), (.1, 6, 3.1), 23, 0), ((-.1, -2.6, 1.0), (.1, 6, 3.3), 23, 0))
    return f
@shot(W(2), W(3))
def hook3():
    mars(False, False, 5, 34); h = L.held(gr=1.); traegt(h); e = ball(fleck('#1f5fd0', '#3fa04e', 1.6, .4, .1, 5, lo=.48, hi=.55), None, (5.5, 42, 21), 2.3); ball(mat('#7cc4ff', emit=.8, alpha=.14), None, (5.5, 42, 21), 2.6); al = [L.alien(c, arten=i % 3, gr=.8) for i, c in enumerate(ALF[:3])]; [fels(x, y, g, i) for i, (x, y, g) in enumerate(((-1.9, 1.5, 1.0), (1.95, 2.1, 1.1), (-3.0, 4.2, 1.3)))]; kapsel_aussen((1.0, 7.5, 0), .3)
    def f(t, k):
        h.pose(t, (0, 0, 0), 5 * sin(t), smile=.5, blinz=False, **TR, **{**muede(t * .8), 'lid': lerp(.85, .05, ez(t, .35, .6))}, blick=(sin(max(0, t - .6) * 5) * .7, 0), braue=(ez(t, .4, .6), 0))
        for a, (x, y), q in zip(al, ((-1.25, 1.45), (1.3, 2.0), (-2.2, 4.1)), (0, .25, .4)): a.pose(t + q, (x, y, -1.1 + 1.0 * feder(t, .35 + q, .5)), 0, blick=(-x * .4, -.1), kipp=(0, x * 5))
        fahrt(ez(t, -.1, 1.5), ((0, -2.1, 1.2), (0, 0, 1.25), 27, 0), ((0, -7.2, 1.3), (.3, 4, 3.3), 25, 0))
    return f
@shot(W(3), W(4))
def boss1():
    kueche(); c = L.chef(); h = L.held()
    def f(t, k): c.pose(t, (.25, .6, 0), 14, kopf=(10, 2, 0), auf=sp(t), braue=(0, -1), hr=(.46, -.2, 1.08 + .05 * sin(t * 16)), hr_a='zeig', hl=(-.42, -.06, .62), hl_a='faust', blick=(-.5, -.1)); h.pose(t, (-.95, -.1, 0), 60, blick=(.3, .1), **muede(t)); fahrt(k, ((.2, -4.3, 1.5), (-.15, .6, 1.25), 28), ((0, -3.7, 1.4), (-.1, .6, 1.25), 28))
    return f
@shot(W(4), W(4, .78))
def boss2():
    kueche(); c = L.chef()
    def f(t, k): c.pose(t, (0, .4, 0), 0, kopf=(4 * sin(t * 9), -3, 3 * sin(t * 7)), auf=sp(t) * 1.2, braue=(.1, -1.2), hr=(.46, -.2, 1.1 + .05 * sin(t * 17)), hr_a='zeig', hl=(-.4, -.1, .55), hl_a='faust', neig=(6, 0), blinz=False, lid=.12); fahrt(k, ((.0, -1.9, 1.35), (0, .4, 1.32), 26, 2), ((0, -1.55, 1.35), (0, .4, 1.34), 26, -2))
    return f
@shot(W(4, .78), W(5))
def boss3():
    kueche(); h = L.held(); b, d = L.karton(None, (0, -.56, 2), sc=.9); c = L.chef(); bl = ball(mat('#bfe6ff', .05, alpha=.35, coat=1.), h.kk, (.06, -.55, -.1), .01)
    def f(t, k):
        z = lerp(2.2, .64, clamp(t / .22) ** 2); st = -.06 * math.exp(-max(0, t - .22) * 7) * (t > .22); b.location = (0, -.56, z + st); q = math.exp(-max(0, t - .22) * 5) if t > .22 else 0
        h.pose(t, (0, 0, 0), 0, quetsch=-.1 * q, hl=(-.21, -.44, .6 + st), hr=(.21, -.44, .6 + st), hl_a='offen', hr_a='offen', kopf=(0, 15 + 8 * q, 4), lid=.97, blinz=False, smile=.1); s_ = .035 + .07 * clamp(sin(t * 3.5)); bl.scale = (s_,) * 3; bl.location = (.05, -.47 - s_ * .8, -.1); c.pose(t, (.95, .75, 0), -25, blick=(-.8, -.2), braue=(0, -1), smile=-.5, hl=(-.25, -.3, .75), hr=(.2, -.3, .75)); fahrt(k, ((-.15, -3.1, 1.3), (.12, 0, 1.05), 26), ((-.05, -2.5, 1.3), (.1, 0, 1.1), 26))
    return f
def handy(par, loc, rot, sc):
    g = leer(par, loc, rot, sc); rbox(mat('#15161f', .2, coat=.6), (.44, .05, .84), g, r=.045); scr = [((0, -.0265, 0), (.19, 0, 0), (0, 0, .385))]; o = quads(mat('#f3efe2', emit=.9), scr); o.parent = g
    s_ = quads(mat('#bfe3c0', emit=.7), [((-.115, -.028, .06), (.06, 0, 0), (0, 0, .07)), ((.12, -.028, -.17), (.055, 0, 0), (0, 0, .08)), ((.12, -.028, .08), (.055, 0, 0), (0, 0, .06)), ((-.115, -.028, -.17), (.06, 0, 0), (0, 0, .07))]); s_.parent = g
    r = quads(mat('#3f74e8', emit=1.4), [((.0, -.029, -.13), (.016, 0, 0), (0, 0, .2)), ((.06, -.029, .07), (.06, 0, 0), (0, 0, .016))]); r.parent = g
    ball(mat('#e8342c', emit=1.5), g, (.12, -.036, .1), (.032, .012, .032), seg=20); q = quads(mat('#d8302c', emit=.9), [((0, -.0285, .29), (.19, 0, 0), (0, 0, .095))]); q.parent = g
    text('12 MARS', .086, mat('#ffffff', emit=2), g, (0, -.031, .325), font=F2, ex=.001); text('STREET', .086, mat('#ffffff', emit=2), g, (0, -.031, .247), font=F2, ex=.001); text('GO STRAIGHT', .045, mat('#2b3a66', .5), g, (0, -.031, -.345), font=F2, ex=.001); return g
@shot(W(5), W(6))
def adresse1():
    strasse(); h = L.held(); handy(h.kw, (0, -.47, .44), (rad(-28), 0, pi), .42); g = L.karton(h.w, (.42, -.1, .42), (0, rad(80), 0), .8)
    def f(t, k): h.pose(t, (0, 0, 0), -14, kopf=(5, 20 - 4 * ez(t, .2, .9), 4), lid=.55 - .1 * k, blick=(0, -.8), smile=-.05, hl=(-.15, -.45, .78), hr=(.15, -.45, .78), hl_a='faust', hr_a='faust'); fahrt(k, ((-1.0, -2.7, 1.0), (0, 0, 1.08), 27), ((-.55, -2.4, 1.15), (0, 0, 1.12), 27))
    return f
@shot(W(6), W(7))
def adresse2():
    strasse(); g = pov(); handy(g, (0, -.05, -1.0), (rad(-84), 0, 0), .78)
    def f(t, k): g.location = (.01 * sin(t * 2.1), .012 * sin(t * 2.9) - .02, lerp(-.06, .12, ez(t, 0, 1.3))); kam((.3 * sin(t * .8), -3.4, 1.5), (.1 * sin(t), 4, .9), 28, 2 * sin(t * 1.4))
    return f
@shot(W(7), W(8))
def fahren():
    strasse(); g = roller(); h = L.held(); h.w.parent = g
    def f(t, k):
        y = 1.6 - t * 3.6; g.location = (0, y, .02 * abs(sin(t * 17))); g.rotation_euler = (0, rad(5 * sin(t * 3.2)), 0); h.pose(t, (0, .22, .32), 0, huefte=-.02, sitz=True, fl=(-.17, -.3, .0), fr=(.17, -.3, .0), hl=(-.27, -.56, .68), hr=(.27, -.56, .68), hl_a='faust', hr_a='faust', kopf=(6 * sin(t * 2), 15 + 6 * sin(t * 4), 9 * sin(t * 2.1)), lid=.93, blinz=False, smile=.3)
        kam((lerp(-.9, .7, k), y - 3.5, .75), (0, y, 1.15), 24, 4 * sin(t * 2.2))
    return f
@shot(W(8), W(9))
def tor():
    startplatz((0, 16, 0), 1.3); g = roller(); h = L.held(); h.w.parent = g; m = mat('#3a4066', .5)
    for x in (-2.3, 2.3): rbox(m, (.5, .5, 3.9), None, (x, 3, 1.95), r=.06)
    rbox(mat('#22305c', .5), (5.2, .5, .95), None, (0, 3, 4.1), r=.08); text('SPACE PORT', .62, mat('#9fe4ff', emit=6), None, (0, 2.72, 4.08), font=F2); s_ = leer(None, (-2.0, 2.6, 1.0)); [rbox(mat('#e8302c' if i % 2 else '#ffffff', .4), (.5, .1, .16), s_, (.25 + .5 * i, 0, 0), r=.02) for i in range(8)]
    def f(t, k):
        y = -1.6 + t * 1.5 ; g.location = (0, y, 0); g.rotation_euler = (0, 0, pi); h.pose(t, (0, .22, .32), 0, huefte=-.02, sitz=True, fl=(-.17, -.3, .0), fr=(.17, -.3, .0), hl=(-.27, -.56, .68), hr=(.27, -.56, .68), hl_a='faust', hr_a='faust', kopf=(0, 8, 7 * sin(t * 3))); s_.rotation_euler = (0, -rad(78) * raus(t, .1, .9), 0); fahrt(ez(t, -.3, 1.2), ((.9, -4.6, .5), (0, 3, 2.5), 22), ((.5, -4.1, .9), (0, 4, 2.9), 22))
    return f
def steg():
    startplatz((0, 40, 0), 1.3); g = mat('#8c93ad', .4); rbox(g, (9, 1.7, .12), None, (0, 0, -.06 + .0), r=.02); [rohr(mat('#c43a34', .5), [(-4.5, .75, z), (4.5, .75, z)], .035) for z in (.45, .85)]; [rohr(mat('#c43a34', .5), [(x, .75, 0), (x, .75, .85)], .035) for x in range(-4, 5)]
@shot(W(9), W(9, .95))
def astro1():
    startplatz((0, 11, 0), 1.5); a = [L.astro(c) for c in ('#c98d68', '#8d5a3c', '#eab894', '#6b4430')]
    def f(t, k):
        for i, x in enumerate(a): x.pose(t + i, (-1.38 + i * .92, .6 + .5 * (i % 2) - t * .9, 0), 0, kopf=(0, 0, 0), lid=.3, braue=(0, -.4), smile=.15, hl=(-.34, -.12 * sin(t * 8), .48), hr=(.34, .12 * sin(t * 8), .48), hl_a='faust', hr_a='faust', **x.gang(t * 8))
        fahrt(k, ((.1, -3.9, .5), (0, 1, 1.45), 23), ((-.1, -4.4, .5), (0, 0, 1.4), 23))
    return f
def einstieg():
    startplatz((0, 30, 0), 1.3); w = mat('#f1f1f5', .35, coat=.3); zyl(w, 2.6, 9, None, (4.1, .6, 2.5), seg=64); [torus(mat('#e8622a', .4), 2.6, .09, None, (4.1, .6, z)) for z in (0.0, 3.1)]; rbox(mat('#2a2d3e', .5), (.3, 1.3, 2.05), None, (1.56, .5, 1.05), r=.06); rbox(mat('#ffd9a0', emit=3.), (.1, 1.0, 1.8), None, (1.43, .5, .98), r=.03); rbox(mat('#8c93ad', .4), (9, 1.9, .1), None, (-2.9, .4, .0), r=.02)
    [rohr(mat('#c43a34', .5), [(-7, 1.3, z), (1.4, 1.3, z)], .035) for z in (.5, .9)]; [rohr(mat('#c43a34', .5), [(x * .9 - 6, 1.3, 0), (x * .9 - 6, 1.3, .9)], .03) for x in range(9)]; licht('POINT', (.9, .1, 1.5), 50, '#ffc070', .3)
@shot(W(9, .95), W(10))
def astro2():
    einstieg(); a = [L.astro(c) for c in ('#c98d68', '#8d5a3c', '#eab894')]; h = L.held(); traegt(h)
    def f(t, k):
        for i, x in enumerate(a): X = .9 - i * .95 + t * .95; x.pose(t, (X, .45, .05), 90, hl=(-.34, -.12 * sin(t * 8), .48), hr=(.34, .12 * sin(t * 8), .48), hl_a='faust', hr_a='faust', **x.gang(t * 8 + i)); zeig(x.w, X < 1.35) if X > 1.3 else 0
        h.pose(t, (-2.15 + t * .95, .42, .05), 80, **TR, **muede(t), **h.gang(t * 8)); fahrt(k, ((-.7, -3.6, 1.1), (-.5, .5, 1.1), 26), ((-.3, -3.4, 1.2), (-.2, .5, 1.1), 26))
    return f
@shot(W(10), W(11))
def einsteigen():
    einstieg(); h = L.held(); L.karton(h.w, (-.44, -.16, .62), (0, rad(0), 0), .7)
    def f(t, k): h.pose(t, (.62, .2, .05), -5, kopf=(4, 2, 7), smile=1, lid=.45, hl=(-.34, -.4, .58), hr=(.4, -.48, .86 + .03 * sin(t * 7)), hr_a='daumen', hr_r=-90, auf=0); fahrt(ez(t, -.2, .8), ((.1, -2.6, 1.3), (.5, .2, 1.1), 27), ((.35, -2.1, 1.3), (.6, .2, 1.18), 27))
    return f
def zahl(s_, farbe='#ffcf3a', par=None): return text(s_, 3.2, mat(farbe, emit=5), par, (0, 5.7, 3.85), font=F2)
@shot(W(11), W(12))
def dame1():
    kontrolle(); d = L.dame(); text('LAUNCH', .95, mat('#9fe4ff', emit=4), None, (0, 5.7, 4.3), font=F2); text('READY', .7, mat('#5ef08a', emit=4), None, (0, 5.7, 3.2), font=F2)
    def f(t, k): d.pose(t, (0, 0, 0), 6, kopf=(5, 0, 0), braue=(.3, -.3), smile=.1, auf=sp(t) * .7, hr=(.36, -.22, lerp(.7, 1.22, raus(t, .2, .6))), hr_a='zeig', hl=(-.3, -.3, .6), blick=(0, 0)); fahrt(k, ((.5, -3.5, 1.3), (0, 0, 1.35), 26), ((.1, -2.7, 1.3), (0, 0, 1.35), 26))
    return f
@shot(W(12), W(13))
def drei():
    kontrolle(); z = zahl('3'); d = L.dame()
    def f(t, k): z.scale = (.5 + .5 * feder(t, 0, .4),) * 3; d.pose(t, (.0, .2, 0), 180, hr=(.4, -.2, 1.3), hr_a='zeig'); fahrt(k, ((0, -2.8, 1.4), (0, 5, 3.0), 23), ((0, -2.2, 1.6), (0, 5, 3.2), 23))
    return f
def crew(n=4):
    a = [L.astro(c) for c in ('#c98d68', '#8d5a3c', '#eab894', '#6b4430')[:n]]; h = L.held(); P = ((-.72, 1.9), (.72, 1.9), (-.95, .7), (.95, .7)); [sitz(x, y) for x, y in P]; sitz(0, .2); return a, h, P
@shot(W(13), W(14))
def zwei():
    innenraum(); a, h, P = crew(); L.karton(h.w, (0, -.5, .74), (0, 0, 0), .75); rbox(mat('#14182c', .3), (1.1, .1, .7), None, (0, 2.9, 2.5), r=.05); t_ = text('2', .62, mat('#ffcf3a', emit=5), None, (0, 2.83, 2.49), font=F2)
    def f(t, k):
        for i, (x, p) in enumerate(zip(a, P)): sitzt(x, t + i, *p, lid=.05, braue=(.3, .8), smile=-.6, blick=(0, 0))
        sitzt(h, t, 0, .2, hl=(-.28, -.5, .7), hr=(.28, -.5, .7), kopf=(4, 20, 14), lid=1, blinz=False, smile=.5); t_.scale = (.5 + .5 * feder(t, 0, .4),) * 3; fahrt(k, ((0, -2.9, 1.7), (0, .6, 1.25), 22), ((0, -2.5, 1.6), (0, .6, 1.25), 22))
    return f
@shot(W(14), W(15))
def eins():
    startplatz((0, 9, 0), 1.35); rbox(mat('#14182c', .3), (2.0, .3, 1.9), None, (-1.75, 2.5, 1.7), (0, 0, rad(12)), .08); zyl(mat('#22243a', .4), .1, 1, None, (-1.75, 2.6, .5)); t_ = text('1', 1.9, mat('#ffcf3a', emit=6), None, (-1.72, 2.32, 1.66), (rad(90), 0, rad(12)), font=F2); R = random.Random(2); r = [ball(mat('#d8d4ea', .9), None, (0, 0, -9), .5, seg=16) for _ in range(26)]
    def f(t, k):
        t_.scale = (.5 + .5 * feder(t, 0, .4),) * 3
        for i, o in enumerate(r): a = i * 2.4; q = (t * .9 + i / 26) % 1; o.location = (cos(a) * (.5 + 3 * q), 9 + sin(a) * (.5 + 2.4 * q), .25 + .5 * q); o.scale = (.3 + .7 * q,) * 3
        fahrt(k, ((.3, -2.2, .5), (-.1, 9, 5.0), 21), ((.3, -1.6, .5), (-.1, 9, 5.4), 21))
    return f
@shot(W(15), W(16))
def boom():
    startplatz((0, 60, 0), .1); R_ = rakete(None, (0, 11, 0), 1.35); fl = [ball(mat(c, emit=e), R_, (0, 0, -.5), .5, seg=24) for c, e in (('#ff6a1e', 12), ('#ffb32e', 16), ('#fff0b0', 22))]; fl += [ball(mat('#ff8a2a', emit=10), R_, (0, 0, 0), .2, seg=12) for _ in range(10)]; rn = random.Random(3); W_ = [(rn.uniform(0, 6.3), rn.uniform(.3, 1), rn.uniform(.35, .95)) for _ in range(170)]; r = [ball(mat(('#e9dcec', '#c8b8dc', '#f6c9a8')[i % 3], .95), None, sc=.1, seg=16) for i in range(170)]; l = licht('POINT', (0, 10, 1), 9000, '#ff8a3a', .8)
    def f(t, k):
        z = 9 * t * t + .6 * t; R_.location = (.03 * sin(t * 70), 11, z + .2); l.location = (0, 9.3, z + .3); l.data.energy = 9000 * clamp(t / .1)
        for i, o in enumerate(fl[:3]): q = (1.5, 1.05, .6)[i] * (1 + .12 * sin(t * 61 + i)); o.location = (0, 0, -q * .9); o.scale = (.62 * (1 - .22 * i), .62 * (1 - .22 * i), q * 1.5)
        for i, o in enumerate(fl[3:]): q = (t * 3 + i * .1) % 1; o.location = (.4 * sin(i * 9), .4 * cos(i * 7), -1.5 - 3 * q); o.scale = (.22 * (1 - q),) * 3
        for (a, v, s_), o in zip(W_, r): d = 7.5 * v * raus(t, -.05, 1.6); o.location = (cos(a) * d, 11 + sin(a) * d * .9, .3 + .9 * s_ * raus(t, 0, 1)); o.scale = (s_ * (.3 + 1.3 * raus(t, -.1, 1.1)),) * 3
        w = .09 * math.exp(-t * .8); kam((.4 + w * sin(t * 53), -4.5 + w * sin(t * 47), .9 + w * sin(t * 61)), (0, 11, 4.2 + z * .75), 21, 2 * sin(t * 40) * math.exp(-t * 2))
    return f
@shot(W(16), W(16, .62))
def lift1():
    innenraum(); a, h, P = crew(2)
    def f(t, k): q = sin(t * 47) * .012; sitzt(h, t, 0, .2, quetsch=-.1 + q * 2, kopf=(3 * sin(t * 39), -6, 2 * sin(t * 51)), lid=.3, blinz=False, auf=.75 + .2 * sin(t * 33), smile=.6, hl=(-.5, -.1, .55), hr=(.5, -.1, .55), braue=(.8, .3)); h.kk.scale = (1.08 + q, 1, .9 - q); [sitzt(x, t, *p, lid=.0, braue=(.5, 1), auf=.9, smile=-.5) for x, p in zip(a, P)]; kam((.02 * sin(t * 50), -1.45 - .3 * k, 1.2 + .02 * sin(t * 43)), (0, .2, 1.16), 24, 3 * sin(t * 30))
    return f
@shot(W(16, .62), W(17))
def lift2():
    innenraum(); a, h, P = crew(4); L.karton(h.w, (0, -.5, .74), (0, 0, 0), .75)
    def f(t, k):
        for i, (x, p) in enumerate(zip(a, P)): d = V((0, .2)) - V(p); sitzt(x, t + i, *p, kopf=(-p[0] * 30 if i > 1 else 0, 0, 0), blick=(-p[0] * .6, -.15), lid=.18, smile=-.3, braue=(.2, -.3))
        sitzt(h, t, 0, .2, hl=(-.28, -.5, .7), hr=(.4, -.5, .88), hr_a='daumen', hr_r=-90, kopf=(0, 0, 6), smile=1, lid=.5, auf=sp(t) * .6); fahrt(k, ((.3, -2.9, 1.5), (0, .6, 1.2), 22), ((0, -2.5, 1.5), (0, .6, 1.2), 22))
    return f
def schwebt(h, t, o, kipp, **k): return h.pose(t, o, kipp=kipp, **{**dict(fl=(-.16, -.05 + .05 * sin(t * 2), .05), fr=(.18, .08, .0), hl=(-.5, -.1, .75 + .06 * sin(t * 2)), hr=(.52, -.05, .8 + .06 * cos(t * 2))), **k})
@shot(W(17), W(18))
def wach():
    innenraum(); h = L.held()
    def f(t, k): schwebt(h, t, (0, .3, .55 + .05 * sin(t * 2)), (0, 12 + 8 * t), lid=lerp(1, .22, ez(t, .25, .5)) if t < .75 else lerp(.22, .4, ez(t, .75, 1)), blinz=False, smile=.2, braue=(ez(t, .25, .5), 0), blick=(sin(max(0, t - .5) * 6) * .6, .1)); fahrt(k, ((.1, -1.9, 1.75), (.1, .3, 1.78), 25, -4), ((0, -2.5, 1.7), (.1, .3, 1.6), 25, 4))
    return f
@shot(W(18), W(19))
def hut():
    innenraum(); h = L.held(); g = h.ex['kappe']
    def f(t, k): schwebt(h, t, (0, .35, .3), (0, 4), kopf=(0, -14 - 5 * k, 0), blick=(0, .9), lid=.2, auf=.45, braue=(1, 0), hr=(.4, -.3, 1.5)); q = raus(t, -.2, 1.2); g.location = (.04 * sin(t * 3), .02 - .05 * q, .2 + .5 * q); g.rotation_euler = (rad(-7 - 16 * q), rad(18 * sin(t * 1.6)), rad(40 * q)); fahrt(k, ((-.2, -2.3, 1.7), (0, .3, 1.8), 26), ((.1, -2.2, 1.8), (0, .3, 1.95), 26))
    return f
@shot(W(19), W(20))
def schweben():
    innenraum(); b, d = L.karton(None, (0, .5, .75), (rad(18), 0, rad(8)), 1.1); R = random.Random(2); st = [(L.pizzastueck(None, sc=1.9), R.uniform(0, 6), i) for i in range(6)]; kg = [ball(mat(('#ffc83d', '#c22a22', '#3f8a35')[i % 3], .35, coat=.3), None, (R.uniform(-.9, .9), R.uniform(-.3, .8), R.uniform(.8, 2.5)), R.uniform(.02, .05), seg=14) for i in range(26)]; h = L.held(); kl = [x.location.copy() for x in kg]
    def f(t, k):
        d.rotation_euler = (rad(-100 * raus(t, -.1, .6)), 0, 0); b.location = (0, .5, .75 + .06 * t); schwebt(h, t, (.95, 1.5, .5), (0, -20), blick=(-.6, -.1), lid=.2, auf=.6, kopf=(-10, 0, 0))
        for g, a, i in st: q = raus(t, -.3 + .03 * i, 1.3); w = i * 1.05 + t * .35; g.location = (.72 * cos(w) * q, .15 + .5 * sin(w) * q * .5, .95 + q * (.5 + .13 * i)); g.rotation_euler = (a + t * 1.1, t * .8 + i, a * 2 + t * .7)
        for x, l in zip(kg, kl): x.location = V((0, .4, .9)).lerp(l, raus(t, -.2, 1.3)) + V((.03 * sin(t + l.x * 9), 0, .04 * sin(t * 1.3 + l.y * 7)))
        fahrt(k, ((-.25, -2.5, 1.35), (0, .4, 1.4), 24, 3), ((.25, -2.1, 1.5), (0, .4, 1.5), 24, -4))
    return f
@shot(W(20), W(22))
def nickerchen():
    innenraum(); a = [L.astro(c) for c in ('#c98d68', '#8d5a3c', '#eab894')]; h = L.held()
    def f(t, k):
        for i, (x, p) in enumerate(zip(a, ((-.95, 2.1, .0), (.95, 2.1, .1), (0, 2.6, .5)))): x.pose(t + i, p, 0, lid=.12, smile=-.35, braue=(.2, -.5), blick=(-p[0] * .5, .1), hl=(-.2, -.3, .62), hr=(.2, -.3, .62))
        schwebt(h, t, (0, .5, 2.55 + .05 * sin(t * 2)), (0, 180 + 9 * sin(t * 1.4)), hl=(-.5, -.1, 1.35), hr=(.5, -.1, 1.35), auf=sp(t) if t > .4 else .9 * ez(t, 0, .2), lid=.3, smile=.8, braue=(.5, 0)); fahrt(k, ((0, -2.9, 1.4), (0, .6, 1.45), 23), ((0, -2.1, 1.4), (0, .6, 1.4), 23))
    return f
@shot(W(22), W(23))
def tuer():
    mars(True, True, 4, 30); w = mat('#3a4158', .5)
    for x in (-1, 1): rbox(w, (3, .5, 7), None, (x * 2.45, -1, 2), r=.05); rbox(mat('#f07a2c', .4), (.1, .56, 2.9), None, (x * 1.0, -1, 1.35), r=.02)
    rbox(w, (9, .5, 3), None, (0, -1.03, 4.27), r=.05); rbox(mat('#59617c', .4), (2, 4, .1), None, (0, -2.8, -.02), r=0); T_ = [rbox(mat('#c9cfdd', .35, metal=.3), (1.0, .2, 2.9), None, (x * .5, -1, 1.35), r=.04) for x in (-1, 1)]; h = L.held(); traegt(h); licht('AREA', (-1, -5, 3.4), 120, '#ffe0c0', 2, (0, -1, 2)); text('EXIT', .34, mat('#5ef08a', emit=5), None, (0, -1.28, 3.05), font=F2)
    def f(t, k):
        for x, o in zip((-1, 1), T_): o.location.x = x * (.5 + 1.0 * ez(t, .12, .85))
        h.pose(t, (0, -2.1 + .25 * t, .03), 180, **TR, kopf=(0, -4, 3), **h.gang(t * 5, .07, .04)); fahrt(ez(t, .2, 1.4), ((0, -5.3, 1.2), (0, 2, 1.55), 24), ((0, -4.5, 1.25), (0, 2, 1.6), 24))
    return f
@shot(W(23), W(24))
def rot():
    mars(True, True, 2, 40); kapsel_aussen((-2.6, 5.2, 0), .4); h = L.held(); traegt(h)
    def f(t, k): h.pose(t, (.1, .3 - .3 * t, 0), 10, **TR, kopf=(26 * sin(t * 2.6), -3, 0), blick=(sin(t * 2.6) * .7, .1), lid=.3, smile=.3, **h.gang(t * 6, .1, .06)); fahrt(ez(t, -.3, 1.4), ((.3, -2.3, 1.2), (0, .3, 1.3), 24), ((1.2, -5.6, 2.1), (-.4, 4, 2.2), 23))
    return f
def brille(h): [ball(mat('#111118', .05, coat=1.), h.kk, (x * .18, -.43, .055), (.165, .05, .125), (0, 0, x * rad(12))) for x in (-1, 1)]; rohr(mat('#111118', .1), [(-.06, -.485, .08), (0, -.49, .09), (.06, -.485, .08)], .018, h.kk)
@shot(W(24), W(25))
def strand():
    mars(True, True, 6, 30); h = L.held(); brille(h); k_ = mat('#2fb0c8', .6); rbox(k_, (1.0, .9, .09), None, (0, .05, .33), r=.03); rbox(k_, (1.0, .09, 1.25), None, (0, .68, .82), (rad(-24), 0, 0), .03); [rbox(mat('#fff3dc', .6), (.12, .095, 1.26), None, (x, .675, .822), (rad(-24), 0, 0), .03) for x in (-.3, .0, .3)]; [rohr(mat('#b98a5a', .6), [(x, -.4, .0), (x, .6, .62)], .035) for x in (-.5, .5)]
    zyl(mat('#e9e2d0', .5), .035, 3, None, (1.25, .5, 1.5), (0, rad(-6), 0)); B.schirm(None, (1.1, .5, 2.2), 1.5, .62); L.karton(None, (-1.0, .0, .06), (0, 0, .4), .9)
    gl = leer(h.kw, (.56, -.42, .5)); lathe(mat('#ffdf9a', .08, alpha=.6), [(0, 0), (.06, 0), (.085, .2), (.085, .2)], gl, seg=24); rohr(mat('#e8415a', .4), [(.02, 0, .05), (.05, 0, .32)], .012, gl)
    def f(t, k): h.pose(t, (0, .22, .07), 0, huefte=-.03, sitz=True, neig=(-16, 0), kopf=(6 * sin(t * 2), 8, 0), fl=(-.12, -.72, .02), fr=(.16, -.74, .02), flr=-40, frr=-40, hl=(-.34, .25, 1.3), hr=(.5, -.35, .78), hr_a='faust', smile=1, auf=sp(t) * .7); fahrt(k, ((-.5, -3.1, 1.3), (.15, .2, 1.05), 24), ((.1, -2.7, 1.3), (.15, .2, 1.1), 24))
    return f
@shot(W(25), W(26))
def wasser():
    mars(True, True, 8, 24); h = L.held(); torus(mat('#ffcf3a', .3, coat=.5), .36, .12, h.kw, (0, 0, .12)); [torus(mat('#ff6a8a', .35), .121, .012, h.kw, (.36 * cos(a), .36 * sin(a), .12), (rad(90), 0, a)) for a in (0, 1.05, 2.1, 3.14, 4.2, 5.2)]
    def f(t, k): h.pose(t, (0, 0, 0), 10, kopf=(30 * sin(t * 4.2), 4, 0), blick=(sin(t * 4.2) * .9, -.2), lid=.3, smile=-.5, hl=(-.55, -.15, .85), hr=(.55, -.15, .85), braue=(.5, .6)); fahrt(ez(t, .0, 1.1), ((0, -2.3, 1.25), (0, 0, 1.15), 25), ((-.4, -4.9, 1.7), (0, 3, 1.5), 23))
    return f
def klingel(): 
    g = leer(None, (0, 0, 0)); r = fels(.95, .1, 1.35, 1, fleck('#a5442a', '#c45a34', 1.6, .85, .6, 6)); rbox(mat('#e9dcc0', .4), (.2, .07, .34), None, (.3, -.98, 1.05), (rad(-4), 0, rad(-12)), .03); b = ball(mat('#e8342c', .25, coat=.6, emit=.4), None, (.295, -1.03, 1.09), (.058, .04, .058), seg=24); rbox(mat('#3a4066', .4), (.15, .02, .05), None, (.3, -1.02, .95), (rad(-4), 0, rad(-12)), .006); return r, b
@shot(W(26), W(27))
def klingeln():
    mars(True, True, 3, 24); r, b = klingel(); h = L.held(); L.karton(h.w, (-.42, -.3, .62), (0, 0, 0), .75)
    def f(t, k):
        q = ez(t, .35, .75); dr = ez(t, .72, .8) * (1 - ez(t, .95, 1.05)); h.pose(t, (-.42, -.95, 0), 62, kopf=(0, 2, 5), blick=(.1, -.1), lid=.5, hl=(-.34, -.44, .58), hr=(.08, lerp(-.35, -.55, q) - .03 * dr, lerp(.8, .99, q)), hr_a='zeig', smile=.4); b.location.y = -1.03 + .02 * dr; fahrt(k, ((-.3, -3.9, 1.2), (.0, -.6, 1.05), 27), ((.0, -3.2, 1.2), (.05, -.7, 1.1), 28))
    return f
@shot(W(27), W(28))
def dingdong():
    mars(True, True, 3, 24); r, b = klingel(); h = L.held(); traegt(h); a = L.alien(ALF[1], arten=2); no = [text('!' , .5, mat('#ffcf3a', emit=3), None, (.95, -.5, 2.6), font=F2)]
    def f(t, k):
        w = math.exp(-t * 2) * .06; r.location.x = .95 + w * sin(t * 55); q = feder(t, .38, .45); a.pose(t, (1.15, .55, lerp(-.3, 1.02, q)), -12, blick=(-.8, -.35), auf=.5 * clamp(q), lid=.02, blinz=False); h.pose(t, (-.75, -.9, 0), 30, **TR, kopf=(8, -5, 0), blick=(.6, .4), smile=1, lid=.45); no[0].scale = (max(.001, feder(t, .5, .4)),) * 3; no[0].location = (.35, .2, 2.35); fahrt(k, ((-.2, -4.3, 1.1), (.2, 0, 1.45), 24), ((-.1, -3.8, 1.1), (.2, 0, 1.5), 24))
    return f
def reihen(nx, ny, dx=.95, dy=1.05, y0=3, gang=1.0, ver=.18, seed=3):
    rn = random.Random(seed); return [((i - nx / 2 + .5) * dx + (gang if i >= nx / 2 else -gang) + rn.uniform(-ver, ver) + (.3 if j % 2 else 0) * 0, y0 + j * dy + rn.uniform(-ver, ver)) for j in range(ny) for i in range(nx)]
@shot(W(28), W(29))
def tausende():
    mars(False, True, 9, 0); N_ = aliennetze(); P = reihen(34, 36, y0=1.5, gang=.55); M = menge(N_, P, zu=(0, -2)); h = L.held(); traegt(h)
    def f(t, k):
        for i, (o, (x, y)) in enumerate(zip(M, P)): s_ = .0 + math.hypot(x, y) * .03 + (i % 7) * .025; q = feder(t, s_, .5); o.location.z = -1.9 + 1.9 * q; o.hide_render = q <= 0
        h.pose(t, (0, -1.4, 0), 180, **TR, quetsch=.05 * sin(t * 3)); fahrt(ez(t, 0, 1.7), ((0, -4.4, 1.1), (0, 3, 1.4), 23), ((0, -6.8, 5.6), (0, 9, .6), 23))
    return f
@shot(W(29), W(30))
def starren():
    mars(False, True, 9, 0); N_ = aliennetze(); menge(N_, reihen(16, 9, .95, 1.1, 2.6, 0), zu=(0, -6)); a = [L.alien(ALF[i], arten=i % 3) for i in (0, 2, 1)]
    def f(t, k):
        for x, p in zip(a, ((-.98, 1.3), (.0, 1.5), (.98, 1.3))): x.pose(t, (*p, 0), -p[0] * 12, blick=(0, .0), lid=.0, blinz=False, smile=0, puls=0)
        fahrt(k, ((-.45, -1.35, 1.3), (-.1, 1.4, 1.3), 24), ((.45, -1.15, 1.3), (.1, 1.4, 1.3), 24))
    return f
def hof(hoch=False, s=9, nx=16, ny=12, y0=.2, tag=True):
    mars(False, tag, s, 0); N_ = aliennetze(hoch=hoch); P = reihen(nx, ny, .95, 1.05, y0, 1.35); return N_, P, menge(N_, P, zu=(0, 6))
@shot(W(30), W(31))
def gasse():
    N_, P, M = hof(ny=16, y0=-3.5); thron(0, 13); k_ = L.koenig(); rbox(mat('#b8203a', .8), (1.9, 20, .03), None, (0, 3, .01), r=0); [o.__setattr__('rotation_euler', (0, 0, -math.copysign(1.35, x) + 0)) for o, (x, y) in zip(M, P)]
    def f(t, k): sitzt(k_, t, 0, 12.75, blick=(0, -.1), braue=(0, -.5)); k_.w.location.z = .58; fahrt(ez(t, -.2, 1.2), ((0, -6.5, 1.25), (0, 13, 2.7), 24), ((0, -1.2, 1.35), (0, 13, 2.7), 26))
    return f
@shot(W(31), W(32))
def derkoenig():
    mars(False, True, 9, 0); thron(0, 0); k_ = L.koenig(); menge(aliennetze(), [(x * 1.0, y) for x in (-5, -4, -3, 3, 4, 5) for y in (.5, 1.6, 2.7)], zu=(0, -4))
    def f(t, k): sitzt(k_, t, 0, -.25, kopf=(0, 8, 0), blick=(0, -.45), braue=(0, -1), smile=-.5, lid=.3, blinz=False); k_.w.location.z = .58; fahrt(ez(t, -.1, .9), ((.3, -5.0, 1.2), (0, 0, 2.9), 24), ((0, -3.9, 1.6), (0, 0, 3.15), 24))
    return f
def audienz(voll=True):
    mars(False, True, 9, 0); k_ = L.koenig(); h = L.held(); thron(0, 6.2); N_ = aliennetze(); menge(N_, [(x * 1.0 + .3 * (y % 2 > 1), 1.2 + y) for x in range(-8, 9) if abs(x) > 2 for y in range(5)], zu=(0, 0)); return k_, h
@shot(W(32), W(33))
def du():
    k_, h = audienz(); bx = L.karton(h.w, (0, -.56, .8), (0, 0, 0), .9)
    def f(t, k): k_.pose(t, (.55, 1.0, 0), -6, kopf=(-8, 22, 0), blick=(-.3, -.6), braue=(0, -.8), smile=-.3); h.pose(t, (-.75, .1, 0), 150, **{**TR, 'hl': (-.21, -.44, .76), 'hr': (.21, -.44, .76)}, kopf=(0, -16, 0)); fahrt(k, ((-.5, -3.9, 1.2), (.05, .8, 1.85), 25), ((-.35, -3.7, 1.2), (.05, .8, 1.9), 25))
    return f
@shot(W(33), W(34))
def preis():
    k_, h = audienz(); b = leer(h.kw, (.36, -.46, .8), (rad(6), 0, rad(-8))); rbox(mat('#fffdf4', .7), (.3, .012, .46), b, r=.005); text('MARIO?', .05, mat('#333333', .6), b, (0, -.008, .17)) if 0 else None; text('PIZZA', .07, mat('#d8302c', .6), b, (0, -.009, .16), font=F2, ex=.001); text('12.99', .1, mat('#22243a', .6), b, (0, -.009, -.02), font=F2, ex=.001); L.karton(h.w, (-.42, -.3, .6), (0, 0, 0), .7)
    def f(t, k): h.pose(t, (0, -.6, 0), 0, auf=sp(t), smile=.8, lid=.4, kopf=(4 * sin(t * 5), -2, 5), hl=(-.34, -.44, .56), hr=(.36, -.44, .88 + .02 * sin(t * 9)), hr_a='faust', braue=(.5, 0)); k_.pose(t, (.35, 1.1, 0), 0, kopf=(0, 16, 0), blick=(-.2, -.5), braue=(.3, .2), lid=.1); fahrt(k, ((.1, -2.9, 1.35), (.1, 0, 1.42), 25), ((0, -2.5, 1.35), (.06, 0, 1.38), 25))
    return f
@shot(W(34), W(35))
def biss():
    k_, h = audienz(); s_ = L.pizzastueck(k_.kw, (0, -.4, .5), (rad(-60), 0, 0), 1.5); h.w.location = (0, 0, -30); R = [ball(mat('#ffc83d', .4), None, sc=.03, seg=10) for _ in range(12)]
    def f(t, k):
        q = ez(t, .15, .55); n = t > .6; k_.pose(t, (0, 1, 0), 0, kopf=(0, 6, 0), blick=(0, -.6 * (1 - q)), auf=q * 1.2 if not n else .25 + .25 * abs(sin(t * 13)), lid=.1 if n else .25, braue=(ez(t, .6, .9), 0), hr=(.2, -.46, lerp(.68, .9, q)), hr_a='faust', hl=(-.2, -.46, lerp(.68, .9, q)), hl_a='faust', smile=.5); s_.location = (0, lerp(-.6, -.55, q), lerp(.3, .5, q)); s_.scale = (2.3, 2.3, 2.3 if not n else 1.5); s_.rotation_euler = (rad(-14), pi, 0)
        for i, o in enumerate(R): u = max(0, t - .58); o.hide_render = u <= 0; o.location = ((i - 5.5) * .25 * u * 2, -.1 - .5 * u, 2.1 + (1 + i % 4 * .4) * u - 4.5 * u * u)
        fahrt(k, ((.3, -3.3, 2.0), (0, 1, 2.15), 25), ((0, -2.5, 2.2), (0, 1, 2.3), 26))
    return f
def leucht(v): [setattr(m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'], 'default_value', v) for m in D.materials if m.name.startswith('fuehler')]
@shot(W(35), W(36))
def leuchten():
    N_, P, M = hof(True, nx=22, ny=22, y0=-1.5, tag=False); S.world.node_tree.nodes['Background'].inputs[1].default_value = .55; [setattr(o.data, 'energy', o.data.energy * .5) for o in D.objects if o.type == 'LIGHT']; thron(0, 8); k_ = L.koenig(gr=2.1); ls = [licht('POINT', (x, y, 2.6), 1, '#ffd84a', .5) for x, y in ((-3, 0), (3, 0), (-5, 6), (5, 6), (0, 3.5))]; [setattr(o, 'rotation_euler', (0, 0, random.Random(i).uniform(-.4, .4))) for i, o in enumerate(M)]; zs = [o.scale.x for o in M]
    def f(t, k):
        q = feder(t, .1, .5); leucht(.1 + 6 * clamp(q, 0, 1.2)); [setattr(l.data, 'energy', 90 * q) for l in ls]; k_.pose(t, (0, 6.2, .6), 0, auf=.9, smile=1, lid=.05, hl=(-.6, -.1, 1.35), hr=(.6, -.1, 1.35), huefte=.05 * abs(sin(t * 9)), braue=(1, 0))
        for i, o in enumerate(M): o.location.z = .22 * abs(sin(t * 8 + i * 1.7)) * clamp(q)
        fahrt(ez(t, 0, 1.5), ((0, -2.2, 1.9), (0, 6, 2.6), 24), ((0, -6.5, 4.6), (0, 6, 2.0), 24))
    return f
def statue(loc, sc):
    h = L.held(); traegt(h); h.pose(.3, smile=1, lid=.45, blinz=False, **{**TR, 'hr': (.5, -.1, 1.3), 'hr_a': 'daumen', 'hr_r': -90}); me = fest(h.w); weg(h.w); m = mat('#ffbe2e', .28, sss=.15, coat=.6); [me.materials.__setitem__(i, m) for i in range(len(me.materials)) if me.materials[i].name[:7] not in ('#0b0a10', '#7a3213', '#3a0d12')]; dz = mat('#e8981c', .5)
    o = kopie(me, loc, (0, 0, 0), sc); zyl(mat('#8a3422', .85, bump=4.), .7 * sc, .5, None, (loc[0], loc[1], .25)); zyl(mat('#f2b21c', .25, metal=1.), .6 * sc, .35, None, (loc[0], loc[1], .62)); rn = random.Random(8); [ball(m, None, (loc[0] + rn.uniform(-.55, .55) * sc, loc[1] - .3 * sc, .75 - .1 * i % .3), (.05 * sc, .05 * sc, .12 * sc), seg=16) for i in range(8)]; return o
@shot(W(36), W(37))
def denkmal():
    N_, P, M = hof(True, nx=24, ny=9, y0=-3.0); o = statue((0, 12, .8), 5.2); h = L.held(); [setattr(x, 'rotation_euler', (0, 0, pi)) for x in M]; R = random.Random(1); kf = [ball(mat(c, .5), None, sc=(.07, .01, .05), seg=8) for c in ('#ff5a5a', '#ffd24a', '#5ad0ff', '#7ae07a') * 22]; kp = [(R.uniform(-5, 5), R.uniform(-3, 9), R.uniform(2, 12), R.uniform(0, 6)) for _ in kf]
    def f(t, k):
        q = feder(t, -.1, .7); o.scale = (5.2 * (2 - q) ** .3 if q < 1 else 5.2, 5.2, 5.2 * q); h.pose(t, (0, -2.6, 0), 180, kopf=(0, -26, 0), hl=(-.5, -.1, 1.3), hr=(.5, -.1, 1.3))
        for x, (a, b, c, d) in zip(kf, kp): x.location = (a + .2 * sin(t * 3 + d), b, c - t * 1.6); x.rotation_euler = (t * 5 + d, t * 4, d)
        for i, x in enumerate(M): x.location.z = .15 * abs(sin(t * 8 + i * 1.7))
        fahrt(ez(t, -.2, 1.9), ((0, -5.6, .9), (0, 10, 4.2), 22), ((.9, -6.4, 2.4), (0, 10, 4.9), 21))
    return f
@shot(W(37), W(39))
def selfie():
    mars(False, True, 9, 0); statue((2.3, 9, .6), 3.6); N_ = aliennetze(True); menge(N_, [(x * 1.0, 2.2 + y * 1.1) for x in range(-7, 8) for y in range(4)], zu=(0, -3)); h = L.held(); k_ = L.koenig(); rohr(mat('#22232c', .4), [(.42, -.5, .9), (.3, -1.3, 1.15)], .018, h.w)
    def f(t, k): h.pose(t, (.1, -.3, 0), 2, kopf=(5 * sin(t * 2.4), -4, 7), auf=sp(t) * 1.1 if t > .35 else .1, smile=1, lid=.42, hl=(-.5, -.2, 1.15 + .07 * sin(t * 9)), hr=(.42, -.48, .92), hr_a='faust', braue=(.6, 0)); k_.pose(t, (-.75, 1.2, -.25), 8, kopf=(4, 14, -6), blick=(.1, -.3), smile=.9, lid=.15, hr=(.42, -.35, 1.0), hr_a='daumen', hr_r=-90); w = .02; kam((.15 + w * sin(t * 2.3), -2.35 + .1 * k, 1.5 + w * sin(t * 3.1)), (.0, .2, 1.5), 22, -5 + 2 * sin(t * 1.9))
    return f
def nachthof():
    mars(False, False, 9, 0); N_ = aliennetze(); menge(N_, [(x * 1.0, 3 + y * 1.1) for x in range(-9, 10) for y in range(6)], zu=(0, -3))
@shot(W(39), W(40))
def zeigen():
    nachthof(); k_ = L.koenig(); h = L.held()
    def f(t, k): q = raus(t, .1, .6); k_.pose(t, (.5, 1.1, 0), -14, kopf=(-10, -16 * q, 0), blick=(-.5, .7 * q), auf=.3, smile=-.1, hl=(-.45, -.3, lerp(.6, 1.55, q)), hl_a='zeig', braue=(.3, .3)); h.pose(t, (-.8, .1, 0), 20, kopf=(0, -24 * ez(t, .3, .8), 0), blick=(0, .9), lid=.3); fahrt(ez(t, 0, 1.4), ((.2, -4.4, .9), (-.1, .8, 1.7), 24), ((.2, -4.2, .7), (-.3, .8, 2.5), 23))
    return f
@shot(W(40), W(41))
def punkt():
    himmel('#050920', '#2a1644', .8); sterne(700, seed=12, minz=-.2, gr=.1); e = ball(mat('#4aa8ff', emit=4), None, (0, 40, 12), .4, seg=24); r_ = torus(mat('#ffffff', emit=4), 1.5, .05, None, (0, 40, 12), (rad(73), 0, 0)); hd = ob(hand('zeig'), mat('#a58be0', .48), None, (0, 0, 0), sc=3.4); a = rohr(mat('#a58be0', .48), [(0, 0, 0)] * 2, .2); licht('AREA', (-2, -1, 2), 260, '#ffd9c0', 2, (.6, 4, 0))
    def f(t, k):
        q = raus(t, -.1, .45); z = V((.34, 3.6, .22 - 1.1 * (1 - q))); r = V((-.28, .3, .8)).normalized(); hd.location = z; hd.rotation_mode = 'QUATERNION'; hd.rotation_quaternion = (-r).to_track_quat('Z', 'Y'); setz(a, [z - r * .05, z + V((.5, -.9, -1.4))]); s_ = feder(t, .45, .45); r_.scale = (max(.001, s_) * .8,) * 3; e.scale = (.4 * (1 + .15 * sin(t * 7)),) * 3; fahrt(ez(t, .2, 1.6), ((0, 0, 0), (0, 40, 11), 24), ((0, 0, 0), (0, 40, 11.0), 30))
    return f
def zettel(par, loc, rot, sc):
    g = leer(par, loc, rot, sc); rbox(mat('#fffdf4', .75), (.62, .012, .92), g, r=.006); text('ONE PIZZA', .085, mat('#22243a', .6), g, (0, -.009, .33), font=F2, ex=.001); [quads(mat('#b9b4a6', .7), [((0, -.0085, z), (.24, 0, 0), (0, 0, .005))]).__setattr__('parent', g) for z in (.25, .05 + .2 - .02, -.3)]
    a = text('12 MARS', .15, mat('#d8302c', .6), g, (0, -.009, .1), font=F2, ex=.001); b = text('STREET', .15, mat('#d8302c', .6), g, (0, -.009, -.1), font=F2, ex=.001); text('30 MIN OR FREE', .05, mat('#22243a', .6), g, (0, -.009, -.37), font=F2, ex=.001); return g
@shot(W(41), W(42))
def lesen():
    nachthof(); h = L.held(); z = zettel(h.kw, (0, -.5, .48), (rad(-30), 0, pi), .5); k_ = L.koenig()
    def f(t, k): h.pose(t, (0, -.4, 0), -6, kopf=(0, 18, 0), blick=(0, lerp(-.7, -.95, k)), lid=.4, smile=-.1, hl=(-.17, -.48, .8), hr=(.17, -.48, .8), hl_a='faust', hr_a='faust', braue=(.2, .3)); k_.pose(t, (.75, 1.1, 0), -14, kopf=(-14, 24, 0), blick=(-.5, -.6), lid=.2); fahrt(k, ((-.5, -3.0, 1.3), (.1, 0, 1.3), 25), ((-.2, -2.4, 1.35), (.05, 0, 1.28), 25))
    return f
def zettelpov(a, b):
    nachthof(); g = pov(); z = zettel(g, (0, .03, -1.22), (rad(-86), 0, 0), 1.05)
    def f(t, k): kam((0, -2.6, 1.9), (0, 3, .6), 28); q = ez(t, 0, .8); g.location = V(a).lerp(V(b), q) + V((.006 * sin(t * 9), .006 * sin(t * 11), 0))
    return f
@shot(W(42), W(43))
def mars_(): return zettelpov((0, -.02, .0), (0, -.08, .12))
@shot(W(43), W(44))
def street_(): return zettelpov((0, .04, .12), (0, .12, .3))
@shot(W(44), W(45))
def ohnein():
    nachthof(); h = L.held()
    def f(t, k): q = ez(t, .05, .3); h.pose(t, (0, 0, 0), 0, kopf=(0, -6, 3 * sin(t * 30) * q), lid=lerp(.5, -.05, q), blinz=False, auf=1.25 * q, smile=-.6, braue=(1.3 * q, .9), hl=(-.42, -.28, 1.12), hr=(.42, -.28, 1.12), hl_r=90, hr_r=-90); fahrt(ez(t, 0, .8), ((0, -3.0, 1.3), (0, 0, 1.2), 25), ((0, -1.55, 1.3), (0, 0, 1.28), 23))
    return f
@shot(W(45), W(46))
def weit():
    mars(False, False, 9, 0); N_ = aliennetze(); menge(N_, [(x * 1.02, y * 1.08) for x in range(-22, 23) for y in range(-16, 22) if math.hypot(x, y * 1.05) > 2.2], zu=(0, 0)); h = L.held(); k_ = L.koenig()
    def f(t, k): h.pose(t, (0, 0, 0), 0, kopf=(0, -30, 0), auf=1.3, lid=0, blinz=False, hl=(-.5, -.1, 1.35), hr=(.5, -.1, 1.35)); k_.pose(t, (.3, 1.7, 0), 0, kopf=(0, 20, 0), blick=(0, -.5)); q = clamp(t / .75) ** 1.6; kam((0, lerp(-2.6, -11, q), lerp(2.4, 15, q)), (0, lerp(.3, 3, q), lerp(1.2, 0, q)), 24, 8 * q)
    return f
@shot(W(46), W(47))
def planet():
    himmel('#03061a', '#0a0e2c', .6); sterne(900, seed=3, minz=-.97, gr=.11); p = ball(fleck('#8f2f18', '#dd6c34', 1.7, .8, .8, 8), None, (0, 0, 0), 5, seg=96); ball(mat('#ff9a6a', emit=.5, alpha=.1), None, (0, 0, 0), 5.16, seg=64); licht('SUN', (-6, -7, 6), 4.2, '#ffe6c8', 1, (0, 0, 0)); t_ = text('MARS', 3.0, mat('#ff4a30', emit=8), None, (0, -5.9, .15), font=F2, ex=.12); g = ball(mat('#ffcf3a', emit=6), None, (0, -5, 3.0), .1)
    e = ball(fleck('#1f5fd0', '#3fa04e', 1.6, .4, .1, 5, lo=.48, hi=.55), None, (5.5, 30, 13), 1.3)
    def f(t, k): p.rotation_euler = (.2, .1, t * .12); t_.scale = (max(.001, feder(t, .08, .5)),) * 3; q = raus(t, -.15, 1.0); kam((0, lerp(-9, -25, q), lerp(1, 2.5, q)), (0, 0, lerp(0, .8, q)), 25, lerp(14, 0, q))
    return f
@shot(W(47), W(48))
def bestellen1():
    k_, h = audienz()
    def f(t, k): k_.pose(t, (.5, 1.0, 0), -14, kopf=(-10, 20, 0), blick=(-.4, -.6), auf=sp(t), smile=.6, lid=.12, hl=(-.4, -.45, .95), hl_a='offen', braue=(.6, 0)); h.pose(t, (-.8, .0, 0), 25, kopf=(0, -12, -6), lid=.1, smile=-.7, blick=(.5, .5), braue=(.3, 1)); fahrt(k, ((-.1, -4.2, 1.5), (-.05, .7, 1.75), 25), ((-.1, -3.8, 1.5), (0, .7, 1.8), 25))
    return f
@shot(W(48), W(49))
def bestellen2():
    N_, P, M = hof(True, nx=22, ny=16, y0=2.2); k_ = L.koenig(); h = L.held(); g = leer(k_.kw, (0, -.52, .3)); rbox(mat('#fff3dc', .6), (1.15, .04, .62), g, r=.03); text('10,000', .29, mat('#d8302c', .5), g, (0, -.026, .1), font=F2); text('PIZZAS', .2, mat('#22243a', .5), g, (0, -.026, -.15), font=F2); [setattr(o, 'rotation_euler', (0, 0, random.Random(i).uniform(-.4, .4))) for i, o in enumerate(M)]
    def f(t, k):
        k_.pose(t, (0, .9, .0), 0, kopf=(0, 4, 4 * sin(t * 5)), auf=sp(t) * 1.1, smile=.9, lid=.08, hl=(-.5, -.5, .66), hr=(.5, -.5, .66), hl_a='faust', hr_a='faust', braue=(.8, 0), huefte=.03 * abs(sin(t * 8))); h.pose(t, (-1.55, -.2, 0), 14, smile=-.8, lid=.25, kopf=(0, 4, 8), blick=(0, 0), braue=(.2, 1.1)); leucht(3)
        for i, o in enumerate(M): o.location.z = .2 * abs(sin(t * 8 + i * 1.7))
        fahrt(ez(t, 0, 1.6), ((-.2, -4.0, 1.6), (-.2, 1, 1.6), 24), ((0, -5.6, 2.6), (0, 2, 1.7), 24))
    return f
@shot(W(49), W(50))
def dort():
    vorort(); schild('MARS STREET', (-1.35, -1.6), h=2.2, b=2.3); o = L.opa()
    def f(t, k): o.pose(t, (.35, 1.7, .2), 0, hl=(-.2, -.3, .6), hr=(.2, -.3, .6)); fahrt(ez(t, -.1, 1.2), ((-1.5, -4.0, 2.3), (-1.2, 0, 2.2), 26), ((-.5, -6.2, 1.7), (-.3, 1, 1.9), 25))
    return f
def uhr(x, y, z, g=.42):
    e = leer(None, (x, y, z), sc=g); zyl(mat('#7b4a22', .4, coat=.4), 1.12, .2, e, rot=(rad(90), 0, 0)); zyl(mat('#fffdf4', .5), .98, .22, e, rot=(rad(90), 0, 0)); [rbox(mat('#22243a', .5), (.06, .03, .17), e, (.8 * sin(i * pi / 6), -.12, .8 * cos(i * pi / 6)), (0, i * pi / 6, 0), .01) for i in range(12)]; z_ = []
    for l, b in ((.48, .09), (.72, .06)): q = leer(e, (0, -.14, 0)); rbox(mat('#22243a' if b > .07 else '#d8302c', .5), (b, .03, l), q, (0, 0, l / 2 - .06), r=.01); z_.append(q)
    return z_
def warten(netz=False):
    vorort(); o = L.opa(); u = uhr(.98, 2.55, 2.2, .33)
    if netz: [rohr(mat('#f4f4f8', .6), p, .0045, o.w) for p in ([(.3, .05, 1.35), (.45, .05, 1.0), (.33, .02, .7)], [(.38, .05, 1.2), (.5, .05, .95), (.3, .02, .85)], [(.44, 0, 1.3), (.36, .05, 1.05), (.45, .05, .8)])]
    return o, u
@shot(W(50), W(51))
def opa1():
    o, u = warten()
    def f(t, k):
        q = ez(t, .7, 1.1); o.pose(t, (0, 1.55, .2), 0, kopf=(-36 * q, -14 * q, 0), blick=(-.0 + .7 * q, .3 * q), smile=-.3, hl=(-.2, -.3, .62), hr=(.2, -.3, .62), hl_a='faust', hr_a='faust', braue=(.2 * q, -.3)); u[0].rotation_euler = (0, t * 2.2, 0); u[1].rotation_euler = (0, t * 22, 0); fahrt(ez(t, 0, 1.9), ((-.3, -2.0, 1.4), (0, 1.5, 1.35), 24), ((.3, -1.3, 1.6), (.35, 1.6, 1.62), 25))
    return f
@shot(W(51), W(52))
def spaet():
    o, u = warten(True); rbox(mat('#ffffff', .6), (.62, .03, .7), None, (-.98, 2.58, 1.95), r=.015); rbox(mat('#d8302c', .5), (.62, .035, .17), None, (-.98, 2.575, 2.22), r=.012); ms = [text(m, .24, mat('#22243a', .6), None, (-.98, 2.555, 1.88), font=F2) for m in ('JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG')]
    def f(t, k):
        n = min(7, int(t / .11)); [setattr(m, 'hide_render', i != n) for i, m in enumerate(ms)]; u[0].rotation_euler = (0, t * 9, 0); u[1].rotation_euler = (0, t * 50, 0); o.pose(t, (0, 1.55, .2), 0, hl=(-.2, -.3, .62), hr=(.2, -.3, .62), hl_a='faust', hr_a='faust', lid=.5, smile=-.5, braue=(0, -.8), blinz=t > .9); fahrt(k, ((-.25, -1.5, 1.6), (-.25, 1.6, 1.6), 24), ((-.12, -1.1, 1.6), (-.15, 1.6, 1.58), 24))
    return f
@shot(W(52), W(53))
def gratis():
    o, u = warten(); g = leer(None); b, d = L.karton(g, (0, 0, 0), sc=.95); [rohr(mat('#f4f4f8', .6), [(x * .26, y * .26, .03), (x * .55, y * .55, 1.0)], .008, g) for x in (-1, 1) for y in (-1, 1)]
    B.schirm(g, (0, 0, .95), .78, .5, 10)
    def f(t, k):
        q = clamp(t / .5); z = lerp(3.0, .9, 1 - (1 - q) ** 2); g.location = (.05 * sin(t * 4) * (1 - q), 1.05, z); a = ez(t, .25, .5); o.pose(t, (0, 1.55, .2), 0, kopf=(0, lerp(-22, 2, ez(t, .35, .6)), 0), blick=(0, lerp(.9, -.5, a)), smile=1, auf=.9 * ez(t, .3, .5) if t < .9 else .5, lid=.15, braue=(1, .2), hl=(-.26, -.5, .66), hr=(.26, -.5, .66), huefte=.05 * abs(sin(max(0, t - .5) * 9))); fahrt(k, ((.15, -2.0, 1.6), (0, 1.4, 1.75), 24), ((0, -1.6, 1.5), (0, 1.4, 1.6), 24))
    return f
def laden(h):
    h.ex['kappe'].hide_render = True; rbox(mat('#b5573a', .7), (3.2, .9, 1.0), None, (0, -.75, .5), r=.05) ; rbox(mat('#e9dcc0', .35, coat=.3), (3.5, 1.1, .1), None, (0, -.8, 1.03), r=.03); [rbox(mat(L.ROT, .5), (.14, .14, 3.0), None, (x * 1.62, -.3, 1.5), r=.03) for x in (-1, 1)]; markise(0, -.3, 3.0, 3.6, 12); rbox(mat('#281634', .6), (3.3, .18, .8), None, (0, -.3, 3.65), r=.08); text('MARS PIZZA', .55, mat('#ff5040', emit=7), None, (0, -.42, 3.62), font=F2, ex=.03)
    [L.karton(None, (-1.15, -.8, 1.14 + .1 * i), (0, 0, .15 * (-1) ** i), .85) for i in range(6)]; L.pizza(None, (.5, -.95, 1.11), sc=1.2); licht('AREA', (0, -.2, 2.9), 60, '#ffc070', 1.5, (0, .3, 0)); rbox(mat('#6a3e22', .6), (2.4, .8, .36), None, (0, .25, .18), r=.03)
def chefmuetze(h): zeig(h.ex['kappe'], False); w = mat('#fbf8f2', .6); g = leer(h.kk, (0, .03, .3), (rad(-6), 0, rad(0)), 1.13); lathe(w, rund([(.38, 0), (.39, .2), (.39, .22)], 4, .4), g, sc=(1, .9, 1)); [ball(w, g, (.25 * cos(a), .23 * sin(a), .32), (.2, .19, .17), seg=24) for a in [i * pi / 3 for i in range(6)]]; ball(w, g, (0, 0, .38), (.26, .25, .17)); L.pizzastueck(g, (0, -.37, .11), sc=.8)
@shot(W(53), W(54))
def unddu():
    mars(True, False, 9, 10); h = L.held(); laden(h); chefmuetze(h)
    def f(t, k): h.pose(t, (0, .2, .36), 0, kopf=(3 * sin(t * 2), 8, 5), lid=.55, smile=-.05, hl=(-.34, -.55, .78), hr=(.34, -.55, .78), blick=(0, 0)); fahrt(k, ((0, -4.9, 1.6), (0, 0, 1.95), 27), ((0, -4.5, 1.65), (0, 0, 1.95), 27))
    return f
@shot(W(54), ENDE)
def ende():
    mars(False, False, 9, 0); h = L.held(); laden(h); chefmuetze(h); N_ = aliennetze(); P = [(-.1 + .5 * sin(j * .5) + (i - 1.5) * .95, -2.5 - j * 1.02) for j in range(3) for i in range(4)] + [((i - 9.5) * 1.0 + .2 * (j % 2), -5.7 - j * 1.05) for j in range(26) for i in range(20)]; M = menge(N_, P, zu=(0, 60)); k_ = L.koenig(gr=1.5)
    def f(t, k):
        h.pose(t, (0, .2, .36), 0, kopf=(4 * sin(t * 3), 2, 6), lid=.5, smile=.9, auf=sp(t) * .5, hl=(-.36, -.5, .8), hr=(.42, -.48, 1.0 + .03 * sin(t * 7)), hr_a='daumen', hr_r=-90); k_.pose(t, (1.9, .1, 0), -12, smile=.9, blick=(-.4, -.2), auf=.3 + .3 * abs(sin(t * 9)), hl=(-.4, -.4, 1.0), hl_a='daumen', hl_r=90); leucht(3)
        for i, o in enumerate(M): o.location.z = .1 * abs(sin(t * 6 + i * 1.7))
        q = ez(t, .15, ENDE - W(54)); kam((lerp(0, .0, q), lerp(-2.3, -19, q), lerp(1.95, 9.5, q)), (0, lerp(0, -5, q), lerp(1.8, .6, q)), lerp(27, 23, q))
    return f
