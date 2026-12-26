s=open('../laufrad/sfx.py').read().replace('[-1][2] + 1.6;','[-1][2] + 1.25;',1); i=s.index('marimba(0, K(2)'); j=s.index('# ---------------- Mischung')
a=open('../doom4/bauSfx.py').read(); neu=a[a.index("def st(i"):a.index("marimba(0, W(4)")]
neu+=r'''
def bruell(t0, d, db):  # tiefes Hai-/Monstergrollen
    n = int(d * SR); q = np.arange(n) / SR; add(lp(saw(62 + 9 * np.sin(2 * np.pi * 5 * q), d) + .8 * noise(d), 520) * (1 + .6 * tone(19, d)) * env(n, .12, d * .4), t0, db)
def ticken(a, b, db=-22, dt=.12):
    for k in range(int((b - a) / dt)): klick(a + k * dt, db)
EZ = We(len(WO) - 1) if 'WO' in globals() else W(52) + .42
def stich(t0, db=-6): whoosh(t0 - .12, .3, db - 6); klirr(t0, db - 6); thud(t0, db); boom(t0, db - 5, 1.2)
def luke(t0, db=-13): stempel(t0, db); whoosh(t0, .4, db - 3); klirr(t0 + .3, db - 9)
spann(.3, W(3), -13, 38, 132); marimba(W(3), W(9), 122, -13, G2); spann(W(9), W(15), -13, 38, 140); marimba(W(15), W(24), 126, -12, G3); spann(W(24), W(27), -14, 36, 120); marimba(W(27), W(30), 138, -13, G2); spann(W(30), W(32), -9, 40, 176); spann(W(32), W(36), -13, 36, 116); marimba(W(36), W(47), 122, -12, G3); spann(W(47), W(50), -13, 36, 116); spann(W(50), EZ + .3, -11, 38, 150)
whoosh(0, .32, -9); thud(.3, -3); klirr(.32, -14); boom(.31, -8, 1.2); luke(W(1) + .3); stich(W(2) + .12, -4); riser(W(1) + .5, W(2) - W(1) - .4, -17)
whoosh(W(3) - .2, .9, -10); drohn(W(3), W(4), -15, 41); boom(W(3) + .15, -7, 2); [stempel(W(3) + .3 + .22 * k, -17) for k in range(5)]
[klick(W(5) + .1 * k, -21) for k in range(8)]; [luke(W(6) + .25 + .33 * k, -12) for k in range(3)]; whoosh(W(7) - .1, .9, -9); whoosh(W(8), .6, -11)
schritte(W(9) - .1, W(10), -19); stich(W(10) + .1, -4); ticken(W(9), W(10), -23, .16)
schritte(W(12) - .1, W(12) + .35, -15); summen(W(12) + .3, W(12) + .95, -13, 180); zap(W(12) + .68, -12); [pop(W(13) + .14 + .035 * k, -17, 700 - 25 * k, 300) for k in range(16)]; [thud(W(13) + .55 + .06 * k, -14, 130 + 8 * k) for k in range(7)]; quietsch(W(14) + .5, W(14) + 1.0, -24)
whoosh(W(15) + .45, .5, -11); [thud(W(15) + 1.0 + .24 * k, -9 - 4 * k, 110) for k in range(3)]; whoosh(W(17), .4, -13); thud(W(17) + .45, -9); schritte(W(17) + .5, W(17) + .85, -15); zisch(W(18) - .02, -9, .9); boom(W(18), -5, 1.4); knistern(W(18), 1.0, -12)
[[pop(W(20 + k) - .02, -13, 420 + 90 * k, 900 + 120 * k), pling(W(20 + k), [523, 659, 784, 988][k], -20)] for k in range(4)]; bimmel(W(23) + .2, -18); [klirr(W(23) + .25 + .07 * k, -20) for k in range(5)]
whoosh(W(24) - .2, .8, -11); drohn(W(24), W(27), -14, 39); [stempel(W(24) + .4 + .42 * k, -18) for k in range(6)]; glocke(W(26), -16)
whoosh(W(28) - .3, .5, -13); funkel(W(28) + .1, -17); [pop(W(29) - .1 + .06 * k, -16, 600 + 70 * k, 1300 + 60 * k) for k in range(11)]; glocke(W(29), -18)
schritte(W(30), W(32), -11, .15); stich(W(30) + .35, -7); stich(W(31) + .05, -7); stich(W(31) + .5, -6)
drohn(W(32), W(36), -17, 46); [klick(W(32) + .3 + .52 * k, -20) for k in range(5)]; schritte(W(35) - .1, W(35) + 1.0, -12, .24); riser(W(34) + .4, W(35) - W(34) - .4, -15); boom(W(35) + .1, -6, 2); bruell(W(35) + .1, .9, -15); herz(W(35) + .35, -10); herz(W(35) + .9, -9)
whoosh(W(36) + .5, 1.0, -11); klick(W(36) + .1, -14); [[stempel(W(38) + .24 * k, -14), pop(W(38) + .24 * k, -18, 500 + 80 * k, 1000 + 90 * k)] for k in range(7)]
quietsch(W(40) + .25, W(40) + .7, -22); thud(W(40) + .75, -5); klirr(W(40) + .76, -17); whoosh(W(41) - .25, .25, -14); tap(W(41) + .3, -9); whoosh(W(41) + .3, .3, -14); wabbel(W(41) + .55, -18)
[tap(W(42) + .1 + .09 * k, -18) for k in range(5)]; [thud(W(43) + .15 + .05 * k, -17, 150) for k in range(9)]; whoosh(W(43), .4, -12); glocke(W(43) + .2, -20); funkel(W(43) + .3, -21)
riser(W(44) + .2, W(45) - W(44) - .2, -13); stempel(W(45), -5); boom(W(45), -12, .9); glocke(W(45) + .02, -19); funkel(W(45) + .1, -23); funkel(W(45) + .75, -20)
whoosh(W(47) - .2, .4, -13); drohn(W(47), W(50), -16, 41); quietsch(W(48) - .1, W(48) + .6, -21); stempel(W(48) + .6, -13)
whoosh(W(50) - .2, .4, -14); st(51, -14); drohn(W(51), EZ + .3, -17, 48); luke(W(52) - .3, -15); riser(W(51) + .1, EZ + .3 - W(51) - .1, -18); stich(EZ + .3, -1); boom(EZ + .31, -2, 1.0)
'''
open('sfx.py','w').write((s[:i]+neu+s[j:]).replace('(mix * .8 +','(mix * .62 +'))
