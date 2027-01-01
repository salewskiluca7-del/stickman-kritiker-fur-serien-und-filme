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
marimba(.05, W(9) - .1, 132, -14, G3); spann(W(11), W(15), -17, 40, 150); drohn(W(15), W(17), -16, 40); marimba(W(17), W(22), 100, -16, G3); marimba(W(23), W(28) - .1, 126, -14, G3); drohn(W(28), W(32), -18, 42); marimba(W(32), W(34), 126, -15, G3); marimba(W(35), W(39), 144, -13, G3); drohn(W(39), W(44), -20, 40); spann(W(41), W(44), -20, 44, 120); drohn(W(44), W(47), -14, 36); marimba(W(47), W(49), 138, -14, G3); marimba(W(49), W(53), 96, -16, G2); marimba(W(53), EZ + 1.0, 138, -14, G3)
whoosh(.0, 1.0, -17); summen(.0, W(1), -27, 100); schritte(.1, W(1), -20, .45); schritte(W(1), W(2), -19, .35); whoosh(W(2) - .1, .6, -17); boom(W(2) + .05, -13, 1.2); [pop(W(2) + .38 + .2 * k, -21, 350, 900) for k in range(3)]; funkel(W(2) + .6, -19)
tap(W(3) + .1, -18); pop(W(4), -17, 300, 700); thud(W(4) + .8, -18); klirr(W(4) + .82, -25); pop(W(4) + 1.45, -18, 200, 500); klick(W(5) + .1, -17); piep(W(5) + .5, -21, 900); piep(W(6) + .5, -24, 1200); piep(W(6) + .65, -24, 1500)
maschine(W(7), W(9) - .1, -18); whoosh(W(7), .6, -17); pfeife(W(7) + .5, -24) if 0 else None; quietsch(W(8) + .15, W(8) + .5, -21); klick(W(8) + .9, -13)
schritte(W(9), W(11) - .1, -14, .39); klirr(W(9) + .4, -23); glocke(W(10) + .25, -18); funkel(W(10) + .3, -19); zisch(W(10) + .5, -20, .5)
piep(W(11) + .2, -20, 700); [(stempel(W(k), -9), piep(W(k) + .05, -15, 620 + 60 * (k - 12))) for k in (12, 13, 14)]; riser(W(13), 1.5, -14); zisch(W(14), -18, .8)
boom(W(15) + .02, -3, 2.4); thud(W(15) + .02, -4); knistern(W(15), 2.4, -11); zisch(W(15) + .05, -10, 2.0); maschine(W(15) + .1, W(17) - .5, -16); [klirr(W(16) + .1 * k, -24) for k in range(6)]; glocke(W(16) + .95, -16)
whoosh(W(17) - .05, .5, -19); funkel(W(17) + .2, -17); pop(W(17) + .35, -23, 300, 900); pop(W(18) + .05, -15, 400, 1100); whoosh(W(18), .8, -21); [pop(W(19) + .1 * k, -19, 400 + 70 * k, 900 + 70 * k) for k in range(8)]; funkel(W(19) + .5, -18); tropf(W(20) + .3, -19); [tap(W(20) + 1.3 + .12 * k, -24) for k in range(2)]
zisch(W(22) + .1, -13, .8); maschine(W(22) + .1, W(22) + .85, -19); thud(W(22) + .85, -11); whoosh(W(23), 1.0, -18); funkel(W(23) + .1, -20); glocke(W(24) + .05, -18); tropf(W(24) + .7, -18); whoosh(W(25) + .1, .9, -21); pop(W(25) + .55, -17, 700, 200)
klick(W(26) + .76, -8); glocke(W(26) + .8, -14); glocke(W(27) + .02, -7); glocke(W(27) + .36, -9); klirr(W(27) + .1, -19); pop(W(27) + .42, -9, 300, 1000)
[pop(W(28) + .03 * k, -24, 260 + 17 * (k * 7 % 23), 700 + 30 * (k * 5 % 19)) for k in range(38)]; menge(W(28) + .2, W(29) - .05, -24); tap(W(29) + .5, -22); tap(W(29) + .9, -22); herz(W(29) + .2, -17); whoosh(W(30), .9, -18); boom(W(31) + .02, -8, 1.8); sang(W(31) + .05, [48, 55, 60], -19, .2); grunz(W(31) + .3, -17)
tap(W(32) + .1, -19); pop(W(33), -16, 400, 900); klick(W(33) + .5, -18); klirr(W(33) + .75, -25); knistern(W(34) + .55, .5, -19); quiek(W(34) + .6, -23) if 0 else None; grunz(W(34) + 1.0, -18)
zap(W(35) + .05, -13); funkel(W(35) + .1, -12); [funkel(W(35) + .25 * k, -18) for k in range(5)]; menge(W(35) + .1, W(39) - .1, -21); sang(W(35) + .1, [60, 64, 67, 72], -23, .22); boom(W(36), -7, 2.0); thud(W(36) + .02, -7); klirr(W(36) + .1, -15); glocke(W(36) + .3, -16); funkel(W(37) + .1, -18); klick(W(38) + 1.18, -11)
grunz(W(39) + .2, -16); whoosh(W(39) + .1, .6, -18); whoosh(W(40), .5, -19); glocke(W(40) + .45, -14); funkel(W(40) + .47, -16); tap(W(41) + .2, -19); herz(W(41) + .4, -14); herz(W(41) + .9, -13); stempel(W(42), -10); stempel(W(43), -7); herz(W(43) + .45, -12)
boom(W(44) + .02, -6, 1.6); riser(W(44) + .1, .8, -13); whoosh(W(45) - .05, .8, -10); boom(W(45), -7, 1.4); menge(W(45), W(46), -15); whoosh(W(46) - .1, 1.0, -9); boom(W(46) + .05, -3, 2.2); klirr(W(46) + .1, -15)
grunz(W(47) + .1, -16); thud(W(48), -10); menge(W(48) + .1, W(49) - .05, -21); [pop(W(48) + .1 * k, -26, 400, 900) for k in range(10)]
[piep(W(49) + .2 + .13 * k, -26, 2600 + 300 * (k % 2)) for k in range(6)]; [klick(W(50) + .25 * k, -24) for k in range(7)]; [klick(W(51) + .11 * k, -21) for k in range(8)]; glocke(W(51) + .9, -17); whoosh(W(52) - .1, .6, -14); thud(W(52) + .45, -10); glocke(W(52) + .5, -12); funkel(W(52) + .55, -14); lacher(W(52) + .6, -22, 420, 3)
herz(W(53) + .1, -18); tap(W(53) + .5, -20); glocke(W(54) + .05, -14); menge(W(54) + .3, EZ + 1.0, -21); whoosh(W(54) + .3, 1.6, -18); funkel(W(54) + .6, -18); glocke(EZ + .35, -10); boom(EZ + .36, -10, .9)
'''
open('sfx.py','w').write((s[:i]+neu+s[j:]).replace('(mix * .8 +','(mix * .62 +'))
