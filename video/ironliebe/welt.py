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
def menge(netze, orte, seed=1, zu=None): # Kopien; zu = Blickpunkt
    rn = random.Random(seed); R_ = []
    for x, y in orte: o = kopie(rn.choice(netze), (x, y, 0), (0, 0, math.atan2(zu[0] - x, -(zu[1] - y)) if zu else rn.uniform(-.2, .2)), rn.uniform(.78, 1.02)); R_.append(o)
    return R_
def mond(x, y, z, r=1.5): ball(mat('#fff2c8', emit=2.6), None, (x, y, z), r, seg=48)
def wolken(n=46, seed=2, y0=-6, y1=16, z=0, weit=8, frei=1.3, farben=('#ffd9ec', '#ffffff', '#e6d6ff')):
    rn = random.Random(seed); out = []
    for i in range(n):
        x = rn.uniform(-weit, weit); y = rn.uniform(y0, y1); r = rn.uniform(.7, 1.6)
        if abs(x) < frei + r * .7 and y < 7: x = math.copysign(frei + r * .8, x)
        me = verschmelz([((cos(j * 1.3 + i % 4) * .6, sin(j * 1.9) * .3, .22 * (j % 3)), (.55, .5, .45), (0, 0, 0)) for j in range(6)], .06, 5); out.append(ob(me, mat(farben[i % 3], .95, sss=.1), None, (x, y, z + rn.uniform(-.2, .25)), (0, 0, rn.uniform(0, 6)), r))
    return out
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
def all_(hell=1): himmel('#03061a', '#0a0e2c', .6); licht('SUN', (-6, -7, 6), 3.6 * hell, '#ffe6c8', 1, (0, 0, 0)); return sterne(900, seed=3, minz=-.97, gr=.12)
GR = []
def pov(haut='#dfa27c', jacke='#4a5a78'):  # Hände vor der Kamera
    g = leer(S.camera); hm, jm = mat(haut, .48, sss=.12), mat(jacke, .6)
    for x in (-1, 1): ob(hand('faust'), hm, g, (x * .23, -.24, -.83), (rad(-68), rad(x * 20), rad(-x * 52)), (x * 1.35, 1.35, 1.35)); rohr(jm, [(x * .24, -.25, -.82), (x * .36, -.48, -.66), (x * .42, -.8, -.5)], .075, g)
    licht('AREA', (-.3, .5, -.1), 5, '#fff0dc', .5, (0, 0, -1), g).rotation_euler = (rad(-25), 0, 0); return g
def regen(n=420, seed=1):
    R = random.Random(seed); g = leer()
    def f(b):
        for i in range(n):
            x, y, z = R.uniform(-7, 7), R.uniform(-3, 12), R.uniform(0, 8); l = R.uniform(.25, .5)
            for dz in (0, 8): b.faces.new([b.verts.new(p) for p in ((x, y, z + dz), (x + .012, y, z + dz), (x + .05 + .012, y, z + dz + l), (x + .05, y, z + dz + l))])
    ob(mesh(('regen', n, seed), f), mat('#a8c8ff', emit=1.2, alpha=.6), g); return lambda t: setattr(g, 'location', (-.0, 0, -((t * 14) % 8)))
def blitzstrahl(a, b, seed, r=.05):
    R = random.Random(seed); a, b = V(a), V(b); n = 9; P = [a.lerp(b, i / n) + V((R.uniform(-.35, .35), 0, R.uniform(-.1, .1))) * (0 < i < n) for i in range(n + 1)]; out = [rohr(mat('#e8f4ff', emit=14), P, r, res=1)]
    for j in (3, 5, 6): out.append(rohr(mat('#b8d8ff', emit=9), [P[j], P[j] + V((R.uniform(-.6, .6), 0, -.5)), P[j] + V((R.uniform(-1.1, 1.1), 0, -1.1))], r * .5, res=1))
    for o in out:
        for s_ in o.data.splines:
            for p in s_.bezier_points: p.handle_left_type = p.handle_right_type = 'VECTOR'
    return out
def dach():  # Hochhausdach im Gewitter
    himmel('#141b3c', '#4a4a86', .75, '#39406e'); boden(fleck('#2a3350', '#3c4668', 1.2, .16, .15, 5), 9, 9); k_ = mat('#56628a', .7); [rbox(k_, (9.4, .35, .5), None, (0, y, .2), r=.06) for y in (4.4,)]; [rbox(k_, (.35, 9, .5), None, (x, 0, .2), r=.06) for x in (-4.5, 4.5)]; rbox(mat('#4a567c', .6), (1.5, 1.1, 1.0), None, (-2.7, 2.9, .5), r=.06); zyl(mat('#2a3350', .5), .4, .08, None, (-2.7, 2.9, 1.04)); R = random.Random(3)
    for i in range(20): x = (-9 + i * .95) * 1.5; haus(x, 15 + 5 * (i % 3), 2.6, 2.4, 0.01 + R.uniform(3, 11), ('#3a4270', '#463c78', '#2f3c66')[i % 3], i)
    licht('AREA', (-3, -4, 4), 380, '#b8ccff', 2.2); licht('AREA', (3.5, 2, 3), 260, '#8a6aff', 2); licht('AREA', (2.5, -4, 1.5), 90, '#ffb878', 1.5); return S.world.node_tree.nodes['Background']
def sportwagen(x, y, dreh=0, farbe='#e88a1a'):
    g = leer(None, (x, y, 0), (0, 0, rad(dreh))); m = mat(farbe, .2, coat=1.); ob(verschmelz([((0, 0, .42), (1.35, .62, .26), (0, 0, 0)), ((-.2, 0, .68), (.68, .5, .28), (0, 0, 0)), ((.9, 0, .4), (.6, .58, .2), (0, 0, 0)), ((-.95, 0, .45), (.5, .58, .24), (0, 0, 0))], .05, 6), m, g); ball(mat('#1b2440', .05, coat=1.), g, (-.18, 0, .72), (.62, .5, .25)); [(zyl(mat('#1a1a22', .6), .29, .2, g, (a, b, .29), (rad(90), 0, 0), b=.05), zyl(mat('#d8dce6', .2, metal=.9), .16, .22, g, (a, b, .29), (rad(90), 0, 0))) for a in (-.82, .85) for b in (-.52, .52)]; [ball(mat('#fff2c8', emit=3), g, (1.3, b, .46), (.07, .12, .07), seg=14) for b in (-.33, .33)]; return g
def werk(nacht=False, auto=True):  # Werkstatt
    himmel('#1a2040', '#2a3050', .4 if nacht else .6); boden(karo('#4a5674', '#414c68', 1.1, .14), 16, 16); w = mat('#66789a', .8); rbox(w, (16, .2, 8), None, (0, 3.8, 4), r=0); [rbox(mat('#6d82a8', .7), (1.5, .08, 1.9), None, (-7.2 + 1.6 * i, 3.68, 1.25 + 2.02 * j), r=.05) for i in range(10) for j in range(4)]
    for x, c in ((-2.6, '#7fe6ff'), (2.6, '#ffb878')): rbox(mat(c, emit=3.2), (.09, .05, 3.4), None, (x, 3.6, 2.6), r=.02)
    rbox(mat('#39435e', .5), (3.1, .1, 1.5), None, (0, 3.6, 2.75), r=.05); R = random.Random(4); G_ = mat('#cfd6e6', .25, metal=.8); R_ = mat('#e2574a', .5)  # Werkzeugwand
    for i in range(8): x = -1.25 + .36 * i; rohr(G_, [(x, 3.5, 2.4), (x, 3.5, 2.95)], .03); (torus(G_, .07, .028, None, (x, 3.5, 3.02), (rad(90), 0, 0)) if i % 2 else rbox(G_, (.2, .08, .1), None, (x, 3.5, 3.0), r=.02)); rohr(R_, [(x, 3.49, 2.2), (x, 3.49, 2.5)], .043)
    rbox(mat('#a86a3a', .5, coat=.2), (3.4, .9, .1), None, (-3.0, 2.9, .95), r=.03); [rbox(mat('#3a435c', .5), (.1, .8, .9), None, (x, 2.9, .45), r=.02) for x in (-4.5, -1.5)]; rbox(mat('#26304a', .3), (.9, .08, .6), None, (-3.3, 3.1, 1.45), r=.03); quads(mat('#7fe6ff', .2, emit=1.4), [((-3.3, 3.05, 1.45), (.4, 0, 0), (0, 0, .25))]); rbox(R_, (.6, .35, .3), None, (-2.2, 2.8, 1.15), r=.04); rohr(R_, [(-2.4, 2.8, 1.3), (-2.2, 2.8, 1.42), (-2.0, 2.8, 1.3)], .025)
    if auto: sportwagen(3.4, 2.4, -155)
    licht('AREA', (-2.5, -4.5, 3.6), 300 if nacht else 560, '#ffdcb0', 2.4); licht('AREA', (3.8, -1, 3.4), 220, '#6a8cff', 2); licht('AREA', (0, 1, 5.5), 150 if nacht else 300, '#ffffff' if not nacht else '#8aa0ff', 3, (0, 2.5, 1)); licht('AREA', (-3.5, 2.6, 3), 110, '#7fe6ff', 1.5)
def podest(x=0, y=1.2):
    zyl(mat('#39435e', .3, coat=.4), .85, .14, None, (x, y, .07)); torus(mat('#7fe6ff', emit=5), .74, .025, None, (x, y, .145)); [rohr(mat('#39435e', .4), [(x + d * .95, y + .3, 0), (x + d * 1.0, y + .35, 1.2), (x + d * .75, y + .3, 2.1)], .06) for d in (-1, 1)]
def meer(z=-.42, a='#1f8fc8', b='#3fb8dc', rau=.12, sc=.5): return rbox(fleck(a, b, sc, rau, .5, 6), (400, 400, .1), None, (0, 120, z - .05), r=0)
def insel(abend=False, palme_=(0, .9)):
    (himmel('#5a5ac8', '#ffb07a', .95, '#ffc8a0') if abend else himmel('#3f9fe8', '#d4f0ff', .95, '#ffffff')); meer(-.42, *(('#2f6aa8', '#d8808a') if abend else ('#1f9fc8', '#4fc8dc'))); sa = fleck('#f2cf8c', '#fbe2ac', 2.2, .95, .25, 5); lathe(sa, rund([(0, 0), (2.6, 0), (3.9, -.3), (5.4, -.9)], 6, .45), None, seg=72); torus(mat('#ffffff', .6, alpha=.85), 4.28, .07, None, (0, 0, -.43), sc=(1, 1, .4)); R = random.Random(2)
    for i in range(9): a = R.uniform(.2, 2.9); r = R.uniform(1.9, 2.9); ball(mat(('#ffb0a0', '#fff0e0', '#e8c8ff')[i % 3], .5), None, (r * cos(a), r * sin(a) * (1 if i % 3 else -1), .03), (.08, .06, .04), (0, 0, i), seg=12)
    [ball(mat('#ffffff', .95, emit=.25), None, (-34 + 11 * i + 3 * j, 90, 9 + 3 * (i % 3) + (j % 2)), (4, 2, 1.6), seg=18) for i in range(7) for j in range(3)] if not abend else ball(mat('#ffe2a0', emit=3.5), None, (-9, 95, 9), 7, seg=48)
    licht('SUN', (-5, -6, 6) if not abend else (-6, -4, 3.2), 3.4 if not abend else 2.8, '#fff0d4' if not abend else '#ffc08a', 3, (0, 0, 0)); licht('AREA', (3, -4, 2.5), 90 if not abend else 130, '#fff2e0' if not abend else '#c8a0ff', 2); return L.palme(*palme_) if palme_ else None
def kai():  # Anlegesteg am Tag
    himmel('#3f8fe8', '#d4ecff', .9, '#ffffff'); meer(-.9); h = [mat(c, .75) for c in ('#b98050', '#c68c5a', '#ad7446')]; [rbox(h[i % 3], (5.4, .44, .12), None, (0, -4 + .47 * i, -.06), r=.025) for i in range(20)]; d = mat('#7a5232', .8)
    for y in (-1.5, 1.6, 4.9):
        for x in (-2.5, 2.5): zyl(d, .15, 2.4, None, (x, y, -.3), b=.05); ball(d, None, (x, y, .9), (.15, .15, .07), seg=18)
    [rohr(mat('#f2e2c0', .8), [(x, a, .75), (x, (a + b) / 2, .45), (x, b, .75)], .035) for x in (-2.5, 2.5) for a, b in ((-1.5, 1.6), (1.6, 4.9))]; R = random.Random(8); c = ('#ffd9a8', '#a8dcf6', '#e2b8f2', '#ffc4b4', '#b4ecc8')
    rbox(mat('#8ac878', .9), (160, 6, 1.4), None, (0, 52, -.6), r=.3)
    for i in range(26): turmhaus(-34 + i * 2.75, 52 + (i * 7) % 5, 1.35, R.uniform(3, 12), c[i % 5], ('#f2604e', '#2f8fd0', '#8a5cd8')[i % 3])
    licht('SUN', (-5, -7, 8), 3.3, '#fff0d4', 3, (0, 0, 0)); licht('AREA', (0, -6, 2.5), 70, '#fff2e0', 2)
def luft(abend=True):  # hoch über dem Meer
    (himmel('#4a6ad8', '#ffc08a', 1.0, '#ffe0c8') if abend else himmel('#3f8fe8', '#cdeaff', 1.0, '#ffffff')); meer(-30, '#1f6ab0', '#3f98d0', .25, .06); W_ = []
    for i in range(16): W_.append((ob(verschmelz([((cos(j * 1.3 + i % 4) * .6, sin(j * 1.9) * .3, .22 * (j % 3)), (.55, .5, .45), (0, 0, 0)) for j in range(6)], .06, 5), mat(('#ffffff', '#ffe6d8', '#f2e6ff')[i % 3], .95, sss=.1), None, (0, 0, 0), (0, 0, i), 1 + .25 * (i % 4)), (-1) ** i * (2.2 + (i * 1.7) % 5), (i * 1.9) % 30, -1.5 + (i * 1.3) % 4 - 1))
    licht('SUN', (-5, -6, 5), 3.2, '#ffe2c0', 3, (0, 0, 0)); licht('AREA', (2, -4, 1), 120, '#ffd0e0', 2); return W_
def zieh(W_, t, v=16):
    for o, x, y, z in W_: o.location = (x, 24 - (y + 30 - t * -v) % 30, z) if 0 else (x, ((y + t * v) % 30) - 4, z)
