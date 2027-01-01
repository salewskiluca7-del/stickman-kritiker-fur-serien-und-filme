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
def fels(x, y, g, seed, m=None, z=0):
    def f(b):
        bmesh.ops.create_icosphere(b, subdivisions=3, radius=1); rn = random.Random(seed % 6); w = [(V((rn.uniform(-1, 1), rn.uniform(-1, 1), rn.uniform(-.6, 1))).normalized(), rn.uniform(.62, .9)) for _ in range(9)]
        for v in b.verts:
            for n, d in w:
                e = v.co.dot(n) - d
                if e > 0: v.co -= n * e * .9
    return ob(mesh(('fels', seed % 6), f), m or mat(('#9c3c24', '#b34c2a', '#8a3422')[seed % 3], .85, bump=5.), None, (x, y, g * .35 + z), (0, 0, seed), (g, g * .9, g * .8))
def menge(netze, orte, seed=1, zu=None): # Kopien; zu = Blickpunkt
    rn = random.Random(seed); R_ = []
    for x, y in orte: o = kopie(rn.choice(netze), (x, y, 0), (0, 0, math.atan2(zu[0] - x, -(zu[1] - y)) if zu else rn.uniform(-.2, .2)), rn.uniform(.78, 1.02)); R_.append(o)
    return R_
def pov():  # Hände vor der Kamera; Kamerakoordinaten (x rechts, y hoch, -z vorn)
    g = leer(S.camera); hm, jm = mat(L.STAHL, .34, metal=.55, coat=.25), mat(L.GRUEN, .6)
    for x in (-1, 1): o = ob(hand('faust'), hm, g, (x * .23, -.24, -.83), (rad(-68), rad(x * 20), rad(-x * 52)), (x * 1.35, 1.35, 1.35)); rohr(jm, [(x * .24, -.25, -.82), (x * .36, -.48, -.66), (x * .42, -.8, -.5)], .075, g)
    licht('AREA', (-.3, .5, -.1), 5, '#fff0dc', .5, (0, 0, -1), g).rotation_euler = (rad(-25), 0, 0); return g
def steine(b, h, y, seed=1, farben=('#4b5670', '#556180', '#434d66'), x0=0):  # Mauer aus runden Blöcken (Blick nach +Y)
    rn = random.Random(seed); zl = .62; L_ = {c: [] for c in farben}
    for j in range(int(h / zl) + 1):
        x = -b / 2 - rn.uniform(0, .7)
        while x < b / 2: w = rn.uniform(.8, 1.35); L_[rn.choice(farben)].append((x + w / 2, rn.uniform(0, .06), j * zl + zl / 2, w - .04, zl - .04)); x += w
    for c, T in L_.items():
        def f(bm):
            for X, Y, Z_, w, hh in T: bmesh.ops.create_cube(bm, size=1, matrix=Matrix.Translation((X, Y, Z_)) @ Matrix.Diagonal((w, .3, hh, 1)))
            bmesh.ops.bevel(bm, geom=bm.edges[:], offset=.05, segments=2, affect='EDGES', profile=.5)
        ob(mesh(('mauer', b, h, seed, c), f), mat(c, .85, bump=5.), None, (x0, y, 0))
    rbox(mat('#262d40', .9), (b, .1, h + .6), None, (x0, y + .1, h / 2), r=0)
def fackel(x, y, z, an=True):
    d = mat('#2a2622', .5, metal=.5); rohr(d, [(x, y, z - .5), (x, y - .22, z - .35), (x, y - .25, z)], .035); lathe(d, [(0, 0), (.06, 0), (.13, .16), (.1, .16)], None, (x, y - .25, z - .05)); g = leer(None, (x, y - .25, z + .22)); [ball(mat(c, emit=e), g, (0, 0, h), s_, seg=16) for c, e, h, s_ in (('#2fe07a', 7, 0, (.1, .1, .2)), ('#c8ffd8', 9, -.05, (.055, .07, .12)))]; licht('POINT', (x, y - .5, z + .25), 55, '#5dff9a', .2); return g
def mond(x, y, z, r=1.5): ball(mat('#fff2c8', emit=2.6), None, (x, y, z), r, seg=48)
def fenster(x, y, z, b=1.5, h=2.6, farbe='#2f5be0', kraft=1.5):
    s_ = mat('#2a3044', .7); rbox(s_, (b + .3, .3, h + .1), None, (x, y, z), r=.08); zyl(s_, b / 2 + .15, .3, None, (x, y, z + h / 2), (rad(90), 0, 0)); m = mat(farbe, .3, emit=kraft); quads(m, [((x, y - .16, z), (b / 2, 0, 0), (0, 0, h / 2))]); zyl(m, b / 2, .02, None, (x, y - .152, z + h / 2), (rad(90), 0, 0), b=.001); [rbox(s_, (.07, .06, h + b), None, (x + d, y - .18, z + b / 4), r=.01) for d in (-b / 4, b / 4)]; rbox(s_, (b, .06, .07), None, (x, y - .18, z + .2), r=.01); ball(mat('#fff2c8', emit=3), None, (x + b * .18, y - .17, z + h * .33), (.2, .01, .2), seg=24)
def banner(x, y, z, h=2.4):
    rbox(mat('#1f6a3a', .8), (1.1, .05, h), None, (x, y, z), r=.02); rbox(mat('#f2b21c', .5), (1.2, .08, .08), None, (x, y, z + h / 2), r=.03); text('D', .8, mat('#f2b21c', .4), None, (x, y - .035, z + .2), font=F2, ex=.02); [ball(mat('#f2b21c', .5), None, (x + d, y, z - h / 2), .07, seg=12) for d in (-.5, 0, .5)]
def burg(teppich=True, tief=7):
    himmel('#0a1030', '#1a2450', .5); boden(karo('#26384a', '#1d2b3b', .8, .16), 24, 30); steine(16, 7, tief); [fenster(x, tief - .2, 3.5) for x in (-2.6, 2.6)]; [banner(x, tief - .3, 3.7) for x in (-5, 0, 5)]; [fackel(x, tief - .1, 2.5) for x in (-1.25, 1.25, -4, 4)]
    p = mat('#5b678a', .7, bump=3.)
    for x in (-3.5, 3.5):
        for y in (-3.5, .5, 4.5): zyl(p, .42, 6.5, None, (x, y, 3.25)); zyl(p, .62, .35, None, (x, y, .17), b=.08); torus(mat('#f2b21c', .25, metal=.8), .45, .05, None, (x, y, .48))
    if teppich: rbox(mat('#23804a', .95), (1.9, 26, .03), None, (0, 0, .01), r=0); [rbox(mat('#f2b21c', .6), (.08, 26, .035), None, (x, 0, .012), r=0) for x in (-.88, .88)]
    licht('AREA', (-2, -6, 3.2), 420, '#ffdcb8', 2.4); licht('AREA', (3.5, -1, 3.5), 260, '#6a86ff', 2); licht('AREA', (0, 1, 6.2), 380, '#8fa8ff', 4, (0, 6, 2)); licht('AREA', (-3, 3.5, 4), 170, '#5dff9a', 2)
def thron(x=0, y=0):
    st = mat('#3b4560', .7, bump=3.); g = mat('#f2b21c', .22, metal=.8); rbox(st, (3.0, 2.6, .3), None, (x, y, .15), r=.06); rbox(st, (1.15, .95, .34), None, (x, y + .1, .47), r=.06); rbox(mat('#1f7a45', .8), (1.0, .8, .07), None, (x, y + .05, .645), r=.03); rbox(st, (1.5, .3, 3.0), None, (x, y + .68, 1.8), r=.1); rbox(mat('#1f7a45', .8), (1.05, .1, 2.0), None, (x, y + .52, 1.6), r=.05)
    for d in (-.72, .72): rbox(st, (.26, 1.1, .2), None, (x + d, y + .05, .98), r=.06); rbox(st, (.22, .22, .6), None, (x + d, y - .36, .6), r=.05); ball(g, None, (x + d, y + .68, 3.35), .16); lathe(g, [(.12, 0), (.06, .2), (0, .45)], None, (x + d, y + .68, 3.45))
    text('D', .5, g, None, (x, y + .5, 2.95), font=F2, ex=.03)
def sitzt(f, t, x, y, z=.3, **k): return f.pose(t, (x, y, z), huefte=.0, sitz=True, **{**dict(hl=(-.52, -.3, .78), hr=(.52, -.3, .78), fl=(-.14, -.56, .0), fr=(.14, -.56, .0)), **k})
def bett(nacht=True):  # Doom liegt auf dem Rücken, Kopf bei +Y
    himmel('#0a1030', '#1a2450', .45); boden(karo('#26384a', '#1d2b3b', .8, .2), 24, 24); steine(14, 6, 2.5); h = mat('#4a2c20', .5, coat=.3); rbox(h, (2.3, 3.0, .4), None, (0, .1, .25), r=.08); rbox(mat('#f0ead9', .8), (2.1, 2.8, .32), None, (0, .1, .52), r=.12); rbox(h, (2.5, .22, 2.1), None, (0, 1.7, 1.05), r=.1); text('D', .6, mat('#f2b21c', .3, metal=.7), None, (0, 1.57, 1.75), font=F2, ex=.03); [(zyl(h, .1, 2.6 if y > 0 else 1.1, None, (x, y, 1.3 if y > 0 else .55)), ball(mat('#f2b21c', .25, metal=.8), None, (x, y, 2.7 if y > 0 else 1.18), .13)) for x in (-1.2, 1.2) for y in (-1.5, 1.7)]
    k_ = ob(verschmelz([((0, 0, 0), (.62, .3, .16), (0, 0, 0)), ((-.42, 0, 0), (.3, .3, .15), (0, 0, 0)), ((.42, 0, 0), (.3, .3, .15), (0, 0, 0))], .03, 6), mat('#fff6ea', .85), None, (0, .95, .66), sc=(1.3, 1.2, .9))
    T_ = [((0, -.75, 0), (.95, .62, .3), (0, 0, 0)), ((0, -.1, .06), (.9, .45, .36), (0, 0, 0)), ((0, -.5, .1), (.5, .7, .36), (0, 0, 0)), ((-.14, -1.05, .18), (.16, .2, .26), (0, 0, 0)), ((.14, -1.05, .18), (.16, .2, .26), (0, 0, 0))]; d = ob(verschmelz(T_, .035, 8), fleck('#2f7d46', '#3a9655', 3, .9, .3, 3), None, (0, .05, .8)); rohr(mat('#f0ead9', .85), [(-.86, .2, .82), (-.5, .33, 1.06), (0, .37, 1.18), (.5, .33, 1.06), (.86, .2, .82)], .075)
    fackel(-2.6, 2.4, 2.4); mond(5, 9, 9, .01); licht('AREA', (-2.5, -3, 3.6), 330 if nacht else 420, '#9db4ff' if nacht else '#ffe2bd', 2, (0, .4, .9)); licht('AREA', (2.6, -.5, 2.6), 150, '#ffc88a', 1, (0, .6, 1)); rbox(h, (.8, .7, .75), None, (1.85, 1.3, .37), r=.05); ball(mat('#ffd58a', emit=7), None, (1.9, 1.35, 1.05), .13, seg=16); lathe(mat('#f0e2c0', .8, emit=.5), [(.14, .25), (.26, 0), (.24, 0), (.12, .25)], None, (1.9, 1.35, 1.0)); licht('POINT', (1.8, 1.2, 1.3), 25, '#ffb765', .15); return d
def liegt(f, t, lid=1, **k): return f.pose(t, (0, -.42, .86), kipp=(-90, 0), lid=lid, blinz=False, **{**dict(hl=(-.34, -.42, .62), hr=(.34, -.42, .62), hl_a='faust', hr_a='faust', puls=2.5), **k})
def wolken(n=46, seed=2, y0=-6, y1=16, z=0, weit=8, frei=1.3, farben=('#ffd9ec', '#ffffff', '#e6d6ff')):
    rn = random.Random(seed); out = []
    for i in range(n):
        x = rn.uniform(-weit, weit); y = rn.uniform(y0, y1); r = rn.uniform(.7, 1.6)
        if abs(x) < frei + r * .7 and y < 7: x = math.copysign(frei + r * .8, x)
        me = verschmelz([((cos(j * 1.3 + i % 4) * .6, sin(j * 1.9) * .3, .22 * (j % 3)), (.55, .5, .45), (0, 0, 0)) for j in range(6)], .06, 5); out.append(ob(me, mat(farben[i % 3], .95, sss=.1), None, (x, y, z + rn.uniform(-.2, .25)), (0, 0, rn.uniform(0, 6)), r))
    return out
def traum():
    himmel('#8fb4ff', '#ffd0e6', 1.0); boden(mat('#ffe6f2', .95), 80, 80); wolken(); wolken(14, 5, 8, 22, 4, 12, 0); licht('SUN', (-4, -7, 6), 2.6, '#fff0dc', 4, (0, 0, 0)); licht('AREA', (0, 5, 4), 300, '#ffb0e0', 3)
    for i, c in enumerate(('#ff6a6a', '#ffb04a', '#ffe45a', '#6ada8a', '#5ab0ff', '#b08aff')): torus(mat(c, .7, emit=.5), 9 - i * .42, .22, None, (0, 20, -.5), (rad(90), 0, 0))
def baum(x, y, g, seed=1, m=None):
    rn = random.Random(seed); zyl(mat('#7a5232', .8), .16 * g, 2.0 * g, None, (x, y, g)); [ball(mat(('#4fae50', '#64c25c', '#7ad06a')[i % 3], .8), None, (x + rn.uniform(-.6, .6) * g, y + rn.uniform(-.4, .4) * g, (2.2 + rn.uniform(0, .9)) * g), rn.uniform(.55, .85) * g, seg=18) for i in range(6)]
def turmhaus(x, y, r, h, c, dach):
    w = mat(c, .55, coat=.15); lathe(w, rund([(0, 0), (r, 0), (r, h), (r * .8, h + .3), (0, h + .35)], 5, .3), None, (x, y, 0)); lathe(mat(dach, .4, coat=.3), rund([(r * .86, 0), (r * .8, r * .55), (r * .25, r * 1.1), (0, r * 1.5)], 5, .4), None, (x, y, h + .28)); ball(mat('#f2b21c', .25, metal=.8), None, (x, y, h + .35 + r * 1.5), .16); Q_ = []
    for j in range(int((h - .8) / 1.1)):
        for i in range(7): a = -pi / 2 + (i - 3) * .5; Q_.append(((x + cos(a) * (r + .015), y + sin(a) * (r + .015), 1.3 + j * 1.1), (-sin(a) * .2, cos(a) * .2, 0), (0, 0, .32)))
    quads(mat('#4f9fe0', .1, emit=.25), Q_); torus(mat('#ffffff', .5), r + .03, .06, None, (x, y, h))
STADT = ((-5.5, 9, 1.7, 7, '#ffd9a8', '#f2604e'), (5.6, 10, 1.9, 9, '#a8dcf6', '#2f8fd0'), (-9.5, 15, 2.2, 11, '#e2b8f2', '#8a5cd8'), (9.8, 16, 2.0, 8, '#ffe08a', '#f09a2a'), (-2.8, 20, 2.0, 13, '#b4ecc8', '#2fa868'), (3.4, 23, 2.4, 15, '#ffc4b4', '#f2604e'), (-14, 24, 3, 14, '#a8dcf6', '#2f8fd0'), (14, 26, 3, 16, '#e2b8f2', '#2fa868'), (-7.6, 3.5, 1.3, 4.5, '#a8dcf6', '#f09a2a'), (7.8, 4, 1.3, 5, '#ffe08a', '#8a5cd8'))
def stadt(bunt=True):
    himmel('#3f8fe8', '#cdeaff', .85, '#ffffff'); boden(fleck('#5fb552', '#7ecb62', 1.1, .9, .3, 5), 120, 120); zyl(karo('#f6d9ae', '#e9b98a', 1.0, .5), 7, .06, None, (0, 1, .0), seg=64); rbox(karo('#f6d9ae', '#e9b98a', 1.0, .5), (3.4, 40, .05), None, (0, 12, .0), r=0); [turmhaus(*q) for q in STADT]
    for i, (x, y, g) in enumerate(((-4.4, 5.5, .9), (4.6, 5.8, 1.0), (-6.5, -1, .8), (6.6, -1.5, .9), (-11, 8, 1.4), (11.5, 9, 1.4), (-3.6, 12, 1), (3.5, 13, 1))): baum(x, y, g, i)
    if bunt: [girlande((-6, y, 4.6), (6, y, 4.6), 14, .7, ('#ff6a6a', '#ffd24a', '#5ad0ff', '#7ae07a'), .1) for y in (2.5, 6)]
    licht('SUN', (-5, -7, 8), 3.3, '#fff0d4', 3, (0, 0, 0)); licht('AREA', (0, -6, 2.5), 60, '#fff2e0', 2)
def buergernetze(hoch=True, n=5):
    out = []
    for i in range(n): a = L.buerger(i); a.pose(.5, smile=1, auf=(.5, 0, .7, .3, 0)[i], lid=.1, blinz=False, hl=(-.5, -.15, 1.28) if hoch and i % 2 else None, hr=(.5, -.15, 1.28) if hoch and not i % 2 else None, kopf=(0, -3, 6 * (-1) ** i)); out.append(fest(a.w)); weg(a.w)
    return out
def zimmer(regal=True):  # Wohnzimmer des netten Doom
    himmel('#9cc8f0', '#e6f2ff', .5); boden(karo('#c98d5a', '#bd8150', 1.5, .3), 14, 14); rbox(mat('#eebf78', .9), (14, .2, 9), None, (0, 3.4, 4.5), r=0); [rbox(mat('#f6d196', .9), (.34, .05, 9), None, (-6.8 + .8 * i, 3.3, 4.5), r=0) for i in range(18)]; torus(mat('#f2b21c', .25, metal=.8), .36, .045, None, (-.35, 3.2, 2.45), (rad(90), 0, 0)); zyl(mat('#8fd0f4', .5), .35, .05, None, (-.35, 3.22, 2.45), (rad(90), 0, 0)); [ball(mat('#ff6a8a', .5), None, (-.35 + d, 3.17, 2.5), (.11, .03, .11), seg=18) for d in (-.08, .08)]; ball(mat('#ff6a8a', .5), None, (-.35, 3.17, 2.38), (.1, .03, .13), seg=18); rbox(mat('#fffaf0', .6), (14, .26, .3), None, (0, 3.35, .15), r=.02); rbox(mat('#63b48a', .9), (4.6, 3.2, .04), None, (0, .2, .01), r=.02); rbox(mat('#f2dcae', .95), (4.2, 2.8, .045), None, (0, .2, .012), r=.02)
    f = mat('#fffaf0', .5); rbox(f, (2.5, .2, 2.3), None, (-2.9, 3.3, 2.2), r=.04); quads(mat('#9fd6ff', .1, emit=1.1), [((-2.9, 3.19, 2.2), (1.1, 0, 0), (0, 0, 1.0))]); rbox(f, (.08, .1, 2.1), None, (-2.9, 3.17, 2.2), r=.01); rbox(f, (2.3, .1, .08), None, (-2.9, 3.17, 2.2), r=.01); [rbox(mat('#ff9a8a', .85), (.5, .16, 2.7), None, (-2.9 + d, 3.12, 2.1), r=.07) for d in (-1.35, 1.35)]; [ball(mat('#ffffff', .9, emit=.6), None, (-3.3 + .3 * i, 3.18, 2.5 + .08 * (i % 2)), (.25, .01, .14), seg=14) for i in range(3)]
    s_ = mat('#5ab0c8', .85); rbox(s_, (2.1, .9, .42), None, (-2.9, 1.9, .35), r=.13); rbox(s_, (2.1, .3, .95), None, (-2.9, 2.35, .75), r=.13); [rbox(s_, (.3, .95, .6), None, (-2.9 + d, 1.9, .5), r=.12) for d in (-1.1, 1.1)]; [rbox(mat(c, .9), (.45, .18, .45), None, (-2.9 + d, 2.1, .8), (rad(-14), 0, rad(8 * d)), .08) for d, c in ((-.5, '#ffd24a'), (.5, '#ff9a8a'))]
    zyl(mat('#b5573a', .7), .28, .5, None, (-4.6, 2.5, .25), r2=.34); [ball(mat('#4fae50', .7), None, (-4.6 + .3 * cos(i), 2.5 + .25 * sin(i * 2), .9 + .22 * i), (.3, .25, .3), seg=16) for i in range(5)]
    if regal:
        h = mat('#a8683a', .5, coat=.2); [rbox(h, (3.2, .5, .09), None, (2.6, 3.05, z), r=.02) for z in (.9, 1.75, 2.7)]; [rbox(h, (.1, .5, 2.2), None, (x, 3.05, 1.7), r=.02) for x in (1.0, 4.2)]; g = mat('#f2b21c', .22, metal=.9)
        for i, x in enumerate((1.5, 2.1, 3.6)): lathe(g, rund([(0, 0), (.16, 0), (.05, .1), (.05, .2), (.2, .3), (.22, .55), (.2, .55), (0, .32)], 4, .3), None, (x, 3.0, 1.8 if i != 1 else .95)); [torus(g, .09, .02, None, (x + d, 3.0, (1.8 if i != 1 else .95) + .42), (rad(90), 0, 0)) for d in (-.24, .24)]
        [rbox(mat(c, .7), (.11, .3, .5 - .05 * (i % 3)), None, (2.9 + .125 * i, 3.0, 1.2), r=.012) for i, c in enumerate(('#d8302c', '#3a78d8', '#ffd24a', '#63c48a', '#b08ae8', '#ff9a8a', '#2b2f3f'))]; [zyl(mat('#fff3dc', .5), .1, .16, None, (1.45 + .5 * i, 3.0, 2.83)) for i in range(5)]; [ball(mat(('#e8567a', '#ffd24a', '#b08ae8')[i % 3], .6), None, (1.45 + .5 * i + d, 3.0, 2.98), .08, seg=14) for i in range(5) for d in (-.06, .07)]
    licht('AREA', (-2.5, -4.5, 3.4), 175, '#ffe6c8', 2.2); licht('AREA', (4, 0, 3.4), 120, '#ffc890', 2); licht('AREA', (-3, 2.4, 3.4), 70, '#9fd0ff', 2, (0, 0, .8)); licht('AREA', (1, .5, 4.6), 130, '#fff2dc', 3, (1, 2, 0))
def planeten(n=16, seed=4):
    rn = random.Random(seed); C_ = (('#1f5fd0', '#3fa04e'), ('#8f2f18', '#dd6c34'), ('#c9a25a', '#f0dca0'), ('#6a3fc0', '#c08af0'), ('#2aa7a0', '#a8f0d8'), ('#d0507a', '#ffb0c0')); O = []
    for i in range(n):
        y = rn.uniform(10, 30); r = rn.uniform(.6, 1.9); x = rn.uniform(-.34, .34) * y; z = ((i + .5) / n - .5) * y * 1.25; g = leer(None, (x, y, z), (.3, .2, 0)); ball(fleck(*C_[i % 6], 1.6, .55, .2, 5, lo=.45, hi=.55), g, (0, 0, 0), r, seg=40)
        if i % 3 == 1: torus(mat('#f4dcae', .6), r * 1.55, r * .1, g, rot=(rad(20), 0, 0), sc=(1, 1, .35))
        O.append(g)
    return O
def all_(hell=1): himmel('#03061a', '#0a0e2c', .6); licht('SUN', (-6, -7, 6), 3.6 * hell, '#ffe6c8', 1, (0, 0, 0)); return sterne(900, seed=3, minz=-.97, gr=.12)
def loch(loc, r=1, kipp=68):  # schwarzes Loch mit Glutscheibe
    g = leer(None, loc, (rad(kipp - 90 + 20), rad(14), 0), r); ball(mat('#000000', 1.), g, sc=1, seg=48); d = leer(g); [torus(mat(c, emit=e), R, w, d, sc=(1, 1, .12)) for c, e, R, w in (('#fff0c0', 9, 1.22, .07), ('#ffb04a', 7, 1.45, .13), ('#ff6a2a', 4, 1.78, .16), ('#b8304a', 2, 2.15, .15), ('#5a2a8a', 1.2, 2.5, .13))]; h = leer(None, loc, (rad(90), 0, 0), r); torus(mat('#ffd08a', emit=8), 1.08, .045, h); [ball(mat('#fff0c0', emit=8), d, (R * cos(a), R * sin(a), 0), .05, seg=8) for R, a in [(1.3 + .045 * i, i * 2.4) for i in range(28)]]; return g, d
def burgaussen(nacht=True):
    himmel('#0b1238', '#3d2a70', .8); sterne(420, seed=5); boden(fleck('#2b4438', '#3a5a46', .5, .95, .5, 5), 200, 200); s_ = mat('#56618a', .85, bump=4.); dk = mat('#2c7045', .6, coat=.15); an = []
    for x, y, r, h in ((0, 24, 2.4, 9), (-4, 23, 1.5, 7), (4, 23, 1.5, 7.6), (-7.5, 24, 1.3, 5), (7.5, 24, 1.3, 5.4), (-2, 26, 1.1, 11), (2.3, 26, 1.0, 10)):
        zyl(s_, r, h, None, (x, y, h / 2), b=.05); torus(s_, r, .2, None, (x, y, h)); lathe(dk, rund([(r * 1.18, 0), (r * .55, r * 1.3), (0, r * 2.7)], 5, .3), None, (x, y, h + .1)); an += [((x + d * r * .5, y - r * .99 + .12 * abs(d), h * q), (.17, 0, 0), (0, 0, .32)) for d in (-1, 1) for q in (.5, .8)]
    rbox(s_, (17, 2, 3.6), None, (0, 24, 1.8), r=.05); [rbox(s_, (.6, 2.1, .6), None, (-8 + i * 1.15, 24, 3.8), r=.04) for i in range(15)]; quads(mat('#ffcf6a', emit=5), an); rbox(mat('#3a2418', .8), (1.5, .3, 2.2), None, (0, 21.6, 1.1), r=.05); licht('SUN', (-5, -5, 7), 3.6, '#b9c2ff', 4, (0, 0, 0)); licht('AREA', (-2, -5, 3), 140, '#ffdcc0', 2.5, (0, 0, 1)); rbox(fleck('#6a5a4a', '#8a7660', 2, .9, .3), (2.2, 30, .06), None, (0, 8, .0), r=0); [ball(mat(('#2f6a44', '#3a7d50')[i % 2], .9), None, ((-1) ** i * (2.2 + (i * 1.7) % 7), 4 + (i * 2.3) % 15, .3), .5 + .12 * (i % 4), seg=16) for i in range(26)]
