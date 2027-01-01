# Besetzung: eigene Figuren für "Doom is so freaking sleepy"
from kit import *
ROT, GRUEN, STAHL, GOLD = '#d8302c', '#2f7d46', '#a3adb8', '#f2b21c'
LICHT = []
def pizza(par, loc=(0, 0, 0), rot=(0, 0, 0), sc=1.):
    g = leer(par, loc, rot, sc); zyl(mat('#ffc83d', .3, sss=.1, coat=.3), .25, .02, g, seg=40); torus(mat('#c97a34', .5), .25, .03, g); R = random.Random(4)
    for i in range(9): a = i * 2.4; r = .2 * math.sqrt((i + .5) / 9); zyl(mat('#c22a22', .35), .038, .014, g, (r * cos(a), r * sin(a), .014), b=.005, seg=18)
    return g
def becher(par, loc=(0, 0, 0), rot=(0, 0, 0), sc=1., schrift=True):
    g = leer(par, loc, rot, sc); w = mat('#f6f1e6', .25, coat=.5); lathe(w, [(0, -.1), (.085, -.1), (.1, -.08), (.1, .1), (.09, .105), (.085, .1), (.085, .06)], g, seg=28); zyl(mat('#3b2013', .15, coat=.6), .086, .01, g, (0, 0, .075), b=.001); torus(w, .055, .016, g, (.125, 0, 0), (rad(90), 0, 0), (1, 1.15, 1))
    if schrift: text('EVIL', .075, mat(GRUEN, .5), g, (0, -.103, 0), font=F2, ex=.003)
    return g
def haube(s, farbe=GRUEN):  # Kapuze mit glattem Rand, Zipfel hinten oben
    m = mat(farbe, .75, sss=.03); nt, np_ = 20, 56; tm = lambda p: rad(116 + 7 * sin(p))
    def P(th, p):
        d = V((sin(th) * cos(p), cos(th), sin(th) * sin(p))); z = max(0, d.dot(V((0, .62, .785)))) ** 9; r = 1 + .3 * z; return V((d.x * .575 * r, .05 + d.y * .55 * r, .03 + d.z * (.57 if d.z > 0 else .66) * r))
    def f(b):
        v = [[b.verts.new(P(tm(2 * pi * j / np_) * max(i, .02) / nt, 2 * pi * j / np_)) for j in range(np_)] for i in range(nt + 1)]
        for i in range(nt):
            for j in range(np_): b.faces.new((v[i][j], v[i + 1][j], v[i + 1][(j + 1) % np_], v[i][(j + 1) % np_]))
        bmesh.ops.recalc_face_normals(b, faces=b.faces)
    o = ob(mesh('haube', f), m, s.kk); q = o.modifiers.new('s', 'SOLIDIFY'); q.thickness = .035; q.offset = 0
    pts = [P(tm(2 * pi * j / 24), 2 * pi * j / 24) for j in range(25)]; rohr(mat('#3f9a58', .75), pts, .03, s.kk, res=4)
def umhang(s, farbe=GRUEN):
    def f(b):
        n, k = 40, 12; v = []
        for i in range(k + 1):
            q = i / k; z = lerp(.47, -.335, q); r0 = .15 + .1 * min(1, q * 6) + .2 * q; v.append([b.verts.new(((r0 + .028 * q * sin(u / n * 46)) * cos(pi / 2 + (u / n - .5) * (3.5 - .2 * q)) * 1.12, (r0 + .028 * q * sin(u / n * 46)) * sin(pi / 2 + (u / n - .5) * (3.5 - .2 * q)) + .03, z)) for u in range(n + 1)])
        for i in range(k):
            for u in range(n): b.faces.new((v[i][u], v[i + 1][u], v[i + 1][u + 1], v[i][u + 1]))
    o = s.ex['umhang'] = ob(mesh('umhang', f), mat('#27693b', .8), s.kw); q = o.modifiers.new('s', 'SOLIDIFY'); q.thickness = .025
def schlafmuetze(s):
    g = s.ex['muetze'] = leer(s.kk, (0, .03, .03)); m = mat('#7a5bd0', .8); w = mat('#f4eefc', .9)
    rohr(m, [(0, 0, .42), (.0, .02, .66), (.24, .0, .86), (.5, -.06, .74), (.56, -.1, .5)], .26, g, radien=[1.45, 1.12, .68, .36, .2]); torus(w, .36, .06, g, (0, 0, .45), sc=(1, .96, 1)); ball(w, g, (.57, -.11, .42), .1, seg=20)
    [ball(mat('#ffe27a', .6), g, p, (.045, .045, .045), seg=12) for p in ((-.2, -.27, .62), (.08, -.28, .68), (-.05, -.2, .84), (.27, -.2, .8))]
def hasenschuhe(s):
    p = mat('#f3b6cf', .85); i_ = mat('#fff3f6', .8)
    for x, a, sh in s.bein:
        ball(p, sh, (0, -.05, .05), (.1, .15, .075), seg=24); ball(i_, sh, (0, -.19, .06), (.03, .02, .025), seg=12)
        for d in (-1, 1): ball(p, sh, (d * .04, -.05, .17), (.024, .018, .085), (rad(-14), rad(d * 12), 0), seg=14); ball(mat('#15131c', .2), sh, (d * .035, -.17, .1), .013, seg=10)
def maske(s):  # Nieten, Wangenschlitze, Stirnplatte
    n = mat('#6f7983', .3, metal=.7); d = mat('#2a2f38', .5)
    for x, z in ((-.33, .24), (.33, .24), (-.12, .33), (.12, .33), (-.37, -.14), (.37, -.14), (-.2, -.335), (.2, -.335)): ball(n, s.kk, (x, s.vorn(x, z) - .002, z), (.02, .016, .02), seg=14)
    for x in (-1, 1):
        for i in range(3): X = x * (.235 + .045 * i); z = -.17 + .02 * i; rohr(d, [(X, s.vorn(X, z + .045) - .002, z + .045), (X, s.vorn(X, z - .045) - .002, z - .045)], .009, s.kk)
    rohr(n, [(x * .09, s.vorn(x * .09, .29 - .03 * abs(x)) - .004, .29 - .03 * abs(x)) for x in (-4, -2, 0, 2, 4)], .008, s.kk); rohr(n, [(0, s.vorn(0, z) - .003, z) for z in (.41, .34, .29)], .008, s.kk)
def doom(muetze=False, **k):
    def ex(s):
        haube(s); maske(s); umhang(s); hasenschuhe(s); g = mat(GOLD, .22, metal=.8)
        for x in (-1, 1): zyl(g, .075, .035, s.kw, (x * .17, -.17, .43), (rad(68), 0, rad(x * 22)), b=.012)
        rohr(g, [(-.13, -.2, .42), (0, -.245, .385), (.13, -.2, .42)], .014, s.kw); rbox(mat('#5a3a22', .6), (.5, .47, .07), s.kw, (0, 0, .1), r=.1, seg=6) if 0 else torus(mat('#5a3a22', .6), .255, .032, s.kw, (0, 0, .11), sc=(1, .9, 1)); rbox(g, (.12, .03, .09), s.kw, (0, -.262, .11), r=.014)
        schlafmuetze(s); zeig(s.ex['muetze'], muetze)
    return Fig(haut=STAHL, jacke='#37905a' if 0 else '#358650', hose='#8b95a1', schuh='#f3b6cf', lid=.5, rosa=.04, braue='#59626c', extra=ex, metall=True, nase=.9, **k)
def scheitel(s, farbe=None):  # ordentliche Frisur mit Tolle
    m = mat(s.haar.name, .55); ball(m, s.kk, (0, .05, .1), (.49 * s.kb, .425, .375))
    for i in range(8): x = -.33 + i * .083; rohr(m, [(x - .04, -.1, .42 - .12 * abs(x)), (x, -.33 + .25 * x * x, .375 - .5 * x * x + .035), (x + .1, -.33 + .4 * (x + .1) ** 2, .285 - .35 * (x + .1) ** 2)], .085, s.kk, radien=[1.1, 1.15, .5])
    for x in (-1, 1): ball(m, s.kk, (x * .455 * s.kb, .02, .1), (.055, .13, .14), seg=18)
def nett(**k):
    def ex(s):
        w = mat('#fff3dc', .7); torus(mat('#63c48a', .85), .13, .05, s.kw, (0, 0, .48)); torus(w, .262, .016, s.kw, (0, 0, .2), sc=(1, .9, .9)); torus(w, .262, .016, s.kw, (0, 0, .09), sc=(1, .9, .9)); text('D', .16, w, s.kw, (0, -.235, .32), (rad(78), 0, 0), .012, F2)
    return Fig(haut='#e2a681', jacke='#63c48a', hose='#5a6ea8', schuh='#8a5a3a', haar='#4a2a18', braue='#3a2013', frisur=scheitel, lid=.14, rosa=0, extra=ex, **k)
def reed(**k):
    def ex(s):
        w = mat('#f2f2f4', .5); [ball(w, s.kk, (x * (.475 - .012 * i), -.07, .17 - .07 * i), (.06, .13, .055), seg=16) for x in (-1, 1) for i in range(3)]; torus(mat('#17181f', .5), .13, .05, s.kw, (0, 0, .48)); torus(mat('#17181f', .5), .26, .02, s.kw, (0, 0, .11), sc=(1, .9, 1))
        ball(w, s.kw, (0, -.24, .28), (.07, .02, .07), seg=20)
    return Fig(haut='#eab894', jacke='#3a78d8', hose='#17181f', haar='#5a3a24', braue='#3a2418', frisur=scheitel, lid=.2, extra=ex, **k)
def roboter(**k):  # Butler aus Kupfer
    def ex(s):
        m = mat('#7d6a4c', .35, metal=.7); [ball(m, s.kk, (x, s.vorn(x, z) - .002, z), (.02, .014, .02), seg=12) for x, z in ((-.34, .25), (.34, .25), (-.12, .34), (.12, .34), (-.3, -.25), (.3, -.25))]; g = leer(s.kk, (0, 0, .42)); rohr(m, [(0, 0, 0), (.02, 0, .12), (0, 0, .24)], .018, g); s.ex['lampe'] = ball(mat('#7dffcf', emit=5), g, (0, 0, .28), .06, seg=20); [zyl(m, .11, .09, s.kk, (x * .47, 0, -.01), (0, rad(90), 0)) for x in (-1, 1)]; torus(m, .46, .014, s.kk, (0, 0, .2), sc=(.96, .86, 1))
        for x in (-1, 1): torus(m, .165, .022, s.kk, (x * .175, -.37, .055), (rad(90), 0, x * rad(13)))
        [rohr(m, [(x * .3, s.vorn(x * .3, -.1) - .002, -.1), (x * .27, s.vorn(x * .27, -.34) - .002, -.34)], .01, s.kk) for x in (-1, 1)]; b = mat('#17181f', .5); [ball(b, s.kw, (x * .075, -.19, .47), (.07, .035, .05), (0, rad(x * 14), 0), seg=18) for x in (-1, 1)]; ball(b, s.kw, (0, -.205, .47), .028, seg=14); rbox(mat('#f6f1e6', .6), (.2, .03, .3), s.kw, (0, -.232, .28), (rad(-6), 0, 0), .012); [ball(b, s.kw, (0, -.255, .2 + .08 * i), .013, seg=10) for i in range(3)]
    return Fig(haut='#e6bd72', jacke='#2b2f3f', hose='#2b2f3f', schuh='#17181f', lid=.08, nase=.01, braue='#8a5232', extra=ex, metall=True, ring=False, **k)
BF = (('#e8b08a', '#f2b632', '#3b4a78', '#8a3f1d', 0), ('#8d5a3c', '#e8567a', '#2f3f6a', '#1d1517', 1), ('#f0c4a4', '#4aa8d8', '#7a5a44', '#e0b04a', 2), ('#6b4430', '#8fd06a', '#3a3f5a', '#17110f', 0), ('#d9a070', '#b58ae0', '#35508f', '#2a1a14', 1))
def buerger(i, **k):
    h, j, o, r, f = BF[i % 5]; return Fig(haut=h, jacke=j, hose=o, haar=r, braue=r, frisur=(locken(40, .1, 3 + i, -.1), straehnen, scheitel)[f], lid=.12, ring=False, **k)
def maschine(par=None, loc=(0, 0, 0), rot=(0, 0, 0), sc=1.):  # kleiner Kasten mit rotem Knopf; gibt (g, knopf)
    g = leer(par, loc, rot, sc); rbox(mat('#343a55', .3, coat=.5), (.5, .42, .24), g, (0, 0, .12), r=.05); torus(mat(GOLD, .2, metal=.8), .14, .022, g, (0, 0, .245)); k = zyl(mat(ROT, .2, coat=.8, emit=.5), .12, .12, g, (0, 0, .29), b=.04); rbox(mat('#f6f1e6', .5), (.4, .02, .13), g, (0, -.212, .11), r=.008); text('DELETE', .085, mat(ROT, .5), g, (0, -.224, .11), font=F2, ex=.002)
    [ball(mat(c, .3, emit=2.5), g, (x, -.15, .245), .018, seg=12) for x, c in ((-.2, '#7dffcf'), (.2, '#ffd24a'))]; return g, k
def teddy(par, loc, rot=(0, 0, 0), sc=1.):
    g = leer(par, loc, rot, sc); b = mat('#a8713f', .9); h = mat('#e3b27e', .9); d = mat('#17110f', .2)
    for p, s_ in (((0, 0, .15), (.15, .13, .16)), ((0, -.02, .4), (.15, .13, .135)), ((-.12, 0, .52), .055), ((.12, 0, .52), .055), ((-.16, -.05, .2), (.055, .055, .1)), ((.16, -.05, .2), (.055, .055, .1)), ((-.09, -.12, .03), (.065, .09, .06)), ((.09, -.12, .03), (.065, .09, .06))): ball(b, g, p, s_, seg=20)
    ball(h, g, (0, -.14, .37), (.065, .05, .05), seg=16); ball(d, g, (0, -.19, .39), (.022, .015, .016), seg=10); [ball(d, g, (x * .055, -.14, .44), .016, seg=10) for x in (-1, 1)]; return g
def foto(par=None, loc=(0, 0, 0), rot=(0, 0, 0), sc=1.):
    import welt as B; g = leer(par, loc, rot, sc); rbox(mat(GOLD, .25, metal=.7), (1.0, .05, .94), g, r=.03); q = B.quads(mat('#8fd0f4', .6, emit=.35), [((0, -.028, .06), (.44, 0, 0), (0, 0, .34))]); q.parent = g; rbox(mat('#f6f1e6', .5), (.8, .02, .13), g, (0, -.028, -.375), r=.006); text('BEST FRIENDS', .1, mat(ROT, .5), g, (0, -.041, -.375), font=F2, ex=.001)
    n, r = nett(beine=False), reed(beine=False)
    for f, x, k in ((n, -.19, 7), (r, .2, -7)): f.w.parent = g; f.w.scale = (.38, .055, .38); f.pose(.5, (x, -.045, -.42), 0, kopf=(0, 0, k), smile=1, lid=.1, blinz=False, hl=(-.36, -.3, 1.0 if x < 0 else .62), hr=(.36, -.3, .62 if x < 0 else 1.0), hl_a='daumen' if x < 0 else 'offen', hr_a='daumen' if x > 0 else 'offen')
    return g
