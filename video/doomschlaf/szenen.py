# Einstellungen. Jede baut ihre Kulisse und gibt bild(t,k) zurück (t = Sekunden ab Schnitt, k = 0..1)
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
def W(i, d=0): return Z[i] + d
def muede(t): return dict(kopf=(3 * sin(t * 1.7), 4 + 7 * sin(t * 2.6), 5 * sin(t * 1.3)), lid=.56 + .13 * sin(t * 2.6))
def mug(h, x=.0): return L.becher(h.kw, (x, -.5, .43), sc=1.15)
def tasse(x=0): return dict(hl=(x - .15, -.46, .78), hr=(x + .15, -.46, .78), hl_a='faust', hr_a='faust')
def zz(t, orte, farbe='#ffffff'): # schwebende Z
    O = [text('Z', .42, mat(farbe, .6, emit=.5), None, (0, 0, -50), font=F2, ex=.02) for _ in range(3)]
    def f(t, rot=(90, 0)):
        for i, o in enumerate(O): q = (t * .55 + i / 3) % 1; o.location = V(orte[0]).lerp(V(orte[1]), q) + V((.1 * sin(q * 7 + i), 0, 0)); o.scale = (max(.001, sin(q * pi) * (.5 + .8 * q)),) * 3; o.rotation_euler = (rad(rot[0]), rad(14 * sin(t * 2 + i)), rad(rot[1]))
    return f
def auge(h, i, lid, unten=None):  # ein Lid einzeln
    h.aug[i][1].rotation_euler = (rad(lerp(-62, 66, lid)), 0, 0)
    if unten is not None: h.aug[i][2].rotation_euler = (rad(180 + lerp(38, 30, 1) - 22 * unten), 0, 0)

@shot(W(0), W(1))
def hook1():
    burg(); h = L.doom(True); mug(h)
    def f(t, k):
        h.pose(t, (0, .1 - t * .5, .03), 4, smile=-.1, **tasse(), **muede(t + 1.75), **h.gang(t * 7)); h.ex['umhang'].rotation_euler = (rad(3 * sin(t * 7)), rad(3 * sin(t * 3.5)), 0); fahrt(raus(t, -.25, 1.25), ((.6, -5.0, 4.4), (0, .6, 2.0), 24, -7), ((.0, -3.8, 1.25), (0, 0, 1.18), 26, 0))
    return f
def knopf(welt_=True):
    burg(False); rbox(mat('#3b4560', .6), (2.2, .9, .9), None, (0, -.1, .45), r=.06); g, k_ = L.maschine(None, (0, -.3, .9), sc=1.0); h = L.doom(True); return g, k_, h
@shot(W(1), W(2))
def hook2():
    g, k_, h = knopf()
    def f(t, k):
        q = clamp((t - .18) / .32) ** 2; d = clamp((t - .44) / .08); h.pose(t, (0, .72, .45), 0, neig=(10 + 8 * q, 0), kopf=(0, lerp(2, 20, q), 8 * q), lid=lerp(.72, 1, q), blinz=False, smile=.2, hl=(-.4, -.35, .55), hr=(.07, -.96, lerp(1.06, .99, q) - .05 * d), hr_a='zeig'); k_.location.z = .29 - .05 * d; fahrt(ez(t, -.3, .8), ((.75, -2.5, 1.75), (.0, 0, 1.45), 27), ((.35, -2.05, 1.6), (0, 0, 1.42), 27))
    return f
def verschwinden(leer_=0, n=18):
    st = all_(); P = planeten(n); so = ball(mat('#ffd24a', emit=7), None, (0, 30, 3), 2.2); hl_ = [torus(mat('#ffffff', emit=5), 1, .03, None, (0, 0, -80), (rad(90), 0, 0)) for _ in P]; return st, P, so, hl_
def puffen(P, ringe, t, a, d):
    for i, (p, r) in enumerate(zip(P, ringe)):
        t0 = a + d * ((i * 7) % len(P)) / len(P); q = clamp((t - t0) / .13); s_ = (1 + .35 * sin(q * pi)) * (1 - q ** 3); p.scale = (max(.0001, s_),) * 3; p.hide_render = q >= 1; p.rotation_euler[2] = t * .5; u = clamp((t - t0 - .05) / .3); r.location = p.location; r.scale = (max(.001, .4 + 2.3 * u) if 0 < u < 1 else .0001,) * 3
@shot(W(2), W(3))
def hook3():
    st, P, so, R = verschwinden()
    def f(t, k): puffen(P, R, t, .18, .85); q = clamp((t - .95) / .15); so.scale = (2.2 * (1 - q) + .0001,) * 3; zeig(st, t < 1.12); fahrt(raus(t, -.2, 1.4), ((0, 6, 0), (0, 30, 0), 24, 10), ((0, -2, 0), (0, 30, 0), 24, 0))
    return f
@shot(W(3), W(4))
def nacht():
    bett(); h = L.doom(True); z = zz(0, ((.5, .6, 1.6), (1.0, 1.1, 2.6)))
    def f(t, k): liegt(h, t, 1, smile=.1, kopf=(6 * sin(t), 0, 0)); z(t, (35, 0)); fahrt(ez(t, -.3, 1.4), ((.9, -2.6, 4.6), (0, .1, .8), 25, 8), ((.25, -1.5, 3.6), (0, .45, .9), 26, 0))
    return f
@shot(W(4), W(5))
def traum1():
    traum(); n = L.nett()
    def f(t, k): n.pose(t, (0, 3.5, .1), 180, hl=(-.5, -.1, 1.0), hr=(.5, -.1, 1.0)); fahrt(raus(t, -.1, 1.3), ((0, -9, 3.2), (0, 6, 1.6), 24), ((0, -1.2, 1.5), (0, 6, 1.9), 24))
    return f
@shot(W(5), W(6))
def traum2():
    traum(); n = L.nett(); R = [ball(mat('#fff6c0', emit=5), None, sc=.03, seg=8) for _ in range(26)]
    def f(t, k):
        q = ez(t, .05, .6); n.pose(t, (0, .3, .1), lerp(200, 360, q), kopf=(14 * (1 - q), -3, 5), smile=1, lid=.15, hl=(-.55, -.2, lerp(.6, 1.15, q)), hr=(.55, -.2, lerp(.6, 1.15, q)))
        for i, o in enumerate(R): a = i * 2.4; r = .7 + .04 * i; o.location = (r * cos(a + t * .6), .3 + .3 * sin(i), .5 + (i * .37 + t * .5) % 1.9); o.scale = (.035 * abs(sin(t * 6 + i)) + .005,) * 3
        fahrt(k, ((.3, -3.4, 1.2), (0, .3, 1.1), 26), ((0, -3.0, 1.25), (0, .3, 1.15), 26))
    return f
@shot(W(6), W(7))
def traum3():
    traum(); n = L.nett()
    def f(t, k): n.pose(t, (0, .2, .1), 0, kopf=(16 * sin(t * 3.4), 0, 0), smile=.7, lid=.12, blick=(-.4 * sin(t * 3.4), 0), hl=(-.36, -.5, .86), hr=(.36, -.5, .86), hl_a='zeig', hr_a='zeig', braue=(.6, 0)); fahrt(k, ((-.25, -2.1, 1.45), (0, .2, 1.35), 26), ((.15, -1.8, 1.4), (0, .2, 1.36), 26))
    return f
def stern(par, loc, s_=.1): 
    g = leer(par, loc); [ball(mat('#ffffff', emit=9), g, (0, 0, 0), sc, seg=12) for sc in ((s_, .006, .012), (.012, .006, s_))]; return g
@shot(W(7), W(8))
def traum4():
    traum(); n = L.nett(); s_ = stern(n.kk, (.1, -.5, -.15)); P_ = [(x * .2, n.vorn(x * .2, -.215 + .09 * x * x), -.215 + .09 * x * x) for x in (-1, -.5, 0, .5, 1)]; G_ = [rohr(mat('#5b1f1a', .4), [(x, y + .018, z) for x, y, z in P_], .058, n.kk, radien=[.5, .95, 1.1, .95, .5]), rohr(mat('#fffdf6', .15, coat=.6), [(x * .96, y - .008, z) for x, y, z in P_], .043, n.kk, radien=[.4, .95, 1.1, .95, .4])]
    def f(t, k): q = clamp(sin((t - .25) * 4.5)); n.pose(t, (0, .2, .1), 0, kopf=(0, -2, 6), smile=1.3, auf=0, lid=.0, blinz=False, braue=(1, .2)); n.mund.hide_render = True; s_.scale = (max(.001, 1.5 * q),) * 3; s_.rotation_euler = (0, t * 2, 0); fahrt(ez(t, -.2, .9), ((0, -1.7, 1.3), (0, .2, 1.35), 26, -4), ((0, -1.15, 1.25), (0, .2, 1.28), 26, 3))
    return f
@shot(W(8), W(9))
def aufschreck():
    bett(False); h = L.doom(True)
    def f(t, k): q = raus(t, -.12, .2); h.pose(t, (0, -.1, .55), lerp(0, 0, q), kipp=(-90 * (1 - q), 0), huefte=-.1, sitz=True, fl=(-.14, -.7, .0), fr=(.14, -.7, .0), lid=-.05, blinz=False, auf=max(.55, sp(t) * 1.3), smile=-.9, mb=1.2, braue=(0, -1.5), kopf=(6 * sin(t * 24) * math.exp(-t * 2), -4, 0), hl=(-.46, -.34, 1.0), hr=(.46, -.34, 1.0), hl_a='faust', hr_a='faust', quetsch=.1 * math.exp(-t * 6) * sin(t * 25)); fahrt(raus(t, 0, .5), ((0, -3.4, 2.1), (0, 0, 1.6), 25), ((0, -2.1, 1.9), (0, 0, 1.72), 25))
    return f
@shot(W(9), W(10))
def wachbleiben():
    burg(); thron(0, 1.2); h = L.doom(); m = L.becher(h.kw, (.52, -.36, .56), sc=1.15); [L.becher(None, (-1.05 + .24 * (i % 2), .35 - .05 * i, .41), (0, 0, i), 1.1) for i in range(3)]
    def f(t, k):
        q = (t * 1.1) % 1; lid = lerp(-.02, .85, ez(q, .2, .8)) if q < .85 else lerp(.85, -.02, (q - .85) / .15); sitzt(h, t, 0, 1.2, lid=lid, blinz=False, hr=(.5, -.34, .84), hr_a='faust', smile=-.3, kopf=(0, 12 * ez(q, .2, .8) * (q < .85), 0), braue=(.6, .2)); fahrt(k, ((-.6, -3.2, 1.3), (0, 1, 1.45), 25), ((-.2, -2.3, 1.45), (0, 1, 1.5), 25))
    return f
@shot(W(10), W(11))
def wochen():
    burg(); thron(0, 1.2); h = L.doom(); R = random.Random(3)
    for i in range(120):
        a = R.uniform(0, 2 * pi); r = R.uniform(1.0, 3.0); x, y = r * cos(a) * 1.0, .9 + r * sin(a) * .8; hh = max(0, 1.5 - r * .45) * R.uniform(.2, 1)
        if abs(x) < .6 and y < 1: continue
        if abs(x) < .9 and y > 1: continue
        L.becher(None, (x, y, .13 + hh), (R.uniform(-.3, .3) if hh < .1 else R.uniform(-1.5, 1.5), R.uniform(-.3, .3), R.uniform(0, 6)), 1.2, False)
    quads(mat('#e9e2d0', .8), [((-2.9 + .12 * i + .35 * (i // 5), 6.75 - .1, 2.1 - .5 * j), (.02, 0, 0), (0, 0, .17)) for j in range(0)]) if 0 else None
    def f(t, k): sitzt(h, t, 0, 1.2, lid=.25, blinz=False, smile=-.4, kopf=(3 * sin(t * 30), 3, 0), braue=(.3, .8), hl=(-.5, -.34, .8), hr=(.5, -.34, .8), hl_a='faust', hr_a='faust'); auge(h, 0, .2 + .4 * (sin(t * 21) > .3)); fahrt(raus(t, -.1, 1.2), ((0, -1.1, 1.6), (0, 1, 1.55), 25), ((0, -4.9, 2.4), (0, 1, 1.15), 25))
    return f
@shot(W(11), W(12))
def himmelsloch():
    burgaussen(); g, d = loch((0, 60, 41), 6.5)
    def f(t, k): d.rotation_euler = (0, 0, -t * 2.2); g.scale = (6.5 * raus(t, -.3, .8),) * 3; fahrt(ez(t, -.3, 1.4), ((0, 0, 1.0), (0, 24, 9.5), 23), ((0, 1.5, 1.4), (0, 24, 13.5), 22))
    return f
@shot(W(12), W(13))
def himmelweg():
    burgaussen(); g, d = loch((0, 52, 35), 7); R = random.Random(6); O = [(rbox(mat(c, .8, emit=.25), (1, .7, .6), None, r=.08) if i % 3 else ball(mat('#8a7fc0', .9), None, sc=.8, seg=16), R.uniform(0, 6.3), R.uniform(0, 1), R.uniform(.3, 1)) for i, c in enumerate(('#56618a', '#2c7045', '#ffd24a') * 16)]
    def f(t, k):
        d.rotation_euler = (0, 0, -t * 3)
        for i, (o, a, p, s_) in enumerate(O): q = (p + t * .75) % 1; r = 15 * (1 - q) ** 1.1 + .4; w = a + q * 5; o.location = (r * cos(w) * 1.0, lerp(25, 51, q), lerp(9, 34, q) + r * .5 * sin(w)); u = 1.7 * s_ * (1 - q * .7) * clamp(q * 8); o.scale = (u,) * 3 if i % 3 else (u, u * .7, u * .6); o.rotation_euler = (t * 3 + a, t * 2, a)
        fahrt(ez(t, -.2, 1.2), ((1, -1, 1.2), (0, 30, 14), 21, 0), ((-1, 1, 2.0), (0, 30, 17), 21, 9))
    return f
def kissen(par, loc, rot=(0, 0, 0), sc=1.): return ob(verschmelz([((0, 0, 0), (.3, .2, .09), (0, 0, 0)), ((-.2, .1, 0), (.12, .12, .06), (0, 0, 0)), ((.2, .1, 0), (.12, .12, .06), (0, 0, 0)), ((-.2, -.1, 0), (.12, .12, .06), (0, 0, 0)), ((.2, -.1, 0), (.12, .12, .06), (0, 0, 0))], .02, 5), mat('#fff6ea', .85), par, loc, rot, sc)
@shot(W(13), W(14))
def robo1():
    burg(); r = L.roboter(); kissen(r.w, (0, -.58, .72), (rad(30), 0, 0), 1.2); h = L.doom(); mug(h)
    def f(t, k): r.pose(t, (-.72, .2 - .12 * (1 - raus(t, 0, .6)), 0), 32, hl=(-.3, -.5, .7), hr=(.3, -.5, .7), blick=(.5, 0), smile=.1, kopf=(0, 0, 5)); h.pose(t, (.62, .1, .03), -28, smile=-.3, blick=(-.4, -.1), **tasse(), **muede(t)); fahrt(k, ((-.3, -4.0, 1.3), (0, .2, 1.1), 26), ((.1, -3.6, 1.3), (0, .2, 1.12), 26))
    return f
@shot(W(14), W(15))
def robo2():
    burg(); r = L.roboter(); kissen(r.w, (0, -.6, .8), (rad(48), 0, 0), 1.25)
    def f(t, k): r.pose(t, (0, .2, 0), 4, hl=(-.36, -.5, .78), hr=(.36, -.5, .78), auf=sp(t), smile=.3, kopf=(5 * sin(t * 5), -2, 8 * sin(t * 3.2)), braue=(.6, .8), lid=.05); r.ex['lampe'].scale = (.06 + .03 * abs(sin(t * 9)),) * 3; fahrt(k, ((-.25, -2.5, 1.45), (0, .2, 1.28), 26), ((.1, -2.05, 1.4), (0, .2, 1.3), 26))
    return f
@shot(W(15), W(16))
def stolz1():
    burg(); h = L.doom()
    def f(t, k): h.pose(t, (0, .2, .03), lerp(75, 14, ez(t, .0, .5)), kopf=(8, -10, 0), lid=.45, smile=-.5, braue=(0, -1)); h.ex['umhang'].rotation_euler = (0, 0, rad(-28 * math.exp(-t * 4) * cos(t * 11))); fahrt(k, ((.1, -3.0, .9), (0, .2, 1.2), 26), ((0, -2.6, .9), (0, .2, 1.22), 26))
    return f
@shot(W(16), W(17))
def stolz2():
    burg(); h = L.doom(); bl = ball(mat('#bfe6ff', .05, alpha=.35, coat=1.), h.kk, (.06, -.55, -.1), .01); E = WO_ende(16)
    def f(t, k):
        n = ez(t, E - .1, E + .25); h.pose(t, (0, .2, .03), 0, kopf=(0, lerp(-9, 21, n), 7 * n), auf=sp(t) * 1.1 * (1 - n), smile=-.5 + .6 * n, lid=lerp(.3, 1, n), blinz=False, braue=(0, -1.2 * (1 - n)), hr=(lerp(.4, .36, n), lerp(-.3, -.15, n), lerp(1.25 + .05 * sin(t * 14), .5, n)), hr_a='faust', hl=(-.38, -.08, .6), hl_a='faust'); s_ = (.03 + .1 * clamp(sin((t - E - .1) * 4))) * n; bl.scale = (max(.0005, s_),) * 3; bl.location = (.05, -.47 - s_ * .8, -.1); fahrt(k, ((0, -2.5, 1.3), (0, .2, 1.3), 26), ((0, -2.0, 1.32), (0, .2, 1.28), 26))
    return f
def WO_ende(m):  # Ende des letzten Worts der Gruppe m, relativ zum Schnitt
    return max(b for w, a, b in WO if Z[m] <= a < Z[m + 1]) - Z[m]
@shot(W(17), W(18))
def boom():
    himmel('#050820', '#2a1644', .8); sterne(500, minz=-.9); g, d = loch((0, 26, 3), 4.2); h = L.doom(); m = L.becher(None, (0, 0, 0), sc=1.3); licht('AREA', (-2, -4, 2), 520, '#ffdcb8', 2, (0, 2, 0)); licht('POINT', (0, 12, 2), 4000, '#ff9a4a', 1); R = random.Random(2); S_ = [(rohr(mat('#fff0c0', emit=5), [(0, 0, 0), (0, .9, 0)], .025), R.uniform(0, 6.3), R.uniform(1.2, 4), R.random()) for _ in range(40)]
    def f(t, k):
        q = clamp(t / .88) ** 2.3; d.rotation_euler = (0, 0, -t * 5); h.pose(t, (.5 * sin(t * 4) * (1 - q), lerp(1.5, 21, q), lerp(-.3, 2.6, q)), 20 * t, kipp=(lerp(20, 190, q), lerp(0, 250, q)), auf=1.2, lid=-.05, blinz=False, braue=(1.2, .6), hl=(-.55, -.1, 1.2), hr=(.55, -.1, 1.2), fl=(-.25, -.1, .05), fr=(.25, .1, .0)); m.location = (.9 - .8 * q, lerp(1.6, 19, q), lerp(1.2, 2.8, q)); m.rotation_euler = (t * 8, t * 5, 0)
        for o, a, r, p in S_: u = (p + t * 2.2) % 1; o.location = (r * cos(a) * (1 - u * .8), lerp(-2, 24, u), r * sin(a) * (1 - u * .8) + 2.6 * u)
        kam((.03 * sin(t * 50), -3.6, .7 + .03 * sin(t * 43)), (0, 12, lerp(1.0, 2.2, q)), 24, 20 * t)
    return f
def wiese():
    himmel('#3f8fe8', '#cdeaff', 1.0, '#ffffff'); boden(fleck('#5fb552', '#86d06a', 1.4, .9, .5, 5), 40, 40); R = random.Random(5); hm = [mat(c, .8) for c in ('#4fae50', '#74c85c', '#8ed872')]
    gm = mesh('gras', lambda b: [b.faces.new([b.verts.new(p) for p in ((x - .02, y, 0), (x + .02, y, 0), (x + dx, y + dy, .17))]) for x, y, dx, dy in [(R.uniform(-.25, .25), R.uniform(-.25, .25), R.uniform(-.07, .07), R.uniform(-.07, .07)) for _ in range(40)]]); [ob(gm, hm[i % 3], None, (R.uniform(-3.5, 3.5), R.uniform(-3, 4.5), 0), (0, 0, i)) for i in range(330)]
    for i in range(46):
        x, y = R.uniform(-2.6, 2.6), R.uniform(-2.2, 3.4)
        if abs(x) < .72 and -1 < y < 1.5: continue
        c = ('#ffffff', '#ffb0d0', '#ffe27a', '#c0a0ff')[i % 4]; [ball(mat(c, .7), None, (x + .07 * cos(j * 1.26), y + .07 * sin(j * 1.26), .16), (.05, .05, .02), seg=10) for j in range(5)]; ball(mat('#ffb52a', .6), None, (x, y, .18), .035, seg=10)
    licht('SUN', (-4, -4, 8), 3.4, '#fff0d4', 3, (0, 0, 0))
@shot(W(18), W(19))
def aufwachen():
    wiese(); h = L.doom(); f_ = leer(h.kk, (0, -.53, -.02)); fl = [ball(mat('#ffb52a', .5), leer(f_), (x * .09, 0, .03), (.085, .012, .07), (0, x * .5, 0), seg=16) for x in (-1, 1)]; ball(mat('#2a1a14', .5), f_, sc=(.014, .05, .014), seg=10)
    def f(t, k):
        q = ez(t, .2, .42); h.pose(t, (0, -.42, .3), kipp=(-90, 0), lid=lerp(1, .0, q), blinz=False, hl=(-.5, -.0, .8), hr=(.5, -.0, .8), fl=(-.2, 0, 0), fr=(.2, 0, 0), smile=-.2, blick=(.3 * sin(t * 6) * (t > .45), -.3 * q), braue=(q, 0)); [setattr(o.parent, 'rotation_euler', (0, 0, x * (.5 + .5 * sin(t * 26)))) for x, o in zip((-1, 1), fl)]; f_.location = (0, -.53, -.02 + .0); fahrt(ez(t, -.1, .9), ((.3, -.5, 4.2), (0, .55, .3), 25, 12), ((.05, .1, 2.6), (0, .78, .4), 25, 0))
    return f
@shot(W(19), W(20))
def falsche():
    all_(); p = ball(fleck('#2a78e0', '#58c060', 1.5, .5, .25, 6, lo=.47, hi=.53), None, (0, 0, 0), 5, seg=96); ball(mat('#8ad0ff', emit=.5, alpha=.12), None, (0, 0, 0), 5.2, seg=64); t_ = text('EARTH 2', 2.3, mat('#ffe14a', emit=6), None, (0, -5.9, .1), font=F2, ex=.12)
    wg = leer(); [[ball(mat('#ffffff', .9), wg, (5.15 * cos(a + .1 * j) * cos(z), 5.15 * sin(a + .1 * j) * cos(z), 5.15 * sin(z)), (.45, .45, .2), seg=14) for j in range(4)] for a, z in [(i * 1.3, .7 * sin(i * 2.1)) for i in range(12)]]
    def f(t, k): p.rotation_euler = (.2, .1, t * .3); wg.rotation_euler = (0, 0, t * .4); t_.scale = (max(.001, feder(t, .15, .5)),) * 3; q = raus(t, -.15, 1.2); kam((0, lerp(-10, -25, q), lerp(1, 2, q)), (0, 0, 0), 25, lerp(12, 0, q))
    return f
@shot(W(20), W(21))
def blau():
    stadt(); h = L.doom()
    def f(t, k): h.pose(t, (0, -.6, .03), 180 - 24, kopf=(0, -20 * ez(t, 0, .6), 0), hl=(-.34, -.3, .6), hr=(.34, -.3, .6)); fahrt(ez(t, -.1, 1.1), ((.5, -4.0, .5), (0, 3, 1.6), 23), ((.2, -3.6, .6), (0, 8, 5.0), 23))
    return f
@shot(W(21), W(22))
def froh():
    stadt(); a = [L.buerger(i) for i in (1, 0, 2)]
    def f(t, k):
        for i, (x, p) in enumerate(zip(a, ((-.95, .2), (0, 0), (.95, .2)))): x.pose(t + i * .4, (*p, .03), -p[0] * 12, smile=1, auf=(.7, .9, .6)[i] * abs(sin(t * 5 + i)), lid=.12, kopf=(0, -3, 7 * sin(t * 5 + i)), hl=(-.45, -.2, 1.2) if i else None, hr=(.45, -.2, 1.2 + .05 * sin(t * 12)) if i != 2 else None, huefte=.05 * abs(sin(t * 7 + i)))
        fahrt(k, ((-.3, -2.5, 1.2), (0, 0, 1.15), 26), ((.3, -2.2, 1.2), (0, 0, 1.18), 26))
    return f
def volk(nx=26, ny=17, y0=1.2, gang=.9):
    rn = random.Random(3); N_ = buergernetze(True); P = [((i - nx / 2 + .5) * .98 + (gang if i >= nx / 2 else -gang) + rn.uniform(-.12, .12), y0 + j * 1.0 + rn.uniform(-.12, .12)) for j in range(ny) for i in range(nx)]; return menge(N_, P, zu=(0, -3)), P
@shot(W(22), W(23))
def winken():
    stadt(); M, P = volk(); h = L.doom()
    def f(t, k):
        for i, o in enumerate(M): o.location.z = .03 + .12 * abs(sin(t * 7 + i * 1.7)); o.rotation_euler[1] = .12 * sin(t * 8 + i)
        h.pose(t, (0, -1.3, .03), 180, kopf=(14 * sin(t * 3), 0, 0), hl=(-.34, -.1, .55), hr=(.34, -.1, .55)); fahrt(ez(t, -.2, 1.7), ((0, -3.9, 1.3), (0, 3, 1.5), 24), ((0, -6.2, 4.0), (0, 6, 1.6), 24))
    return f
@shot(W(23), W(24))
def seltsam():
    stadt(); h = L.doom(); N_ = buergernetze(True); M = menge(N_, [(x * 1.0, 2.4 + y) for x in range(-5, 6) for y in range(3)], zu=(0, -3))
    def f(t, k): h.pose(t, (0, 0, .03), 0, blick=(.7 * sin(t * 5), 0), lid=.42, blinz=False, smile=-.35, braue=(.2, -.3), kopf=(0, 0, 0), hr=(.42, -.3, lerp(.6, 1.05, ez(t, .15, .6))), hr_r=90, hl=(-.36, -.1, .55)); auge(h, 1, .15); [setattr(o.location, 'z', .03 + .1 * abs(sin(t * 7 + i * 1.7))) for i, o in enumerate(M)]; fahrt(k, ((0, -2.5, 1.3), (0, 0, 1.28), 26), ((0, -2.1, 1.3), (0, 0, 1.3), 26))
    return f
def portal():
    stadt(False); w = mat('#fff6e8', .6); g = mat('#f2b21c', .25, metal=.8)
    for x in (-1, 1): rbox(w, (4, .8, 6), None, (x * 3.3, 2.5, 3), r=.08); zyl(w, .32, 3.9, None, (x * 1.75, 1.8, 1.95)); torus(g, .34, .06, None, (x * 1.75, 1.8, .2)); torus(g, .34, .06, None, (x * 1.75, 1.8, 3.8))
    rbox(w, (2.7, .74, 2.6), None, (0, 2.5, 4.9), r=.03); rbox(g, (4.4, .5, .18), None, (0, 1.8, 3.98), r=.04); ball(mat('#ff6a8a', .4, coat=.5), None, (-.16, 2.0, 4.72), .25, seg=24); ball(mat('#ff6a8a', .4, coat=.5), None, (.16, 2.0, 4.72), .25, seg=24); ob(verschmelz([((0, 0, 0), (.2, .12, .2), (0, 0, 0)), ((0, 0, -.2), (.1, .1, .14), (0, 0, 0))], .02, 4), mat('#ff6a8a', .4, coat=.5), None, (0, 2.0, 4.53), sc=(1.6, 1.2, 1.2)); rbox(mat('#fff0c8', emit=1.3), (2.8, .1, 3.7), None, (0, 3.4, 1.85), r=0)
    T_ = []
    for x in (-1, 1): p = leer(None, (x * 1.38, 2.35, 0)); rbox(mat('#63b48a', .45, coat=.3), (1.37, .12, 3.6), p, (-x * .69, 0, 1.8), r=.04); [rbox(mat('#4c9a72', .5), (.9, .04, 1.4), p, (-x * .69, -.07, z), r=.02) for z in (.95, 2.6)]; ball(g, p, (-x * 1.22, -.13, 1.7), .07, seg=16); T_.append(p)
    rbox(mat('#ff8a9a', .85), (2.2, 9, .05), None, (0, -2.2, .04), r=.01); return T_
@shot(W(24), W(25))
def tuer():
    T_ = portal(); n = L.nett(); h = L.doom(); licht('AREA', (0, 2.9, 3.2), 160, '#fff0c0', 2, (0, -2, 1))
    def f(t, k): q = ez(t, .1, .9); [setattr(p, 'rotation_euler', (0, 0, x * 1.75 * q)) for x, p in zip((1, -1), T_)]; n.pose(t, (0, 2.85, .05), 0, hl=(-.5, -.1, 1.05), hr=(.5, -.1, 1.05), smile=1); h.pose(t, (-.65, -1.7, .06), 165, kopf=(0, -6, 0)); fahrt(ez(t, -.2, 1.4), ((.5, -5.2, 1.1), (0, 2, 2.0), 23), ((.25, -4.3, 1.2), (0, 2, 1.8), 23))
    return f
@shot(W(25), W(25, .9))
def er1():
    T_ = portal(); [setattr(p, 'rotation_euler', (0, 0, x * 1.75)) for x, p in zip((1, -1), T_)]; n = L.nett()
    def f(t, k): n.pose(t, (0, 1.3 - t * .7, .06), 0, kopf=(0, -2, 5 * sin(t * 4)), smile=1.1, auf=.5, lid=.1, hl=(-.6, -.2, 1.0 + .05 * sin(t * 9)), hr=(.6, -.2, 1.0 + .05 * cos(t * 9)), braue=(.7, 0), **n.gang(t * 9)); fahrt(k, ((0, -2.4, 1.2), (0, 1.2, 1.2), 26), ((0, -2.2, 1.3), (0, .8, 1.3), 26))
    return f
@shot(W(25, .9), W(26))
def er2():
    stadt(); h = L.doom()
    def f(t, k): q = raus(t, .05, .3); h.pose(t, (0, 0, .03), 0, lid=lerp(.5, -.06, q), blinz=False, smile=-.5, auf=.5 * q, braue=(1.3 * q, .4), quetsch=-.06 * math.exp(-max(0, t - .1) * 6)); fahrt(ez(t, 0, .7), ((0, -2.4, 1.3), (0, 0, 1.28), 26), ((0, -1.35, 1.3), (0, 0, 1.33), 25))
    return f
def kanne(par, loc, rot=(0, 0, 0), sc=1.):
    g = leer(par, loc, rot, sc); m = mat('#ff9a8a', .25, coat=.6); ball(m, g, sc=(.17, .17, .14)); ball(m, g, (0, 0, .13), (.08, .08, .035), seg=20); ball(mat('#f2b21c', .25, metal=.8), g, (0, 0, .18), .025, seg=12); rohr(m, [(.14, 0, -.02), (.25, 0, .03), (.3, 0, .14)], .03, g, radien=[1.3, 1, .7]); torus(m, .08, .02, g, (-.19, 0, .01), (rad(90), 0, 0)); return g
@shot(W(26), W(27))
def tee1():
    zimmer(); h = L.doom(); n = L.nett(); kanne(n.kw, (.4, -.48, .4), (0, 0, rad(-60)), .9)
    def f(t, k): h.pose(t, (-.78, .2, .03), 30, lid=.5, smile=-.4, blick=(.5, .0), kopf=(4, 0, 0)); n.pose(t, (.72, .1, .03), -24, smile=1, lid=.12, blick=(-.4, 0), hr=(.42, -.42, .8), hr_a='faust', hl=(-.3, -.4, .7), kopf=(0, 0, 5)); fahrt(k, ((.1, -3.9, 1.35), (0, .2, 1.15), 26), ((0, -3.6, 1.35), (0, .2, 1.18), 26))
    return f
@shot(W(27), W(28))
def tee2():
    zimmer(); n = L.nett(); b = L.becher(n.kw, (0, -.6, .45), sc=1.25, schrift=False); text('D', .1, mat('#ff6a8a', .4), b, (0, -.105, 0), font=F2, ex=.003); da = [ball(mat('#ffffff', .9, alpha=.25), b, sc=.05, seg=12) for _ in range(4)]
    def f(t, k):
        n.pose(t, (0, .2, .03), 0, auf=sp(t), smile=1.2, lid=.08, braue=(1, 0), kopf=(0, -2, 9), hl=(-.16, -.5, .78), hr=(.16, -.5, .78), hl_a='faust', hr_a='faust')
        for i, o in enumerate(da): q = (t * .9 + i / 4) % 1; o.location = (-.19 + .03 * sin(q * 6 + i), .05, .12 + .2 * q); o.scale = (.01 + .03 * sin(q * pi),) * 3
        fahrt(k, ((.1, -2.3, 1.4), (0, .2, 1.25), 26), ((0, -1.9, 1.4), (0, .2, 1.28), 26))
    return f
@shot(W(28), W(29))
def allesgut():
    stadt(); menge(buergernetze(True), [(x * 1.1 + .4 * (y % 2), y * 1.1 - 2) for x in range(-5, 6) for y in range(7) if abs(x) > 1 or y > 5], zu=(0, -20)); [torus(mat(c, .7, emit=.45), 17 - i * .75, .4, None, (0, 42, 2), (rad(90), 0, 0)) for i, c in enumerate(('#ff6a6a', '#ffb04a', '#ffe45a', '#6ada8a', '#5ab0ff', '#b08aff'))]; bl = [(ball(mat(c, .25, coat=.5), None, sc=(.32, .32, .4), seg=20), x, y, v) for c, x, y, v in zip(('#ff6a6a', '#ffd24a', '#5ad0ff', '#7ae07a', '#c08aff') * 4, [(-1) ** i * (1 + i % 7) for i in range(20)], [2 + i % 9 for i in range(20)], [1.2 + .2 * (i % 5) for i in range(20)])]
    def f(t, k):
        for i, (o, x, y, v) in enumerate(bl): o.location = (x + .2 * sin(t * 2 + i), y, (i * 1.3) % 9 + t * v)
        fahrt(ez(t, -.3, 2.2), ((0, -3.5, 1.4), (0, 10, 3.0), 23), ((0, -9.5, 7.0), (0, 14, 3.6), 23))
    return f
@shot(W(29), W(30))
def keinkrieg():
    stadt(); g = mat('#7f9a5a', .55, coat=.15); d = mat('#3a4038', .6); p = leer(None, (0, 1.3, .03), (0, 0, rad(-18)))
    for x in (-.95, .95): rbox(d, (.5, 3.0, .7), p, (x, 0, .38), r=.3, seg=6); [zyl(mat('#9aa88a', .5), .22, .54, p, (x, y, .36), (0, rad(90), 0)) for y in (-1, -.35, .35, 1)]
    rbox(g, (1.7, 2.9, .6), p, (0, 0, .85), r=.12); ball(g, p, (0, .1, 1.2), (.8, .85, .5)); zyl(g, .13, 1.7, p, (0, -1.2, 1.4), (rad(80), 0, 0)); R = random.Random(1); B_ = [ball(mat(c, .7), p, sc=.01, seg=14) for c in ('#ff6a8a', '#ffffff', '#ffd24a', '#c08aff') * 5]; O = [(.34 * cos(i * 2.4) * math.sqrt(i / 20), -2.2 - R.uniform(0, .2), 1.56 + .34 * sin(i * 2.4) * math.sqrt(i / 20)) for i in range(20)]; a = L.buerger(2); b = L.buerger(1); ball(mat('#ff6a8a', .5), p, (-.1, -1.46, .95), .1, seg=14); ball(mat('#ff6a8a', .5), p, (.05, -1.46, .95), .1, seg=14)
    def f(t, k):
        for i, (o, l) in enumerate(zip(B_, O)): o.location = l; o.scale = (.13 * feder(t, .1 + .015 * i, .4) + .001,) * 3
        a.pose(t, (-1.62, .5, .03), 20, smile=1, auf=.6, hl=(-.5, -.1, 1.2), hr=(.5, -.1, 1.2), huefte=.05 * abs(sin(t * 8))); b.pose(t + .5, (1.5, .4, .03), -20, smile=1, hr=(.5, -.1, 1.25), huefte=.05 * abs(sin(t * 8 + 1))); fahrt(k, ((-.5, -5.4, 1.2), (0, .6, 1.25), 25), ((.2, -4.7, 1.3), (0, .6, 1.3), 25))
    return f
@shot(W(30), W(31))
def satt():
    stadt(); rbox(mat('#fffaf0', .7), (3.4, 1.3, .1), None, (0, .4, .82), r=.03); rbox(karo('#ff8a8a', '#fff6ea', 3.5, .8), (3.5, 1.4, .05), None, (0, .4, .88), r=.02); rbox(mat('#b9793f', .6), (3.0, .9, .8), None, (0, .5, .4), r=.05); R = random.Random(4)
    for i in range(3): L.pizza(None, (.05 * sin(i * 2), .5, .96 + .07 * i), (rad(R.uniform(-3, 3)), rad(R.uniform(-3, 3)), i), 1.6)
    L.pizza(None, (0, .25, 1.35), (rad(62), 0, 0), 1.35)
    for i, (x, y) in enumerate(((-1.2, .2), (-.95, .6), (1.2, .2), (.95, .65), (1.45, .55), (-1.45, .6))): ball(mat(('#e8342c', '#ffb52a', '#7ac04a')[i % 3], .3, coat=.5), None, (x, y, 1.05), .15, seg=24)
    a = L.buerger(3); b = L.buerger(0); c = L.buerger(4)
    def f(t, k):
        for i, (x, p) in enumerate(((a, (-1.0, 1.4)), (b, (.05, 1.5)), (c, (1.05, 1.4)))): x.pose(t + i, (*p, .25 + .42 * (i == 1)), -p[0] * 10, smile=1, auf=.15 + .6 * abs(sin(t * 9 + i * 2)), lid=.2, hl=(-.35, -.5, .95 + .05 * sin(t * 8 + i)), hr=(.35, -.5, .95), hl_a='faust', hr_a='faust', kopf=(0, 3, 6 * sin(t * 4 + i)))
        fahrt(k, ((-.3, -3.9, 1.7), (0, 1, 1.35), 26), ((.2, -3.4, 1.75), (0, 1, 1.4), 26))
    return f
@shot(W(31), W(32))
def schulter():
    zimmer(); h = L.doom(); n = L.nett(); mug(h)
    def f(t, k): h.pose(t, (-.5, .1, .03), 8, lid=.42, smile=-.5, blick=(.7, 0), **{**tasse(), 'kopf': (4, 2, 0)}); n.pose(t, (.52, .2, .03), -14, smile=1, lid=.1, blick=(-.5, 0), kopf=(-12, 0, -6), hl=(-.62, -.16, lerp(.7, .86, raus(t, 0, .4)))); fahrt(k, ((0, -3.3, 1.35), (0, .2, 1.2), 26), ((0, -3.0, 1.35), (0, .2, 1.22), 26))
    return f
@shot(W(32), W(33))
def dukannst():
    zimmer(); n = L.nett()
    def f(t, k): n.pose(t, (0, .2, .03), 0, auf=sp(t) * 1.1, smile=1.1, lid=.1, braue=(.8, 0), kopf=(5 * sin(t * 5), -3, 7 * sin(t * 3)), hl=(-.44, -.45, .98 + .04 * sin(t * 10)), hr=(.44, -.45, .98 + .04 * sin(t * 10)), hl_a='daumen', hr_a='daumen'); fahrt(k, ((-.2, -2.5, 1.35), (0, .2, 1.25), 26), ((.1, -2.0, 1.4), (0, .2, 1.28), 26))
    return f
@shot(W(33), W(34))
def reedfoto():
    zimmer(); n = L.nett(); g = L.foto(n.kw, (.0, -.62, .36), (rad(-6), 0, 0), .62)
    def f(t, k): q = raus(t, -.05, .35); g.location = (0, -.62, lerp(-.1, .3, q)); n.pose(t, (0, .2, .03), 0, auf=sp(t), smile=1, lid=.1, kopf=(0, -4, 6), braue=(.6, 0), hl=(-.34, -.62, lerp(.3, .66, q)), hr=(.34, -.62, lerp(.3, .66, q)), hl_a='faust', hr_a='faust'); fahrt(k, ((.2, -2.9, 1.3), (0, .2, 1.05), 26), ((0, -2.3, 1.25), (0, .2, 1.08), 26))
    return f
def fotopov(a, b, wackel=.006):
    zimmer(); g = pov(); L.foto(g, (0, -.0, -1.28), (rad(-87), 0, 0), .86)
    def f(t, k): kam((0, -2.6, 1.7), (0, 3, 1.1), 28); q = ez(t, 0, .7); g.location = V(a).lerp(V(b), q) + V((wackel * sin(t * 39), wackel * sin(t * 47), 0))
    return f
@shot(W(34), W(35))
def reed_(): return fotopov((0, -.05, .0), (0, -.03, .1))
@shot(W(35), W(36))
def richards_(): return fotopov((-.1, -.02, .35), (-.14, -.02, .5), .012)
@shot(W(36), W(37))
def dart():
    burg(False); g = leer(None, (0, 6.45, 1.75)); [zyl(mat(c, .7), r, .1 + .02 * i, g, rot=(rad(90), 0, 0), b=.01, seg=56) for i, (r, c) in enumerate(((1.25, '#2a2622'), (1.14, '#f6e7c4'), (1.0, '#2a2622'), (.86, '#f6e7c4')))]; r = L.reed(beine=False); r.w.parent = g; r.w.scale = (1.1, .14, 1.1); r.pose(.5, (0, -.1, -1.45), 0, smile=.9, lid=.1, blinz=False); rs = r
    zeig(r.kw, False); zeig(r.k, True); [setattr(x, 'hide_render', True) for x in (r.mo, r.zu, r.za, r.lip)]; [[setattr(o, 'hide_render', True) for o in (u,)] for p, o, u in r.aug]
    D_ = []
    for i in range(9): d = leer(None); zyl(mat('#c9ccd6', .2, metal=.9), .012, .3, d, (0, 0, 0), (rad(90), 0, 0)); zyl(mat('#f2b21c', .3), .03, .16, d, (0, -.2, 0), (rad(90), 0, 0)); [rbox(mat('#ff5a3a', .6), (.16 if q else .012, .16, .012 if q else .16), d, (0, -.36, 0), r=.004) for q in (0, 1)]; D_.append(d)
    O = [(-.5, .6), (.62, .35), (.02, -.03), (-.75, -.2), (.3, .8), (.0, .36), (-.22, -.28), (.26, -.3), (-.3, .18)]; licht('AREA', (0, 2, 3.4), 260, '#ffdcb8', 2, (0, 6.4, 1.8))
    def f(t, k):
        for i, (d, (x, z)) in enumerate(zip(D_, O)): q = clamp((t - (.0 if i < 5 else .12 + .22 * (i - 5)) + (1 if i < 5 else 0)) / .09); d.location = V((x * 3, 2.5, z + 1.6)).lerp(V((x, 6.05, 1.75 + z)), q); d.hide_render = q <= 0; zeig(d, q > 0); d.rotation_euler = (rad(4 * sin(t * 60) * math.exp(-max(0, t - .12 * i) * 5)), 0, x)
        fahrt(k, ((.5, 2.1, 1.7), (0, 6.4, 1.78), 26), ((.1, 2.9, 1.75), (0, 6.4, 1.8), 26))
    return f
@shot(W(37), W(38))
def zucken():
    zimmer(); h = L.doom()
    def f(t, k): h.pose(t, (0, 0, .03), 0, lid=.34, blinz=False, smile=-.6, braue=(0, -.8), kopf=(0, 0, 0), blick=(0, 0), puls=0); z_ = (sin(t * 34) > .1) * (t > .2); auge(h, 1, .34 + .34 * z_); h.br[1].location.z += .02 * z_; fahrt(ez(t, -.2, 1.3), ((0, -1.55, 1.33), (0, 0, 1.33), 26), ((.06, -1.02, 1.34), (.05, 0, 1.345), 26, 3))
    return f
@shot(W(38), W(39))
def zeigt():
    zimmer(); h = L.doom(); n = L.nett()
    def f(t, k): h.pose(t, (-.62, .25, .03), 12, lid=.42, smile=-.6, blick=(.5, 0), hl=(-.36, -.1, .55), hr=(.34, -.14, .52)); q = raus(t, .5, .9); w = sin(max(0, t - .9) * 7) * .12; n.pose(t, (.72, .0, .03), -38, smile=.5, lid=.12, blick=(-.5, lerp(0, -.6, q)), kopf=(-8, 6 * q, 6), hl=(lerp(-.34, -.42, q), lerp(-.1, -.6, q), lerp(.55, .72 + w, q)), hl_a='zeig', hr=(.3, -.3, .9), hr_a='faust'); fahrt(k, ((-.2, -3.9, 1.3), (0, .2, 1.1), 26), ((0, -3.3, 1.3), (0, .2, 1.12), 26))
    return f
@shot(W(39), W(40))
def mustern():
    zimmer(); h = L.doom()
    def f(t, k): h.pose(t, (0, .1, .03), 0, lid=.3, smile=-.4, blick=(0, lerp(-.2, -1, ez(t, .1, .5))), kopf=(0, 14 * ez(t, .1, .5), 0), hl=(-.5, -.25, .62), hr=(.5, -.25, .62)); q = ez(t, 0, .7); kam((0, -2.7, lerp(.45, 1.0, q)), (0, .1, lerp(.3, 1.1, q)), 26)
    return f
@shot(W(40), W(40, .95))
def laecherlich1():
    zimmer(); n = L.nett()
    def f(t, k): n.pose(t, (0, .2, .03), 0, auf=sp(t), smile=.6, lid=.18, braue=(.9, .9), kopf=(6 * sin(t * 5), 0, 10), blick=(.2, -.1), hr=(.24, -.5, 1.0), hr_a='zeig', hl=(-.5, -.3, .9)); fahrt(k, ((.1, -2.1, 1.35), (0, .2, 1.28), 26), ((0, -1.8, 1.38), (0, .2, 1.3), 26))
    return f
@shot(W(40, .95), W(41))
def laecherlich2():
    zimmer(); h = L.doom()
    def f(t, k): q = ez(t, .3, .55); h.pose(t, (0, .1, .03), 0, kopf=(0, lerp(18, 0, q), 0), blick=(0, lerp(-1, 0, q)), lid=lerp(.3, .05, q), blinz=False, smile=-.9, braue=(.1, -1.5 * q), hl=(-.5, -.2, .6), hr=(.5, -.2, .6), hl_a='faust', hr_a='faust'); fahrt(ez(t, .1, .8), ((0, -2.8, 1.2), (0, .1, 1.05), 26), ((0, -1.7, 1.3), (0, .1, 1.28), 26))
    return f
@shot(W(41), W(42))
def stille():
    zimmer(); h = L.doom(); n = L.nett(); kanne(n.kw, (.44, -.42, .4), (0, 0, rad(-60)), .85); fl = leer(None); fw = [ball(mat('#2b2f3f', .5), fl, (x * .03, 0, .01), (.03, .012, .015), (0, 0, x * .5), seg=8) for x in (-1, 1)]; ball(mat('#17181f', .4), fl, sc=(.018, .03, .018), seg=8)
    def f(t, k): h.pose(0, (-.72, .2, .03), 24, lid=.18, blinz=False, smile=-.9, braue=(0, -1.5), blick=(.5, 0), hl=(-.4, -.1, .6), hr=(.4, -.1, .6), hl_a='faust', hr_a='faust', puls=0); n.pose(0, (.72, .2, .03), -24, smile=1, lid=.08, blinz=False, blick=(-.5 + .5 * ez(t, .6, .75), 0), hr=(.44, -.38, .8), hr_a='faust', puls=0); fl.location = (-1.1 + 1.9 * t + .1 * sin(t * 9), -.6, 1.5 + .15 * sin(t * 13)); fahrt(k, ((0, -3.9, 1.3), (0, .2, 1.15), 26), ((0, -3.75, 1.3), (0, .2, 1.15), 26))
    return f
@shot(W(42), W(42, .42))
def zap1():
    zimmer(); h = L.doom(); gl = [ball(mat(c, emit=e, name='zap'), None, (0, 0, -9), s_, seg=24) for c, e, s_ in (('#2fff80', 3.2, .2), ('#eafff0', 9, .1))]; st = [rohr(mat('#3dff8a', emit=3.5), [(0, 0, 0)] * 6, .022) for _ in range(5)]; lp = licht('POINT', (0, -1, 1.1), 0, '#4dff90', .2)
    def f(t, k):
        q = raus(t, -.05, .1); h.pose(t, (0, .2, .03), -6, lid=.25, blinz=False, smile=-.9, auf=.3, braue=(0, -1.5), hr=(.1, lerp(-.3, -.62, q), .92), hr_r=90, hl=(-.5, -.1, .6), hl_a='faust', neig=(4, 0)); R = random.Random(int(t * 30)); c = V((.1, -.52, 1.02)); [(setattr(o, 'location', c), setattr(o, 'scale', (s_ * (1 + .5 * R.random()) * clamp(t / .06),) * 3)) for o, s_ in zip(gl, (.17, .1))]; lp.data.energy = 110 * clamp(t / .06)
        for i, o in enumerate(st): z = V((R.uniform(-.7, .9), -1.5, R.uniform(.5, 1.9))); setz(o, [c.lerp(z, j / 5) + V((R.uniform(-.1, .1), 0, R.uniform(-.1, .1))) * (0 < j) for j in range(6)]); o.hide_render = t < .05
        fahrt(k, ((.1, -2.6, 1.2), (.05, .2, 1.2), 26, 0), ((.1, -2.2, 1.2), (.05, .2, 1.2), 26, 5))
    return f
@shot(W(42, .42), W(43))
def zap2():
    zimmer(); k_ = mat('#2b2622', .95); b = mat('#8a5a3a', .4); [ob(verschmelz(SCHUH, .012, 4), b, None, (x * .2, .1, .05), (0, 0, rad(x * 8)), 1.9) for x in (-1, 1)]; zyl(k_, .7, .012, None, (0, .1, .045), b=.004); t_ = L.becher(None, (.55, -.1, .14), (rad(0), rad(88), .5), 1.2, False); R = random.Random(1); ra = [(ball(mat('#d9dde4', .95, alpha=.5), None, sc=.1, seg=14), R.uniform(-.2, .2), R.random()) for _ in range(12)]
    def f(t, k):
        for o, x, p in ra: q = (p + t * .7) % 1; o.location = (x + .15 * sin(q * 5 + p * 9), .1, .2 + 1.3 * q); o.scale = (.05 + .16 * q * (1 - q) * 3,) * 3
        fahrt(k, ((0, -2.5, 1.25), (0, .1, .5), 26), ((0, -2.0, 1.05), (0, .1, .42), 26))
    return f
def regalblick():
    zimmer(); g, k_ = L.maschine(None, (2.65, 2.98, 1.8), sc=.95); gl = ball(mat('#ffffff', .03, trans=.9, alpha=.25), None, (2.65, 2.98, 1.95), (.36, .34, .36)); licht('SPOT', (2.5, .5, 3.6), 140, '#fff0c8', .1, (2.65, 3, 1.95), kegel=24); return g, k_, gl
@shot(W(43), W(44))
def regal():
    regalblick(); h = L.doom()
    def f(t, k): h.pose(t, (1.35, 1.4, .03), 180 + 20, kopf=(28 * ez(t, 0, .4), -6, 0)); fahrt(ez(t, -.1, .8), ((1.6, -2.6, 1.6), (1.9, 3, 1.6), 25), ((2.3, -1.5, 1.75), (2.45, 3, 1.85), 25))
    return f
@shot(W(44), W(45))
def maschin():
    regalblick()
    def f(t, k): fahrt(ez(t, -.2, 1.3), ((2.2, .9, 2.25), (2.6, 3, 1.98), 26), ((2.6, 1.55, 2.1), (2.65, 3, 1.97), 26))
    return f
@shot(W(45), W(46))
def loescht():
    zimmer(False); rbox(mat('#a8683a', .5, coat=.2), (4, .8, .1), None, (0, -.55, .95), r=.02); rbox(mat('#8a5230', .6), (3.8, .6, .92), None, (0, -.5, .45), r=.02); [rbox(mat('#a8683a', .5), (1.0, .05, .7), None, (x, -.81, .46), r=.03) for x in (-1.2, 0, 1.2)]; g, k_ = L.maschine(None, (0, -.6, 1.0), sc=.72); h = L.doom()
    def f(t, k): q = raus(t, .15, .6); h.pose(t, (0, lerp(.35, .1, q), lerp(-.65, .22, q)), 0, lid=lerp(.5, -.02, ez(t, .5, .8)), blinz=False, smile=.7 * ez(t, .8, 1.1), blick=(0, -.75), kopf=(0, 9, 0), braue=(1 * ez(t, .5, .8), -.3), hl=(-.5, -.45, .9), hr=(.5, -.45, .9)); fahrt(k, ((.1, -3.0, 1.75), (0, 0, 1.4), 26), ((0, -2.4, 1.75), (0, 0, 1.42), 26))
    return f
@shot(W(46), W(47))
def nimmt():
    zimmer(); h = L.doom(True); g, k_ = L.maschine(h.kw, (0, -.56, .2), sc=.72)
    def f(t, k): h.pose(t, (0, .1, .03), 0, lid=.6, smile=.3, hl=(-.25, -.56, .62), hr=(.25, -.56, .62), kopf=(0, 3, 4)); m = h.ex['muetze']; q = feder(t, .05, .4); m.location.z = .03 + .5 * (1 - min(1, raus(t, .0, .25))); m.scale = (1, 1, .75 + .25 * q); fahrt(k, ((0, -3.0, 1.4), (0, .1, 1.2), 26), ((0, -2.6, 1.4), (0, .1, 1.22), 26))
    return f
@shot(W(47), W(48))
def gutenacht():
    zimmer(); h = L.doom(True); g, k_ = L.maschine(h.kw, (-.05, -.6, .14), sc=.78)
    def f(t, k): h.pose(t, (0, .1, .03), 0, auf=max(sp(t), 0) * 1.2, smile=.5, lid=.66, kopf=(0, -4, 8), hl=(-.3, -.58, .58), hl_a='faust', hr=(.08, -.66, lerp(1.15, .86, ez(t, .3, .9))), hr_a='zeig', braue=(.5, 0)); fahrt(k, ((.1, -2.4, 1.45), (0, .1, 1.2), 26), ((0, -2.0, 1.45), (0, .1, 1.18), 26))
    return f
@shot(W(48), W(49))
def klick_():
    zimmer(); g, k_ = L.maschine(None, (0, 0, 1)); fi = ob(hand('zeig'), mat(L.STAHL, .34, metal=.55, coat=.25), None, (0, 0, 2), (0, 0, 0), 3.0); a = rohr(mat(L.GRUEN, .6), [(0, 0, 0)] * 2, .24); rbox(mat('#a8683a', .5, coat=.2), (4, .9, 1.0), None, (0, .1, .5), r=.03); wl = torus(mat('#ff8a7a', emit=6), 1, .03, None, (0, 0, 1.3)); lp = licht('POINT', (0, -.6, 1.7), 0, '#ff5040', .2)
    def f(t, k):
        d = clamp((t - .06) / .06); k_.location.z = .29 - .06 * d; z = V((.02, .05, 1.35 + .6 - .06 * d + .15 * (1 - clamp(t / .1)))); r = V((.18, .2, .9)).normalized(); fi.location = z; fi.rotation_mode = 'QUATERNION'; fi.rotation_quaternion = (-r).to_track_quat('Z', 'Y').__neg__() if 0 else (r * 1).to_track_quat('Z', 'Y'); setz(a, [z + r * .04, z + r * 2.2]); q = clamp((t - .12) / .4); wl.scale = (max(.001, .15 + 2.2 * q),) * 3; wl.hide_render = not 0 < q < 1; lp.data.energy = 60 * d * math.exp(-max(0, t - .1) * 3); w = .02 * math.exp(-max(0, t - .1) * 6) * (t > .1); kam((.25 + w * sin(t * 90), -2.1 + .25 * k, 1.9 + w * sin(t * 77)), (.03, 0, 1.42), 27)
    return f
@shot(W(49), W(50))
def keineleute():
    stadt(); M, P = volk(20, 14, 0, .5); R = random.Random(8); T0 = [.12 + .62 * R.random() for _ in M]; pf = [(ball(mat('#ffffff', .9, emit=.4), None, (0, 0, -20), .1, seg=10), i) for i in range(0, len(M), 2)]; S0 = [o.scale.x for o in M]
    def f(t, k):
        for o, a, s_ in zip(M, T0, S0): q = clamp((t - a) / .1); o.scale = (s_ * (1 + .25 * sin(q * pi)) * (1 - q ** 2) + .0001,) * 3; o.hide_render = q >= 1; o.location.z = .03 + .1 * abs(sin(t * 7 + a * 30))
        for b, i in pf: u = clamp((t - T0[i] - .03) / .25); b.location = (P[i][0], P[i][1], .9); b.scale = (.45 * sin(u * pi) + .0001,) * 3; b.hide_render = not 0 < u < 1
        fahrt(ez(t, -.3, 1.3), ((0, -4.5, 2.4), (0, 4, 1.2), 24), ((0, -5.6, 3.0), (0, 5, 1.4), 24))
    return f
@shot(W(50), W(51))
def keineplaneten():
    st, P, so, R = verschwinden(n=22)
    def f(t, k): puffen(P, R, t, .1, .65); so.hide_render = t > .85; fahrt(ez(t, -.3, 1.3), ((-2, 2, 0), (0, 30, 0), 24, -6), ((1, -1, 0), (0, 30, 0), 24, 5))
    return f
@shot(W(51), W(52))
def keinesterne():
    himmel('#020413', '#05071c', .5); SG = [sterne(150, seed=i, minz=-.95, gr=.13) for i in range(6)]; h = L.doom(True); td = L.teddy(h.kw, (.3, -.3, .1), (0, 0, .3), .8); licht('AREA', (-2.5, -4, 3), 480, '#dfe4ff', 2, (0, .5, 1)); licht('AREA', (3, 2, 2), 320, '#7a8cff', 2, (0, .5, 1))
    def f(t, k):
        for i, s_ in enumerate(SG): s_.hide_render = t > .2 + .12 * i
        h.pose(t, (0, .5, .1 + .05 * sin(t * 2)), 12, kipp=(8, 10 + 6 * t), lid=.8 + .1 * sin(t * 2), blinz=False, smile=.8, hl=(-.46, -.1, .6), hr=(.36, -.42, .68), hr_a='faust', fl=(-.14, -.1, .02), fr=(.16, .08, 0)); fahrt(ez(t, -.2, 1.4), ((0, -3.0, 1.2), (0, .5, 1.05), 26), ((0, -5.2, 1.2), (0, .5, 1.05), 26))
    return f
@shot(W(52), W(53))
def heim():
    burg(); r = L.roboter(); h = L.doom(True); rbox(mat('#c9ccd6', .2, metal=.9), (.6, .4, .03), r.w, (0, -.62, .74), r=.012); L.becher(r.w, (0, -.62, .87), sc=1.1); g, k_ = L.maschine(h.w, (-.44, -.26, .42), sc=.6)
    def f(t, k): r.pose(t, (-.75, .7, .0), 24, hl=(-.25, -.5, .68), hr=(.25, -.5, .68), blick=(.5, 0), smile=.5, kopf=(8, 0, 5)); h.pose(t, (.7 - .1 * t, -.9 + .55 * t, .03), 205 if 0 else 20, smile=.3, hl=(-.44, -.3, .5), hl_a='faust', **{**muede(t), 'lid': .68}, **h.gang(t * 7)); fahrt(k, ((.2, -4.6, 1.4), (0, .2, 1.15), 26), ((0, -4.0, 1.35), (0, .2, 1.18), 26))
    return f
@shot(W(53), W(54))
def reise():
    burg(); r = L.roboter(); rbox(mat('#c9ccd6', .2, metal=.9), (.6, .4, .03), r.w, (0, -.62, .7), r=.012); L.becher(r.w, (0, -.62, .83), sc=1.1)
    def f(t, k): r.pose(t, (0, .2, 0), 0, hl=(-.25, -.5, .66), hr=(.25, -.5, .66), auf=sp(t), smile=.8, kopf=(5 * sin(t * 4), -3, 9 * sin(t * 3)), braue=(.9, 0), lid=.04); r.ex['lampe'].scale = (.06 + .03 * abs(sin(t * 9)),) * 3; fahrt(k, ((.2, -2.4, 1.4), (0, .2, 1.28), 26), ((0, -2.0, 1.4), (0, .2, 1.3), 26))
    return f
@shot(W(54), W(55))
def doomgoes():
    burg(); h = L.doom(True)
    def f(t, k): h.pose(t, (0, .2, .03), 0, lid=.5, blinz=False, smile=-.1, blick=(0, 0), kopf=(0, 0, 3), puls=.5); auge(h, 1, lerp(.5, .95, ez(t, .2, .35)) if t < .4 else lerp(.95, .5, ez(t, .4, .55))); fahrt(k, ((0, -2.1, 1.35), (0, .2, 1.33), 26), ((0, -1.9, 1.35), (0, .2, 1.33), 26))
    return f
@shot(W(55), W(56))
def welche():
    burg(); h = L.doom(True); td = L.teddy(h.kw, (-.38, -.24, .02), (0, 0, -.3), .75)
    def f(t, k): q = raus(t, .05, .35); h.pose(t, (0, .2, .03), 0, auf=sp(t) * 1.1, smile=.3, lid=.4, braue=(1.1 * q, .3), kopf=(0, -2, 9 * q), hr=(lerp(.36, .6, q), lerp(-.1, -.28, q), lerp(.5, .98, q)), hr_r=90, hl=(-.42, -.4, .55), hl_a='faust', quetsch=.03 * q); fahrt(k, ((0, -2.7, 1.3), (0, .2, 1.18), 26), ((0, -2.4, 1.3), (0, .2, 1.2), 26))
    return f
@shot(W(56), W(57))
def jenenacht():
    burgaussen(); mond(-7, 60, 30, 4.5)
    def f(t, k): fahrt(ez(t, -.3, 1.5), ((0, -1, 1.3), (0, 24, 9.0), 23), ((0, 5, 2.6), (0, 24, 8.2), 23))
    return f
@shot(W(57), ENDE)
def schlaeft():
    bett(); h = L.doom(True); L.teddy(None, (.5, .25, 1.02), (rad(-80), 0, rad(-14)), .85); z = zz(0, ((-.45, .7, 1.6), (-.95, 1.2, 2.5)), '#ffffff'); r = L.roboter(); bl = ball(mat('#bfe6ff', .05, alpha=.35, coat=1.), h.kk, (.06, -.55, -.1), .01); D_ = ENDE - W(57)
    def f(t, k): liegt(h, t, 1, smile=1, kopf=(0, 0, 6), hr=(.42, -.4, .72)); s_ = .03 + .075 * (.5 + .5 * sin(t * 3)); bl.scale = (s_,) * 3; bl.location = (.05, -.46 - s_ * .8, -.1); z(t, (35, 0)); r.pose(t, (-1.75, .55, 0), 62, lid=.6 + .35 * ez(t, D_ - 1.1, D_ - .5), kopf=(0, 12, 8), smile=1, blinz=False, hl=(-.2, -.4, .7), hr=(.2, -.4, .7)); fahrt(ez(t, 0, D_ - .2), ((.1, -.55, 2.7), (.0, .72, .95), 26, -5), ((-.25, -3.4, 4.5), (-.25, .25, .85), 26, 3))
    return f
