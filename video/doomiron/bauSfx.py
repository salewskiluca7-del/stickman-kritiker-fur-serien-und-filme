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
marimba(.05, W(2) - .1, 104, -17, G2); marimba(W(2), W(7), 126, -15, G3); drohn(W(7), W(8), -21, 44); marimba(W(8), W(13), 96, -18, G2); marimba(W(13), W(20), 132, -14, G3); drohn(W(20), W(21), -23, 44); marimba(W(21), W(24), 132, -15, G2); drohn(W(24), W(26), -21, 48); marimba(W(26), W(28), 110, -18, G3); spann(W(28), W(31), -16, 40, 118); drohn(W(31), W(35), -20, 40); spann(W(35), EZ, -16, 34, 124)
whoosh(.02, .6, -13, 300, 3000, False); boom(.62, -8, 1.4); zisch(.7, -18, .8); klirr(.68, -16); zap(W(1) + .05, -18); thud(W(1) + .5, -12); klirr(W(1) + .52, -20); funkel(W(1) + .7, -19)
funkel(W(2) + .1, -16); glocke(W(2) + .15, -19); zap(W(3) + .1, -20); pop(W(3) + .1, -15, 300, 900); klirr(W(3) + .85, -16); funkel(W(3) + .9, -14); pop(W(4) + .1, -17, 400, 900); lacher(W(4) + .7, -22, 300, 4); quietsch(W(5) + .25, W(5) + .4, -21); quietsch(W(5) + .75, W(5) + .9, -21); klick(W(6) - .1, -17); glocke(W(6) + .3, -16); funkel(W(6) + .3, -18)
[piep(W(7) + .1 + .55 * k, -22) for k in range(4)]; schritte(W(8), W(9) - .3, -18, .32); zap(W(9) + .05, -16); summen(W(9), W(12), -26, 130); funkel(W(9) + .3, -19); pop(W(11) + .1, -17, 400, 900); alarm(W(12), W(13) - .1, -20)
[klirr(W(13) + .05 + .3125 * k, -17) for k in range(7)]; boom(W(14) + .02, -12, 1.0); whoosh(W(14) + .1, 1.0, -13, 300, 3000, False); thud(W(15) + .35, -9); klirr(W(15) + .37, -18); menge(W(15) + .4, W(16), -22)
summen(W(16), W(18), -23, 90); zap(W(16) + .1, -18); lacher(W(17) + .1, -20, 200, 5); boom(W(18) + .15, -9, .9); whoosh(W(18) + .15, .7, -13); klirr(W(18) + .2, -17); [klick(W(18) + .2 + .11 * k, -21) for k in range(9)]; glocke(W(18) + 1.28, -17); pop(W(19) + .1, -16, 300, 900); funkel(W(19) + .2, -20)
[quietsch(W(20) + .3 + .4 * k, W(20) + .4 + .4 * k, -24) for k in range(2)]; menge(W(21), W(22) - .1, -16); schritte(W(21), W(22), -14, .09); [thud(W(22) + .15 + .294 * k, -13) for k in range(4)]; schritte(W(23), W(24) - .1, -16, .13); whoosh(W(23) + .2, .9, -19); quietsch(W(24) + .3, W(24) + .45, -22); menge(W(25), W(26) - .1, -19)
schritte(W(26), W(26) + .7, -19, .25); glocke(W(26) + .7, -20); funkel(W(27) + .3, -18); quietsch(W(28) + .9, W(28) + 1.1, -19); riser(W(29) - .5, .6, -17); boom(W(29) + .15, -9, 1.5); zisch(W(29) + .2, -15, .9); bruell(W(30) + .1, .8, -16); lacher(W(30) + .2, -20, 160, 5)
summen(W(31), W(32), -24, 110); herz(W(31) + .4, -18); herz(W(31) + 1.0, -18); funkel(W(32) + .1, -16); glocke(W(32) + .1, -19); pop(W(33) + .05, -16, 900, 300); quietsch(W(33) + .3, W(33) + .45, -21); lacher(W(34) + .5, -21, 180, 5)
herz(W(35) + .3, -15); herz(W(35) + .9, -14); whoosh(W(36) + .2, .35, -16); klirr(W(36) + .55, -10); thud(W(36) + .55, -11); zap(W(36) + .65, -18); [tap(W(37) + .15 + .14 * k, -17) for k in range(4)]; riser(W(38) + .1, W(39) - W(38) - .15, -16); summen(W(38), W(39), -22, 80)
boom(EZ + .1, -5, 1.4); thud(EZ + .1, -6); klirr(EZ + .12, -14); whoosh(EZ + .12, .9, -11, 300, 3000, False); zisch(EZ + .15, -17, .8)
'''
open('sfx.py','w').write((s[:i]+neu+s[j:]).replace('(mix * .8 +','(mix * .62 +'))
