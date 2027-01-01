# Besetzung: eigene Figuren für "wrong planet"
from kit import *
GELB, ROT, BLAU = '#f5b32a', '#d8302c', '#35508f'
def pizzastueck(par, loc=(0, 0, 0), rot=(0, 0, 0), sc=1.):  # flaches Stück, Spitze nach -Z
    g = leer(par, loc, rot, sc)
    def f(b):
        v = [[b.verts.new((x, y, z)) for x, z in ((0, -.13), (.095, .09), (-.095, .09))] for y in (-.012, .012)]
        b.faces.new(v[0]); b.faces.new(v[1][::-1]); [b.faces.new((v[0][i], v[1][i], v[1][(i + 1) % 3], v[0][(i + 1) % 3])) for i in range(3)]; bmesh.ops.recalc_face_normals(b, faces=b.faces); bmesh.ops.bevel(b, geom=b.edges[:], offset=.008, segments=3, affect='EDGES')
    ob(mesh('stueck', f), mat('#ffc83d', .3, sss=.1, coat=.3), g)
    rohr(mat('#c97a34', .5), [(-.1, 0, .095), (0, 0, .108), (.1, 0, .095)], .026, g)
    for x, z in ((-.035, .045), (.04, .03), (.0, -.035)): zyl(mat('#c22a22', .35), .024, .012, g, (x, -.016, z), (rad(90), 0, 0), b=.004, seg=16)
    return g
def pizza(par, loc=(0, 0, 0), rot=(0, 0, 0), sc=1.):  # ganze Pizza, liegt in XY
    g = leer(par, loc, rot, sc); zyl(mat('#ffc83d', .3, sss=.1, coat=.3), .25, .02, g, seg=40); torus(mat('#c97a34', .5), .25, .03, g); R = random.Random(4)
    for i in range(9): a = i * 2.4; r = .2 * math.sqrt((i + .5) / 9); zyl(mat('#c22a22', .35), .038, .014, g, (r * cos(a), r * sin(a), .014), b=.005, seg=18)
    for i in range(8): a = i * 1.7 + 1; r = .05 + .018 * i; ball(mat('#3f8a35', .5), g, (r * cos(a), r * sin(a), .015), (.022, .012, .006), (0, 0, a), seg=12)
    return g
def karton(par, loc=(0, 0, 0), rot=(0, 0, 0), sc=1., auf=False):  # Schachtel; g.deckel drehbar
    g = leer(par, loc, rot, sc); w = mat('#efe2c8', .7); rbox(w, (.56, .56, .035), g, (0, 0, -.025), r=.008)
    for x, y, a, b in ((0, .27, .56, .02), (0, -.27, .56, .02), (.27, 0, .02, .56), (-.27, 0, .02, .56)): rbox(w, (a, b, .07), g, (x, y, .005), r=.006)
    d = leer(g, (0, .28, .045)); rbox(w, (.575, .575, .018), d, (0, -.28, 0), r=.007); rbox(mat(ROT, .5), (.577, .1, .019), d, (0, -.28, .0005), r=.007)
    text('PIZZA', .15, mat(ROT, .5), d, (0, -.15, .0105), (0, 0, 0), .002, F2); pizzastueck(d, (0, -.42, .013), (rad(-90), 0, 0), .8); g['d'] = 1; return g, d
def kappe(s):  # rote Kappe mit Pizzastück
    g = s.ex['kappe'] = leer(s.kk, (0, .02, .16), (rad(-7), 0, 0), 1.06); m = mat(ROT, .5, coat=.15)
    lathe(m, rund([(.478, -.02), (.485, .08), (.44, .25), (.27, .37), (0, .39)], 5, .45), g, sc=(1, .93, 1)); torus(mat('#a81f22', .5), .48, .018, g, (0, 0, -.01), sc=(1, .93, 1)); ball(mat('#a81f22', .5), g, (0, 0, .39), .035, seg=16)
    def f(b):
        bmesh.ops.create_uvsphere(b, u_segments=40, v_segments=20, radius=1)
        for v in b.verts: v.co = V((v.co.x * .36, v.co.y * .3, v.co.z * .028 - .16 * v.co.x ** 2 * .36))
    ob(mesh('schirm', f), mat('#a81f22', .45, coat=.3), g, (0, -.48, .02), (rad(8), 0, 0))
    zyl(mat('#fff3dc', .5), .125, .02, g, (0, -.437, .17), (rad(72), 0, 0), b=.008); pizzastueck(g, (0, -.455, .172), (rad(-18), 0, 0), .78)
def jacke(s):  # Streifen, Reißverschluss, Taschen, Kragen
    w = mat('#fff3dc', .5); torus(mat(ROT, .5), .262, .02, s.kw, (0, 0, .2), sc=(1, .9, .9)); torus(w, .258, .014, s.kw, (0, 0, .245), sc=(1, .9, .9)); torus(mat('#d9961c', .55), .135, .045, s.kw, (0, 0, .485), sc=(1, .95, .8))
    rohr(mat('#d8d8de', .25, metal=.9), [(0, -.2, .44), (0, -.226, .3), (0, -.243, .1), (0, -.2, .0)], .008, s.kw); ball(mat('#d8d8de', .25, metal=.9), s.kw, (0, -.205, .43), (.012, .012, .03), seg=12)
    for x in (-1, 1): rohr(mat('#c98a17', .5), [(x * .1, -.222, .07), (x * .17, -.187, .13)], .008, s.kw)
def held(**k):
    def ex(s): kappe(s); jacke(s)
    return Fig(haut='#e6a983', jacke=GELB, hose='#39497c', haar='#a8481c', frisur=locken(44, .1, 3, -.15), lid=.5, rosa=.04, braue='#7a3213', extra=ex, **k)
def chef(**k):
    def ex(s):
        w = mat('#fbf8f2', .6); g = leer(s.kk, (0, .03, .3), (rad(-4), 0, 0)); lathe(w, rund([(.36, 0), (.37, .2), (.37, .22)], 4, .4), g, sc=(1, .9, 1)); [ball(w, g, (.25 * cos(a), .23 * sin(a), .32), (.2, .19, .17), seg=24) for a in [i * pi / 3 for i in range(6)]]; ball(w, g, (0, 0, .38), (.26, .25, .17))
        for x in (-1, 1): [ball(s.haar, s.kk, (x * (.43 - .01 * i * i), -.1 - .02 * i, .08 - .085 * i), .065, seg=18) for i in range(4)]
        rbox(mat('#fbf8f2', .6), (.36, .04, .36), s.kw, (0, -.26, .17), (rad(3), 0, 0), .018); rbox(mat(ROT, .6), (.2, .03, .1), s.kw, (0, -.285, .13), (rad(3), 0, 0), .012); torus(mat('#fbf8f2', .6), .275, .012, s.kw, (0, 0, .3), sc=(1.1, .95, 1))
    return Fig(haut='#d99a72', jacke='#3d8f7e', hose='#2d2f3c', schuh='#3a2620', haar='#231a1c', braue='#1b1416', lid=.28, bauch=1.22, kb=1.12, nase=1.5, extra=ex, **k)
def astro(haut='#c98d68', helm=True, **k):
    def ex(s):
        w = mat('#eef0f4', .45, coat=.2); o = mat('#f07a2c', .5); torus(w, .17, .06, s.kw, (0, 0, .5)); torus(o, .27, .018, s.kw, (0, 0, .13), sc=(1, .9, 1)); rbox(w, (.38, .2, .42), s.kw, (0, .29, .26), r=.06); rbox(mat('#3b4254', .4), (.2, .06, .13), s.kw, (0, -.25, .27), (rad(-8), 0, 0), .02); [ball(mat(c, .3, emit=2), s.kw, (-.05 + .05 * i, -.285, .3), .014, seg=12) for i, c in enumerate(('#ff4436', '#ffd23c', '#46e06a'))]
        if helm:
            g = leer(s.kk, (0, .02, .0)); kap = ob(mesh('helm', lambda b: (bmesh.ops.create_uvsphere(b, u_segments=48, v_segments=32, radius=1), bmesh.ops.delete(b, geom=[v for v in b.verts if v.co.y < -.38 and abs(v.co.x) < .84 and -.55 < v.co.z < .62], context='VERTS'))), w, g, (0, .03, 0), sc=(.6, .56, .56)); q = kap.modifiers.new('s', 'SOLIDIFY'); q.thickness = .06
            [zyl(o, .09, .07, g, (x * .6, .03, -.02), (0, rad(90), 0)) for x in (-1, 1)]
    return Fig(haut=haut, jacke='#eef0f4', hose='#e3e6ec', schuh='#c9ced8', haar='#2a1f1c', lid=.3, extra=ex, **k)
def dame(**k):
    def ex(s):
        torus(mat('#22232c', .4), .5, .022, s.kk, (0, .03, .06), (rad(90), 0, 0), (1, .98, 1)); [zyl(mat('#22232c', .4), .1, .07, s.kk, (x * .5, 0, -.02), (0, rad(90), 0)) for x in (-1, 1)]; rohr(mat('#22232c', .4), [(-.5, -.05, -.08), (-.42, -.34, -.22), (-.18, -.45, -.25)], .012, s.kk); ball(mat('#22232c', .5), s.kk, (-.17, -.455, -.25), .03, seg=16)
        for x in (-1, 1): torus(mat('#2fb7a6', .2, coat=.5), .17, .016, s.kk, (x * .18, -.46, .055), (rad(90), 0, x * rad(12)))
        rohr(mat('#2fb7a6', .2), [(-.03, -.475, .07), (0, -.485, .08), (.03, -.475, .07)], .013, s.kk); rbox(mat('#f4f4f0', .5), (.11, .02, .14), s.kw, (.08, -.245, .25), (rad(-6), 0, 0), .01)
        ball(s.haar, s.kk, (0, .1, .5), (.17, .16, .15)); torus(mat('#e8567a', .4), .11, .025, s.kk, (0, .08, .41))
    return Fig(haut='#b57d58', jacke='#5b72d0', hose='#2b2f4a', haar='#1d1517', frisur=straehnen, lid=.2, braue='#1d1517', lidf='#c86a8c', extra=ex, **k)
LICHT = []
def alien(haut='#8fd6a0', gr=.9, farbe='#ffe14a', koenig=False, auge=1.15, arten=0, **k):
    bulb = mat(farbe, .3, emit=.15, name='fuehler'); LICHT.append(bulb) if bulb not in LICHT else 0
    dk = '#%02x%02x%02x' % tuple(int(int(haut[i:i + 2], 16) * .72) for i in (1, 3, 5))
    def ex(s):
        H = s.H; s.ex['bulb'] = []
        for x in ((0,) if arten == 0 else (-1, 1) if arten == 1 else (-1, 0, 1)):
            g = leer(s.kk, (x * .2, 0, .4), (0, rad(x * 22), 0)); rohr(H, [(0, 0, 0), (.03, 0, .13), (0, -.02, .25)], .026, g); s.ex['bulb'].append(ball(bulb, g, (0, -.02, .3), .075, seg=20))
        for i, (x, z) in enumerate(((-.32, .27), (-.2, .36), (.34, .24), (.25, .34), (-.4, .1))): ball(mat(dk, .5), s.kk, (x * s.kb, s.vorn(x * .8, z) * .8, z), (.05, .04, .04), seg=16)
        for i in range(3): ball(mat(dk, .5), s.kw, ((i - 1) * .1, -.225 * s.bauch, .1 + .05 * (i % 2)), (.035, .02, .035), seg=14)
        if koenig:
            g = s.ex['krone'] = leer(s.kk, (0, .0, .36), (rad(-6), 0, 0)); au = mat('#f2b21c', .18, metal=1.); lathe(au, rund([(.36, 0), (.38, .03), (.37, .15), (.34, .16), (.34, .02), (.36, 0)], 3, .3), g, sc=(1, .92, 1))
            for i in range(9):
                a = 2 * pi * i / 9 - pi / 2; lathe(au, [(.085, 0), (.045, .1), (0, .2)], g, (.36 * cos(a), .33 * sin(a), .13), sc=(1, .55, 1), rot=(0, 0, a + pi / 2), seg=20); ball(au, g, (.36 * cos(a), .33 * sin(a), .345), .03, seg=14); ball(mat(('#e0263c', '#2aa7e0', '#39c05a')[i % 3], .1, coat=1), g, (.385 * cos(a), .355 * sin(a), .085), (.035, .035, .04), seg=16)
            cm = mat('#b8203a', .75); rbox(cm, (.62, .05, .75), s.kw, (0, .25, .08), (rad(12), 0, 0), .024); [ball(mat('#fbf6ea', .8), s.kw, (.25 * cos(a), .22 * sin(a), .47 - .03 * sin(a)), .075, seg=18) for a in [i * pi / 8 for i in range(17)]]; ball(au, s.kw, (0, -.25, .4), (.06, .03, .06))
    return Fig(haut=haut, jacke=haut, hose=haut, schuh=dk, lid=.12, auge=auge, gr=gr, braue='#3b2150' if koenig else dk, extra=ex, ring=False, bauch=k.pop('bauch', 1.1), **k)
def koenig(**k): return alien('#a58be0', gr=k.pop('gr', 1.9), farbe='#ffe14a', koenig=True, auge=1.1, arten=1, bauch=1.35, kb=1.15, nase=1.3, **k)
def opa(**k):
    def ex(s):
        w = s.haar
        for x in (-1, 1): [ball(w, s.kk, (x * (.45 - .02 * abs(i - 1)), .02 + .07 * (i % 2), .16 - .09 * i), .085, seg=18) for i in range(4)]; torus(mat('#7b4a22', .3, coat=.4), .155, .017, s.kk, (x * .18, -.46, .05), (rad(90), 0, x * rad(12)))
        rohr(mat('#7b4a22', .3), [(-.03, -.475, .07), (0, -.487, .08), (.03, -.475, .07)], .013, s.kk)
        ob(verschmelz([((x * .05, -.0, -.006 * abs(x)), (.05, .03, .026), (0, x * .2, 0)) for x in (-2, -1, 0, 1, 2)], .009, 3), w, s.kk, (0, -.43, -.125)); torus(mat('#b8433c', .6), .14, .05, s.kw, (0, 0, .47)); [ball(mat('#f0d9a0', .4), s.kw, (0, -.245, .12 + .1 * i), .017, seg=12) for i in range(3)]
    return Fig(haut='#efbd9c', jacke='#6f8f4e', hose='#7a5a44', schuh='#8f2f3a', haar='#f1f1f2', braue='#eeeeef', lid=.42, nase=1.5, extra=ex, **k)
