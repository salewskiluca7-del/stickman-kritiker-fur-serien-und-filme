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
spann(.05, W(4), -14, 38, 132); marimba(W(4), W(11), 126, -14, G3); marimba(W(11), W(12), 100, -16, G2); spann(W(12), W(17), -16, 33, 80); spann(W(17), W(21), -16, 35, 92); spann(W(21), W(25), -17, 36, 84); marimba(W(25), W(30), 132, -14, G3); spann(W(30), W(32), -16, 38, 108); marimba(W(32), W(35), 112, -15, G2); marimba(W(35), W(41), 124, -14, G3); spann(W(41), W(43), -16, 34, 90); marimba(W(43), W(46), 108, -15, G2); marimba(W(46), W(51), 130, -14, G3); spann(W(51), W(54), -15, 38, 132); spann(W(54), EZ, -15, 33, 80)
drohn(0, W(4), -19, 62); quietsch(.02, .35, -20); whoosh(0, .5, -13); [whoosh(k, .35, -19) for k in (1.0, 2.2)]; whoosh(W(3) - .05, .3, -21); boom(W(3), -8, 1.4)
whoosh(W(4) - .15, .5, -15); drohn(W(4), W(7), -21, 58); whoosh(W(5) + .1, .5, -15); whoosh(W(6) + .4, .5, -17); quietsch(W(7) + .3, W(7) + .8, -20); whoosh(W(7) - .15, .5, -20); [pop(W(k) + .02, -17, 420, 900) for k in (8, 9)]; menge(W(9), W(10), -28); quietsch(W(10) - .1, W(10) + .3, -18); thud(W(10) + .3, -11)
whoosh(W(11) - .15, .35, -18); boom(W(12) - .02, -9, 1.7); drohn(W(12), W(17), -21, 44); schritte(W(13), W(17), -19, .56); schritte(W(15) - .1, W(15) + .8, -15, .16); whoosh(W(15) - .1, .5, -17); glocke(W(16) + .8, -23)
whoosh(W(17) - .15, .4, -18); [[thud(W(17) + .1 + d + k, -14) for k in (0, .2, .4)] for d in (0, 1.25)]; [herz(W(18) + .3 + .7 * k, -17) for k in range(4)]; stempel(W(20) + .05, -14)
whoosh(W(21) - .15, .5, -19); funkel(W(22), -20); drohn(W(21), W(25), -24, 52); [thud(W(21) + .4 + .9 * k, -21) for k in range(6)]; pop(W(23) - .1, -17, 400, 900); klirr(W(24), -22)
whoosh(W(25) - .15, .35, -21); funkel(W(25) + .1, -21); [knistern(W(26) + .1 + .25 * k, .12, -21) for k in range(4)]; pop(W(27) - .08, -15, 500, 1200); klick(W(28)); zap(W(29) - .02, -17)
whoosh(W(30) - .15, .4, -18); riser(W(31) - .7, .8, -19); zap(W(31), -16); whoosh(W(31) + .2, .3, -15); thud(W(31) + .52, -8)
whoosh(W(32) - .15, .4, -18); boom(W(32) + .1, -12, 1.4); glocke(W(33), -23); whoosh(W(33) + .05, .3, -18); [pop(W(34) + .08 * k, -20, 500, 1000) for k in range(3)]
whoosh(W(35) - .15, .35, -18); funkel(W(35) + .3, -21); [schritte(W(36) - .1 + .22 * k, W(36) + .5 + .22 * k, -18, .13) for k in range(3)]; [pop(W(36) + .5 + .22 * k, -17, 350 + 90 * k, 900) for k in range(3)]; thud(W(37) + .25, -22)
whoosh(W(38) - .15, .35, -17); thud(W(38), -14); whoosh(W(39) - .2, .3, -16); stempel(W(39), -9); glocke(W(39), -20); funkel(W(39) + .05, -21); boom(W(41) - .02, -8, 1.6); drohn(W(41), W(43), -21, 44); [herz(W(42) - .55 + .5 * k, -16) for k in range(3)]
whoosh(W(43) - .15, .35, -18); whoosh(W(44) + .2, 1.6, -18); whoosh(W(46) - .15, .35, -17); [pop(W(46) + .1 + .9 * k, -19, 400, 900) for k in range(2)]; funkel(W(47), -20); whoosh(W(48) - .1, .4, -14); pop(W(48), -17, 900, 300); schritte(W(49) - .1, W(51), -22, .2)
whoosh(W(51) - .15, .4, -15); drohn(W(51), W(53) + .5, -20, 62); pop(W(52), -19, 500, 1100); whoosh(W(53) - .1, .4, -17); quietsch(W(53) + .15, W(53) + .6, -19); boom(W(54) - .1, -5, 1.7); drohn(W(54) - .1, DUR, -18, 42); [thud(EZ + .3 + .2 * k, -13) for k in range(3)]
'''
open('sfx.py','w').write((s[:i]+neu+s[j:]).replace('(mix * .8 +','(mix * .62 +'))
