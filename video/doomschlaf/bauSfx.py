s=open('../laufrad/sfx.py').read().replace('[-1][2] + 1.6;','[-1][2] + 1.25;',1); i=s.index('marimba(0, K(2)'); j=s.index('# ---------------- Mischung')
a=open('../doom4/bauSfx.py').read(); neu=a[a.index("def st(i"):a.index("marimba(0, W(4)")]
neu+=r'''
def bruell(t0, d, db):  # tiefes Hai-/Monstergrollen
    n = int(d * SR); q = np.arange(n) / SR; add(lp(saw(62 + 9 * np.sin(2 * np.pi * 5 * q), d) + .8 * noise(d), 520) * (1 + .6 * tone(19, d)) * env(n, .12, d * .4), t0, db)
def ticken(a, b, db=-22, dt=.12):
    for k in range(int((b - a) / dt)): klick(a + k * dt, db)
EZ = DUR - 1.25
def schnarch(t0, d=.9, db=-20):
    n = int(d * SR); q = np.arange(n) / SR; add(bp(saw(58 + 8 * q, d) * (.5 + .5 * tone(27, d)) + .5 * noise(d), 90, 900) * env(n, .25, .3), t0, db)
# Musik
marimba(.05, W(3) - .1, 104, -15, G2)
marimba(W(4), W(8) - .05, 132, -16, G3); drohn(W(3), W(4), -20, 42); drohn(W(8), W(9), -16, 38); marimba(W(9), W(11), 96, -16, G2); spann(W(11), W(13), -17, 40, 150); drohn(W(11), W(13), -16, 36); marimba(W(13), W(15), 120, -16, G3); drohn(W(15), W(17), -18, 40)
marimba(W(18), W(25), 126, -15, G3); drohn(W(25), W(26), -17, 40); marimba(W(26), W(34) - .05, 126, -16, G3); drohn(W(34), W(38), -16, 36); marimba(W(38), W(40), 108, -17, G3); spann(W(40) + .9, W(42), -20, 44, 120); drohn(W(43), W(46), -18, 40); marimba(W(46), W(48) - .05, 92, -17, G2); marimba(W(52), W(54), 120, -16, G3); marimba(W(56), EZ + 1.1, 88, -15, G2)
# Effekte
schritte(.1, W(1) - .1, -18, .45); summen(.0, W(1), -27, 90); schnarch(W(1) - .15, .5, -21); klick(W(1) + .48, -8); thud(W(1) + .5, -12); piep(W(1) + .55, -21, 620); whoosh(W(2) - .05, .6, -16); [pop(W(2) + .2 + .05 * k, -20, 300 + 23 * (k * 7 % 18), 800 + 40 * (k * 5 % 18)) for k in range(17)]; boom(W(2) + .98, -9, 1.2)
[schnarch(W(3) + .05 + .6 * k, .5, -19) for k in range(1)]; glocke(W(3) + .2, -24); funkel(W(4), -18); whoosh(W(4), .9, -20); sang(W(4) + .05, [60, 64, 67, 72], -24, .25); whoosh(W(5), .5, -18); funkel(W(5) + .4, -16); pop(W(6) + .1, -18, 400, 900); pop(W(6) + .45, -18, 500, 1100); glocke(W(7) + .45, -14); funkel(W(7) + .4, -15)
boom(W(8) + .01, -8, 1.2); stempel(W(8), -12); quietsch(W(8) + .05, W(8) + .3, -22)
klirr(W(9) + .1, -22); tropf(W(9) + .6, -20); herz(W(9) + .9, -19); [klirr(W(10) + .09 * k, -24) for k in range(8)]; herz(W(10) + .2, -15); herz(W(10) + .65, -14)
boom(W(11) + .02, -9, 2.0); whoosh(W(11), 1.1, -17); knistern(W(11), 1.0, -22); whoosh(W(12) - .05, 1.1, -11); [whoosh(W(12) + .2 * k, .35, -18) for k in range(4)]; riser(W(12), 1.0, -18)
[piep(W(13) + .3 + .13 * k, -25, 900 + 300 * (k % 3)) for k in range(4)]; maschine(W(13), W(13) + .5, -25); [piep(W(14) + .5 * k, -27, 1300 + 200 * k) for k in range(3)]; whoosh(W(15), .5, -17); thud(W(15) + .45, -17); stempel(W(16) + .02, -19); schnarch(W(17) - .48, .42, -17); pop(W(17) - .15, -18, 300, 900)
boom(W(17) + .02, -3, 2.0); thud(W(17) + .02, -5); whoosh(W(17) + .05, .8, -8); riser(W(17), .7, -14); klirr(W(17) + .1, -18)
[pop(W(18) + .1 + .22 * k, -25, 1600, 2400) for k in range(3)]; funkel(W(18) + .3, -19); glocke(W(19) + .15, -15); boom(W(19) + .15, -15, 1.0); whoosh(W(19), .8, -20); [piep(W(20) + .1 + .15 * k, -29, 2600 + 300 * (k % 2)) for k in range(5)]; lacher(W(21) + .1, -23, 420, 3); menge(W(21) + .1, W(23), -25); menge(W(22), W(23) - .1, -21); [pop(W(23) + .25 * k, -24, 300, 500) for k in range(2)]; quietsch(W(23) + .2, W(23) + .6, -25)
quietsch(W(24) + .1, W(24) + .9, -22); thud(W(24) + .95, -16); funkel(W(24) + .5, -18); glocke(W(25) + .05, -18); boom(W(25) + .92, -9, 1.4); stempel(W(25) + .92, -12); klirr(W(26) + .3, -25); glocke(W(27) + .1, -16); tropf(W(27) + .35, -18)
menge(W(28), W(29) - .1, -24); [pop(W(28) + .3 * k, -25, 500, 1200) for k in range(5)]; funkel(W(28) + .3, -20); [pop(W(29) + .1 + .05 * k, -21, 400 + 40 * k, 1000 + 50 * k) for k in range(9)]; [tap(W(30) + .2 * k, -22) for k in range(4)]; pop(W(30) + .1, -20, 300, 700)
tap(W(31) + .2, -16); glocke(W(32) + .05, -21); whoosh(W(33), .35, -18); funkel(W(33) + .25, -20)
boom(W(34) + .02, -10, 1.3); klirr(W(34) + .3, -26); boom(W(35) + .02, -8, 1.5); whoosh(W(35), .4, -17); [stempel(W(36) + .12 + .22 * k, -15) for k in range(4)]; grunz(W(36) + .3, -19); [klick(W(37) + .2 + .18 * k, -18) for k in range(6)]; herz(W(37) + .3, -14); herz(W(37) + .9, -13)
whoosh(W(38) + .5, .4, -21); tap(W(38) + 1.0, -20); tap(W(38) + 1.3, -20); whoosh(W(39), .6, -22); herz(W(40) + 1.0, -15); herz(W(40) + 1.4, -13)
[piep(W(41) + .1 * k, -33, 210 + 12 * (k % 2)) for k in range(9)]; [klick(W(41) + .45 * k, -20) for k in range(3)]
zap(W(42) + .02, -5); knistern(W(42), .5, -9); boom(W(42) + .05, -6, 1.5); zisch(W(42) + .42, -14, .6); klirr(W(42) + .45, -20)
funkel(W(43) + .1, -20); whoosh(W(43), .7, -21); sang(W(44) + .05, [48, 55, 60], -21, .22); glocke(W(44) + .2, -17); quietsch(W(45) + .15, W(45) + .55, -24); pop(W(45) + .8, -17, 400, 1000)
pop(W(46) + .25, -15, 300, 800); tap(W(46) + .28, -18); schnarch(W(47) + .55, .4, -23); klick(W(48) + .08, -4); thud(W(48) + .09, -6); boom(W(48) + .1, -8, 1.3); riser(W(48) + .2, .8, -15)
[pop(W(49) + .12 + .018 * k, -21, 260 + 17 * (k * 7 % 23), 700 + 30 * (k * 5 % 19)) for k in range(36)]; [pop(W(50) + .1 + .03 * k, -18, 200 + 17 * (k * 7 % 23), 500 + 30 * (k * 5 % 19)) for k in range(22)]; boom(W(50) + .85, -10, 1.2); [piep(W(51) + .2 + .12 * k, -24, 1700 - 200 * k) for k in range(6)]; summen(W(51), W(52), -26, 60)
schritte(W(52) + .1, W(53) - .3, -18, .45); klirr(W(52) + .4, -25); [piep(W(53) + .1 + .4 * k, -27, 1300 + 200 * k) for k in range(3)]; klick(W(54) + .25, -19); klick(W(54) + .45, -19); pop(W(55) + .08, -17, 300, 700); tap(W(55) + .5, -20)
glocke(W(56) + .1, -16); glocke(W(56) + .7, -20); whoosh(W(56), 1.0, -22); schnarch(W(57) + .1, .8, -24); schnarch(EZ + .15, .9, -15); glocke(EZ + .5, -14); funkel(EZ + .5, -17)
'''
open('sfx.py','w').write((s[:i]+neu+s[j:]).replace('(mix * .8 +','(mix * .62 +'))
