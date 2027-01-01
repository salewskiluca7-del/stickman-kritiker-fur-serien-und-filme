# Kulissen, Licht, Kamera
from kit import *; import leute as L
S = None
def licht(art, loc, en, col='#ffffff', sz=1., ziel=(0, 0, 1), par=None, kegel=None):
    l = D.lights.new('l', art); l.energy = en; l.color = hexc(col)[:3]
    if art == 'AREA': l.size = sz
    elif art == 'SUN': l.angle = rad(sz)
    else: l.shadow_soft_size = sz
    if kegel: l.spot_size = rad(kegel); l.spot_blend = .35
    o = link(D.objects.new('l', l), par, loc); o.rotation_euler = (V(ziel) - V(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
def himmel(oben, unten, kraft=1., wolken=None, hell=None):  # Verlauf, optional Wolken; hell = Lichtstärke getrennt vom Bild
    w = D.worlds.new('w'); S.world = w; w.use_nodes = True; nt = w.node_tree; N, K = nt.nodes, nt.links.new; bg = N['Background']; g = N.new('ShaderNodeTexCoord'); x = N.new('ShaderNodeSeparateXYZ'); r = N.new('ShaderNodeValToRGB')
    r.color_ramp.elements[0].position = .0; r.color_ramp.elements[1].position = .55; r.color_ramp.elements[0].color = hexc(unten); r.color_ramp.elements[1].color = hexc(oben); K(g.outputs['Generated'], x.inputs[0]); K(x.outputs['Z'], r.inputs[0]); aus = r.outputs[0]
    if wolken:
        n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 2.6; n.inputs['Detail'].default_value = 7; mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, 1, 3.2); c = N.new('ShaderNodeValToRGB'); c.color_ramp.elements[0].position = .5; c.color_ramp.elements[1].position = .72; m = N.new('ShaderNodeMix'); m.data_type = 'RGBA'
        K(g.outputs['Generated'], mp.inputs[0]); K(mp.outputs[0], n.inputs[0]); K(n.outputs[0], c.inputs[0]); K(c.outputs[0], m.inputs[0]); K(aus, m.inputs[6]); m.inputs[7].default_value = hexc(wolken); aus = m.outputs[2]
    K(aus, bg.inputs[0]); bg.inputs[1].default_value = kraft
def sterne(n=500, R=90, seed=1, gr=.13, minz=.03):
    rn = random.Random(seed); 
    def f(b):
        for i in range(n):
            a = rn.uniform(0, 2 * pi); z = rn.uniform(minz, .98); q = math.sqrt(1 - z * z); bmesh.ops.create_icosphere(b, subdivisions=1, radius=gr * rn.choice((.4, .5, .6, .8, 1.3)), matrix=Matrix.Translation((R * q * cos(a), R * q * sin(a), R * z)))
    return ob(mesh(('st', n, seed, gr), f), mat('#dfe8ff', emit=5))
def kam(loc, ziel, lens=30, roll=0):
    c = S.camera; c.location = loc; c.data.lens = lens; q = (V(ziel) - V(loc)).to_track_quat('-Z', 'Y'); c.rotation_mode = 'QUATERNION'; c.rotation_quaternion = q @ Euler((0, 0, rad(roll))).to_quaternion()
def fahrt(k, a, b): return kam(V(a[0]).lerp(V(b[0]), k), V(a[1]).lerp(V(b[1]), k), lerp(a[2], b[2], k), lerp(a[3] if len(a) > 3 else 0, b[3] if len(b) > 3 else 0, k))
def boden(m, x=60, y=60): return rbox(m, (x, y, .1), None, (0, 0, -.05), r=0)
def quads(m, L_):  # viele Rechtecke: (Mitte, halbe Breite-Vektor, halbe Höhe-Vektor)
    def f(b):
        for c, u, v in L_: c, u, v = V(c), V(u), V(v); b.faces.new([b.verts.new(p) for p in (c - u - v, c + u - v, c + u + v, c - u + v)])
    me = D.meshes.new('q'); bm = bmesh.new(); f(bm); bm.to_mesh(me); bm.free(); me.materials.append(m); return link(D.objects.new('q', me))
def haus(x, y, b, t, h, farbe, seed, seite=(0, -1), licht_='#ffcf7a'):
    rn = random.Random(seed); rbox(mat(farbe, .8), (b, t, h), None, (x, y, h / 2), r=.05); rbox(mat('#2a2440', .7), (b + .2, t + .2, .22), None, (x, y, h), r=.04); an, aus = [], []
    for sx, sy in (seite if isinstance(seite[0], tuple) else (seite,)):
        br = b if sy else t; u = V((1, 0, 0)) if sy else V((0, 1, 0)); n = int(br / .95)
        for i in range(n):
            for j in range(int((h - 1.6) / 1.15)):
                c = V((x + sx * (b / 2 + .012), y + sy * (t / 2 + .012), 1.7 + j * 1.15)) + u * ((i + .5) / n - .5) * br; (an if rn.random() < .5 else aus).append((c, u * .27, V((0, 0, .38))))
    quads(mat(licht_, emit=2.6), an); quads(mat('#1b2140', .2), aus)
def laterne(x, y, h=3.4, kraft=70):
    m = mat('#22243a', .4); zyl(m, .05, h, None, (x, y, h / 2)); zyl(m, .13, .2, None, (x, y, .1)); lathe(m, [(.05, 0), (.22, -.02), (.16, .14), (0, .2)], None, (x, y, h + .2)); ball(mat('#ffd58a', emit=9), None, (x, y, h + .08), .15, seg=20); licht('POINT', (x, y, h - .15), kraft, '#ffb765', .2)
def girlande(a, b, n=9, tief=.5, col=('#ffd27a',), r=.07):
    a, b = V(a), V(b); p = lambda k: a.lerp(b, k) - V((0, 0, tief * 4 * k * (1 - k))); rohr(mat('#1c1c2c', .6), [p(i / 8) for i in range(9)], .012)
    for i in range(n): q = p((i + .5) / n); ball(mat(col[i % len(col)], emit=6), None, q - V((0, 0, .09)), (r, r, r * 1.25), seg=16)
def markise(x, y, z, b, streifen=10):
    for i in range(streifen): w = b / streifen; rbox(mat(L.ROT if i % 2 else '#fff3dc', .6), (w * .99, 1.0, .05), None, (x - b / 2 + (i + .5) * w, y - .4, z), (rad(24), 0, 0), .012); ball(mat(L.ROT if i % 2 else '#fff3dc', .6), None, (x - b / 2 + (i + .5) * w, y - .85, z - .21), (w / 2, .035, .12), seg=16)
NASS = lambda: fleck('#2b2346', '#4a3a66', 1.3, .17, .06, 5)
def strasse(vorn=True):
    himmel('#050a2c', '#2c2a78', .9); sterne(420); boden(NASS())
    for i in range(9): rbox(mat('#1d1836', .5), (60, .03, .012), None, (0, -14 + i * 2.6, .002), r=0)
    for x in (-1.7, 1.7): rbox(mat('#1d1836', .5), (.03, 60, .012), None, (x, 0, .002), r=0)
    # Pizzeria
    rbox(mat('#8b3b4e', .8), (6.2, 3, 4.6), None, (0, 5, 2.3), r=.05); rbox(mat('#5a2338', .7), (6.5, 3.2, .3), None, (0, 5, 4.6), r=.05)
    for x in (-1.75, 1.75): rbox(mat('#3a1b2a', .5), (2.3, .12, 1.8), None, (x, 3.5, 1.45), r=.03); quads(mat('#ffb95c', emit=3.2), [((x, 3.42, 1.45), (1.0, 0, 0), (0, 0, .76))]); [rbox(mat('#3a1b2a', .5), (.05, .05, 1.6), None, (x + d, 3.41, 1.45), r=.01) for d in (-.35, .35)]; markise(x, 3.5, 2.65, 2.7)
    rbox(mat('#2f6f5e', .5), (.95, .1, 2), None, (0, 3.5, 1.0), r=.04); quads(mat('#ffcf8a', emit=3), [((0, 3.44, 1.35), (.3, 0, 0), (0, 0, .42))]); rbox(mat('#281634', .6), (4.2, .18, 1.15), None, (0, 3.42, 3.62), r=.08)
    text('PIZZA', 1.05, mat('#ff5040', emit=7), None, (-.25, 3.28, 3.6), ex=.04, font=F2); L.pizzastueck(None, (1.72, 3.27, 3.66), (0, rad(12), 0), 2.9); torus(mat('#ffd24a', emit=5), .48, .025, None, (1.72, 3.27, 3.62), (rad(90), 0, 0))
    for i, (x, y, b, h, c) in enumerate(((-7, 2, 4, 8, '#43407e'), (-7.5, -4, 4, 10, '#5b3f7a'), (7, 1, 4, 9, '#3f4a86'), (7.5, -5, 4, 7.5, '#6a3f6c'), (-4.5, 11, 5, 12, '#37397a'), (3.5, 12, 6, 14, '#413a78'), (11, 10, 6, 11, '#37397a'), (-12, 9, 6, 13, '#413a78'))): haus(x, y, b, 5 if i < 4 else 4, h, c, i, ((1 if x < 0 else -1, 0), (0, -1)))
    [laterne(x, y) for x, y in ((-3.6, 1.2), (3.6, 1.2), (-3.6, -4.2), (3.6, -4.2))]
    for y in (1.4, -.8, -3.): girlande((-3.6, y, 3.6), (3.6, y, 3.6), 10, .45, ('#ffd27a', '#ff7a5a', '#ffd27a', '#7ad9c8'))
    licht('AREA', (0, 2.6, 2.4), 150, '#ff9a52', 3, (0, -1, .6)); licht('AREA', (-1.6, -6, 1.7), 250, '#ffdcb8', 2.4); licht('AREA', (4, 3, 4), 190, '#6a7cff', 2)
def roller(par=None):  # Lieferroller, schaut nach -Y
    g = leer(par); r, d, c = mat(L.ROT, .25, coat=.6), mat('#1e1f2b', .5), mat('#d9dbe3', .2, metal=.9)
    for y in (-.62, .52): torus(d, .17, .075, g, (0, y, .23), (0, rad(90), 0)); zyl(c, .11, .1, g, (0, y, .23), (0, rad(90), 0))
    ob(verschmelz([((0, .42, .42), (.2, .36, .2), (0, 0, 0)), ((0, 0, .26), (.2, .5, .06), (0, 0, 0)), ((0, -.5, .5), (.22, .07, .34), (-.25, 0, 0)), ((0, -.6, .36), (.11, .2, .1), (0, 0, 0))], .02, 5), r, g); ball(d, g, (0, .36, .64), (.19, .34, .07)); rohr(c, [(0, -.5, .7), (0, -.45, .98)], .03, g); rohr(d, [(-.33, -.36, .98), (0, -.46, 1.0), (.33, -.36, .98)], .03, g); ball(mat('#fff1c8', emit=12), g, (0, -.58, .78), (.09, .06, .09))
    rbox(mat(L.ROT, .4), (.56, .5, .52), g, (0, .82, .98), r=.05); rbox(mat('#fff3dc', .5), (.3, .01, .3), g, (0, 1.075, .98), r=.004); L.pizzastueck(g, (0, 1.09, 1.0), (0, 0, pi), 1.2); return g
def rakete(par=None, loc=(0, 0, 0), sc=1):
    g = leer(par, loc, sc=sc); w, r, d = mat('#f1f1f5', .3, coat=.4), mat('#e8622a', .35, coat=.4), mat('#2a2d3e', .4)
    lathe(w, rund([(0, 0), (.9, 0), (1.05, 1.5), (1.05, 5.2), (.62, 7.2), (0, 8.2)], 8, .4), g, (0, 0, .8)); lathe(r, rund([(.5, 6.9), (.72, 6.9), (.5, 7.55), (0, 8.35)], 6, .4), g, (0, 0, .7)); torus(r, 1.045, .06, g, (0, 0, 2.3)); torus(r, 1.045, .06, g, (0, 0, 5.6)); lathe(d, [(.5, .2), (.75, -.5), (.68, -.5), (.4, .2)], g, (0, 0, .7))
    for i in range(4):
        a = i * pi / 2 + pi / 4; f = leer(g, rot=(0, 0, a)); ob(verschmelz([((1.15, 0, 1.3), (.55, .07, .75), (0, .5, 0)), ((1.5, 0, .7), (.22, .08, .6), (0, 0, 0))], .04, 4), r, f)
    for z in (4.6, 3.4): torus(mat('#c9ccd6', .2, metal=.9), .3, .06, g, (0, -1.04, z), (rad(90), 0, 0)); ball(mat('#8fd8ff', .1, emit=1.2), g, (0, -1.0, z), (.28, .07, .28))
    return g
def turm(x, y, h=9):
    m = mat('#c43a34', .5); [rbox(m, (.14, .14, h), None, (x + a, y + b, h / 2), r=.02) for a in (-.6, .6) for b in (-.6, .6)]
    for i in range(int(h / 1.2)):
        z = .6 + i * 1.2; [rbox(m, (1.3, .09, .09), None, (x, y + b, z), r=.01) for b in (-.6, .6)]; [rbox(m, (.09, 1.3, .09), None, (x + a, y, z), r=.01) for a in (-.6, .6)]; rbox(m, (1.6, .07, .07), None, (x, y - .6, z + .6), (0, rad(45 if i % 2 else -45), 0), r=.01)
def startplatz(rk=(0, 12, 0), sc=1.3, tor=False):
    himmel('#060a30', '#4a3488', .9); sterne(420, seed=4); boden(fleck('#3b3858', '#57507a', .9, .28, .08, 5)); R_ = rakete(None, rk, sc); turm(rk[0] + 2.7 * sc / 1.3, rk[1] + .6, 11 * sc / 1.3)
    for i in range(8): rbox(mat('#26243e', .6), (60, .03, .012), None, (0, -10 + i * 3, .002), r=0)
    for x in (-1, 1):
        rbox(mat('#f2c12e', .5), (.1, 40, .014), None, (x * 1.9, 4, .003), r=0); [ball(mat('#ff5a3a' if i % 2 else '#ffd24a', emit=7), None, (x * 2.15, -5 + i * 2, .09), .08, seg=16) for i in range(8)]
        for y in (8,): zyl(mat('#22243a', .4), .07, 5, None, (x * 6, y, 2.5)); rbox(mat('#22243a', .4), (1.2, .2, .6), None, (x * 6, y, 5.1), (rad(20), 0, 0), .03); quads(mat('#eaf2ff', emit=14), [((x * 6 + d, y - .15, 5.05), (.22, 0, 0), (0, .05, .2)) for d in (-.3, .3)]); licht('SPOT', (x * 6, y - .3, 5.1), 2600, '#dfe9ff', .3, (rk[0], rk[1], 5), kegel=60)
    licht('AREA', (-2, -6, 2.0), 260, '#ffdcb8', 2.4); licht('AREA', (4, 3, 4), 240, '#7a6cff', 2); return R_
def innenraum(wand='#e9ecf3', akz='#f07a2c', fenster=True):  # Kapsel: gepolsterter Raum, Blick nach +Y
    himmel('#2a3050', '#2a3050', .25); w = mat(wand, .5, coat=.1); g = mat('#c9cfdd', .5); boden(mat('#59617c', .35), 5, 9)
    for s_ in (-1, 1):
        for y in range(-2, 4):
            for z in range(3): rbox(w, (.16, .98, .92), None, (s_ * (2.05 - .12 * (z == 2) - .05 * (z == 0)), y * 1.02, .5 + z * .97), (0, rad(s_ * (8 if z == 0 else -12 if z == 2 else 0)) * -1, 0), .07)
        rohr(mat(akz, .4), [(s_ * 1.9, -3, .98), (s_ * 1.9, 4, .98)], .05); rohr(mat('#fff0cf', emit=7), [(s_ * 1.25, -3, 2.92), (s_ * 1.25, 4, 2.92)], .05)
    for y in range(-2, 4):
        for x in (-1, 0, 1): rbox(w, (1.1, .98, .14), None, (x * 1.13, y * 1.02, 3.05 - .12 * abs(x)), (0, rad(x * 12), 0), .06)
    for x in (-1, 0, 1):
        for z in range(3):
            if not (fenster and x == 0 and z == 1): rbox(g, (1.3, .16, .94), None, (x * 1.33, 3.55, .5 + z * .97), r=.07)
    if fenster: torus(mat('#9aa3ba', .3, metal=.7), .5, .1, None, (0, 3.5, 1.5), (rad(90), 0, 0)); ball(mat('#0a1034', .1), None, (0, 3.75, 1.5), (.52, .1, .52)); quads(mat('#e8f0ff', emit=6), [((random.Random(i).uniform(-.33, .33), 3.6, 1.5 + random.Random(i + 50).uniform(-.33, .33)), (.012, 0, 0), (0, 0, .012)) for i in range(22)])
    licht('AREA', (0, -.6, 2.85), 75, '#fff0d8', 2, (0, 0, 0)); licht('AREA', (-1.2, -3.4, 2.2), 55, '#ffe6cc', 1.4); licht('AREA', (1.6, 2.6, 2.3), 45, '#6fa0ff', 1)
def sitz(x, y, m='#3d4560'):
    k = mat(m, .5); rbox(k, (.62, .55, .16), None, (x, y, .28), r=.06); rbox(k, (.62, .16, 1.15), None, (x, y + .32, .78), (rad(-6), 0, 0), .07); [rbox(mat('#f07a2c', .5), (.07, .5, .1), None, (x + d, y, .5), r=.03) for d in (-.36, .36)]
def sitzt(f, t, x, y, **k): k = {**dict(hl=(-.24, -.34, .5), hr=(.24, -.34, .5)), **k}; return f.pose(t, (x, y, .02), huefte=-.02, sitz=True, fl=(-.13, -.5, .0), fr=(.13, -.5, .0), **k)
def mars(huegel=True, tag=True, seed=2, felsen=40):
    himmel('#4a78b4' if tag else '#0c1038', '#ffd2a0' if tag else '#b2486a', .8 if tag else .8, '#ffe9d2' if tag else None)
    if not tag: sterne(500, seed=7)
    gm = fleck('#a8381f', '#d2602f', .7, .85, .5, 6)
    def f(b):
        n = 110; v = {}
        for i in range(n + 1):
            for j in range(n + 1):
                x, y = (i / n - .5) * 110, (j / n - .35) * 110; d = math.hypot(x, max(0, abs(y) - 3)); h = max(0, d - 12) / 30 if huegel else 0
                v[i, j] = b.verts.new((x, y, min(h, 1.3) * (1.6 * sin(x * .16 + 1) * cos(y * .13) + 1.2 * sin(x * .07 + y * .09) + 1.4) - .0 + (.025 * sin(x * 1.9 + y) if d < 20 else 0)))
        for i in range(n):
            for j in range(n): b.faces.new((v[i, j], v[i + 1, j], v[i + 1, j + 1], v[i, j + 1]))
    ob(mesh(('mars', huegel), f), gm); rn = random.Random(seed)
    for i in range(felsen):
        a = rn.uniform(0, 2 * pi); r = rn.uniform(4.5, 32); g = rn.uniform(.12, .5) * (1 + r / 12); fels(r * cos(a) * 1.0, 4 + r * sin(a), g, i)
    for i, (x, y, h, b) in enumerate(((-15, 30, 9, 5), (13, 36, 13, 6), (24, 28, 7, 6), (-28, 38, 12, 8))): lathe(fleck('#8c3320', '#c65a30', .5, .9, .6, 6), rund([(0, 0), (b, 0), (b * .72, h * .55), (b * .6, h * .9), (b * .5, h), (0, h)], 4, .3), None, (x, y, -1), (0, 0, i), (1, .8, 1))
    if tag: licht('SUN', (-6, -7, 8), 3.1, '#fff0da', 3, (0, 0, 0)); licht('AREA', (5, 4, 4), 240, '#8a9cff', 3); licht('AREA', (0, -6, 2), 45, '#ffe8d0', 2)
    else: licht('SUN', (-5, -5, 7), 1.5, '#c9c2ff', 4, (0, 0, 0)); licht('AREA', (5, 5, 4), 320, '#ff5a7a', 3); licht('AREA', (-2, -6, 3), 150, '#ffdcc0', 2.5)
def fels(x, y, g, seed, m=None, z=0):
    def f(b):
        bmesh.ops.create_icosphere(b, subdivisions=3, radius=1); rn = random.Random(seed % 6); w = [(V((rn.uniform(-1, 1), rn.uniform(-1, 1), rn.uniform(-.6, 1))).normalized(), rn.uniform(.62, .9)) for _ in range(9)]
        for v in b.verts:
            for n, d in w:
                e = v.co.dot(n) - d
                if e > 0: v.co -= n * e * .9
    return ob(mesh(('fels', seed % 6), f), m or mat(('#9c3c24', '#b34c2a', '#8a3422')[seed % 3], .85, bump=5.), None, (x, y, g * .35 + z), (0, 0, seed), (g, g * .9, g * .8))
def kapsel_aussen(loc=(0, 0, 0), rot=0):  # Landekapsel mit Schiebetür (nach -Y)
    g = leer(None, loc, (0, 0, rot)); w = mat('#f1f1f5', .35, coat=.3); o = mat('#e8622a', .4); d = mat('#2a2d3e', .5); lathe(w, rund([(0, 0), (1.9, 0), (1.95, .5), (1.2, 3.2), (.7, 3.7), (0, 3.8)], 6, .35), g, (0, 0, .7)); torus(o, 1.93, .09, g, (0, 0, 1.15)); torus(o, 1.27, .07, g, (0, 0, 3.7))
    for i in range(4): a = pi / 4 + i * pi / 2; rohr(d, [(1.5 * cos(a), 1.5 * sin(a), 1), (2.5 * cos(a), 2.5 * sin(a), .1)], .07, g); zyl(d, .3, .09, g, (2.5 * cos(a), 2.5 * sin(a), .06))
    rbox(d, (1.25, .3, 1.95), g, (0, -1.72, 1.75), (rad(-14), 0, 0), .05); quads(mat('#ffd9a0', emit=3), [(V(loc) + V((0, -1.89, 1.72)), (.5, 0, 0), (0, .22, .85))]); g['t'] = 1
    rbox(mat('#b9bfce', .4), (1.2, 2.0, .07), g, (0, -2.75, .45), (rad(24), 0, 0), .02); return g
ALF = ('#8fd6a0', '#7cc8d6', '#d98fc0', '#b6d66e', '#e0a46a')
def aliennetze(t=1, hoch=False):
    out = []
    for i, c in enumerate(ALF):
        a = L.alien(c, arten=i % 3, gr=1); a.pose(.5, blick=(0, .1), smile=(-.2, .3, 0)[i % 3], auf=(.0, .35, 0)[i % 3] if not hoch else .8, hl=(-.45, -.1, 1.25) if hoch else None, hr=(.45, -.1, 1.25) if hoch else None, blinz=False); out.append(fest(a.w)); weg(a.w)
    return out
def menge(netze, orte, seed=1, zu=None): # Kopien; zu = Blickpunkt
    rn = random.Random(seed); R_ = []
    for x, y in orte: o = kopie(rn.choice(netze), (x, y, 0), (0, 0, math.atan2(zu[0] - x, -(zu[1] - y)) if zu else rn.uniform(-.2, .2)), rn.uniform(.78, 1.02)); R_.append(o)
    return R_
def thron(x=0, y=0, z=0):
    au = mat('#f2b21c', .22, metal=1.); r = mat('#8c1f3a', .6); st = mat('#8a3422', .85, bump=4.); zyl(st, 3.0, .35, None, (x, y, z + .17)); zyl(st, 2.3, .35, None, (x, y, z + .5))
    z += .68; rbox(r, (1.5, 1.2, .5), None, (x, y, z + .25), r=.1); rbox(au, (1.7, .25, 3.3), None, (x, y + .72, z + 1.6), r=.1); rbox(r, (1.35, .12, 2.8), None, (x, y + .6, z + 1.6), r=.05)
    for d in (-.82, .82): rbox(au, (.24, 1.2, .2), None, (x + d, y, z + .95), r=.06); rbox(au, (.2, .2, .9), None, (x + d, y - .5, z + .5), r=.05); ball(au, None, (x + d, y + .72, z + 3.4), .2)
    L.pizzastueck(None, (x, y + .55, z + 3.75), (0, 0, 0), 2.6)
def kontrolle():
    himmel('#1a2048', '#1a2048', .25); boden(mat('#27305a', .25), 20, 20); rbox(mat('#2f3a6e', .7), (14, .2, 7), None, (0, 6, 3.5), r=0); rbox(mat('#131836', .4), (7.2, .2, 3.6), None, (0, 5.85, 3.9), r=.08); [rbox(mat('#3b4786', .6), (.3, .3, 7), None, (x, 5.7, 3.5), r=.05) for x in (-4.6, 4.6)]
    for r_, y in ((0, 1.6), (1, 3.6)):
        for i in range(-2, 3):
            x = i * 1.5; rbox(mat('#46538f', .5), (1.4, .8, .1), None, (x, y, .8), r=.03); rbox(mat('#38437a', .5), (1.3, .5, .75), None, (x, y + .1, .38), r=.03); rbox(mat('#1a1f3c', .4), (.9, .08, .6), None, (x, y + .1, 1.2), (rad(8), 0, 0), .03); quads(mat(('#48e0b0', '#58b8ff', '#ffb04a')[(i + r_) % 3], emit=1.6), [((x - .3 + .12 * j, y + .03, 1.05 + .05 * ((j * 7 + i) % 4)), (.04, 0, 0), (0, 0, .05 + .05 * ((j * 7 + i) % 4))) for j in range(6)])
    licht('AREA', (-2.5, -5, 3.5), 420, '#ffe6cc', 2.5); licht('AREA', (3.5, -1, 4), 300, '#6a9cff', 2.5); licht('AREA', (0, 1, 6), 420, '#6ab0ff', 5, (0, 4, 1))
def kueche():
    himmel('#4a3a30', '#4a3a30', .35); b = boden(karo('#f2e6cf', '#c23a30', 1.25), 12, 12); rbox(mat('#f0c66a', .8), (12, .2, 5), None, (0, 3.2, 2.5), r=0); [quads(mat('#f8ead0', .25, coat=.5), [((-5.9 + .5 * i + .25, 3.09, .25 + .5 * j), (.236, 0, 0), (0, 0, .236)) for i in range(24) for j in range(5)])]; rbox(mat('#5a3420', .6), (12, .2, .14), None, (0, 3.05, 2.55), r=.02)
    o = mat('#b5573a', .85, bump=6.); ob(verschmelz([((0, .1, 1.1), (1.15, .8, 1.0), (0, 0, 0))], .05, 3), o, None, (-1.7, 2.6, .25)); ball(mat('#2b1410', .9), None, (-1.7, 1.92, 1.2), (.55, .28, .42)); ball(mat('#ff8a2a', emit=9), None, (-1.7, 1.86, 1.0), (.36, .12, .13)); torus(mat('#7a3a2a', .8), .56, .09, None, (-1.7, 1.78, 1.2), (rad(90), 0, 0), (1, .8, 1)); rbox(mat('#6b2f22', .8), (2.4, 1.6, .5), None, (-1.7, 2.5, .25), r=.05); licht('POINT', (-1.7, 1.5, 1.1), 40, '#ff7a2a', .25)
    rbox(mat('#3d8f7e', .5), (2.6, .9, .95), None, (1.9, 2.5, .47), r=.04); rbox(mat('#e9dcc0', .35), (2.8, 1.05, .09), None, (1.9, 2.45, .98), r=.03); L.pizza(None, (1.5, 2.3, 1.06), (0, 0, 0), 1.1); [L.karton(None, (2.5, 2.4, 1.08 + .1 * i), (0, 0, .1 * (-1) ** i), .9) for i in range(5)]
    rbox(mat('#6a3e22', .6), (3, .35, .07), None, (1.9, 2.95, 2.9), r=.02); [zyl(mat(c, .3, coat=.3), .12, .3, None, (.8 + .36 * i, 2.9, 3.09)) for i, c in enumerate(('#c8342c', '#3f8a35', '#f0c040', '#c8342c', '#e8e0d0', '#3f8a35'))]
    for x in (-1, 1.3): rohr(mat('#2a2022', .5), [(x, 1, 5), (x, 1, 3.6)], .02); lathe(mat(L.ROT, .35, coat=.4), [(.05, .25), (.34, 0), (.3, 0), (.04, .2)], None, (x, 1, 3.4)); ball(mat('#fff0cf', emit=8), None, (x, 1, 3.4), .11, seg=16); licht('POINT', (x, 1, 3.2), 55, '#ffd9a0', .2)
    licht('AREA', (-2.5, -4, 3.5), 200, '#ffe6c8', 2); licht('AREA', (4, 0, 3), 90, '#7fb0ff', 2)
def schirm(par, loc, r, h, n=12, rot=(0, 0, 0)):  # gestreifte Kuppel (Sonnenschirm, Fallschirm)
    g = leer(par, loc, rot)
    for q in (0, 1):
        def f(b):
            for s_ in range(q, n, 2):
                P = [[b.verts.new((r * sin(j / 7 * pi / 2) * cos(2 * pi * (s_ + u / 4) / n), r * sin(j / 7 * pi / 2) * sin(2 * pi * (s_ + u / 4) / n), h * cos(j / 7 * pi / 2) - .09 * r * sin(pi * u / 4) * -1 * (j / 7) ** 3)) for u in range(5)] for j in range(8)]
                for j in range(7):
                    for u in range(4): b.faces.new((P[j][u], P[j + 1][u], P[j + 1][u + 1], P[j][u + 1]))
            bmesh.ops.remove_doubles(b, verts=b.verts[:], dist=1e-4)
        o = ob(mesh(('schirm', r, h, n, q), f), mat(L.ROT if q else '#fff3dc', .6), g); m = o.modifiers.new('s', 'SOLIDIFY'); m.thickness = .03
    return g
def vorort():
    himmel('#2f78d8', '#bfe2fb', .85, '#ffffff'); boden(fleck('#4f9a3c', '#76bb4c', 1.2, .9, .3, 5)); rbox(fleck('#b9ae9c', '#cfc5b2', 1.5, .8, .1), (2.0, 14, .12), None, (0, -4.5, 0), r=.02); rbox(mat('#555a66', .8), (60, 4, .1), None, (0, -9.5, 0), r=.01)
    w = mat('#f4e3b8', .8); rbox(w, (6, 3, 3.1), None, (0, 4.2, 1.7), r=.03); [rbox(mat('#e6d3a2', .8), (6.02, 3.02, .03), None, (0, 4.2, .5 + .28 * i), r=.01) for i in range(10)]
    for s_ in (-1, 1): rbox(mat('#b8503c', .7), (4.1, 4, .18), None, (s_ * 1.72, 4.2, 4.15), (0, rad(s_ * 33), 0), .04)
    def f(b): b.faces.new([b.verts.new(p) for p in ((-3, 0, 0), (3, 0, 0), (0, 0, 2.0))])
    ob(mesh('giebel', f), w, None, (0, 2.68, 3.2)); rbox(mat('#3d7f9a', .5), (1.0, .1, 2.05), None, (0, 2.68, 1.25), r=.03); ball(mat('#f2b21c', .2, metal=1.), None, (.36, 2.6, 1.2), .05, seg=14); rbox(mat('#ffffff', .6), (.5, .05, .34), None, (0, 2.62, 2.52), r=.03); text('12', .3, mat('#2b3a66', .5), None, (0, 2.585, 2.51), font=F2)
    for x in (-1.9, 1.9): rbox(mat('#ffffff', .5), (1.3, .1, 1.3), None, (x, 2.68, 1.75), r=.03); quads(mat('#9fd0ee', .08, emit=.25), [((x, 2.62, 1.75), (.55, 0, 0), (0, 0, .55))]); rbox(mat('#ffffff', .5), (.06, .06, 1.2), None, (x, 2.61, 1.75), r=.01); rbox(mat('#ffffff', .5), (1.2, .06, .06), None, (x, 2.61, 1.75), r=.01); rbox(mat('#8a5a34', .7), (1.4, .3, .25), None, (x, 2.5, .98), r=.04); [ball(mat(('#e8415a', '#f7c93e', '#e77bd0')[i % 3], .5), None, (x - .5 + .2 * i, 2.45, 1.2), .1, seg=14) for i in range(6)]
    rbox(mat('#c9b89a', .7), (3.4, 1.6, .2), None, (0, 1.9, .1), r=.03); rn = random.Random(5)
    for x in (-3.4, -2.6, 2.6, 3.4, 4.3, -4.3): [ball(mat(('#3c7f34', '#4c9440')[i % 2], .8), None, (x + rn.uniform(-.25, .25), 2.2 + rn.uniform(-.2, .2), .35 + rn.uniform(0, .25)), rn.uniform(.33, .5), seg=18) for i in range(4)]
    for x in range(-12, 13):
        if abs(x) > 1: rbox(mat('#ffffff', .6), (.14, .06, .8), None, (x * .55, -3.2, .4), r=.03)
    for s_ in (-1, 1): rbox(mat('#ffffff', .6), (6, .05, .09), None, (s_ * 3.95, -3.16, .5), r=.02)
    for x, y, g in ((-7, 7, 1.5), (7.5, 8, 1.8), (-10, 3, 1.3), (11, 4, 1.5)): zyl(mat('#6b4428', .8), .2 * g, 2.4 * g, None, (x, y, 1.2 * g)); [ball(mat(('#3c7f34', '#4c9440', '#5aa548')[i % 3], .8), None, (x + rn.uniform(-.7, .7) * g, y + rn.uniform(-.5, .5) * g, (2.5 + rn.uniform(0, 1)) * g), rn.uniform(.6, .95) * g, seg=18) for i in range(7)]
    licht('SUN', (-5, -7, 8), 3.4, '#fff0d4', 2, (0, 0, 0)); licht('AREA', (0, -6, 2.5), 60, '#fff2e0', 2)
def schild(t_, loc, farbe='#1f7a4c', h=2.3, b=2.2):
    zyl(mat('#c9ccd6', .3, metal=.8), .05, h, None, (loc[0], loc[1], h / 2)); rbox(mat(farbe, .4), (b, .07, .5), None, (loc[0], loc[1] - .05, h), r=.04); text(t_, .3, mat('#ffffff', .5), None, (loc[0], loc[1] - .095, h - .01), font=F2)
def pov():  # Hände vor der Kamera; Kamerakoordinaten (x rechts, y hoch, -z vorn)
    g = leer(S.camera); hm, jm = mat('#e6a983', .48), mat(L.GELB, .55)
    for x in (-1, 1): o = ob(hand('faust'), hm, g, (x * .23, -.24, -.83), (rad(-68), rad(x * 20), rad(-x * 52)), (x * 1.35, 1.35, 1.35)); rohr(jm, [(x * .24, -.25, -.82), (x * .36, -.48, -.66), (x * .42, -.8, -.5)], .075, g)
    licht('AREA', (-.3, .5, -.1), 5, '#fff0dc', .5, (0, 0, -1), g).rotation_euler = (rad(-25), 0, 0); return g
