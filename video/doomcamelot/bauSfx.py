s=open('../laufrad/sfx.py').read().replace('[-1][2] + 1.6;','[-1][2] + 1.25;',1); i=s.index('marimba(0, K(2)'); j=s.index('# ---------------- Mischung')
a=open('../doom4/bauSfx.py').read(); neu=a[a.index("def st(i"):a.index("marimba(0, W(4)")]
neu+=r'''
def bruell(t0, d, db):  # tiefes Hai-/Monstergrollen
    n = int(d * SR); q = np.arange(n) / SR; add(lp(saw(62 + 9 * np.sin(2 * np.pi * 5 * q), d) + .8 * noise(d), 520) * (1 + .6 * tone(19, d)) * env(n, .12, d * .4), t0, db)
def ticken(a, b, db=-22, dt=.12):
    for k in range(int((b - a) / dt)): klick(a + k * dt, db)
EZ = DUR - 1.25
def stich(t0, db=-6): whoosh(t0 - .12, .3, db - 6); klirr(t0, db - 6); thud(t0, db); boom(t0, db - 5, 1.2)
def luke(t0, db=-13): stempel(t0, db); whoosh(t0, .4, db - 3); klirr(t0 + .3, db - 9)
marimba(.05, W(3) - .1, 118, -15, G2); marimba(W(3), W(9), 138, -14, G3); marimba(W(10) + .5, W(16), 104, -17, G2); drohn(W(16), W(18) + .4, -20, 44); marimba(W(18) + .4, W(19), 104, -20, G2); drohn(W(19), W(23), -20, 44); spann(W(23), W(29), -15, 36, 128); drohn(W(29), W(30), -22, 40); spann(W(30), W(32), -17, 38, 120); marimba(W(32), W(38), 100, -17, G2); marimba(W(39), W(43) - .1, 112, -17, G3)
whoosh(.05, .4, -18); [quietsch(.25 + .3 * k, .35 + .3 * k, -22) for k in range(3)]; menge(W(1), W(2) - .1, -22); klirr(W(1) + .4, -19); klirr(W(1) + .9, -20); stempel(W(2) + .05, -15)
[thud(W(3) + .1 + .2 * k, -14) for k in range(6)]; boom(W(4) + .4, -7, 1.6); klirr(W(4) + .42, -15); zisch(W(4) + .45, -18, .7); [thud(W(5) + .1 + .4545 * k, -9) for k in range(4)]; [klirr(W(5) + .12 + .4545 * k, -18) for k in range(4)]; whoosh(W(6) - .1, .5, -16); thud(W(6) + .4, -10); klirr(W(6) + .42, -18)
summen(W(7), W(8), -25, 90); klick(W(8) + .3, -12); zap(W(8) + .35, -14); riser(W(8) + .3, .7, -17); lacher(W(8) + .5, -21, 380, 4); whoosh(W(9) - .05, 1.2, -13); [tick(W(9) + .2 + .2 * k, -21) for k in range(6)]; lacher(W(9) + .6, -21, 380, 4)
thud(W(10) + .3, -9); thud(W(10) + .4, -10); klirr(W(10) + .32, -18); glocke(W(11) + .1, -19); funkel(W(11) + .7, -19); summen(W(12) + .2, W(14), -24, 120); funkel(W(12) + .3, -17); riser(W(12) + .2, 1.1, -20); quietsch(W(13) + .2, W(13) + .4, -20); lacher(W(14) + .1, -19, 260, 5); menge(W(14) + .1, W(15) - .1, -21); funkel(W(14) + .2, -18)
quietsch(W(15) + .4, W(15) + .55, -22); boom(W(17) + .02, -14, .9); whoosh(W(17) + .1, .5, -19); [tap(W(18) + .25 + .3 * k, -23) for k in range(3)]
schritte(W(19), W(20) - .2, -21, .39); tropf(W(19) + .3, -20); tropf(W(19) + 1.0, -21); funkel(W(20) + .1, -17); sang(W(20) + .3, [69, 72, 76], -24, .4); summen(W(21), W(22), -23, 80); boom(W(22), -13, 1.6); glocke(W(22) + .1, -18)
schritte(W(23), W(24), -13, .3); klirr(W(23) + .3, -18); [tek(W(24) + .1 + .11 * k, -19) for k in range(22)]; menge(W(24), W(26), -22); [klirr(W(26) + .1 + .26 * k, -17) for k in range(6)]; menge(W(26), W(27), -20); zap(W(27) + .1, -13); summen(W(27) + .1, W(28), -17, 140); zap(W(27) + .8, -15)
whoosh(W(28) + .05, .5, -16); thud(W(28) + .5, -11); quiek(W(28) + .8, -21); [tek(W(29) + .25 + .06 * k, -15) for k in range(18)]; klirr(W(29) + .7, -17); thud(W(29) + .9, -13)
zisch(W(30) + .1, -13, 1.2); bruell(W(30) + .1, .8, -17); thud(W(30) + .3, -13); thud(W(30) + .65, -13); zisch(W(31), -16, 1.0); pop(W(32) + .2, -18, 800, 300); tropf(W(33) + .6, -17); quietsch(W(33) + .5, W(33) + .65, -22)
thud(W(35) + .1, -15); pop(W(35) + .12, -19, 500, 200); [klirr(W(36) + .1 + .4 * k, -18) for k in range(4)]; zap(W(36) + .5, -20); zap(W(36) + 1.1, -20); pop(W(37) + .1, -14, 400, 900); pop(W(37) + .3, -15, 300, 700); lacher(W(37) + .5, -20, 300, 4)
riser(W(38) - .1, .9, -14); summen(W(38), W(39), -19, 110); funkel(W(38) + .3, -16); boom(W(39), -10, 1.3); zisch(W(39) + .05, -18, .7); lacher(W(39) + .4, -21, 500, 4); boom(W(40) + .05, -16, .7); herz(W(41) + .3, -19); schritte(W(42), W(43) - .1, -17, .39); pfeife(W(42) + .3, -24)
[quietsch(W(43) + .1 + .39 * k, W(43) + .2 + .39 * k, -20) for k in range(3)]; stempel(EZ + .0, -10); pop(EZ + .02, -13, 900, 200); lacher(EZ + .25, -14, 420, 6); lacher(EZ + .35, -17, 620, 6); menge(EZ + .2, EZ + 1.2, -20)
'''
open('sfx.py','w').write((s[:i]+neu+s[j:]).replace('(mix * .8 +','(mix * .62 +'))
