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
marimba(.05, W(4), 132, -14, G3); spann(W(4), W(7), -16, 35, 92); marimba(W(7), W(8), 104, -15, G2); spann(W(8), W(11), -15, 38, 128); marimba(W(11), W(13), 126, -14, G3); spann(W(13), W(16), -16, 33, 84); marimba(W(16), W(19), 104, -15, G2); spann(W(19), W(21), -16, 36, 104); marimba(W(21), W(23), 140, -14, G3); spann(W(23), W(24), -17, 35, 90); marimba(W(24), W(27), 116, -14, G2); marimba(W(27), W(30) + .8, 134, -13, G3); spann(W(30) + .8, W(33), -16, 34, 96); marimba(W(33), W(36), 124, -14, G3); spann(W(36), W(39) + .3, -14, 38, 144); marimba(W(40), W(46), 128, -14, G3); marimba(W(46), W(48), 104, -15, G2); marimba(W(48), W(51) - .2, 132, -14, G3); marimba(W(51) - .2, EZ + .6, 96, -15, G2)
[klick(.02 + .085 * k, -21) for k in range(int((W(2) - .2) / .085))]; whoosh(0, .4, -18); pop(W(2), -19, 700, 300); whoosh(W(3) - .05, .4, -19); klirr(W(3), -19); boom(W(3), -8, 1.4)
whoosh(W(4) - .15, .4, -19); drohn(W(4), W(5), -21, 48); ticken(W(4), W(5) - .2, -24, .2); whoosh(W(5) - .28, .3, -15); zap(W(5), -13); thud(W(5), -10); whoosh(W(6), .4, -17); pop(W(6) + .15, -14, 400, 1100)
whoosh(W(7) - .15, .35, -20); funkel(W(7), -21); knistern(W(7) + .3, .15, -21); whoosh(W(8) - .15, .3, -16); [klick(W(8) + .07 * k, -21) for k in range(int((W(10) - W(8)) / .07))]; boom(W(10), -12, 1.2)
glocke(W(11) + .02, -15); glocke(W(11) + .4, -18); [thud(W(11) + .45 * k, -18) for k in range(2)]; schritte(W(12), W(12) + .7, -18, .2); whoosh(W(12) + .75, .35, -16); thud(W(12) + 1.08, -13); drohn(W(12) + 1.1, W(13) + .1, -20, 56); glocke(W(13), -18); whoosh(W(13) + .1, .5, -16); boom(W(14) - .05, -6, 1.6); stempel(W(14) - .02, -14)
ticken(W(15), W(16), -19, .1); whoosh(W(16) - .15, .35, -19); funkel(W(16), -20); pop(W(17) - .1, -19, 600, 300); whoosh(W(18) - .15, .3, -18); [pop(W(18) + .15 + .35 * k, -16, 300, 620) for k in range(2)]; funkel(W(18) + .05, -21)
whoosh(W(19) - .15, .35, -19); [klick(W(19) + .1 * k, -23) for k in range(10)]; riser(W(20), .7, -20); knistern(W(20) + .3, .5, -20); whoosh(W(20) + .1, .5, -17)
schritte(W(21) - .1, W(22) - .15, -16, .14); [whoosh(W(21) + .4 * k, .25, -17) for k in range(4)]; stempel(W(22) - .15, -11); [quietsch(W(22) + .3 + .5 * k, W(22) + .45 + .5 * k, -23) for k in range(2)]
quietsch(W(23) + .05, W(23) + .6, -18); whoosh(W(23) + .5, .5, -16); funkel(W(24), -21); [quietsch(W(24) + .15 + .42 * k, W(24) + .36 + .42 * k, -21) for k in range(5)]
[klick(W(26) + .05 * k, -21) for k in range(int((W(27) - W(26)) / .05))]; whoosh(W(27) - .15, .3, -16); pop(W(27), -13, 300, 1200); funkel(W(27), -19); menge(W(27), W(29), -23); [thud(W(27) + .39 * k, -16) for k in range(5)]; whoosh(W(28) - .2, .25, -15); thud(W(28) + .02, -8)
schritte(W(29), W(30) + .75, -22, .35); klick(W(30) + .78, -12); boom(W(30) + .8, -8, 1.5); herz(W(30) + 1.0, -16); herz(W(30) + 1.5, -16); [pop(W(31) + .1 + .22 * k, -17, 350 + 80 * k, 900) for k in range(6)]; schritte(W(31), W(33), -23, .35)
whoosh(W(33) - .15, .35, -17); whoosh(W(34) - .2, .3, -16); stempel(W(34), -9); glocke(W(34), -20); funkel(W(34) + .05, -21); menge(W(34), W(35) - .1, -25); pop(W(35) - .1, -18, 700, 250)
alarm(W(36), W(39) + .3, -22); schritte(W(36), W(39), -15, .17); drohn(W(36), W(39) + .3, -20, 46); riser(W(38), W(39) + .3 - W(38), -15); stempel(W(39) + .3, -9); boom(W(39) + .3, -6, 1.6)
quietsch(W(40), W(40) + .4, -20); [zap(W(40) + .3 + .5 * k, -19) for k in range(3)]; funkel(W(40) + .3, -20); [klick(W(42) + .11 * k, -15) for k in range(10)]; whoosh(W(43) - .15, .3, -19); riser(W(45) - .1, .8, -18); pop(W(45), -15, 500, 1000); pop(W(45) + .3, -14, 600, 1300); funkel(W(45) + .3, -19)
whoosh(W(46), .22, -14); thud(W(46) + .22, -7); klirr(W(46) + .24, -17); ticken(W(47) - .1, W(48) - .1, -18, .09); stempel(W(47) + .1, -15)
whoosh(W(48) - .15, .35, -18); glocke(W(49), -15); glocke(W(49) + .4, -18); schritte(W(50) - .15, W(50) + .45, -18, .18); whoosh(W(50) + .45, .3, -16); thud(W(50) + .75, -13); drohn(W(50) + .75, W(51) - .2, -20, 56); glocke(W(51) - .25, -16); whoosh(W(51) - .22, .4, -16); boom(W(51), -7, 1.6); pop(W(51), -17, 400, 1000); quietsch(EZ + .25, EZ + .5, -20); thud(EZ + .75, -14)
'''
open('sfx.py','w').write((s[:i]+neu+s[j:]).replace('(mix * .8 +','(mix * .62 +'))
