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
marimba(.05, W(2) - .1, 132, -13, G3); spann(W(2), W(4), -16, 33, 82); spann(W(4), W(5), -14, 38, 140); marimba(W(5), W(9), 104, -14, G3); spann(W(9), W(11), -15, 34, 96); spann(W(11), W(12), -17, 31, 66); spann(W(12), W(13), -14, 38, 138); marimba(W(14), W(16), 126, -13, G3); spann(W(16), W(17), -19, 31, 60); marimba(W(17), W(20), 100, -14, G2); marimba(W(20), W(22), 144, -13, G3); marimba(W(22), W(25), 118, -14, G2); spann(W(25), W(26), -19, 32, 62); spann(W(26), W(29), -14, 33, 86); spann(W(29), W(32), -13, 38, 146); marimba(W(32), W(33), 126, -13, G3); spann(W(33), W(36), -15, 34, 92); spann(W(36), EZ, -13, 38, 132)
whoosh(0, .5, -14); menge(0, W(1), -21); boom(.02, -9, 1.2); funkel(.1, -16); stich(W(1) - .08, -14); whoosh(W(1) - .15, .35, -15); pop(W(1) + .15, -14, 400, 900); [pop(W(1) + .3 + .3 * k, -20, 160, 90) for k in range(3)]
drohn(W(2), W(4), -19, 40); schritte(W(2), W(2) + 1.3, -18, .26); funkel(W(2) + .6, -17); glocke(W(3) - .03, -15); pop(W(3), -15, 400, 1000); [(whoosh(W(4) + q - .22, .22, -15), thud(W(4) + q, -7), boom(W(4) + q, -12, .8)) for q in (.55, 1.0, 1.45)]
whoosh(W(5) - .1, .4, -17); [klick(W(5) + .2 * k, -21) for k in range(5)]; whoosh(W(6) - .05, .3, -17); funkel(W(6) + .2, -17); whoosh(W(7) + .05, .35, -17); funkel(W(7) + .4, -17); [pop(W(7) + .3 + .6 * k, -20, 160, 90) for k in range(2)]; stempel(W(8), -14); stempel(W(8) + .25, -14)
[klick(W(9) + .22 * k, -15) for k in range(8)]; drohn(W(9), W(12), -19, 42); riser(W(10) + .1, 1.1, -15); zap(W(10) + .9, -17); pop(W(11) + .1, -17, 500, 900)
zap(W(12) - .05, -10); boom(W(12) + .33, -9, 1.0); zap(W(12) + .4, -12); boom(W(12) + .8, -5, 1.6); klirr(W(12) + .82, -15); whoosh(W(13) - .1, .5, -14); thud(W(13) + .3, -12); tropf(W(13) + .55, -18)
funkel(W(14), -14); zap(W(14) + .3, -20); menge(W(15) - .1, W(16) - .1, -16); [klick(W(15) + .14 * k, -14) for k in range(7)]; stich(W(15), -15); tropf(W(16) + .5, -17); quietsch(W(16) + .8, W(16) + 1.1, -22)
[whoosh(W(17) + .25 * k, .15, -20) for k in range(3)]; pop(W(17) + .72, -13, 300, 70); tropf(W(17) + 1.5, -19); whoosh(W(18) + .1, .8, -15); quietsch(W(18) + 1.0, W(18) + 2.0, -20); glocke(W(19) + .1, -17); funkel(W(19) + .3, -17); pop(W(19) + 1.3, -18, 400, 700)
pop(W(20) + .33, -13, 700, 300); whoosh(W(20) + .4, .8, -11); [(thud(W(21) - .12 + .42 * k, -6), pop(W(21) - .1 + .42 * k, -12, 180, 620)) for k in range(3)]
[pop(W(22) + .52 * k, -15, 160, 90) for k in range(3)]; schritte(W(22), W(23) - .1, -16, .16); knistern(W(23) + .2, .8, -15); quietsch(W(23) + .3, W(23) + .8, -20); thud(W(23) + .85, -12); menge(W(24) - .05, W(25), -14); funkel(W(25) + .55, -16); whoosh(W(25) + .5, .4, -18); glocke(W(25) + 1.2, -18)
drohn(W(26), W(29), -17, 38); boom(W(26) + .35, -6, 1.6); zap(W(26) + .35, -14); luke(W(27), -16); thud(W(27) + .05, -12); pop(W(27) + .8, -17, 900, 1300); klirr(W(28), -17); herz(W(28) + .4, -13); herz(W(28) + .8, -13)
schritte(W(29), W(30) - .1, -11, .15); whoosh(W(29) + .2, .8, -16); whoosh(W(30) + .7, .25, -13); thud(W(30) + .95, -6); pop(W(30) + .98, -15, 400, 150); whoosh(W(31), .4, -12); knistern(W(31) + .15, 1.4, -12); boom(W(31) + .15, -11, 1.0)
riser(W(32) - .1, .5, -14); klirr(W(32) + .42, -9); glocke(W(32) + .45, -12); boom(W(32) + .45, -7, 1.6); funkel(W(32) + .5, -13); zap(W(33) + .3, -20); [herz(W(33) + .5 * k, -15) for k in range(4)]; whoosh(W(34) - .05, .35, -14); knistern(W(34) + .1, .7, -16); stich(W(34) + .05, -16)
[stempel(W(35) + .28 * k, -16) for k in range(6)]; whoosh(W(36) - .1, .3, -18); schritte(W(36) + .1, W(37) - .3, -18, .16); whoosh(W(37) - .3, .4, -12); whoosh(W(37) + .28, .18, -8); klirr(W(37) + .4, -7); boom(W(37) + .42, -4, 1.4); bruell(W(37) + .5, .5, -16); funkel(EZ + .4, -14); knistern(EZ + .3, .6, -17)
'''
open('sfx.py','w').write((s[:i]+neu+s[j:]).replace('(mix * .8 +','(mix * .62 +'))
