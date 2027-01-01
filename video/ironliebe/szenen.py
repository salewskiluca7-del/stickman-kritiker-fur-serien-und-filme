# Einstellungen. Jede baut ihre Kulisse und gibt bild(t,k) zurück (t = Sekunden ab Schnitt, k = 0..1)
import json
import welt as B; from welt import *
Z = [w[1] for w in json.load(open('zeit.json'))]; WO = json.load(open('woerter.json')); ENDE = WO[-1][2] + 1.25
Z = [0 if i == 0 else z - .06 for i, z in enumerate(Z[:-1])] + [ENDE]
SHOTS = []; A = 0.
def shot(a, b):
    def d(f): SHOTS.append((a, b, f)); return f
    return d
def sp(t):
    T = A + t
    for w, a, b in WO:
        if a - .03 < T < b + .02: return .3 + .6 * abs(sin((T - a) * 15 + 1.1))
    return 0.
def W(i, d=0): return Z[i] + d
def M(i, k): return lerp(Z[i], Z[i + 1], k)  # Schnitt innerhalb einer Gruppe
def herzen(n=10, seed=1, r=(.7, 1.3), y=0, z=(.6, 2.3)):  # aufsteigende Herzen
    R = random.Random(seed); O = [(L.herz(mat(('#ff2f62', '#ff7aa0')[i % 2], .3, emit=1.2, coat=.4), None, sc=.1), R.uniform(-1, 1), R.random(), R.uniform(.7, 1.3)) for i in range(n)]
    def f(t, cx=0):
        for i, (o, x, p, s) in enumerate(O): q = (p + t * .5 * s) % 1; x = math.copysign(lerp(r[0], r[1], abs(x)), x); o.location = (cx + x + .08 * sin(q * 9 + i), y, lerp(z[0], z[1], q)); u = .13 * s * sin(q * pi) + .001; o.scale = (u,) * 3; o.rotation_euler = (rad(90), rad(14 * sin(t * 3 + i)), 0)
    return f
def auge(h, i, lid): h.aug[i][1].rotation_euler = (rad(lerp(-62, 66, lid)), 0, 0)
def puls(h, t, v=2.2, a=.18): h.ex['herz'].scale = (.07 * (1 + a * max(0, sin(t * v * pi)) ** 3),) * 3
def kuscheln(a, y, t, z=.47, **k):  # Rüstung schwebt hinter Tony, Arme um ihn
    return a.pose(t, (0, y + .22, z), 0, **{**dict(hl_a='faust', hr_a='faust', hl=(-.13, -.4, .27), hr=(.13, -.4, .27), smile=1.2, kopf=(0, 12, 7 * sin(t * 2)), blinz=False), **k})

@shot(W(0), W(1))
def hook1():
    werk(); a = L.anzug(); b = L.blume(a.w, (0, -.62, .64), sc=1.1); p = herzen(8, 2)
    def f(t, k): L.verliebt(a, .9 + .15 * abs(sin(t * 9))); puls(a, t + .2); a.pose(t, (0, .6 - .5 * t, 0), 0, smile=1.2, blinz=False, braue=(.9, .5), kopf=(0, -3, 9 * sin(t * 4)), hl=(-.1, -.5, .52), hr=(.1, -.5, .52), hl_a='faust', hr_a='faust', **a.gang(t * 9)); p(t); fahrt(raus(t, -.25, 1), ((.5, -4.6, 2.6), (0, .6, 1.5), 25, -6), ((0, -2.9, 1.5), (0, .2, 1.32), 26, 0))
    return f
@shot(W(1), M(1, .48))
def hook2():
    werk(); a = L.anzug(1.25); n = L.tony(gr=.9); p = herzen(14, 3, (.75, 1.3), -.1, (.7, 2.6))
    def f(t, k): L.verliebt(a, .95 + .2 * abs(sin(t * 8))); kuscheln(a, 0, t); n.pose(t, (0, 0, 0), 0, lid=.5, smile=-.5, braue=(0, .5), kopf=(5 * sin(t * 9), 0, 4 * sin(t * 9)), blick=(0, .5)); p(t); fahrt(k, ((.25, -3.9, 1.5), (0, 0, 1.35), 26), ((0, -3.5, 1.5), (0, 0, 1.38), 26))
    return f
@shot(M(1, .48), W(2))
def hook2b():
    werk(); a = L.anzug(); p = herzen(10, 5, (.5, .9), -.3, (.9, 2.2))
    def f(t, k): L.verliebt(a, .7 + .9 * raus(t, 0, .35) + .2 * abs(sin(t * 10))); a.pose(t, (0, 0, 0), 0, smile=1.3, blinz=False, lid=-.05, braue=(1.3, .5), kopf=(0, -3, 6), hl=(-.34, -.5, .98), hr=(.34, -.5, .98), hl_a='faust', hr_a='faust'); p(t); fahrt(ez(t, -.1, .7), ((0, -2.5, 1.5), (0, 0, 1.45), 26), ((0, -1.6, 1.5), (0, 0, 1.48), 26, 4))
    return f
def tragen(a, n): n.w.parent = a.w
def getragen(n, t, z=.62): n.pose(t, (.68, -.5, z), 0, kipp=(0, -82), auf=.9 + .3 * sin(t * 20), smile=-.6, mb=1.2, lid=-.05, blinz=False, braue=(1.2, .8), hl=(-.45, -.35, 1.0 + .15 * sin(t * 18)), hr=(.5, -.3, .9 + .15 * sin(t * 16 + 2)), fl=(-.14, -.16 + .16 * sin(t * 15), .04), fr=(.14, -.16 - .16 * sin(t * 15), .04), kopf=(0, 0, 0))
@shot(W(2), W(3))
def hook3():
    W_ = luft(); a = L.anzug(); n = L.tony(gr=.9); tragen(a, n); D_ = L.duesen(a)
    def f(t, k):
        L.verliebt(a, .9); a.pose(t, (.25 * sin(t * 3), 0, 1.0 + .1 * sin(t * 5)), 6 * sin(t * 3), kipp=(18, 6 * sin(t * 3)), smile=1.3, blinz=False, hl=(-.34, -.55, .6), hr=(.34, -.55, .6), fl=(-.12, .05, .04), fr=(.12, .05, .04), kopf=(0, -14, 5)); getragen(n, t); zieh(W_, t, 13); [setattr(d, 'scale', (1.1, 1.1, 1.3 + .35 * sin(t * 60 + i))) for i, d in enumerate(D_)]; fahrt(raus(t, -.2, 1.2), ((.5, -2.6, 2.1), (0, 0, 2.0), 25, 5), ((-.3, -4.4, 2.3), (0, 0, 1.9), 25, -5))
    return f
def blitzlicht(t, zeiten): return max([0] + [math.exp(-(t - z) * 9) for z in zeiten if t >= z])
@shot(W(3), W(4))
def sturm():
    bg = dach(); rg = regen(); bo = blitzstrahl((-7, 24, 22), (-5, 24, 4), 4, .11); n = L.tony(True); p = L.peitscher()
    def f(t, k): rg(t); q = blitzlicht(t, (.25, .42)); bg.inputs[1].default_value = .75 + 2.2 * q; [setattr(o, 'hide_render', q < .25) for o in bo]; n.pose(t, (-1.1, .6, 0), 62, braue=(0, -1)); p.pose(t, (1.2, .6, 0), -62, smile=1, braue=(0, -1)); fahrt(ez(t, -.2, 1.3), ((.5, -7.5, 4.2), (0, 3, 2.4), 23, 3), ((0, -5.0, 2.3), (0, 2, 1.8), 23, 0))
    return f
def peitsche(par=None, r=.03): return rohr(mat('#ffb02a', emit=5), [(0, 0, 0)] * 8, r, par, radien=[1.5, 1.3, 1.2, 1.1, 1, .8, .6, .4])
@shot(W(4), M(4, .55))
def kampf1():
    bg = dach(); rg = regen(); n = L.tony(True); p = L.peitscher(); w = peitsche(); li = licht('POINT', (.3, 0, 1.2), 25, '#ffb02a', .2)
    def f(t, k): rg(t); q = ez(t, .1, .45); n.pose(t, (-.95, .2, 0), 46, braue=(0, -1.2), smile=-.6, lid=.2, hl=(-.4, -.4, .9), hr=(.3, -.5, .85), hl_a='faust', hr_a='faust', neig=(6, 0)); p.pose(t, (.95, .2, 0), -46, smile=1, auf=.5, braue=(0, -1.3), hl=(-.5, -.1, .6), hr=(.45, lerp(.1, -.45, q), lerp(1.3, .9, q)), hr_a='faust', neig=(8 * q, 0)); h_ = V((1.15, lerp(.1, -.25, q), lerp(1.3, .95, q))); setz(w, [h_ + V((-i / 7 * 1.7 * q - .02 * i, -.1 * i / 7, .5 * sin(i * .9 - t * 16) * i / 7 * (1 - .4 * q) + .15 * i / 7)) for i in range(8)], [1.5, 1.3, 1.2, 1.1, 1, .8, .6, .4]); fahrt(k, ((-.2, -4.1, 1.2), (0, .2, 1.1), 26), ((.15, -3.6, 1.2), (0, .2, 1.1), 26))
    return f
@shot(M(4, .55), W(5))
def kampf2():
    dach(); rg = regen(); p = L.peitscher(); w = peitsche(); li = licht('POINT', (.5, -.4, 1.9), 20, '#ffb02a', .2)
    def f(t, k): rg(t); p.pose(t, (0, .2, 0), 0, smile=1.2, auf=.8, lid=.25, braue=(0, -1.4), kopf=(0, -6, 5), hr=(.5, -.2, 1.3), hr_a='faust', hl=(-.5, -.1, .6), hl_a='faust'); setz(w, [V((.5 + .75 * i / 7 * cos(t * 17 - i * .75), -.05 - .06 * i, 1.38 + .1 * i / 7 + .6 * i / 7 * sin(t * 17 - i * .75))) for i in range(8)], [1.5, 1.3, 1.2, 1.1, 1, .8, .6, .4]); fahrt(k, ((-.2, -2.8, .9), (.1, .2, 1.3), 26), ((0, -2.3, .95), (.08, .2, 1.32), 26))
    return f
@shot(W(5), W(6))
def crack():
    bg = dach(); rg = regen(); p = L.peitscher(); w = peitsche(r=.032); li = licht('POINT', (0, -1.5, 1.2), 30, '#ffb02a', .2)
    def f(t, k): rg(t); q = raus(t, 0, .16); z = math.exp(-max(0, t - .16) * 7); p.pose(t, (.35, .4, 0), -10, smile=.8, auf=1, lid=.1, braue=(0, -1.4), hr=(.2, -.62, .9), hr_a='faust', neig=(12, 0)); setz(w, [V((.5 - .95 * q * i / 7 + .15 * z * sin(i * 1.5 + t * 40), -.2 - 1.55 * q * i / 7, .9 - .12 * i / 7 + .12 * z * sin(i * 1.3 + t * 50))) for i in range(8)], [1.5, 1.3, 1.2, 1.1, 1, .8, .6, .4]); bg.inputs[1].default_value = .75 + 1.2 * blitzlicht(t, (.14,)); kam((.03 * z * sin(t * 90), -2.6, 1.15 + .03 * z * sin(t * 77)), (.05, .2, 1.1), 24, -4)
    return f
@shot(W(6), W(7))
def getroffen():
    bg = dach(); rg = regen(); n = L.tony(True); B1 = [blitzstrahl((.5, .5, 7), (.02, .15, 1.75), s, .055) for s in (1, 2, 3)]; li = licht('POINT', (0, -.9, 1.6), 0, '#bcdcff', .3); fk = [(ball(mat('#d8f0ff', emit=8), None, (0, 0, -9), .03, seg=8), i * 2.4, .5 + .1 * (i % 7)) for i in range(26)]
    def f(t, k):
        rg(t); an = .1 < t < .72; i_ = int(t * 15) % 3; [[setattr(o, 'hide_render', not (an and j == i_)) for o in b] for j, b in enumerate(B1)]; s = 1 if an else math.exp(-max(0, t - .72) * 5) * (t > .7); li.data.energy = 120 * s * (.7 + .3 * sin(t * 70)); bg.inputs[1].default_value = .75 + 1.3 * s
        n.pose(t, (.03 * s * sin(t * 95), .1, 0), 0, auf=1.2 * s + .25, smile=-.8, lid=-.05 if an else .45, blinz=False, braue=(1.2, .8), hl=(-.52, -.15, lerp(.55, 1.1, s) + .05 * sin(t * 80)), hr=(.52, -.15, lerp(.55, 1.1, s) + .05 * sin(t * 74)), fl=(-.14 - .1 * s, 0, .04 * s), fr=(.14 + .1 * s, 0, .04 * s), kopf=(0, 0, 5 * s * sin(t * 60) + 12 * (1 - s) * (t > .72)))
        for o, a, r in fk: q = (r + t * 2.3) % 1; o.location = (cos(a) * q * 1.3, -.3, 1.0 + sin(a) * q * 1.1 - .5 * q * q); o.hide_render = not an; o.scale = (.035 * (1 - q),) * 3
        fahrt(raus(t, .05, .9), ((0, -2.8, 1.0), (0, .1, 1.25), 24), ((0, -4.3, 1.1), (0, .1, 1.6), 24))
    return f
@shot(W(7), W(8))
def lebt():
    werk(True, False); podest(0, .6); a = L.anzug(); hm = a.ex['herz'].material_slots[0].material
    def f(t, k): q = ez(t, .25, .5); hm.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = .1 + 2.2 * q; a.pose(t, (0, .6, .15), 0, lid=lerp(1, -.02, raus(t, .4, .56)) if t < .85 else .1, blinz=False, smile=.1 + .5 * ez(t, .7, .9), blick=(.7 * sin((t - .55) * 9) * (t > .55), 0), braue=(ez(t, .4, .6), 0), kopf=(0, 12 * (1 - q), 0)); puls(a, t, 3, .4); fahrt(ez(t, -.2, 1.1), ((.3, -2.4, 1.3), (0, .6, 1.5), 26), ((0, -1.5, 1.6), (0, .6, 1.62), 26))
    return f
@shot(W(8), W(9))
def schaut():
    werk(); podest(.55, 1.5); a = L.anzug(); n = L.tony(); rbox(mat('#a86a3a', .5, coat=.2), (3.2, .7, .1), None, (-.3, -1.0, .72), r=.03); rbox(mat('#8a5230', .6), (3.0, .5, .7), None, (-.3, -.95, .34), r=.02); b = L.becher(None, (.5, -1.05, .88), sc=1.1); z = rohr(mat('#cfd6e6', .25, metal=.8), [(0, 0, -.05), (0, 0, .25)], .025, n.kw)
    def f(t, k): a.pose(t, (.55, 1.5, .15), -12, lid=-.02, blinz=False, smile=.6, kopf=(10 * ez(t, .1, .5), 0, 12 * ez(t, .2, .6)), blick=(-.3, -.3)); n.pose(t, (-.45, -.2, 0), 14, lid=.45, smile=.1, kopf=(0, 15, 0), blick=(0, -.6), hl=(-.2, -.5, .72 + .03 * sin(t * 18)), hr=(.2, -.5, .74), hl_a='faust', hr_a='faust'); z.location = (.18, -.5, .36 + .02 * sin(t * 18)); fahrt(k, ((.1, -4.2, 1.5), (.05, .3, 1.15), 27), ((.15, -3.6, 1.5), (.08, .3, 1.2), 27))
    return f
@shot(W(9), W(10))
def zulange():
    werk(); a = L.anzug()
    def f(t, k): a.pose(t, (0, 0, 0), 0, lid=-.06, blinz=False, smile=lerp(.5, 1.3, ez(t, .1, .7)), kopf=(0, 0, 9), puls=0, blick=(0, 0)); L.verliebt(a, .8 * feder(t, .35, .4)); fahrt(ez(t, -.1, .9), ((0, -1.9, 1.48), (0, 0, 1.48), 26), ((0, -1.15, 1.48), (0, 0, 1.48), 26))
    return f
@shot(W(10), W(11))
def suess():
    werk(); a = L.anzug(); n = L.tony(); b = L.blume(a.w, (-.44, -.5, .9), sc=1.2); p = herzen(7, 4, (.7, 1.5), .5)
    def f(t, k): q = raus(t, .1, .5); L.verliebt(a, .8 if t > .5 else 0); puls(a, t); a.pose(t, (.68, .35, 0), 36, smile=1.1, hl=(-.44, lerp(-.2, -.46, q), lerp(.45, .58, q)), hl_a='faust', kopf=(0, 0, 8 * sin(t * 4)), huefte=.02 * abs(sin(t * 8))); b.location = (-.44, lerp(-.25, -.5, q), lerp(.5, .7, q)); n.pose(t, (-.7, .2, 0), -34, smile=.8, lid=.15, blick=(.3, 0), braue=(.9, .4), hr=(.3, -.35, 1.0), kopf=(0, 0, -5)); p(t, .68); fahrt(k, ((.1, -4.2, 1.45), (0, .2, 1.18), 27), ((0, -3.7, 1.45), (0, .2, 1.22), 27))
    return f
@shot(W(11), W(12))
def kaffee():
    werk(); a = L.anzug(); b = L.becher(a.w, (0, -.62, .8), sc=1.35); da = [ball(mat('#ffffff', .9, alpha=.3), b, sc=.05, seg=12) for _ in range(4)]; rbox(mat('#ffffff', .8), (.36, .03, .36), a.kw, (0, -.27, .1), r=.03); [rbox(mat('#ff8ab0', .8), (.38, .032, .05), a.kw, (0, -.275, z), r=.01) for z in (-.06, .27)]
    def f(t, k):
        L.verliebt(a, .8); q = raus(t, 0, .35); a.pose(t, (0, .4 - .25 * q, 0), 0, smile=1.2, blinz=False, kopf=(0, 0, 9 * sin(t * 4)), hl=(-.18, -.52, .78), hr=(.18, -.52, .78), hl_a='faust', hr_a='faust')
        for i, o in enumerate(da): u = (t * .9 + i / 4) % 1; o.location = (-.17 + .03 * sin(u * 6 + i), 0, .1 + .22 * u); o.scale = (.01 + .025 * sin(u * pi),) * 3
        fahrt(k, ((.2, -3.0, 1.6), (0, .2, 1.25), 26), ((0, -2.5, 1.6), (0, .2, 1.28), 26))
    return f
@shot(W(12), W(13))
def tanz():
    werk(True, False); g = leer(None, (0, .5, 0)); a = L.anzug(); n = L.tony(); a.w.parent = n.w.parent = g; dk = leer(None, (0, .5, 3.0)); ball(mat('#dfe6ff', .08, metal=1.), dk, sc=.32); rohr(mat('#39435e', .4), [(0, .5, 3.2), (0, .5, 6)], .015); LI = [licht('SPOT', (0, .5, 3.0), 3500, c, .1, (2, 0, 0), kegel=30) for c in ('#ff5a9a', '#5ad0ff', '#ffd24a', '#9a7aff', '#5aff9a')]
    def f(t, k):
        L.verliebt(a, .9); g.rotation_euler = (0, 0, .5 * sin(t * 5)); s_ = .06 * abs(sin(t * 10)); a.pose(t, (.62, 0, s_), -42, smile=1.2, blinz=False, kopf=(0, 0, 8 * sin(t * 10)), hl=(-.5, -.3, .8), hr=(.3, -.5, .7), **{k_: v for k_, v in a.gang(t * 10, .1).items() if k_ != 'huefte'}); n.pose(t, (-.62, 0, s_), 42, smile=1.1, auf=.6, kopf=(0, 0, -8 * sin(t * 10)), hl=(-.3, -.5, .85), hr=(.5, -.3, .95), **{k_: v for k_, v in n.gang(t * 10 + 2, .1).items() if k_ != 'huefte'}); dk.rotation_euler = (0, 0, t * 2)
        for i, l in enumerate(LI): w = t * 2.2 + i * 1.257; l.rotation_euler = (V((2.1 * cos(w), .5 + 1.9 * sin(w), 0)) - V((0, .5, 3))).to_track_quat('-Z', 'Y').to_euler()
        fahrt(k, ((.3, -4.0, 1.9), (0, .5, 1.25), 26, 3), ((-.3, -3.8, 1.7), (0, .5, 1.28), 26, -3))
    return f
@shot(W(13), W(14))
def umarmung():
    werk(); a = L.anzug(1.25); n = L.tony(gr=.9); p = herzen(12, 6, (.75, 1.3), -.1, (.7, 2.6))
    def f(t, k): L.verliebt(a, .9); q = raus(t, 0, .3); kuscheln(a, .25 * (1 - q), t); n.pose(t, (0, 0, 0), 0, smile=1.1, lid=.3, quetsch=.05 * math.exp(-t * 5) * sin(t * 25), kopf=(0, 0, 6)); p(t); fahrt(k, ((-.25, -3.8, 1.5), (0, 0, 1.35), 26), ((0, -3.3, 1.5), (0, 0, 1.4), 26))
    return f
@shot(W(14), W(15))
def dreistunden():
    werk(True); a = L.anzug(1.25); n = L.tony(gr=.9)
    def f(t, k): L.verliebt(a, .9); kuscheln(a, 0, t * .5); n.pose(t, (0, 0, 0), 0, smile=-.5, lid=.62, blick=(.8 * ez(t, .4, .7), 0), kopf=(0, 6, -4), braue=(.2, .8)); fahrt(k, ((0, -3.7, 1.5), (0, 0, 1.35), 26), ((0, -3.5, 1.5), (0, 0, 1.35), 26))
    return f
@shot(W(15), W(16))
def toll1():
    werk(); a = L.anzug(); n = L.tony()
    def f(t, k): n.pose(t, (-.5, 0, 0), lerp(-50, 6, ez(t, 0, .5)), smile=.9, lid=.15); L.verliebt(a, .8); a.pose(t, (.6, .7, 0), -20, smile=1, blinz=False, hl=(-.34, -.42, 1.0), hr=(.34, -.42, 1.0)); fahrt(k, ((.2, -3.9, 1.4), (0, .3, 1.2), 26), ((0, -3.5, 1.4), (0, .3, 1.24), 26))
    return f
@shot(W(16), W(17))
def toll2():
    werk(); a = L.anzug(); n = L.tony(); p = herzen(8, 8, (.5, 1.1), .9, (1.2, 2.6))
    def f(t, k): L.verliebt(a, .9 + .5 * feder(t, .35, .4)); n.pose(t, (-.38, 0, 0), 4, auf=sp(t) * 1.1, smile=1.1, lid=.1, braue=(.9, 0), kopf=(0, -3, 6 * sin(t * 4)), hl=(-.45, -.42, .95), hr=(.45, -.42, .95), hl_a='daumen', hr_a='daumen'); a.pose(t, (.5, .95, .12 * abs(sin(t * 8))), -12, smile=1.3, blinz=False, hl=(-.36, -.42, 1.02), hr=(.36, -.42, 1.02), kopf=(0, 0, 10)); p(t, .5); fahrt(k, ((-.1, -3.1, 1.35), (0, .2, 1.3), 26), ((0, -2.6, 1.35), (0, .2, 1.32), 26))
    return f
@shot(W(17), M(17, .6))
def zurueck1():
    kai(); p = L.peitscher(); w = peitsche()
    def f(t, k): p.pose(t, (0, 1.2 - 1.3 * t, 0), 0, smile=1, lid=.3, braue=(0, -1.3), hl=(-.45, -.1, .65), hr=(.45, -.15, .7), hl_a='faust', hr_a='faust', **p.gang(t * 8)); y = 1.2 - 1.3 * t; setz(w, [V((.47 + .05 * i + .05 * sin(i + t * 8), y - .15 + .25 * i, max(.04, .66 - .16 * i))) for i in range(8)], [1.5, 1.3, 1.2, 1.1, 1, .8, .6, .4]); fahrt(k, ((.5, -3.0, .6), (0, .6, 1.1), 25, 4), ((.2, -3.0, .7), (0, .3, 1.15), 25, 0))
    return f
@shot(M(17, .6), W(18))
def zurueck2():
    kai(); n = L.tony(); a = L.anzug()
    def f(t, k): q = ez(t, .1, .4); n.pose(t, (-.55, 0, 0), 8, smile=-.5, auf=.3, lid=.0, braue=(1, .6), hl=(-.4, -.3, .9), hr=(.4, -.3, .9)); a.pose(t, (.62, .25, 0), -4, smile=-.9 * q, lid=.35 * q, blinz=False, braue=(0, -1.6 * q), hl=(-.45, -.15, .62), hr=(.45, -.15, .62), hl_a='faust', hr_a='faust'); fahrt(k, ((0, -3.5, 1.3), (0, .1, 1.2), 26), ((.2, -3.0, 1.35), (.1, .1, 1.28), 26))
    return f
@shot(W(18), W(19))
def packt():
    kai(); a = L.anzug(); p = L.peitscher(.9)
    def f(t, k): q = raus(t, .05, .4); a.pose(t, (-.55, .2, 0), 38, smile=-.9, lid=.35, blinz=False, braue=(0, -1.6), hr=(.3, -.58, lerp(.7, 1.05, q)), hr_a='faust', hl=(-.45, -.1, .6), hl_a='faust', kopf=(0, -8, 0)); p.pose(t, (.42, -.1, .1 + .5 * q), -28, auf=.9, smile=-.7, lid=-.05, blinz=False, braue=(1.3, .8), hl=(-.5, -.2, 1.0 + .1 * sin(t * 30)), hr=(.5, -.2, 1.0 - .1 * sin(t * 30)), fl=(-.14, .14 * sin(t * 22), .05), fr=(.14, -.14 * sin(t * 22), .05), kopf=(5 * sin(t * 30), 0, 6)); fahrt(k, ((.3, -4.0, 1.0), (0, .1, 1.3), 26), ((0, -3.5, 1.0), (0, .1, 1.4), 26))
    return f
@shot(W(19), W(20))
def platsch():
    kai(); p = L.peitscher(.9); R = random.Random(3); T_ = [(ball(mat('#bfeaff', .1, coat=.8, emit=.2), None, (0, 0, -9), .1, seg=14), R.uniform(0, 6.28), R.uniform(.5, 1.5), R.uniform(3.2, 6.2), R.uniform(.05, .14)) for _ in range(60)]; r_ = [torus(mat('#ffffff', .5), 1, .05, None, (4.6, 3, -.88)) for _ in range(2)]
    def f(t, k):
        q = clamp(t / .28); p.pose(t, (lerp(3.7, 4.6, q), 3, lerp(.9, -2.8, q * q)), 0, kipp=(40, 200 * q + 60), auf=1, lid=-.05, blinz=False, smile=-.8, hl=(-.5, -.2, 1.2), hr=(.5, -.2, 1.2)); p.w.hide_render = False; u = t - .26
        for o, a, r, v, s in T_: o.hide_render = u < 0; z = -.9 + v * max(0, u) - 6.5 * max(0, u) ** 2; o.location = (4.6 + cos(a) * r * u * 1.6, 3 + sin(a) * r * u * 1.6, z); o.scale = (s, s, s * 1.3)
        for i, o in enumerate(r_): w = clamp((u - .12 * i) / .8); o.scale = (.01 + 2.3 * w, .01 + 2.3 * w, .5 * (1 - w) + .01)
        kam((2.9, -3.2, 1.7), (4.4, 3, lerp(.6, -.2, ez(t, 0, .4))), 38, 0)
    return f
@shot(W(20), W(21))
def weg_():
    kai(); g = leer(None, (4.6, 3, -.9)); p = L.peitscher(1.0, beine=False); m = p.w; zeig(p.kw, False); [setattr(c, 'hide_render', c.data is None or not c.data.name.startswith(("('helm", "('lathe"))) for c in p.kk.children]; bl = [ball(mat('#dff6ff', .05, alpha=.5, coat=1.), None, (0, 0, -9), .08, seg=16) for _ in range(9)]; w = peitsche()
    def f(t, k):
        p.pose(t, (4.6, 3, -1.95 + .05 * sin(t * 4)), 0, kipp=(-8, 10 * sin(t * 3))); [setattr(o, 'hide_render', True) for o in (p.mund, p.mo, p.zu, p.za, p.lip)]; setz(w, [V((3.7 + .28 * i, 2.5 + .1 * sin(i), -.84 + .05 * sin(i + t * 5))) for i in range(8)], [1.5, 1.3, 1.2, 1.1, 1, .8, .6, .4])
        for i, o in enumerate(bl): q = (t * .9 + i / 9) % 1; o.location = (5.3 + .25 * sin(i * 2.1), 2.6, -1.0 + .5 * q); o.scale = (.11 * sin(q * pi) + .001,) * 3
        fahrt(k, ((3.9, -1.0, 1.3), (4.6, 3, -.6), 27), ((4.3, -.3, .9), (4.6, 3, -.62), 27))
    return f
@shot(W(21), W(22))
def was1():
    kai(); n = L.tony(); a = L.anzug()
    def f(t, k): n.pose(t, (-.62, .1, 0), 20, auf=.9 * ez(t, .1, .3), smile=-.5, lid=0, blinz=False, braue=(1.2, .4), blick=(.5, 0), hl=(-.34, -.1, .55), hr=(.34, -.1, .55)); w = .12 * sin(t * 16); a.pose(t, (.68, .25, 0), -16, smile=.9, lid=.2, hl=(-.12, -.5, .78 + w), hr=(.12, -.5, .78 - w), kopf=(0, 0, 5)); fahrt(k, ((0, -3.9, 1.35), (0, .1, 1.18), 26), ((0, -3.5, 1.35), (0, .1, 1.22), 26))
    return f
@shot(W(22), W(23))
def was2():
    kai(); n = L.tony()
    def f(t, k): n.pose(t, (0, 0, 0), 0, auf=sp(t) * 1.3, smile=-.3, lid=-.05, blinz=False, braue=(1.3, -.5), kopf=(5 * sin(t * 12), -3, 5 * sin(t * 7)), hl=(-.5, -.35, .95), hr=(.55, -.45, .98 + .05 * sin(t * 14))); fahrt(k, ((.1, -2.4, 1.2), (0, 0, 1.15), 26), ((0, -1.8, 1.2), (0, 0, 1.18), 26))
    return f
@shot(W(23), W(24))
def gemein1():
    kai(); a = L.anzug()
    def f(t, k): q = ez(t, .1, .5); a.pose(t, (0, 0, 0), lerp(40, 0, q), smile=.2, lid=.15, kopf=(0, 8, 8), blick=(0, -.5 * (1 - q)), hl=(-.05, -.5, .62), hr=(.05, -.5, .62), hl_a='zeig', hr_a='zeig'); fahrt(k, ((.1, -3.1, 1.5), (0, 0, 1.3), 26), ((0, -2.7, 1.5), (0, 0, 1.32), 26))
    return f
@shot(W(24), W(25))
def gemein2():
    kai(); a = L.anzug()
    def f(t, k): a.pose(t, (0, 0, 0), 0, auf=sp(t) * .8, smile=.5, lid=-.02, blinz=False, braue=(1.1, 1.5), kopf=(0, 7, 9), blick=(0, .35), hl=(-.08, -.5, .66), hr=(.08, -.5, .66), hl_a='zeig', hr_a='zeig'); puls(a, t); fahrt(k, ((0, -2.1, 1.75), (0, 0, 1.42), 26), ((0, -1.65, 1.7), (0, 0, 1.44), 26))
    return f
def schalter(a):  # Aus-Knopf am Rücken
    g = leer(a.kw, (0, .25, .3), (rad(-80), 0, rad(180)) if 0 else (rad(-82), 0, 0)); zyl(mat('#f6f1e6', .4), .13, .05, g, (0, 0, 0)); k = zyl(mat('#ff3020', .2, coat=.8, emit=.8), .085, .09, g, (0, 0, .04)); t_ = text('OFF', .1, mat('#15131c', .5), a.kw, (0, .3, .13), (rad(90), 0, pi), font=F2, ex=.004); rbox(mat('#f6f1e6', .5), (.26, .02, .12), a.kw, (0, .285, .13), r=.01); return k
@shot(W(25), W(26))
def aus1():
    werk(True); a = L.anzug(); schalter(a); n = L.tony()
    def f(t, k): a.pose(t, (.45, .9, 0), 180, kopf=(4 * sin(t * 2), 0, 3 * sin(t * 3)), hl=(-.4, -.1, .55), hr=(.4, -.1, .55)); n.pose(t, (-.75 + .28 * t, .15 + .1 * t, 0), 205 if 0 else 130, smile=-.2, lid=.1, kopf=(0, 8, 0), hl=(-.1, -.5, 1.0), hr=(.16, lerp(-.4, -.6, k), .98), hr_a='zeig', hl_a='zeig', **n.gang(t * 6, .1, .12)); fahrt(k, ((.5, -3.7, 1.7), (0, .6, 1.15), 27), ((.35, -2.9, 1.6), (.05, .6, 1.15), 27))
    return f
@shot(W(26), W(27))
def aus2():
    werk(True); a = L.anzug(); k_ = schalter(a); fi = ob(hand('zeig'), mat('#dfa27c', .48, sss=.12), None, (0, 0, 0), sc=1.25); ar = rohr(mat('#4a5a78', .55), [(0, 0, 0)] * 2, .066)
    def f(t, k): q = ez(t, .12, .5); a.pose(t, (0, .6, 0), 180, kopf=(178 * q, 0, 0), lid=.3, blinz=False, smile=1.0, braue=(0, -1.2), puls=0); L.verliebt(a, 0); z = V((-.16, -.02 - .3 * ez(t, .5, .7), .79)); r = V((-.55, -.75, .1)).normalized(); fi.location = z; fi.rotation_mode = 'QUATERNION'; fi.rotation_quaternion = r.to_track_quat('Z', 'Y'); setz(ar, [z + r * .1, z + r * .95]); fahrt(ez(t, .1, .8), ((0, -2.6, 1.35), (0, .6, 1.05), 26), ((0, -1.9, 1.5), (0, .6, 1.35), 26))
    return f
@shot(W(27), W(28))
def greift():
    werk(True); a = L.anzug(1.25); n = L.tony(gr=.9); D_ = L.duesen(a); ra = [(ball(mat('#e8eef8', .95, alpha=.7), None, sc=.1, seg=14), i * 2.4, (i % 5) / 5) for i in range(18)]
    def f(t, k):
        q = raus(t, .0, .2); h = 2.2 * clamp((t - .28) / .45) ** 2; L.verliebt(a, .9); kuscheln(a, .2 * (1 - q), t, .47 + h); n.pose(t, (0, 0, h), 0, auf=1, smile=-.5, lid=-.05, blinz=False, braue=(1.3, .5), hl=(-.5, -.3, 1.0), hr=(.5, -.3, 1.0), fl=(-.14, .12 * sin(t * 25), .03), fr=(.14, -.12 * sin(t * 25), .03)); [setattr(d, 'scale', (1.2, 1.2, .01 + 1.5 * clamp((t - .15) * 8) + .3 * sin(t * 60 + i))) for i, d in enumerate(D_)]
        for o, w, p in ra: u = clamp((t - .2) * 1.6) ; r = .3 + 1.9 * u * (.6 + .4 * p); o.location = (r * cos(w), .3 + r * sin(w), .15 + .2 * p); o.scale = (.28 * sin(u * pi) + .001,) * 3
        kam((.02 * sin(t * 80), -4.0, 1.2), (0, 0, 1.35 + .55 * h), 24)
    return f
@shot(W(28), M(28, .5))
def flug1():
    W_ = luft(); a = L.anzug(); n = L.tony(gr=.9); tragen(a, n); D_ = L.duesen(a)
    def f(t, k):
        L.verliebt(a, .9); a.pose(t, (0, 0, 1.0 + .08 * sin(t * 5)), -20, kipp=(20, -6), smile=1.3, blinz=False, hl=(-.34, -.55, .6), hr=(.34, -.55, .6), fl=(-.12, .05, .04), fr=(.12, .05, .04), kopf=(8, -12, 6)); getragen(n, t); zieh(W_, t, 15); [setattr(d, 'scale', (1.1, 1.1, 1.3 + .35 * sin(t * 60 + i))) for i, d in enumerate(D_)]; fahrt(k, ((-.6, -4.3, 2.2), (-.15, 0, 1.9), 25, -6), ((-.2, -3.9, 2.2), (-.15, 0, 1.95), 25, 3))
    return f
@shot(M(28, .5), W(29))
def flug2():
    insel(); a = L.anzug(gr=.9); n = L.tony(gr=.9); tragen(a, n); D_ = L.duesen(a); st = [ball(mat('#ffffff', .9, alpha=.8), None, (0, 0, -9), .2, seg=12) for _ in range(14)]
    def P(t): return V((lerp(5, .8, t), lerp(-9, -1.2, t), lerp(7.2, 2.2, t)))
    def f(t, k):
        q = ez(t, -.3, 1.15); a.pose(t, P(q), 190, kipp=(0, 0)); getragen(n, t)
        for i, o in enumerate(st): u = q - .035 * i; o.location = P(u) + V((0, 0, .0)); o.scale = (.1 + .02 * i,) * 3; o.hide_render = u < -.2
        fahrt(ez(t, -.2, 1.3), ((6.0, -17, 12), (.3, 0, .4), 42, -4), ((2.5, -14, 8.5), (.2, 0, .9), 42, 0))
    return f
@shot(W(29), W(30))
def telefon():
    insel(); g = pov(); h = leer(g, (0, -.06, -.95), (rad(-4), 0, 0)); rbox(mat('#20222c', .2, coat=.8), (.36, .68, .05), h, r=.045); q_ = quads(mat('#1b3a6a', .3, emit=.9), [((0, 0, .028), (.155, 0, 0), (0, .3, 0))]); q_.parent = h; text('NO', .11, mat('#ffffff', emit=2), h, (0, .12, .032), (0, 0, 0), .001, F2); text('SIGNAL', .075, mat('#ffffff', emit=2), h, (0, .02, .032), (0, 0, 0), .001, F2); [rbox(mat('#ff4a4a' if i == 0 else '#5a7ab0', emit=1.5), (.03, .03 + .025 * i, .004), h, (-.06 + .04 * i, -.14 + .0125 * i, .032), r=0) for i in range(4)]
    def f(t, k): kam((0, -3.2, 1.5), (0, 2, 1.2), 28); g.location = (.01 * sin(t * 9), .03 * raus(t, 0, .4) - .03 + .03 * sin(t * 5), 0); g.rotation_euler = (0, 0, .09 * sin(t * 6))
    return f
@shot(W(30), W(31))
def keinefreunde():
    insel(); n = L.tony(); c = L.krabbe(None, (.85, -.3, 0), 1.25)
    def f(t, k): q = ez(t, .5, 1.1); n.pose(t, (-.55, 0, 0), 30, smile=lerp(.9, -.6, q), lid=.2, blick=(.4, -.6), hr=(.5, -.2, 1.15 + .08 * sin(t * 15) * (1 - q)), hr_r=90, kopf=(0, 10, 0)); c.location = (.85 + 2.2 * q, -.3 - .3 * q, .02 * abs(sin(t * 20)) * (q > 0)); c.rotation_euler = (0, 0, rad(-40 + 20 * q)); fahrt(k, ((.1, -3.9, 1.0), (.1, 0, .85), 27), ((.2, -3.6, 1.0), (.15, 0, .85), 27))
    return f
@shot(W(31), W(32))
def einepalme():
    insel(); n = L.tony(); B_ = None
    def f(t, k): n.pose(t, (-.9, -.5, 0), 20, smile=-.5, lid=.3, kopf=(0, -6, 0)); fahrt(raus(t, -.1, 1.6), ((-.6, -3.8, 1.2), (0, 0, 1.6), 25), ((2.5, -14, 5), (.2, 0, 1.0), 30))
    return f
def gefesselt(par=None):
    s = mat('#e8cf9a', .85, bump=8.); [torus(s, .3, .034, None, (0, .1, .46 + .09 * i), (rad(3 * (-1) ** i), rad(4), 0), sc=(1.02, 1.35, 1)) for i in range(4)]
GF = dict(hl=(-.27, .03, .5), hr=(.27, .03, .5))
@shot(W(32), W(33))
def fesseln():
    insel(False, (0, .5)); gefesselt(); n = L.tony(); a = L.anzug(); s = mat('#e8cf9a', .85); [torus(s, .1, .03, None, (x * .1, -.36, .62), (rad(90), rad(x * 30), 0), sc=(1, .7, 1)) for x in (-1, 1)]; se = rohr(s, [(0, 0, 0)] * 3, .03)
    def f(t, k): q = .06 * sin(t * 18); n.pose(t, (0, 0, 0), 0, **GF, smile=-.7, lid=.3, blick=(.7, -.1), braue=(.3, .9), kopf=(6 * sin(t * 8), 0, 0)); L.verliebt(a, .8); a.pose(t, (1.0, -.25, 0), -62, smile=1.2, blinz=False, hl=(-.16, -.6, .6 + q), hr=(.16, -.6, .6 - q), hl_a='faust', hr_a='faust', kopf=(0, 8, 0)); setz(se, [(.05, -.38, .62), (.22, -.42, .55), (.42, -.5, .68 + q)]); fahrt(k, ((.2, -4.1, 1.3), (.3, 0, 1.1), 27), ((.3, -3.7, 1.3), (.35, 0, 1.12), 27))
    return f
@shot(W(33), W(34))
def woche():
    insel(False, (0, .5)); gefesselt(); n = L.tony(); [rohr(mat('#1a1214', .7), [(x * .05, n.vorn(.1, -.3) + .02, -.28), (x * .065, -.3, -.42), (x * .05, -.3, -.56)], .05, n.kk, radien=[1, 1.1, .4]) for x in range(-4, 5)]; a = L.anzug(); s_ = mat('#15131c', .1, coat=1.); [ball(s_, a.kk, (x * .175, -.43, .06), (.16, .05, .12), (0, 0, x * rad(13)), seg=24) for x in (-1, 1)]; rohr(s_, [(-.1, -.475, .09), (0, -.49, .11), (.1, -.475, .09)], .018, a.kk); k_ = L.palme; rbox(mat('#ff8ab0', .9), (1.1, 2.0, .03), None, (1.35, -.7, .02), (0, 0, rad(12)), .01); co = ball(mat('#6b4426', .6), None, (0, 0, -9), .15)
    def f(t, k): n.pose(t, (0, 0, 0), 0, **GF, smile=-.7, lid=.58, blick=(.6, -.2), kopf=(0, 5, 0)); a.pose(t, (1.5, -1.5, .32), 12, kipp=(-64, 0), smile=1, blinz=False, hl=(-.42, .2, 1.1), hr=(.42, .2, 1.1), kopf=(0, 8, 0)); fahrt(k, ((.5, -4.9, 1.9), (.55, 0, .95), 27), ((.45, -4.5, 1.9), (.55, 0, .95), 27))
    return f
def romantik(): insel(True, (-1.3, 1.6)); H_ = [ball(mat('#ffd24a', emit=6), None, (0, 0, 0), .05, seg=12) for _ in range(0)]; return H_
@shot(W(34), W(35))
def zusammen1():
    romantik(); a = L.anzug(); g = leer(a.w, (0, -.6, .7)); ball(mat('#6b4426', .7), g, sc=(.17, .17, .16)); zyl(mat('#fff6ea', .6), .125, .02, g, (0, 0, .13)); [rohr(mat(c, .5), [(x * .03, 0, .1), (x * .09, -.02, .42)], .014, g) for x, c in ((-1, '#ff4a6a'), (1, '#4ab0ff'))]
    def f(t, k): L.verliebt(a, .8); a.pose(t, (0, .2 - .15 * raus(t, 0, .5), 0), lerp(-20, 0, ez(t, 0, .4)), smile=1.1, blinz=False, hl=(-.17, -.56, .66), hr=(.17, -.56, .66), hl_a='faust', hr_a='faust', kopf=(0, 0, 8)); puls(a, t); fahrt(k, ((.2, -3.3, 1.5), (0, 0, 1.25), 26), ((0, -2.9, 1.5), (0, 0, 1.28), 26))
    return f
@shot(W(35), W(36))
def zusammen2():
    romantik(); a = L.anzug(); p = herzen(16, 9, (.45, 1.1), .3, (.7, 2.4))
    def f(t, k): L.verliebt(a, .85 + .25 * abs(sin(t * 7))); a.pose(t, (0, 0, 0), 0, auf=sp(t) * 1.1, smile=1.2, blinz=False, lid=-.05, braue=(1.2, .8), kopf=(5 * sin(t * 4), -4, 8 * sin(t * 3)), hl=(lerp(-.1, -.56, ez(t, .2, .7)), -.4, .95), hr=(lerp(.1, .56, ez(t, .2, .7)), -.4, .95)); p(t); fahrt(k, ((0, -2.5, 1.45), (0, 0, 1.38), 26), ((0, -1.95, 1.45), (0, 0, 1.42), 26))
    return f
@shot(W(36), W(37))
def hose1():
    insel(True, (0, .5)); gefesselt(); n = L.tony()
    def f(t, k): n.pose(t, (0, 0, 0), 0, **GF, smile=-.8, lid=.5, blinz=False, braue=(0, -.8), kopf=(0, 3, 0)); fahrt(k, ((.1, -3.1, 1.2), (0, 0, 1.05), 26), ((0, -2.7, 1.2), (0, 0, 1.08), 26))
    return f
@shot(W(37), W(38))
def hose2():
    insel(True, (0, .5)); gefesselt(); n = L.tony()
    def f(t, k): n.pose(t, (0, 0, 0), 0, **GF, auf=sp(t) * 1.4, smile=-.4, mb=1.15, lid=-.02, blinz=False, braue=(.3, -1.5), neig=(7 + 4 * sin(t * 14), 0), kopf=(6 * sin(t * 13), -5, 0)); fahrt(ez(t, -.1, .9), ((0, -2.2, 1.1), (0, 0, 1.12), 26), ((0, -1.5, 1.15), (0, -.05, 1.16), 26, 4))
    return f
@shot(W(38), W(39))
def verletzt():
    insel(True, (-1.3, 1.6)); a = L.anzug(); tr = [ball(mat('#8fdcff', .05, coat=1., emit=.5), a.kk, (0, 0, -9), .04, seg=14) for _ in range(2)]; zk = mat('#15060c', .5); rs = rohr(zk, [(-.01, -.3, .35), (.02, -.3, .315), (-.015, -.3, .29), (.01, -.3, .25)], .009, a.kw); hm = a.ex['herz'].material_slots[0].material
    def f(t, k):
        L.verliebt(a, .9 * (1 - ez(t, .15, .35)) if t < .35 else 0); q = ez(t, .2, .6); rs.hide_render = t < .28; hm.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 1.8 * (.25 + .75 * (1 - q) + .2 * q * (sin(t * 40) > .3)); a.pose(t, (0, 0, 0), 0, smile=lerp(1, -1.1, q), lid=.1 + .15 * q, blinz=False, braue=(.6, 1.6 * q), kopf=(0, 12 * q, 0), blick=(0, .3 * q), hl=(-.34, -.1, .5), hr=(.34, -.1, .5))
        for i, o in enumerate(tr): u = clamp((t - .5 - .2 * i) / .6); z = lerp(-.07, -.33, u * u); X = (-1) ** i * .24; o.location = (X, a.vorn(X, z) - .03, z); o.scale = (.03, .03, .045) if 0 < u < 1 else (.0001,) * 3
        fahrt(k, ((0, -2.3, 1.35), (0, 0, 1.3), 26), ((0, -1.8, 1.35), (0, 0, 1.32), 26))
    return f
@shot(W(39), W(40))
def kaempfen():
    insel(True, (-1.9, 1.8)); a = L.anzug(); n = L.tony(); br = rbox(mat('#b98050', .75), (.14, .07, 1.0), n.w, (0, 0, 0), r=.02); st = [(ball(mat('#fbe2ac', .9), None, (0, 0, -9), .1, seg=10), i * 2.4, (i % 5) / 5) for i in range(16)]
    def f(t, k):
        q = (t * 1.9) % 1; s = ez(q, 0, .4) - ez(q, .55, 1); n.pose(t, (-.72, 0, .05 * abs(sin(t * 12))), 52, auf=.7, smile=-.6, lid=.1, braue=(0, -1.5), hl=(-.1, lerp(-.3, -.56, s), lerp(1.2, .85, s)), hr=(.12, lerp(-.3, -.56, s), lerp(1.1, .8, s)), hl_a='faust', hr_a='faust', neig=(10 * s, 0)); br.location = (.01, lerp(-.28, -.85, s), lerp(1.55, 1.05, s)); br.rotation_euler = (rad(lerp(-20, 62, s)), 0, 0)
        a.pose(t, (.78 + .06 * s, .1, 0), -52, smile=-.8, lid=.2, braue=(.2, 1), hl=(-.3, -.45, 1.0), hr=(.3, -.45, 1.0), kopf=(0, 0, 9 * s))
        for o, w, p in st: u = (p + t * 1.6) % 1; o.location = (.9 * cos(w) * (.4 + u), .2 + .5 * sin(w), .35 * sin(u * pi)); o.scale = (.13 * sin(u * pi) + .001,) * 3
        fahrt(k, ((-.3, -4.0, 1.1), (0, 0, 1.1), 26, -4), ((.3, -3.7, 1.1), (0, 0, 1.12), 26, 4))
    return f
@shot(W(40), W(41))
def undda():
    insel(True, (-1.9, 1.8)); n = L.tony()
    def f(t, k): n.pose(t, (0, 0, 0), 0, smile=-.4, lid=-.05, blinz=False, braue=(1, .8), hl=(-.06, -.34, .6), hr=(.07, -.36, .7), hl_a='faust', hr_a='faust', kopf=(0, 4, 0), puls=0); fahrt(k, ((0, -2.1, 1.25), (0, 0, 1.15), 26), ((0, -1.8, 1.25), (0, 0, 1.15), 26))
    return f
def liegt(n, t, ort=(0, .1, .24), **k): return n.pose(t, ort, kipp=(-90, 0), **{**dict(lid=1, blinz=False, smile=-.2, hl=(-.55, .04, .62), hr=(.55, .04, .62), fl=(-.2, 0, 0), fr=(.2, 0, 0)), **k})
@shot(W(41), W(42))
def herzstopp():
    insel(True, (-2.4, 1.9)); n = L.tony(); a = L.anzug(); [setattr(o, 'name', o.name) for o in ()]
    def f(t, k): q = clamp(t / .4) ** 2; b = math.exp(-max(0, t - .4) * 7) * abs(sin(max(0, t - .4) * 14)); n.pose(t, (0, lerp(-.5, -.9, q), lerp(0, .24, q) + .07 * b), 0, kipp=(-90 * q, 0), lid=lerp(.3, 1, q), blinz=False, smile=-.3, hl=(lerp(-.05, -.55, q), lerp(-.4, .04, q), .66), hr=(.55, lerp(-.2, .04, q), .62), fl=(-.2 * q - .1 * (1 - q), 0, 0), fr=(.2 * q + .1 * (1 - q), 0, 0)); a.pose(t, (.35, 1.3, 0), -4, lid=-.05, blinz=False, smile=-.8, auf=.5 * ez(t, .5, .8), braue=(1.2, 1.2), hl=(-.4, -.3, .8), hr=(.4, -.3, .8)); fahrt(ez(t, .0, 1.3), ((.9, -3.9, 1.9), (.1, 0, .9), 26), ((.5, -3.5, 2.5), (.1, .2, .75), 26))
    return f
def knien(a, t, ort=(0, 0, -.02), **k): return a.pose(t, ort, **{**dict(huefte=-.16, sitz=True, fl=(-.16, .25, .05), fr=(.16, .25, .05), blinz=False), **k})
def klappe(a):  # Brust mit Türchen
    dg = mat('#1c0a10', .8); a.ex['grund'].hide_render = True; zyl(dg, .1, .02, a.kw, (0, -.216, .3), (rad(78), 0, 0), b=.003); p = leer(a.kw, (-.115, -.245, .3), (rad(-12), 0, 0)); zyl(mat(L.GOLD, .25, metal=.7), .115, .03, p, (.115, 0, 0), (rad(90), 0, 0), b=.01); return p
@shot(W(42), W(43))
def oeffnet():
    insel(True, (-1.6, 1.9)); a = L.anzug(); p = klappe(a); lp = licht('POINT', (0, -.55, .8), 0, '#ff5a8a', .1)
    def f(t, k): q = ez(t, .45, 1.0); p.rotation_euler = (rad(-12), 0, rad(-125 * q)); lp.data.energy = 14 * q; puls(a, t, 2.2, .3); a.pose(t, (0, 0, 0), 0, smile=.1, lid=.35, blinz=False, blick=(0, -.9), kopf=(0, 15, 0), braue=(.7, 1.1), hl=(-.34, -.42, lerp(.6, .7, q)), hr=(lerp(.1, .4, q), -.45, .68), hr_a='zeig' if q < .5 else 'offen'); fahrt(ez(t, .1, 1.8), ((0, -2.6, 1.15), (0, 0, 1.15), 26), ((0, -1.75, 1.0), (0, 0, 1.02), 26))
    return f
def leuchtherz(par, loc, sc=.17): g = leer(par, loc); h = L.herz(mat('#ff5a8a', .3, emit=3.2), g, sc=sc); lp = licht('POINT', (0, -.15, .05), 16, '#ff5a8a', .1, par=g); return g, h
@shot(W(43), W(44))
def nimmtraus():
    insel(True, (-1.6, 1.9)); a = L.anzug(); p = klappe(a); p.rotation_euler = (rad(-12), 0, rad(-125)); a.ex['herz'].hide_render = True; g, h = leuchtherz(None, (0, -.7, .8), .15)
    def f(t, k): q = raus(t, -.05, .5); z = lerp(.78, 1.0, q); y = lerp(-.35, -.66, q); g.location = (0, y, z); h.scale = (.15 * (1 + .14 * max(0, sin(t * 7)) ** 2),) * 3; a.pose(t, (0, 0, 0), 0, smile=.5, lid=.35, blick=(0, -.8), blinz=False, kopf=(0, 12, 5), braue=(.9, 1.2), hl=(-.14, y / 1.15 + .02, z / 1.15 - .1), hr=(.14, y / 1.15 + .02, z / 1.15 - .1)); fahrt(k, ((.1, -2.3, 1.35), (0, 0, 1.15), 26), ((0, -2.0, 1.35), (0, 0, 1.17), 26))
    return f
@shot(W(44), W(45))
def gibt():
    insel(True, (-2.2, 2.2)); n = L.tony(); a = L.anzug(); p = klappe(a); p.rotation_euler = (rad(-12), 0, rad(-125)); a.ex['herz'].hide_render = True; g, h = leuchtherz(None, (0, 0, 0), .13); ri = torus(mat('#ff8ab0', emit=5), 1, .025, None, (0, 0, -9))
    def f(t, k): q = ez(t, .05, .6); liegt(n, t, (0, -.85, .24), smile=-.1); z = lerp(.95, .58, q); g.location = (.0, lerp(-.15, -.22, q), z); h.rotation_euler = (rad(lerp(90, 8, q)), 0, 0); knien(a, t, (.0, .78, 0) if 0 else (.72, -.1, -.02), dreh=-52, smile=.6, lid=.4, blick=(0, -.8), kopf=(0, 16, 0), braue=(.9, 1.2), hl=(-.1, -.58, lerp(.72, .5, q)), hr=(.1, -.58, lerp(.72, .5, q))); u = clamp((t - .6) / .5); ri.location = (0, -.22, .5); ri.scale = (.1 + 1.3 * u,) * 3; ri.hide_render = not 0 < u < 1; fahrt(k, ((-.5, -3.3, 2.5), (.15, 0, .55), 26), ((-.3, -2.9, 2.3), (.15, 0, .55), 26))
    return f
@shot(W(45), W(46))
def wacht():
    insel(True, (-2.2, 2.2)); n = L.tony(lampe=True); lp = licht('POINT', (0, -.5, .9), 12, '#ff5a8a', .1)
    def f(t, k): q = raus(t, .1, .35); n.pose(t, (0, lerp(-.5, .1, q), lerp(.24, -.02, q)), 0, kipp=(-90 * (1 - q), 0), huefte=-.16 * q, sitz=True, fl=(-.17, lerp(-.1, -.5, q), .05), fr=(.17, lerp(-.1, -.5, q), .05), auf=1.1 * q, smile=-.1, lid=lerp(1, -.06, q), blinz=False, braue=(1.2, .2), hl=(-.5, -.1, .35), hr=(.5, -.1, .35), quetsch=.08 * math.exp(-t * 4) * sin(t * 20)); n.ex['herz'].scale = (.085 * (1 + .25 * max(0, sin(t * 9)) ** 2),) * 3; fahrt(raus(t, 0, .6), ((0, -2.9, 1.5), (0, 0, .7), 26), ((0, -2.2, 1.2), (0, 0, .92), 26))
    return f
@shot(W(46), W(47))
def nichtwach():
    insel(True, (-2.2, 2.2)); a = L.anzug(aus=True); p = klappe(a); p.rotation_euler = (rad(-12), 0, rad(-125)); a.ex['herz'].hide_render = True; n = L.tony(lampe=True); m = ball(mat('#ffb0a0', .5), None, (.9, -.9, .03), (.08, .06, .04))
    def f(t, k): liegt(a, t, (0, -.75, .27), smile=.7, puls=0, kopf=(0, 0, 10)); n.pose(t, (-.75, .35, -.02), 40, huefte=-.16, sitz=True, fl=(-.16, .25, .05), fr=(.16, .25, .05), smile=-.9, lid=.35, blick=(.2, -.8), braue=(.7, 1.3), kopf=(0, 15, 0), hr=(.3, -.45, .5)); fahrt(k, ((.4, -3.2, 2.7), (0, 0, .5), 26), ((.2, -3.0, 2.5), (0, 0, .5), 26))
    return f
def grab(tafel=True):
    insel(True, (-1.9, 1.6)); ob(verschmelz([((0, 0, 0), (.85, .5, .2), (0, 0, 0)), ((.3, .1, .05), (.5, .4, .2), (0, 0, 0)), ((-.35, -.05, .04), (.45, .4, .18), (0, 0, 0))], .04, 6), fleck('#e6bd78', '#f4d698', 3, .95, .4, 5), None, (.35, .2, .02)); st = mat('#9aa0b4', .85, bump=5.); g = leer(None, (.35, .75, 0)); lathe_ = rbox(st, (1.05, .24, .95), g, (0, 0, .45), r=.06); zyl(st, .52, .2, g, (0, 0, .92), (rad(90), 0, 0), b=.05); d = mat('#2a2c3a', .7); [text(s, h, d, g, (0, -.125 if z < .9 else -.104, z), font=F2, ex=.008) for s, h, z in (('HERE LIES', .15, 1.06), ('IRON MAN', .2, .78))]; L.herz(mat('#c8201e', .4), g, (0, -.13, .52), sc=.1); return g
@shot(W(47), W(48))
def begraebt():
    grab(); n = L.tony(lampe=True); s = leer(n.w); rohr(mat('#a86a3a', .6), [(0, 0, 0), (0, 0, 1.0)], .025, s); rbox(mat('#8a93a8', .3, metal=.7), (.24, .04, .3), s, (0, 0, -.12), r=.03); sa = [ball(mat('#f2cf8c', .95), None, (0, 0, -9), .07, seg=10) for _ in range(10)]
    def f(t, k):
        q = (t * 1.05) % 1; w = ez(q, .15, .45) - ez(q, .6, .95); n.pose(t, (-.75, .0, 0), 48, smile=-.7, lid=.45, braue=(.5, 1.2), kopf=(0, 12, 0), hl=(-.02, -.45, lerp(.6, .85, w)), hr=(.16, -.3, lerp(.85, 1.05, w)), hl_a='faust', hr_a='faust', neig=(lerp(12, 2, w), 0)); s.location = (.0, lerp(-.5, -.6, w), lerp(.2, .5, w)); s.rotation_euler = (rad(lerp(-25, -48, w)), rad(8), 0)
        for i, o in enumerate(sa): u = clamp((q - .42 - .01 * i) / .4); o.location = (lerp(-.35, .4 + .06 * (i % 5), u), -.3 + .05 * i, .75 + 1.1 * u * (1 - u) * 1.5 - .5 * u); o.scale = (.06 if 0 < u < 1 else .0001,) * 3
        fahrt(k, ((-.4, -4.3, 1.7), (-.05, .2, .95), 26), ((0, -3.9, 1.6), (-.05, .2, .95), 26))
    return f
@shot(W(48), W(49))
def grabstein():
    grab(); b = L.blume(None, (.05, .28, .35), (rad(-20), rad(-20), 0), 1.0); L.becher(None, (.75, .3, .3), (rad(10), rad(-8), .5), 1.1)
    def f(t, k): fahrt(ez(t, -.2, 1.5), ((.0, -2.6, 1.15), (.35, .7, .78), 26), ((.3, -1.9, 1.05), (.35, .7, .78), 26))
    return f
@shot(W(49), M(49, .55))
def neu1():
    werk(); n = L.tony(lampe=True); rbox(mat('#a86a3a', .5, coat=.2), (3.4, .8, .1), None, (0, -.75, .72), r=.03); rbox(mat('#8a5230', .6), (3.2, .6, .7), None, (0, -.7, .34), r=.02); a = L.anzug(.75, beine=False, aus=True); zeig(a.kw, False); zeig(a.k, True); L.verliebt(a, 0); R = random.Random(4); fk = [(ball(mat('#ffd27a', emit=9), None, (0, 0, -9), .02, seg=8), R.uniform(-1, 1), R.uniform(.4, 1.5), R.random()) for _ in range(26)]; lp = licht('POINT', (.25, -.8, 1.1), 20, '#ffc860', .1); br = rohr(mat('#3a3f52', .4), [(0, 0, 0)] * 2, .03)
    def f(t, k):
        a.pose(t, (-.62, -.8, .17), 22, lid=1, blinz=False, smile=0); a.mund.hide_render = False; n.pose(t, (.34, .1, 0), -20, lid=.3, smile=.6, kopf=(0, 12, 0), blick=(-.3, -.6), hl=(-.3, -.52, .96), hl_a='faust', hr=(.3, -.4, .9), hr_a='faust'); setz(br, [(.04, -.42, .92), (-.2, -.72, 1.0)]); lp.data.energy = 14 + 12 * (sin(t * 80) > 0)
        for o, x, v, p in fk: u = (p + t * 2.4) % 1; o.location = (-.2 + x * u * .7, -.75 - .3 * u, 1.0 + v * u - 1.9 * u * u); o.scale = (.022 * (1 - u) + .002,) * 3
        fahrt(k, ((.1, -3.2, 1.6), (0, 0, 1.1), 26), ((0, -2.8, 1.6), (0, 0, 1.12), 26))
    return f
@shot(M(49, .55), W(50))
def neu2():
    werk(); podest(0, .7); a = L.anzug(); n = L.tony(lampe=True)
    def f(t, k): q = raus(t, .0, .4); a.pose(t, (0, .7, .15), lerp(-90, 0, q), lid=.3, smile=0, blinz=False, puls=0, hl=(-.36, -.05, .5), hr=(.36, -.05, .5)); n.pose(t, (-1.0, .0, 0), -30, smile=1, lid=.2, hr=(.5, -.3, .9), kopf=(0, -5, 0)); fahrt(k, ((.3, -3.9, .9), (-.15, .5, 1.25), 26), ((0, -3.6, 1.0), (-.2, .5, 1.25), 26))
    return f
@shot(W(50), W(51))
def gefuehle():
    werk(); n = L.tony(lampe=True); g = leer(None, (.42, .75, 2.05), sc=1.3); rbox(mat('#343a55', .3, coat=.5), (1.15, .16, 1.0), g, r=.06); rbox(mat('#f6f1e6', .5), (.98, .03, .24), g, (0, -.09, .3), r=.01); text('FEELINGS', .17, mat('#c8201e', .5), g, (0, -.107, .3), font=F2, ex=.002); rbox(mat('#15131c', .4), (.62, .04, .34), g, (0, -.08, -.14), r=.15, seg=6); kn = ball(mat('#f6f1e6', .2, coat=.6), g, (.14, -.13, -.14), (.15, .07, .15)); off = text('OFF', .17, mat('#ff5a4a', emit=2.5), g, (-.0, -.105, -.14), font=F2, ex=.002); on = text('ON', .17, mat('#5aff8a', emit=2.5), g, (-.13, -.105, -.14), font=F2, ex=.002)
    def f(t, k): q = ez(t, .22, .36); kn.location.x = lerp(.15, -.15, q); on.hide_render = q > .5; off.hide_render = q <= .5; off.location.x = .12; n.pose(t, (-.3, -.1, 0), 8, auf=sp(t), smile=1, lid=.2, braue=(.5, -.4), hl=(-.45, -.42, .95), hl_a='daumen', hr=(lerp(.5, .45, ez(t, .4, .7)), lerp(-.1, -.4, ez(t, .4, .7)), lerp(1.3, .95, ez(t, .4, .7))), hr_a='zeig' if t < .5 else 'daumen', kopf=(4, -3, 6)); fahrt(k, ((.05, -4.2, 1.5), (.1, .1, 1.45), 26), ((.05, -3.8, 1.5), (.1, .1, 1.45), 26))
    return f
@shot(W(51), W(53))
def zwinkert():
    werk(); a = L.anzug(); E = W(52) - W(51); h = L.herz(mat('#ff2f62', .3, emit=1.2, coat=.4), None, (0, 0, -9), sc=.1)
    def f(t, k): q = ez(t, E + .08, E + .2) - ez(t, E + .42, E + .56); a.pose(t, (0, 0, 0), 0, lid=.28, blinz=False, smile=1.1 * ez(t, E + .1, E + .3), puls=0, kopf=(0, 0, 9 * ez(t, E, E + .25)), braue=(.0, 0)); auge(a, 1, lerp(.28, 1, q)); u = clamp((t - E - .2) / .7); h.location = (.3 + .25 * u, -.6, 1.55 + .3 * u); h.scale = (.14 * sin(u * pi) + .0001,) * 3; h.rotation_euler = (rad(90), rad(-12), 0); fahrt(ez(t, 0, 1.1), ((0, -2.0, 1.48), (0, 0, 1.46), 26), ((0, -1.55, 1.5), (.03, 0, 1.49), 26))
    return f
@shot(W(53), W(53, .62))
def oh():
    werk(); n = L.tony(lampe=True)
    def f(t, k): n.pose(t, (0, 0, 0), 0, auf=sp(t) * .7, smile=-.6, lid=.62, blinz=False, braue=(0, .1), kopf=(0, 0, 0), blick=(0, 0), puls=0); fahrt(k, ((0, -2.2, 1.2), (0, 0, 1.15), 26), ((0, -1.9, 1.2), (0, 0, 1.17), 26))
    return f
@shot(W(53, .62), ENDE)
def ende():
    werk(); a = L.anzug(1.25); n = L.tony(gr=.9, lampe=True); p = herzen(16, 11, (.75, 1.35), -.1, (.7, 2.7))
    def f(t, k): q = raus(t, .1, .4); L.verliebt(a, .9 + .15 * abs(sin(t * 7))); kuscheln(a, lerp(1.6, 0, q), t, .47 * q); n.pose(t, (0, 0, 0), 0, auf=sp(t) * .7, smile=-.5, lid=.55, blinz=False, braue=(.2, .6), quetsch=.06 * math.exp(-max(0, t - .35) * 5) * sin(max(0, t - .35) * 25), kopf=(0, 3, 0)); p(t); fahrt(ez(t, 0, 1.5), ((0, -2.9, 1.35), (0, 0, 1.28), 26), ((0, -3.7, 1.5), (0, 0, 1.4), 26))
    return f
