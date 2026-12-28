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
marimba(.05, W(5), 124, -14, G3); spann(W(5), W(6) + .42, -14, 38, 140); marimba(W(7), W(8), 132, -14, G3); marimba(W(8), W(10), 96, -14, G2); spann(W(10), W(13), -16, 36, 100); marimba(W(13), W(14), 84, -15, G2); marimba(W(14), W(17), 128, -14, G3); marimba(W(17), W(21), 112, -14, G3); spann(W(21), W(22), -17, 33, 72); marimba(W(22), W(26), 116, -13, G3); marimba(W(26), W(28), 100, -13, G3); marimba(W(28), W(30), 124, -14, G3); marimba(W(30), W(32), 100, -15, G2); spann(W(32) + .1, W(34), -18, 32, 66); marimba(W(34), W(37), 120, -14, G3); spann(W(37), W(38), -17, 33, 76); marimba(W(38), W(41), 124, -14, G3); marimba(W(41), W(43), 92, -15, G2); spann(W(43), W(44), -18, 32, 66); marimba(W(44), W(46), 120, -14, G2); spann(W(46), W(48) - .1, -14, 36, 116); marimba(W(48), EZ + .7, 144, -13, G3)
[whoosh(.02 + .16 * k, .16, -19) for k in range(5)]; whoosh(0, .8, -15); thud(W(1) - .1, -9); pop(W(1) - .08, -16, 500, 240); knistern(W(1), .3, -21); whoosh(W(2) - .05, .4, -15); pop(W(2) + .05, -17, 260, 160); riser(W(4) - .7, .6, -18); funkel(W(4) - .1, -15); glocke(W(4) - .1, -16); boom(W(4) - .1, -9, 1.2)
schritte(W(5) - .1, W(6) + .4, -14, .16); quietsch(W(5) + .1, W(6) + .35, -22); boom(W(6) + .42, -5, 1.4); thud(W(6) + .42, -5); klirr(W(6) + .46, -18); [thud(W(6) + .62 + .13 * k, -17) for k in range(3)]
whoosh(W(7) - .1, .45, -15); [whoosh(W(7) + .22 * k, .18, -18) for k in range(9)]; glocke(W(7) + .05, -18); glocke(W(7) + .5, -20); schritte(W(7) + .1, W(7) + 1.3, -19, .19)
[tropf(W(8) + .3 * k, -20) for k in range(4)]; funkel(W(8), -20); whoosh(W(9) - .2, 1.2, -15); boom(W(9), -9, 1.6); funkel(W(9) + .2, -17)
whoosh(W(10) - .1, .35, -15); thud(W(10) + .25, -9); pop(W(10) + .26, -16, 300, 700); funkel(W(11) - .05, -16); zap(W(11), -19); [pop(W(11) + .22 * k, -16, 400 + 120 * k, 1000) for k in range(2)]; whoosh(W(12) + .45, .3, -17); quietsch(W(12), W(12) + .3, -21)
quietsch(W(13) + .2, W(13) + .7, -23); quietsch(W(13) + 1.0, W(13) + 1.4, -23); schritte(W(14) - .1, W(16), -17, .22); [klick(W(14) + .09 * k, -21) for k in range(24)]; [thud(W(16) + .12 + .15 * k, -12) for k in range(8)]; [pop(W(16) + .12 + .15 * k, -19, 300 + 70 * k, 500 + 110 * k) for k in range(8)]; stempel(W(16) + 1.3, -14)
whoosh(W(17) - .1, .5, -14); thud(W(17) + .3, -11); funkel(W(17) + .35, -18); [pop(W(18) + .13 * k, -16, 350 + 70 * k, 900 + 60 * k) for k in range(7)]; funkel(W(18) + .4, -18); menge(W(18), W(20), -25); klick(W(20) + .3, -19)
[whoosh(W(21) + .15 + .2 * k, .16, -17) for k in range(6)]; drohn(W(21), W(22), -21, 46); whoosh(W(22) - .15, .35, -18); pop(W(23) - .1, -13, 900, 300); funkel(W(23), -17); [klick(W(22) + .1 * k, -24) for k in range(18)]
funkel(W(24), -15); funkel(W(24) + .5, -18); whoosh(W(24) - .1, .8, -16); [glocke(W(25) + .22 * k, -19) for k in range(4)]; funkel(W(25), -17); riser(W(26) - .1, 1.0, -17); boom(W(27), -7, 1.8); funkel(W(27), -14); whoosh(W(26) + .3, 1.2, -15)
herz(W(28) + .05, -18); quietsch(W(28) + .5, W(28) + .7, -12); quietsch(W(28) + .78, W(28) + .98, -13); thud(W(28) + .55, -11); thud(W(29), -11); thud(W(29) + .3, -13); pop(W(29) + .5, -17, 400, 700)
whoosh(W(30) - .15, .5, -18); whoosh(W(31) + .2, .3, -15); whoosh(W(31) + .55, .3, -14); riser(W(31) + .3, .6, -17); pop(W(32), -13, 420, 90); knistern(W(32) + .05, .5, -20); pop(W(33) + .05, -17, 300, 80)
whoosh(W(34) - .15, .35, -18); pop(W(35) - .08, -14, 400, 1000); funkel(W(35), -18); knistern(W(37) - .25, .2, -13); thud(W(37) - .2, -13); quietsch(W(37), W(37) + .6, -20); [klick(W(37) + .25 + .2 * k, -18) for k in range(7)]
whoosh(W(38) - .15, .35, -17); whoosh(W(39) - .15, .25, -16); stempel(W(39) + .05, -10); pop(W(39) + .1, -16, 700, 350); [thud(W(40) - .05 + .09 * k, -14) for k in range(8)]; glocke(W(40), -20)
funkel(W(42) - .1, -15); pop(W(42) - .1, -16, 500, 1200); whoosh(W(42) + .2, 1.1, -17); pop(W(43) + .1, -17, 500, 200); [tropf(W(43) + .3 + .3 * k, -19) for k in range(3)]
[quietsch(W(44) + .1 + .25 * k, W(44) + .18 + .25 * k, -24) for k in range(2)]; pop(W(44) + .58, -13, 400, 1200); funkel(W(44) + .6, -15); whoosh(W(45) - .15, .35, -18); whoosh(W(46) - .1, .4, -15)
[pop(W(47) + .05 + .16 * k, -17, 260, 90) for k in range(4)]; riser(W(48) - .75, .65, -11); boom(W(48) - .08, -4, 1.8); zap(W(48) - .08, -12); funkel(W(48), -13); klirr(W(48), -17); quietsch(W(48) + .5, W(48) + .68, -14); menge(W(48) + .2, EZ + 1, -21); quietsch(EZ + .35, EZ + .53, -11); quietsch(EZ + .62, EZ + .85, -10); thud(EZ + 1.0, -14)
'''
open('sfx.py','w').write((s[:i]+neu+s[j:]).replace('(mix * .8 +','(mix * .62 +'))
