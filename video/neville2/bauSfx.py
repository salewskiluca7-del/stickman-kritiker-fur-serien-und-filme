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
marimba(.05, W(1), 92, -14, G3); marimba(W(1), W(2), 108, -16, G3); marimba(W(2), W(4), 132, -13, G3); spann(W(4), W(5), -14, 38, 138); marimba(W(5), W(6), 144, -13, G3); spann(W(6), W(8), -15, 33, 84); spann(W(8), W(9), -17, 34, 100); spann(W(9), W(11), -13, 38, 146); drohn(W(11), W(12), -21, 40); marimba(W(12), W(14), 88, -16, G2); spann(W(14), W(15), -19, 33, 72); marimba(W(15), W(16), 132, -14, G3); spann(W(16), W(17), -20, 31, 58); marimba(W(17), W(18), 104, -14, G3); spann(W(18), W(21), -20, 32, 60); marimba(W(21), W(23), 76, -17, G3); marimba(W(23), W(25), 88, -15, G3); marimba(W(25), W(27), 116, -15, G2); marimba(W(27), W(30), 84, -17, G3); spann(W(30), W(32), -21, 31, 56); marimba(W(32), EZ + .9, 108, -13, G3)
funkel(.05, -15); pop(.95, -12, 400, 900); funkel(1.0, -14); knistern(.3, .6, -21); whoosh(W(1) - .1, .35, -18); pop(W(1) + .3, -18, 500, 700); quietsch(W(1) + .8, W(1) + 1.1, -23)
whoosh(W(2) - .1, .4, -13); boom(W(2), -9, 1.2); zap(W(2) + .15, -17); zap(W(2) + .35, -17); schritte(W(3), W(3) + .8, -14, .15); whoosh(W(3) + .7, .3, -12); thud(W(3) + 1.0, -8); klirr(W(3) + 1.02, -16); riser(W(4) + .1, .55, -14); zap(W(4) + .7, -11); boom(W(4) + .7, -7, 1.4); whoosh(W(4) + .75, .5, -15)
menge(W(5) - .05, W(6), -13); [(whoosh(W(5) + q - .3, .25, -17), boom(W(5) + q - .08, -10, 1.0), knistern(W(5) + q, .4, -16)) for q in (.1, .35, .7, 1.0)]; drohn(W(6), W(8), -17, 38); stempel(W(6) + .4, -15); knistern(W(6), W(7) - W(6), -23); whoosh(W(7), .35, -18); [klick(W(7) + .3 + .14 * k, -19) for k in range(7)]; stich(W(7) + 1.15, -15)
pop(W(8) + .1, -17, 500, 350); pop(W(8) + .35, -17, 500, 350); [(zap(W(9) + .28 + .57 * k, -12), boom(W(9) + .3 + .57 * k, -12, .7)) for k in range(3)]; klirr(W(10) + .4, -10); stich(W(10) + .42, -12); [klick(W(10) + .5 + .11 * k, -17) for k in range(4)]; herz(W(11) + .3, -15); herz(W(11) + 1.0, -16); glocke(W(11) + 1.3, -21)
whoosh(W(12) + .1, .5, -22); pop(W(12) + .6, -24, 300, 600); funkel(W(13) + .3, -17); pop(W(13) + 1.12, -13, 300, 70); [klick(W(14) + .35 * k, -20) for k in range(6)]; thud(W(14) + .1, -13); schritte(W(15), W(15) + .5, -14, .15); whoosh(W(15) + .5, .35, -14); [thud(W(15) + .95 + .12 * k, -9 - k) for k in range(4)]; menge(W(15) + 1.0, W(16), -16); tropf(W(16) + .7, -18)
schritte(W(17), W(17) + 1.9, -17, .24); glocke(W(17), -18); glocke(W(17) + .4, -19); glocke(W(17) + .8, -18); luke(W(17) + 2.0, -17); stich(W(18) + .14, -13); herz(W(18) + .6, -14); funkel(W(19) + .1, -18); tropf(W(20) + .3, -17); tropf(W(20) + 1.0, -18)
schritte(W(21), W(21) + 1.7, -21, .4); funkel(W(22) + .4, -16); whoosh(W(23) - .1, .35, -18); knistern(W(23) + .1, 1.0, -18); funkel(W(23) + .4, -13); glocke(W(24) + .9, -18); whoosh(W(25) - .15, .3, -14); thud(W(25) + .2, -8); klirr(W(25) + .22, -17); [pop(W(26) + .1 + .09 * k, -21, 400 + 30 * k, 700 + 30 * k) for k in range(19)]
quietsch(W(27) + .2, W(27) + .45, -28); schritte(W(28), W(28) + 1.0, -19, .3); whoosh(W(29) + .1, .6, -15); knistern(W(29) + .3, .5, -17); pop(W(29) + .85, -19, 500, 250); funkel(W(29) + 1.1, -17); [pop(W(30) + .2 + .2 * k, -20, 500, 400) for k in range(3)]; funkel(W(31) + .2, -20); [(pop(W(32) - .1 + .42 * k, -15, 350 + 120 * k, 700 + 120 * k), funkel(W(32) + .42 * k, -18)) for k in range(3)]
whoosh(W(33) - .15, .4, -16); pop(W(33) + .25, -13, 400, 900); [pop(W(33) + .45 + 1.35 * k / 22, -20, 420 + 30 * k, 640 + 40 * k) for k in range(22)]; riser(W(33) + .3, 1.4, -17); glocke(EZ + .1, -11); funkel(EZ + .1, -10); boom(EZ + .1, -11, 1.4); funkel(EZ + .6, -14)
'''
open('sfx.py','w').write((s[:i]+neu+s[j:]).replace('(mix * .8 +','(mix * .62 +'))
