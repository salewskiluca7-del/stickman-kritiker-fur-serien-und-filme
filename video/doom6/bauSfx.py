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
spann(.05, W(3), -15, 34, 88); marimba(W(3), W(7), 126, -14, G3); spann(W(7), W(8), -15, 38, 132); spann(W(8), W(9), -17, 32, 70); marimba(W(9), W(11), 104, -14, G2); spann(W(11), W(14), -16, 34, 84); marimba(W(14), W(19) - .1, 92, -14, G3); spann(W(19), W(20), -16, 31, 66); marimba(W(20), W(22), 100, -14, G2); spann(W(22), W(23), -17, 32, 72); spann(W(23), W(27), -14, 38, 138); marimba(W(27), W(29), 88, -15, G2); spann(W(29), W(31), -16, 34, 92); marimba(W(31), W(32) + .3, 146, -14, G3); marimba(W(33), W(34), 108, -14, G3); spann(W(34), W(36) - .1, -19, 31, 58); marimba(W(37), W(38), 120, -13, G3); spann(W(38), W(41), -16, 35, 94); marimba(W(41), W(43), 118, -14, G2); spann(W(43), W(45), -14, 36, 116); drohn(W(45), EZ + .7, -18, 44)
whoosh(0, .5, -14); boom(.02, -8, 1.4); funkel(.05, -18); whoosh(W(1) - .15, .35, -16); pop(W(1) + .1, -13, 500, 1100); stich(W(1) + .12, -15); klirr(W(2), -20); pop(W(2) + .3, -18, 700, 300)
[thud(W(3) + .26 * k, -12) for k in range(6)]; whoosh(W(3), .5, -20); funkel(W(4), -16); glocke(W(4) + .02, -17); pop(W(4) + .3, -19, 500, 800)
[klick(W(5) + .16 * k, -19) for k in range(10)]; knistern(W(5) + .2, .6, -20); whoosh(W(6) - .1, .32, -14); boom(W(6) + .22, -6, 1.4); klirr(W(6) + .24, -16); pop(W(6) + .6, -16, 400, 1000); funkel(W(6) + .5, -18)
[(whoosh(W(7) + q - .05, .3, -14), klirr(W(7) + q, -14), thud(W(7) + q, -10), klirr(W(7) + q + .75, -21)) for q in (0, .45, .9)]
schritte(W(8), W(9) - .15, -17, .24); drohn(W(8), W(9), -19, 40); [(whoosh(W(9) - .1 + .16 * k, .25, -16), boom(W(9) + .16 * k, -11, 1.0)) for k in range(3)]; bruell(W(9) + .1, .6, -17); [pop(W(10) + .2 * k, -17, 180 + 40 * k, 320) for k in range(4)]; kasse(W(10) + .3, -16)
whoosh(W(11) - .1, .3, -16); pop(W(11), -14, 300, 700); herz(W(12), -13); herz(W(12) + .4, -14); funkel(W(13) - .1, -15); whoosh(W(13) - .15, .4, -17)
schritte(W(14), W(14) + 1.2, -18, .22); funkel(W(15), -19); [tropf(W(16) + .3 * k, -21) for k in range(3)]; herz(W(17), -18); herz(W(18), -13); herz(W(18) + .45, -14); funkel(W(18) + .05, -17)
drohn(W(19), W(20), -16, 36); funkel(W(19) + .1, -17); riser(W(20) - .75, .7, -11); zap(W(20) - .08, -11); boom(W(20) - .05, -5, 1.8); klirr(W(20), -17); funkel(W(20) + .2, -15); [herz(W(21) + .42 * k, -15) for k in range(2)]; whoosh(W(22) - .1, .4, -17); stich(W(22) + .38, -13); boom(W(22) + .38, -10, 1.3)
boom(W(23) + .2, -6, 1.4); klirr(W(23) + .22, -14); whoosh(W(23) + .05, .5, -14); klirr(W(23) + 1.35, -15); zap(W(24) + .15, -15); drohn(W(24) + .1, W(25), -18, 50); whoosh(W(24) + .75, .5, -13); thud(W(25) + .1, -9); bruell(W(25) + .4, .4, -20); knistern(W(25) + .4, .5, -18)
luke(W(26), -12); klirr(W(26) + .02, -15); [klirr(W(26) + .3 + .22 * k, -22) for k in range(4)]
whoosh(W(27) - .05, .45, -14); thud(W(27) + .4, -9); luke(W(27) + .6, -13); whoosh(W(28), 1.2, -16); funkel(W(28), -17); [whoosh(W(28) + .3 * k, .2, -21) for k in range(4)]; funkel(W(29) + .1, -18); stempel(W(30), -15)
[whoosh(W(31) + .11 * k, .1, -16) for k in range(10)]; riser(W(32) - .1, .4, -17); pop(W(32) + .32, -12, 380, 80); knistern(W(32) + .36, .6, -19)
[klick(W(33) + .1 * k, -19) for k in range(10)]; stempel(W(33) + .9, -16); quietsch(W(33) + 1.2, W(33) + 1.8, -19); tropf(W(34) + .4, -17); tropf(W(35) + .5, -18); tropf(W(35) + 1.3, -19); riser(W(37) - .6, .55, -15)
glocke(W(37) - .03, -13); boom(W(37), -7, 1.8); funkel(W(37), -13); luke(W(37) + .05, -14); whoosh(W(37) + .1, 1.0, -15); schritte(W(37) + .2, W(38), -20, .3)
whoosh(W(38) - .15, .35, -18); drohn(W(38), W(41), -22, 42); pop(W(39), -18, 400, 650); [zap(W(40) + .3 + .12 * k, -19) for k in range(3)]; bruell(W(41) + .02, .7, -19); [thud(W(41) + .19 * k, -15) for k in range(5)]; stempel(W(42), -14)
[(whoosh(W(43) + .25 + .18 * k, .3, -15), boom(W(43) + .4 + .18 * k, -9, 1.2)) for k in range(3)]; bruell(W(43) + .7, .7, -15); herz(W(44), -13); herz(W(44) + .4, -12)
[(whoosh(W(45) - .1 + .36 * k, .16, -13), thud(W(45) + .08 + .36 * k, -4), boom(W(45) + .08 + .36 * k, -7, 1.1)) for k in range(3)]; pop(EZ + .08, -13, 500, 1000); funkel(EZ + .1, -17); riser(EZ + .3, .42, -13); whoosh(EZ + .72, .4, -9); zap(EZ + .74, -13); boom(EZ + 1.0, -5, .6)
'''
open('sfx.py','w').write((s[:i]+neu+s[j:]).replace('(mix * .8 +','(mix * .62 +'))
