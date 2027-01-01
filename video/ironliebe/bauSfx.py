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
marimba(.05, W(3) - .1, 120, -15, G3); drohn(W(3), W(7), -17, 40); spann(W(3), W(6), -19, 40, 150); drohn(W(7), W(8), -20, 48)
marimba(W(8), W(17) - .05, 124, -16, G3); drohn(W(17) + .6, W(19), -18, 38); marimba(W(20), W(25), 112, -17, G2); spann(W(25), W(27), -19, 44, 120)
marimba(W(28), W(38) - .05, 126, -16, G3); zart(W(38), W(39), -20, [(57, 60, 64, 69)]); spann(W(39), W(41), -17, 40, 150); drohn(W(41), W(42), -19, 36); zart(W(42), W(45), -19, [(57, 60, 64, 69), (53, 57, 60, 65), (48, 52, 55, 60), (55, 59, 62, 67)]); zart(W(45), W(49), -20, [(57, 60, 64, 69), (53, 57, 60, 65), (48, 52, 55, 60), (55, 59, 62, 67)]); marimba(W(49), W(51), 124, -16, G3); marimba(W(53), DUR - .15, 124, -15, G3)
# Effekte
def jets(a, b, db=-19): d = b - a; n = int(d * SR); add(lp(noise(d), 1400) * env(n, .06, .15) + .25 * tone(95, d) * env(n, .06, .15), a, db)
def herzchen(a, n=4, db=-23): [pop(a + .13 * k, db, 700 + 120 * k, 1500 + 160 * k) for k in range(n)]
def blech(t0, db=-20): klirr(t0, db); thud(t0, db + 2, 170)
[blech(.12 + .35 * k, -23) for k in range(2)]; herzchen(.1); quietsch(W(1) + .05, W(1) + .4, -23); herzchen(W(1) + .62, 5, -19); funkel(W(1) + .65, -18); whoosh(W(2) - .05, .7, -14); jets(W(2), W(3), -25); quiek(W(2) + .3, -20); quiek(W(2) + .95, -24)
regen(W(3), W(7), -25); donner(W(3) + .2, -10, 2.0); whoosh(W(4) + .1, .35, -15); knistern(W(4), .8, -19); [whoosh(W(4) + .85 + .2 * k, .25, -27) for k in range(3)]; zap(W(5) + .1, -6); tap(W(5) + .12, -5); boom(W(5) + .12, -12, 1.0); zap(W(6) + .08, -4); donner(W(6) + .08, -4, 2.2); knistern(W(6) + .05, .7, -9); zisch(W(6) + .8, -18, .6)
summen(W(7), W(7) + .5, -22, 110); piep(W(7) + .4, -18, 900); piep(W(7) + .52, -17, 1350); klick(W(7) + .45, -12); funkel(W(7) + .55, -18); [hammer(W(8) + .1 + .3 * k, -27) for k in range(3)]; pop(W(9) + .32, -15, 400, 1300); herzchen(W(9) + .4, 3)
blech(W(10) + .2, -23); funkel(W(10) + .5, -18); herzchen(W(10) + .7, 3, -28); tropf(W(11) + .2, -18); glocke(W(11) + .3, -21); zisch(W(11) + .3, -25, .7); [tap(W(12) + .3 * k, -19) for k in range(4)]; menge(W(12), W(13), -30); [blech(W(12) + .15 + .3 * k, -26) for k in range(4)]; quietsch(W(13) + .1, W(13) + .5, -20); herzchen(W(13) + .2, 5); ticken(W(14), W(15) - .05, -19, .3); quietsch(W(14) + .5, W(14) + .9, -27)
whoosh(W(15), .4, -20); glocke(W(16) + .1, -16); funkel(W(16) + .3, -17); herzchen(W(16) + .35, 4)
welle(W(17), W(25), -27); moewe(W(17) + .05, -30); schritte(W(17), W(17) + .9, -24, .39); boom(W(17) + 1.0, -14, 1.0); blech(W(17) + 1.3, -18); whoosh(W(18), .35, -14); blech(W(18) + .1, -13); quiek(W(18) + .35, -19); quiek(W(18) + .8, -20); whoosh(W(19) - .15, .35, -13); platsch(W(19) + .26, -4); platsch(W(19) + .34, -8); [tropf(W(20) + .15 + .22 * k, -20) for k in range(5)]; moewe(W(20) + .8, -23)
[tap(W(21) + .18 * k, -20) for k in range(3)]; pop(W(22) + .0, -18, 300, 900); [klirr(W(23) + .2 + .2 * k, -27) for k in range(2)]; funkel(W(24), -21)
schritte(W(25) + .1, W(25) + 1.7, -23, .5); klick(W(25) + 1.6, -20); quietsch(W(26) + .1, W(26) + .5, -15); boom(W(26) + .5, -9, 1.2); stempel(W(26) + .5, -13); klirr(W(27) + .05, -14); whoosh(W(27) + .2, .6, -11); jets(W(27) + .15, W(28), -14); boom(W(27) + .25, -9, 1.2); jets(W(28), W(28) + 1.6, -19); quiek(W(28) + .2, -19); whoosh(W(28) + .85, .9, -15); quiek(W(28) + .6, -22)
welle(W(29), W(39), -27); [piep(W(29) + .1 + .22 * k, -23, 420) for k in range(3)]; [tap(W(30) + .55 + .06 * k, -21) for k in range(9)]; pop(W(30) + .1, -20, 400, 800); whoosh(W(31), 1.1, -17); moewe(W(31) + .5, -22); [quietsch(W(32) + .1 + .4 * k, W(32) + .4 + .4 * k, -22) for k in range(3)]; stempel(W(32) + 1.25, -15); schnarch(W(33) + .2, .9, -20); moewe(W(33) + .8, -24)
gluck(W(34) + .1, W(34) + .7, -22); herzchen(W(34) + .4, 3); sang(W(35) + .05, [60, 64, 67, 72], -22, .25); herzchen(W(35) + .2, 6, -20); pop(W(36) + .2, -20, 300, 200); boom(W(37) + .02, -16, .6); klirr(W(38) + .28, -12); tropf(W(38) + .6, -16); tropf(W(38) + .85, -17)
[(amboss(W(39) + .2 + .5 * k, -13), whoosh(W(39) + .05 + .5 * k, .25, -16)) for k in range(2)]; herz(W(40) + .05, -7); herz(W(41) + .05, -12); thud(W(41) + .42, -6); thud(W(41) + .6, -14)
welle(W(42), W(49), -28); quietsch(W(42) + .45, W(42) + .95, -22); klick(W(42) + .45, -17); funkel(W(42) + .9, -18); herz(W(42) + 1.2, -15); whoosh(W(43), .5, -20); herz(W(43) + .25, -12); herz(W(44) + .15, -12); funkel(W(44) + 1.05, -16); glocke(W(44) + 1.1, -17); boom(W(44) + 1.08, -16, .9)
wuerg(W(45) + .15, -19); herz(W(45) + .35, -12); herz(W(45) + .75, -13); summen(W(46), W(46) + .8, -26, 70); [schritte(W(47) + .25 + .95 * k, W(47) + .35 + .95 * k, -16) for k in range(2)]; [riesel(W(47) + .35 + .95 * k, W(47) + .9 + .95 * k, -22) for k in range(2)]; thud(W(48) + .1, -14); glocke(W(48) + .15, -17); moewe(W(48) + 1.0, -25)
knistern(W(49), .95, -12); zisch(W(49) + .1, -23, .8); [hammer(W(49) + .2 + .35 * k, -23) for k in range(2)]; whoosh(W(49) + .95, .5, -18); funkel(W(49) + 1.2, -18); klick(W(50) + .28, -6); thud(W(50) + .29, -13); piep(W(50) + .35, -20, 500)
summen(W(51), W(52) + .1, -27, 90); pling(W(52) + .1, 1568, -11); pop(W(52) + .2, -16, 700, 1500); funkel(W(52) + .25, -17); blech(W(53) + .72, -12); quietsch(W(53) + .75, W(53) + 1.15, -18); herzchen(W(53) + 1.0, 7, -17); sang(W(53) + 1.25, [67, 72], -21, .4)
'''
open('sfx.py','w').write((s[:i]+neu+s[j:]).replace('(mix * .8 +','(mix * .62 +'))
