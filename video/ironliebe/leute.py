# Besetzung: eigene Figuren für "Iron Man's suit is so freaking in love"
from kit import *
LICHT = []
ROT, GOLD, TUERKIS = '#d0221e', '#ffc23c', '#7fe6ff'
def herz(m, par=None, loc=(0, 0, 0), rot=(rad(90), 0, 0), sc=.1, dick=.22, bev=.16):  # pralles Herz in der XY-Ebene
    def f(b_, n=56, k=9):
        P = [(1.05 * 16 * sin(a) ** 3 / 17, (13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a) + 2.5) / 17) for a in [2 * pi * i / n for i in range(n)]]; R_ = []
        for j in range(-k + 1, k): w = j / k * pi / 2; r = cos(w) ** .55; z = .5 * sin(w); R_.append([b_.verts.new((x * r, y * r, z)) for x, y in P])
        for A, B in zip(R_, R_[1:]): [b_.faces.new((A[i], A[(i + 1) % n], B[(i + 1) % n], B[i])) for i in range(n)]
        for A, z in ((R_[0][::-1], -.5), (R_[-1], .5)): c = b_.verts.new((0, 0, z)); [b_.faces.new((A[i], A[(i + 1) % n], c)) for i in range(n)]
    return ob(mesh(('herz',), f), m, par, loc, rot, sc)
def helm(s, farbe=ROT, blech=True):  # glatte Schale mit Stirnspitze
    m = mat(farbe, .26, metal=.45, coat=.8) if blech else mat(farbe, .6); nt, np_ = 18, 64
    def tm(p): d = (p - pi / 2 + pi) % (2 * pi) - pi; return rad(119 + 5 * sin(p) + 11 * math.exp(-(d / .28) ** 2))
    def P(th, p): return V((sin(th) * cos(p) * .535, .04 + cos(th) * .5, .02 + sin(th) * sin(p) * .505))
    def f(b):
        v = [[b.verts.new(P(tm(2 * pi * j / np_) * max(i, .02) / nt, 2 * pi * j / np_)) for j in range(np_)] for i in range(nt + 1)]
        for i in range(nt):
            for j in range(np_): b.faces.new((v[i][j], v[i + 1][j], v[i + 1][(j + 1) % np_], v[i][(j + 1) % np_]))
        bmesh.ops.recalc_face_normals(b, faces=b.faces)
    o = ob(mesh(('helm',), f), m, s.kk); q = o.modifiers.new('s', 'SOLIDIFY'); q.thickness = .035; q.offset = 0
    rohr(m, [P(tm(2 * pi * j / 48), 2 * pi * j / 48) for j in range(49)], .024, s.kk, res=3); g = mat(GOLD, .25, metal=.7)
    for x in (-1, 1): zyl(m, .13, .07, s.kk, (x * .535, .04, 0), (0, rad(90), 0), b=.025); zyl(g if blech else m, .07, .05, s.kk, (x * .575, .04, 0), (0, rad(90), 0), b=.015)
def blechteile(s, lampe='#ff5a8a', aus=False):
    g = mat(GOLD, .25, metal=.7, coat=.3); r = mat(ROT, .26, metal=.45, coat=.8)
    for x in (-1, 1): ball(r, s.kw, (x * .215, 0, .42), (.115, .12, .1), seg=24)
    torus(g, .255, .026, s.kw, (0, 0, .1), sc=(1, .9, 1)); torus(g, .1, .016, s.kw, (0, -.226, .3), (rad(78), 0, 0)); s.ex['grund'] = zyl(mat('#3a1418', .4), .098, .02, s.kw, (0, -.222, .3), (rad(78), 0, 0), b=.003); s.ex['herz'] = herz(mat('#4a3a40', .4) if aus else mat(lampe, .3, emit=4), s.kw, (0, -.24, .298), (rad(78), 0, 0), .07)
def anzug(gr=1.15, gesicht='#ffcf5c', aus=False, **k):  # die Rüstung mit Gefühlen
    def ex(s):
        helm(s); blechteile(s, aus=aus); d = mat('#8a5a1a', .4, metal=.6); [rohr(d, [(x * .31, s.vorn(x * .31, -.1) - .002, -.1), (x * .25, s.vorn(x * .25, -.33) - .002, -.33)], .009, s.kk) for x in (-1, 1)]; [ball(d, s.kk, (x * .3, s.vorn(x * .3, -.06) - .003, -.06), (.016, .012, .016), seg=10) for x in (-1, 1)]
        s.ex['hp'] = [herz(mat('#ff2f62', .2, emit=.9, coat=.6), p, (0, -1.02, -.02), (rad(90), 0, 0), (.5, .5, .2)) for p, o, u in s.aug]; verliebt(s, 0)
    return Fig(haut=gesicht, jacke=ROT, hose=GOLD, schuh=ROT, lid=.1, nase=.01, braue='#7a1416', ring=False, extra=ex, metall='voll', gr=gr, **k)
def verliebt(s, k):  # k: 0 = normale Augen, >0 Größe der Herzen
    for (p, o, u), h in zip(s.aug, s.ex['hp']):
        for c in p.children: c.hide_render = (k > .01) != (c == h)
        h.scale = (.5 * max(k, .01), .5 * max(k, .01), .2)
def bart(s):
    m = mat('#1a1214', .6)
    for x in (-1, 1): rohr(m, [(x * .012, s.vorn(.01, -.135) - .012, -.135), (x * .07, s.vorn(.07, -.145) - .012, -.145), (x * .13, s.vorn(.13, -.185) - .004, -.185)], .026, s.kk, radien=[.8, 1.1, .4])
    rohr(m, [(-.075, s.vorn(.075, -.31) - .004, -.31), (0, s.vorn(0, -.325) - .012, -.325), (.075, s.vorn(.075, -.31) - .004, -.31)], .034, s.kk, radien=[.5, 1.2, .5])
def frisur_t(s):  # glatte Tolle aus einem Stück, zur Seite gekämmt
    T = [((0, .06, .12), (.49, .42, .37), (0, 0, 0)), ((-.2, -.2, .36), (.2, .17, .13), (0, .25, .3)), ((.0, -.26, .4), (.24, .17, .14), (0, .05, .1)), ((.22, -.22, .37), (.2, .16, .12), (0, -.35, -.2)), ((.36, -.12, .27), (.12, .16, .13), (0, -.6, 0)), ((-.34, -.1, .26), (.13, .17, .14), (0, .6, 0)), ((.05, .0, .46), (.34, .3, .1), (0, 0, 0))]
    ob(verschmelz(T, .022, 5), mat('#2a1d1c', .38, coat=.35), s.kk, (0, .01, 0)); m = mat('#2a1d1c', .45); [ball(m, s.kk, (x * .458 * s.kb, .0, .08), (.05, .12, .15), seg=18) for x in (-1, 1)]
def tony(blech=False, lampe=False, gr=.95, **k):
    def ex(s):
        bart(s)
        if blech: helm(s); blechteile(s, TUERKIS)
        else: torus(mat('#e8e2d6', .8), .125, .03, s.kw, (0, 0, .5)); s.ex['band'] = torus(mat('#3a2a22', .6), .256, .026, s.kw, (0, 0, .09), sc=(1, .9, 1))
        if lampe: s.ex['herz'] = herz(mat('#ff5a8a', .3, emit=4), s.kw, (0, -.245, .3), (rad(78), 0, 0), .085)
    return Fig(haut='#dfa27c', jacke=ROT if blech else '#4a5a78', hose=GOLD if blech else '#33363f', schuh=ROT if blech else '#e8e2d6', braue='#1a1214', frisur=None if blech else frisur_t, lid=.24, ring=True, extra=ex, blech=blech, gr=gr, **k)
def peitscher(gr=1.0, **k):
    def ex(s):
        helm(s, '#5b3a9a', False); m = mat('#2a1a4a', .6); w = mat('#ffb02a', .4); [ball(m, s.kk, (x * .175, -.335, .06), (.2, .1, .18), (0, 0, x * rad(13)), seg=24) for x in (-1, 1)]; [lathe(m, [(.07, 0), (.045, .12), (0, .26)], s.kk, (x * .3, .02, .45), (0, rad(x * 22), 0)) for x in (-1, 1)]
        torus(m, .256, .03, s.kw, (0, 0, .1), sc=(1, .9, 1)); rohr(w, [(-.1, -.235, .4), (.03, -.262, .3), (-.03, -.27, .28), (.09, -.262, .17)], .017, s.kw)
    return Fig(haut='#c98a66', jacke='#6a48b0', hose='#3a2a6a', schuh='#2a1a4a', braue='#1d1018', lid=.2, extra=ex, gr=gr, **k)
BF = (('#e8b08a', '#f2b632', '#3b4a78', '#8a3f1d', 0), ('#8d5a3c', '#e8567a', '#2f3f6a', '#1d1517', 1))
def buerger(i, **k): h, j, o, r, f = BF[i % 2]; return Fig(haut=h, jacke=j, hose=o, haar=r, braue=r, frisur=(locken(40, .1, 3 + i, -.1), straehnen)[f], lid=.12, ring=False, **k)
def becher(par, loc=(0, 0, 0), rot=(0, 0, 0), sc=1., leer_=False):
    g = leer(par, loc, rot, sc); w = mat('#f6f1e6', .25, coat=.5); lathe(w, [(0, -.1), (.085, -.1), (.1, -.08), (.1, .1), (.09, .105), (.085, .1), (.085, .06)], g, seg=28); zyl(mat('#3b2013', .15, coat=.6), .086, .01, g, (0, 0, .075), b=.001); torus(w, .055, .016, g, (.125, 0, 0), (rad(90), 0, 0), (1, 1.15, 1)); herz(mat('#ff2f62', .4), g, (0, -.1, -.01), (rad(90), 0, 0), .05, .1, .08); return g
def flamme(par, loc, sc=1., rot=(0, 0, 0)):
    g = leer(par, loc, rot, sc); [lathe(mat(c, emit=e), [(0, .02), (r, 0), (r * .8, -l * .45), (0, -l)], g, (0, y, 0), seg=20) for c, e, r, l, y in (('#4fb8ff', 3, .075, .62, 0), ('#e8fbff', 7, .045, .4, -.045))]; return g
def duesen(s, hand_=False): return [flamme(sh, (0, 0, .0), 1.1) for x, a, sh in s.bein]
def blume(par, loc, rot=(0, 0, 0), sc=1.):
    g = leer(par, loc, rot, sc); R = random.Random(2)
    for i in range(7):
        x, y = .13 * cos(i * 2.4) * math.sqrt(i / 6), .1 * sin(i * 2.4) * math.sqrt(i / 6); z = .3 + .05 * (i % 2); rohr(mat('#3f9a4a', .7), [(0, 0, -.1), (x * .6, y * .6, z * .5), (x, y, z)], .01, g); c = mat(('#ff3f6a', '#ff8ab0', '#fff0f4')[i % 3], .6); [ball(c, g, (x + .042 * cos(j * 1.257), y + .042 * sin(j * 1.257), z), (.036, .036, .03), seg=10) for j in range(5)]; ball(mat('#ffd24a', .5), g, (x, y - .01, z + .02), .025, seg=10)
    lathe(mat('#fff6e8', .8), [(.02, -.16), (.05, -.02), (.16, .2)], g); return g
def krabbe(par=None, loc=(0, 0, 0), sc=1.):
    g = leer(par, loc, sc=sc); r = mat('#f2553a', .4, coat=.4); ball(r, g, (0, 0, .16), (.24, .17, .13)); w = mat('#ffffff', .2); d = mat('#15131c', .2)
    for x in (-1, 1):
        rohr(r, [(x * .08, -.08, .24), (x * .09, -.1, .36)], .018, g); ball(w, g, (x * .09, -.1, .39), .055, seg=18); ball(d, g, (x * .09, -.145, .39), .027, seg=12); rohr(r, [(x * .2, -.06, .16), (x * .34, -.14, .2), (x * .36, -.18, .3)], .028, g); ball(r, g, (x * .36, -.19, .36), (.075, .05, .09), seg=18)
        [rohr(r, [(x * .18, y, .13), (x * .33, y * 1.3, .16), (x * .4, y * 1.5, .0)], .018, g) for y in (-.06, .03, .11)]
    rohr(d, [(-.05, -.17, .14), (0, -.175, .125), (.05, -.17, .14)], .009, g); return g
def palme(x, y, h=3.0, neig=.5):
    s = mat('#a87a4a', .8); P = [V((x + neig * (i / 6) ** 1.8, y, h * i / 6)) for i in range(7)]; rohr(s, P, .13, radien=[1.35, 1.1, 1, .95, .9, .88, .9]); [torus(mat('#8a6238', .85), .125, .022, None, P[i // 2].lerp(P[i // 2 + 1], .5 * (i % 2) + .2), (0, rad(6), 0)) for i in range(1, 12)]; o = P[-1]; B_ = []
    for i in range(9):
        a = i * 2 * pi / 9 + .2; g = leer(None, o, (0, 0, a)); m = mat(('#3fa650', '#55b85a', '#2f9248')[i % 3], .6)
        def f(b, n=11):
            L_ = []
            for j in range(n): q = j / (n - 1); X = 1.55 * q; Z_ = .55 * sin(q * 2.2) - .95 * q * q; w = .27 * sin(min(1, q * 1.15 + .12) * pi) ** .7 + .01; L_.append([b.verts.new((X, -w, Z_ - .12)), b.verts.new((X, 0, Z_)), b.verts.new((X, w, Z_ - .12))])
            for p, r in zip(L_, L_[1:]): [b.faces.new((p[u], r[u], r[u + 1], p[u + 1])) for u in (0, 1)]
        o_ = ob(mesh('blatt', f), m, g); q = o_.modifiers.new('s', 'SOLIDIFY'); q.thickness = .03; B_.append(g)
    [ball(mat('#6b4426', .6), None, o + V((.17 * cos(i * 2.1), .17 * sin(i * 2.1), -.12)), .13, seg=18) for i in range(3)]; return B_, o
