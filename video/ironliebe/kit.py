# Baukasten: weiche 3D-Vinylfiguren und Requisiten für Blender (bpy). Figuren schauen nach -Y, Z ist oben.
import bpy, bmesh, math, random
from math import sin, cos, pi, radians as rad
from mathutils import Vector as V, Matrix, Euler
F1, F2 = '/dev/shm/fonts/fredoka.ttf', '/dev/shm/fonts/lucky.ttf'
C = bpy.context; D = bpy.data
def clamp(x, a=0., b=1.): return max(a, min(b, x))
def lerp(a, b, k): return a + (b - a) * k
def ez(t, a, b):  # weiche Rampe 0..1
    k = clamp((t - a) / max(1e-6, b - a)); return k * k * k * (k * (k * 6 - 15) + 10)
def raus(t, a, b): k = clamp((t - a) / max(1e-6, b - a)); return 1 - (1 - k) ** 3
def feder(t, a, d=.5): # Aufploppen mit Nachschwingen
    k = (t - a) / d; return 0 if k <= 0 else 1 - math.exp(-5 * k) * cos(9 * k)
def hexc(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]
_m = {}
def mat(col, rough=.42, sss=0., metal=0., emit=0., coat=0., name=None, trans=0., bump=0., alpha=1.):
    k = (col, rough, sss, metal, emit, coat, name, trans, bump, alpha)
    if k in _m: return _m[k]
    m = D.materials.new(name or col); m.use_nodes = True; p = m.node_tree.nodes['Principled BSDF']; I = p.inputs
    I['Base Color'].default_value = hexc(col); I['Roughness'].default_value = rough; I['Metallic'].default_value = metal
    if sss: I['Subsurface Weight'].default_value = sss; I['Subsurface Radius'].default_value = (.09, .04, .025); I['Subsurface Scale'].default_value = 1
    if emit: I['Emission Color'].default_value = hexc(col); I['Emission Strength'].default_value = emit * (.45 if emit > 2 else 1)
    if coat: I['Coat Weight'].default_value = coat; I['Coat Roughness'].default_value = .12
    if trans: I['Transmission Weight'].default_value = trans; I['IOR'].default_value = 1.1
    if alpha < 1: I['Alpha'].default_value = alpha
    if bump:
        nt = m.node_tree; n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = bump; n.inputs['Detail'].default_value = 3
        b = nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = .25; b.inputs['Distance'].default_value = .05
        nt.links.new(n.outputs['Fac'], b.inputs['Height']); nt.links.new(b.outputs['Normal'], I['Normal'])
    _m[k] = m; return m
def karo(a, b, scale, rough=.25, obj=True):
    m = D.materials.new('karo'); m.use_nodes = True; nt = m.node_tree; p = nt.nodes['Principled BSDF']; c = nt.nodes.new('ShaderNodeTexChecker'); g = nt.nodes.new('ShaderNodeTexCoord')
    c.inputs['Color1'].default_value = hexc(a); c.inputs['Color2'].default_value = hexc(b); c.inputs['Scale'].default_value = scale
    nt.links.new(g.outputs['Object'], c.inputs['Vector']); nt.links.new(c.outputs['Color'], p.inputs['Base Color']); p.inputs['Roughness'].default_value = rough; return m
def fleck(a, b, scale, rough=.6, bump=.3, detail=4, metal=0, lo=.4, hi=.65):  # zweifarbig gewolkt (Boden, Fels, Asphalt)
    m = D.materials.new('fleck'); m.use_nodes = True; nt = m.node_tree; p = nt.nodes['Principled BSDF']; n = nt.nodes.new('ShaderNodeTexNoise'); g = nt.nodes.new('ShaderNodeTexCoord'); r = nt.nodes.new('ShaderNodeValToRGB')
    n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = detail; r.color_ramp.elements[0].position = lo; r.color_ramp.elements[1].position = hi; r.color_ramp.elements[0].color = hexc(a); r.color_ramp.elements[1].color = hexc(b)
    b_ = nt.nodes.new('ShaderNodeBump'); b_.inputs['Strength'].default_value = bump; b_.inputs['Distance'].default_value = .1
    L = nt.links.new; L(g.outputs['Object'], n.inputs['Vector']); L(n.outputs['Fac'], r.inputs['Fac']); L(r.outputs['Color'], p.inputs['Base Color']); L(n.outputs['Fac'], b_.inputs['Height']); L(b_.outputs['Normal'], p.inputs['Normal'])
    p.inputs['Roughness'].default_value = rough; p.inputs['Metallic'].default_value = metal; return m
def reset():
    _m.clear(); _me.clear(); bpy.ops.wm.read_factory_settings(use_empty=True)
_me = {}
def link(o, par=None, loc=(0, 0, 0), rot=(0, 0, 0), sc=1):
    C.scene.collection.objects.link(o)
    if par: o.parent = par
    o.location = loc; o.rotation_euler = rot; o.scale = (sc,) * 3 if isinstance(sc, (int, float)) else sc; return o
def leer(par=None, loc=(0, 0, 0), rot=(0, 0, 0), sc=1): return link(D.objects.new('e', None), par, loc, rot, sc)
def mesh(key, f):
    if key in _me: return _me[key]
    me = D.meshes.new(str(key)[:40]); bm = bmesh.new(); f(bm); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = True
    me.materials.append(None); _me[key] = me; return me
def ob(me, m, par=None, loc=(0, 0, 0), rot=(0, 0, 0), sc=1):
    o = D.objects.new('o', me); link(o, par, loc, rot, sc)
    if m: o.material_slots[0].link = 'OBJECT'; o.material_slots[0].material = m
    return o
def ball(m, par=None, loc=(0, 0, 0), sc=1, rot=(0, 0, 0), seg=32):
    return ob(mesh(('ball', seg), lambda b: bmesh.ops.create_uvsphere(b, u_segments=seg, v_segments=seg // 2, radius=1)), m, par, loc, rot, sc)
def rbox(m, size, par=None, loc=(0, 0, 0), rot=(0, 0, 0), r=.03, seg=3):
    def f(b):
        bmesh.ops.create_cube(b, size=1); [setattr(v, 'co', V((v.co.x * size[0], v.co.y * size[1], v.co.z * size[2]))) for v in b.verts]
        if r: bmesh.ops.bevel(b, geom=b.edges[:], offset=min(r, min(size) * .49), segments=seg, affect='EDGES', profile=.5)
    o = ob(mesh(('box', tuple(size), r, seg), f), m, par, loc, rot)
    if not r:
        for p in o.data.polygons: p.use_smooth = False
    return o
def lathe(m, prof, par=None, loc=(0, 0, 0), rot=(0, 0, 0), sc=1, seg=40, key=None):  # Drehkörper aus [(r,z)]
    prof = [tuple(p) for p in prof]
    def f(b):
        rings = []
        for r, z in prof:
            rings.append([b.verts.new((r * cos(2 * pi * i / seg), r * sin(2 * pi * i / seg), z)) for i in range(seg)] if r > 1e-5 else [b.verts.new((0, 0, z))])
        for A, B in zip(rings, rings[1:]):
            for i in range(seg):
                j = (i + 1) % seg
                q = [A[i % len(A)], A[j % len(A)], B[j % len(B)], B[i % len(B)]]; u = []
                [u.append(x) for x in q if x not in u]
                if len(u) > 2:
                    try: b.faces.new(u)
                    except ValueError: pass
        bmesh.ops.recalc_face_normals(b, faces=b.faces)
    return ob(mesh(('lathe', tuple(prof), seg), f), m, par, loc, rot, sc)
def rund(pts, n=5, r=.35):  # Profil weich machen (Ecken abrunden)
    out = [pts[0]]
    for a, p, b in zip(pts, pts[1:], pts[2:]):
        A = V(p).lerp(V(a), r); B = V(p).lerp(V(b), r)
        for i in range(n + 1): k = i / n; out.append(tuple(A.lerp(V(p), k).lerp(V(p).lerp(B, k), k)))
    return out + [pts[-1]]
def zyl(m, r, h, par=None, loc=(0, 0, 0), rot=(0, 0, 0), r2=None, b=.02, seg=32):
    r2 = r if r2 is None else r2; b = min(b, h * .4, max(r, r2) * .4)
    return lathe(m, [(0, -h / 2), (max(r - b, 0), -h / 2), (r, -h / 2 + b), (r2, h / 2 - b), (max(r2 - b, 0), h / 2), (0, h / 2)], par, loc, rot, seg=seg)
def torus(m, R, r, par=None, loc=(0, 0, 0), rot=(0, 0, 0), sc=1):
    def f(b):
        n, k = 40, 12; v = [[b.verts.new(((R + r * cos(2 * pi * j / k)) * cos(2 * pi * i / n), (R + r * cos(2 * pi * j / k)) * sin(2 * pi * i / n), r * sin(2 * pi * j / k))) for j in range(k)] for i in range(n)]
        for i in range(n):
            for j in range(k): b.faces.new((v[i][j], v[(i + 1) % n][j], v[(i + 1) % n][(j + 1) % k], v[i][(j + 1) % k]))
    return ob(mesh(('torus', R, r), f), m, par, loc, rot, sc)
def rohr(m, pts, r, par=None, loc=(0, 0, 0), rot=(0, 0, 0), radien=None, res=10):  # weiche Röhre durch Punkte
    cu = D.curves.new('r', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 5; cu.resolution_u = res; cu.use_fill_caps = True
    s = cu.splines.new('BEZIER'); s.bezier_points.add(len(pts) - 1); cu.materials.append(m)
    o = link(D.objects.new('r', cu), par, loc, rot); setz(o, pts, radien); return o
def setz(o, pts, radien=None):
    for i, (b, p) in enumerate(zip(o.data.splines[0].bezier_points, pts)):
        b.co = p; b.handle_left_type = b.handle_right_type = 'AUTO'; b.radius = radien[i] if radien else 1
def text(s, size, m, par=None, loc=(0, 0, 0), rot=(rad(90), 0, 0), ex=.01, font=F1, align='CENTER', bev=0.):
    cu = D.curves.new('t', 'FONT'); cu.body = s; cu.size = size; cu.extrude = ex; cu.align_x = align; cu.align_y = 'CENTER'; cu.bevel_depth = bev; cu.materials.append(m)
    f = next((x for x in D.fonts if x.filepath == font), None) or D.fonts.load(font); cu.font = f
    return link(D.objects.new('t', cu), par, loc, rot)
def zeig(o, an):
    for x in [o] + list(o.children_recursive): x.hide_render = not an
def verschmelz(teile, vox=.012, glatt=6):  # Kugeln -> eine weiche Form. teile: [(Ort, Skalierung, Rotation)]
    def f(b):
        for loc, sc, rot in teile:
            bmesh.ops.create_uvsphere(b, u_segments=20, v_segments=12, radius=1, matrix=Matrix.Translation(loc) @ Euler(rot).to_matrix().to_4x4() @ Matrix.Diagonal((*sc, 1)))
    k = ('v', repr(teile), vox)
    if k in _me: return _me[k]
    me = D.meshes.new('v'); bm = bmesh.new(); f(bm); bm.to_mesh(me); bm.free(); o = D.objects.new('v', me); C.scene.collection.objects.link(o)
    r = o.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = vox; r.use_smooth_shade = True; s = o.modifiers.new('s', 'SMOOTH'); s.factor = .5; s.iterations = glatt
    dg = C.evaluated_depsgraph_get(); n = D.meshes.new_from_object(o.evaluated_get(dg)); D.objects.remove(o); n.materials.clear(); n.materials.append(None)
    for p in n.polygons: p.use_smooth = True
    _me[k] = n; return n
def fest(wurzel, name='fest'):  # Figur samt Kindern zu EINEM Netz zusammenfassen (für Mengen)
    C.view_layer.update(); dg = C.evaluated_depsgraph_get(); inv = wurzel.matrix_world.inverted(); bm = bmesh.new(); ms = []
    for o in wurzel.children_recursive:
        if o.type == 'EMPTY' or o.hide_render: continue
        e = o.evaluated_get(dg); me = D.meshes.new_from_object(e, depsgraph=dg); me.transform(inv @ o.matrix_world)
        m = o.material_slots[0].material if o.material_slots else None
        if m not in ms: ms.append(m)
        n = len(bm.faces); bm.from_mesh(me); bm.faces.ensure_lookup_table()
        for f in bm.faces[n:]: f.material_index = ms.index(m); f.smooth = True
        D.meshes.remove(me)
    out = D.meshes.new(name); bm.to_mesh(out); bm.free(); [out.materials.append(m) for m in ms]; return out
def kopie(me, loc, rot=(0, 0, 0), sc=1, par=None): return link(D.objects.new('k', me), par, loc, rot, sc)
def weg(wurzel):
    for o in list(wurzel.children_recursive) + [wurzel]: D.objects.remove(o)

# ---------- Hände ----------
def hand(art):
    T = [((0, 0, -.055), (.058, .04, .062), (0, 0, 0))]
    for i, x in enumerate((-.042, -.014, .014, .042)):
        l = (.9, 1.05, 1.0, .82)[i]
        if art == 'offen': T.append(((x * 1.35, 0, -.125 - .012 * l), (.0165, .0165, .05 * l), (0, x * -5, 0)))
        elif art == 'zeig' and i == 0: T.append(((x, -.004, -.15), (.0175, .0175, .066), (0, 0, 0)))
        else: T += [((x, -.03, -.1), (.019, .03, .021), (0, 0, 0)), ((x, -.045, -.075), (.018, .018, .026), (0, 0, 0))]
    if art == 'offen': T.append(((-.075, -.008, -.07), (.018, .018, .042), (0, .75, 0)))
    elif art == 'daumen': T.append(((-.082, -.012, -.055), (.056, .021, .021), (0, 0, 0)))
    else: T.append(((-.03, -.055, -.07), (.036, .018, .018), (0, .3, .2)))
    return verschmelz(T, .0085, 4)
SCHUH = [((0, -.045, .045), (.072, .125, .05), (0, 0, 0)), ((0, .03, .06), (.065, .07, .062), (0, 0, 0))]

class Fig:
    """o: haut, jacke, hose, schuh, frisur, lid (Grundmüdigkeit), kopf=(b,t,h), bauch, extra(f)"""
    def __init__(s, haut='#e8b08a', jacke='#f2b632', hose='#3b4a78', schuh='#f4f1ea', frisur=None, haar='#8a3f1d', lid=.35, gr=1., bauch=1., kb=1., auge=1., rosa=.0, braue='#4a2413', extra=None, ring=True, nase=1., beine=True, lidf=None, pupille='#0b0a10', metall=False, blech=False):
        s.w = leer(sc=gr); s.gr = gr; s.lid0 = lid; s.bauch = bauch; s.beine = beine; s.ex = {}
        H = s.H = mat(haut, .34, metal=.55, coat=.25) if metall else mat(haut, .48, sss=.12); voll = metall == 'voll' or blech; s.J = mat(jacke, .28, metal=.45, coat=.7) if voll else mat(jacke, .55, sss=.05); hs = mat(hose, .3, metal=.5, coat=.5) if voll else mat(hose, .6); s.haar = mat(haar, .3, coat=.3)
        s.kw = leer(s.w, (0, 0, .36))   # Körper (Hüfte)
        b = bauch
        lathe(s.J, rund([(0, -.02), (.19 * b, -.02), (.262 * b, .1), (.245 * b, .3), (.17, .47), (.1, .53), (0, .54)], 5, .42), s.kw, sc=(1, .9, 1))
        s.k = leer(s.kw, (0, 0, .53))   # Kopfgelenk
        k = s.kk = leer(s.k, (0, 0, .40)); s.kb = kb
        def kopf(bm):
            bmesh.ops.create_uvsphere(bm, u_segments=48, v_segments=32, radius=1)
            for v in bm.verts: q = 1 - .085 * v.co.z - .05 * v.co.z ** 2 + .035; v.co = V((v.co.x * .475 * kb * q, v.co.y * .42 * q, v.co.z * .43))
        ob(mesh(('kopf', kb), kopf), H, k)
        s.aug = []
        dl = lidf or '#%02x%02x%02x' % tuple(int(int(haut[i:i + 2], 16) * f) for i, f in ((1, .93), (3, .88), (5, .87))); LM = mat(dl, .34, metal=.55, coat=.25) if metall else mat(dl, .5, sss=.1)
        bag = '#%02x%02x%02x' % tuple(int(int(haut[i:i + 2], 16) * f) for i, f in ((1, .86), (3, .76), (5, .78))); BM = mat(bag, .36, metal=.55) if metall else mat(bag, .5, sss=.1)
        W = mat('#f7f0ea' if rosa < .01 else '#f6dcd8', .18, coat=.5); P = mat(pupille, .08, coat=1.); G = mat('#ffffff', .2, emit=1.5)
        halb = mesh('halb', lambda bm: (bmesh.ops.create_uvsphere(bm, u_segments=40, v_segments=24, radius=1), bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < -.02], context='VERTS')))
        for x in (-1, 1):
            e = leer(k, (x * .175 * (1 + (kb - 1) * .6), -.345, .055), (rad(3), 0, x * rad(13)), (.152 * auge, .1, .142 * auge)); ball(W, e)
            p = leer(e); ball(P, p, (0, -.9, 0), (.43, .135, .46)); ball(G, p, (-.14, -1.02, .17), (.1, .03, .11), seg=16)
            o = ob(halb, LM, e, sc=1.13); u = ob(halb, BM, e, rot=(pi, 0, 0), sc=1.1); s.aug.append((p, o, u))
            if not ring: u.hide_render = True
        ball(H, k, (0, -.44 * 1.0, -.055), (.056 * nase, .06 * nase, .054 * nase))
        for x in (-1, 1): ball(H, k, (x * .475 * kb, .0, -.02), (.05, .07, .09)); 
        BR = mat(braue, .4); s.br = [ob(verschmelz([((0, 0, 0), (.06, .022, .024), (0, 0, 0)), ((.045, .004, -.004), (.04, .018, .017), (0, 0, 0)), ((-.045, .002, .002), (.045, .02, .021), (0, 0, 0))], .008, 2), BR, k) for x in (-1, 1)]
        L = mat('#5b1f1a', .35); s.mund = rohr(L, [(0, 0, 0)] * 5, .0125, k); s.mo = ob(mesh(('ball', 32), None), mat('#3a0d12', .4), k); s.zu = ball(mat('#e2606a', .35, sss=.1), k, seg=24); s.za = rbox(mat('#fffaf2', .2), (.1, .03, .035), k, r=.012); s.lip = torus(L, 1, .11, k)
        # Arme, Hände
        s.arm = []
        for x in (-1, 1):
            a = rohr(s.J, [(0, 0, 0)] * 3, .078, s.kw); h = leer(s.kw); ob(hand('offen'), H, h, sc=(x * 1.28, 1.28, 1.28)); c = torus(s.J, .058, .03, h, (0, 0, .0)); s.arm.append((x, a, h, h.children[0]))
        s.bein = []
        for x in (-1, 1):
            if not beine: break
            a = rohr(hs, [(0, 0, 0)] * 3, .088, s.w); sh = ob(verschmelz(SCHUH, .012, 4), mat(schuh, .35, coat=.2), s.w); s.bein.append((x, a, sh))
        if frisur: frisur(s)
        if extra: extra(s)
        s.pose(0)
    def vorn(s, x, z):  # y der Kopfoberfläche
        q = 1 - .085 * z / .43 - .05 * (z / .43) ** 2 + .035; r = 1 - (x / (.475 * s.kb * q)) ** 2 - (z / .43) ** 2; return -.42 * q * math.sqrt(max(r, .02))
    def pose(s, t, ort=None, dreh=0., kopf=(0, 0, 0), blick=(0, 0), lid=None, smile=.3, auf=0., mb=1., braue=(0, 0), hl=None, hr=None, hl_a='offen', hr_a='offen', hl_r=0., hr_r=0., fl=None, fr=None, huefte=0., neig=(0, 0), quetsch=0., blinz=True, sitz=False, kipp=(0, 0), flr=0, frr=0, puls=1.):
        if ort is not None: s.w.location = ort
        s.w.rotation_euler = (rad(kipp[0]), rad(kipp[1]), rad(dreh)); at = sin(t * 2.3) * .008 * puls
        s.kw.location = (0, 0, .36 + huefte + at * .4); s.kw.rotation_euler = (rad(neig[0]), rad(neig[1]), 0); q = 1 + quetsch + at; s.kw.scale = (1 / math.sqrt(q), 1 / math.sqrt(q), q)
        s.k.rotation_euler = (rad(kopf[1]), rad(kopf[2]), rad(kopf[0])); d = s.lid0 if lid is None else lid
        if blinz:
            ph = (t + s.lid0 * 7.3) % 2.7
            if ph < .16: d = lerp(d, 1, sin(ph / .16 * pi))
        for p, o, u in s.aug:
            p.rotation_euler = (rad(-blick[1] * 32), 0, rad(blick[0] * 34)); o.rotation_euler = (rad(lerp(-62, 66, d)), 0, 0); u.rotation_euler = (rad(180 + lerp(38, 30, d)), 0, 0)
        for x, b in zip((-1, 1), s.br):
            z = .215 + braue[0] * .06 - max(0, d - .5) * .03; b.location = (x * .18, s.vorn(x * .18, z) - .012, z); b.rotation_euler = (rad(-20), rad(x * braue[1] * 24), rad(x * 20)); b.scale = (x * 1.15, 1.1, 1.1)
        auf = clamp(auf, 0, 1.3); zm = -.2; w = .085 * mb
        zu = auf < .08; s.mund.hide_render = not zu
        for o in (s.mo, s.zu, s.za, s.lip): o.hide_render = zu
        if zu: setz(s.mund, [(x * w, s.vorn(x * w, zm + smile * .05 * x * x) - .004, zm + smile * (.055 * x * x - .02)) for x in (-1, -.5, 0, .5, 1)], [.5, 1, 1.1, 1, .5])
        else:
            h = .018 + .062 * auf; zz = zm - h * .25; ww = w * (.72 - .1 * auf + .12 * abs(smile)); y = s.vorn(0, zz); nei = rad(22)
            s.mo.location = (0, y + .012, zz); s.mo.scale = (ww, .03, h); s.mo.rotation_euler = (nei, 0, 0)
            s.lip.location = (0, y - .004, zz); s.lip.scale = (ww, h, .1); s.lip.rotation_euler = (rad(90) + nei, 0, 0)
            s.zu.location = (0, y - .003, zz - h * .52); s.zu.scale = (ww * .58, .022, h * .4); s.za.location = (0, y - .012, zz + h * .62); s.za.rotation_euler = (nei, 0, 0); s.za.scale = (ww * 12, .5, clamp(h * 9, .3, .7)) 
        for (x, a, h, me), z, art, ro in zip(s.arm, (hl, hr), (hl_a, hr_a), (hl_r, hr_r)):
            sch = V((x * .2 * lerp(1, s.bauch, .5), 0, .415)); z = V(z) - V((0, 0, .36)) if z else V((x * .36, -.03, .12)); d_ = z - sch; L = .25; n = min(d_.length, 2 * L * .995 + .12); L = max(L, n / 2 * 1.004); z = sch + d_.normalized() * n
            mi = (sch + z) / 2; hh = math.sqrt(max(0, L * L - (n / 2) ** 2)); pol = V((x * .8, .35, -.55)); u = d_.normalized(); pol = (pol - u * pol.dot(u)).normalized(); el = mi + pol * hh
            setz(a, [sch, el, z], [1.1, 1., .86]); r = (z - el).normalized(); qn = (-r).to_track_quat('Z', 'Y'); 
            
            if art == 'daumen':  # Daumen immer nach oben
                ro = max(range(0, 360, 6), key=lambda w: (qn @ Euler((0, 0, rad(w))).to_quaternion() @ V((-x, 0, 0))).z)
            h.location = z; h.rotation_mode = 'QUATERNION'; h.rotation_quaternion = qn @ Euler((0, 0, rad(ro))).to_quaternion(); me.data = hand(art)
        for (x, a, sh), f, ro in zip(s.bein, (fl, fr), (flr, frr)):
            hu = V((x * .105, 0, .40 + huefte)); f = V(f) if f else V((x * .125, 0, 0)); kn = f + V((0, .02, .09)); d_ = kn - hu; L = .17; n = min(d_.length, 2 * L * .995) if not sitz else d_.length; L = max(L, n / 2 * 1.002)
            mi = (hu + kn) / 2; hh = math.sqrt(max(0, L * L - (d_.length / 2) ** 2)) if d_.length < 2 * L else 0; u = d_.normalized(); pol = V((0, -1, .25)); pol = (pol - u * pol.dot(u)).normalized(); setz(a, [hu, mi + pol * hh, kn], [1.15, 1, .95]); sh.location = f; sh.rotation_euler = (rad(ro), 0, rad(x * 8))
        return s
    def gang(s, ph, wo=.16, hoch=.09):  # Schrittphase -> Fußpunkte
        def f(x, p): return (x * .11, -cos(p) * wo * -1, max(0, sin(p)) * hoch)
        return dict(fl=f(-1, ph), fr=f(1, ph + pi), flr=-22 * max(0, sin(ph)), frr=-22 * max(0, sin(ph + pi)), huefte=abs(sin(ph)) * .03, neig=(4, 3.5 * sin(ph)))

def locken(n=46, r=.1, seed=3, tief=-.05, farbe=None):
    def f(s):
        R = random.Random(seed); m = s.haar
        for i in range(n):
            z = 1 - (i + .5) / n * (1 - tief); a = i * 2.39996; rr = math.sqrt(1 - z * z); x, y = rr * cos(a), rr * sin(a)
            if y < -.45 and z < .62: continue
            k = r * R.uniform(.82, 1.2) * (.72 if z > .5 else 1); ball(m, s.kk, (x * .46 * s.kb, y * .41, z * .43 + .02), (k, k, k), seg=20)
    return f
def straehnen(s, seed=1, n=26, laenge=.2):  # glattes Haar aus Strähnen
    R = random.Random(seed)
    for i in range(n):
        a = 2 * pi * i / n
        y = sin(a); tief = -.1 if y > -.35 else .2; zz = (.43 + tief) / 2; x0 = cos(a)
        rohr(s.haar, [(x0 * .06, y * .06, .45), (x0 * .36 * s.kb, y * .33, .33), (x0 * .49 * s.kb, y * .445, tief + R.uniform(-.03, .03))], .075, s.kk, radien=[.8, 1.15, .45])
    ball(s.haar, s.kk, (0, .03, .1), (.46 * s.kb, .4, .36))
