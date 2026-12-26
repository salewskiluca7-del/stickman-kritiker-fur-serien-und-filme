s=open('../laufrad/sfx.py').read(); i=s.index('marimba(0, K(2)'); j=s.index('# ---------------- Mischung')
neu=r'''def st(i, db=-9, v=.05): stempel(W(i) - v, db)
def zischel(t0, db=-20, d=.6): n = int(d * SR); add(hp(noise(d), 4500) * env(n, .08, .3) * (1 + .7 * tone(23, d)), t0, db)
def sang(t0, noten, db=-19, st=.34):   # weiche Singstimme als Melodie ("ah"), eigene Tonfolge
    for k, m in enumerate(noten):
        d = st * 1.25; n = int(d * SR); q = np.arange(n) / SR; f = hz(m) * (1 + .012 * np.sin(2 * np.pi * 5.6 * q)); x = saw(f, d); add((bp(x, 600, 1100) + .5 * bp(x, 1100, 1700) + .25 * lp(x, 600)) * env(n, .06, .14), t0 + k * st, db)
MEL = [69, 72, 76, 74, 72, 69, 71, 67, 69]
def laser(t0, d=.5, db=-15): n = int(d * SR); add((bp(noise(d), 900, 3200) + .4 * saw(110, d)) * (1 + .8 * tone(37, d)) * env(n, .01, d * .4), t0, db)
def amboss(t0, db=-15): klirr(t0, db); thud(t0, db + 3)
drohn(0, K(3), -15, 49); spann(0, K(3), -13, 38, 144); drohn(K(3), K(5), -17, 49); marimba(K(5), K(7), 124, -14, G1); zart(K(7), K(12), -16, [[60, 64, 67, 72]], .28); spann(K(12), K(16), -14, 38, 126); drohn(K(16), K(20), -16, 49)
marimba(K(20), K(26), 124, -14, G2); spann(K(26), W(29) - .1, -11, 38, 152); drohn(K(30), K(32), -18, 49); pad([45, 52, 57, 60], K(32), K(35), -17, 1000); spann(K(35), K(37), -13, 38, 138); marimba(K(37), K(47), 136, -12, G1); spann(K(47), K(51), -13, 38, 132)
spann(K(51), K(53), -12, 38, 150); pad([45, 52, 57, 64], K(53), W(55), -17, 1300, .3); pad([48, 55, 60, 64, 72], W(55), K(56), -14, 1700, .3); drohn(K(56), K(58), -17, 49); pad([48, 55, 60, 64, 72], K(58), END, -17, 1700, .5)
laser(.6, 1.5, -17); boom(.62, -13, .8); st(1, -8); st(2, -7); boom(W(2), -12, 1); schnitt(3); whoosh(W(4) - .5, .35, -12); st(4, -6); boom(W(4) - .12, -8, 1.2); schnitt(5); menge(K(5), K(7), -29); boom(K(5) + .1, -16, 1.4); schnitt(7); st(8, -9); funkel(W(9), -18); st(9, -13)
schnitt(10); schritte(K(10), K(12), -20, .3); st(11, -8); funkel(W(11), -19); schnitt(12); funkel(K(12) + .1, -17); st(13, -8); schnitt(14); whoosh(W(15) - .45, .35, -11); boom(W(15) - .3, -11, 1.1); st(15, -8); klick(W(15) + .8, -14); schnitt(16); laser(K(16), 1.0, -15); donner(K(16) + .05, -14)
schnitt(17); klirr(K(17) + .08, -15); boom(K(17) + .08, -14, 1.2); wabbel(W(19), -19); st(19, -9); schnitt(20); [amboss(K(20) + .35 * k + .15, -20) for k in range(6)]; st(21, -8); schnitt(22); st(23, -9); st(25, -7); schnitt(26); st(27, -9); riser(K(26), W(29) - K(26) - .1, -17); laser(K(28), W(29) - K(28) - .1, -17)
st(29, -4); boom(W(29) - .1, -4, 1.8); zisch(W(29), -15, 1.2); schnitt(30); st(31, -9); schnitt(32); schritte(K(32), K(32) + 1.4, -19, .3); glocke(W(33) - .05, -15); st(33, -10); schnitt(34); amboss(K(34) + .1, -13); amboss(K(34) + .36, -14); st(34, -9)
schnitt(35); thud(K(35) + .7, -8); klirr(K(35) + .7, -15); zisch(K(35) + .72, -20, 1.4); st(36, -7); boom(W(36), -11, 1.1); schnitt(37); st(38, -8); schnitt(39); pling(K(39) + .15, 1568, -14); st(39, -11); schnitt(41); laser(W(42) - .1, 1.3, -19); st(42, -8)
schnitt(43); [pop(K(43) + .2 + .12 * k, -14) for k in range(6)]; st(44, -8); schnitt(45); funkel(K(45) + .1, -15); wabbel(K(45) + .3, -18); st(46, -8); schnitt(47); schritte(K(47), K(49), -13, .4); st(48, -9); schnitt(49); st(50, -6); boom(W(50), -10, 1.4)
schnitt(51); schritte(K(51), K(51) + .7, -15, .16); laser(K(51) + .7, 1.7, -16); boom(K(51) + .72, -11, 1); st(52, -9); schnitt(53); whoosh(W(54) - .4, .35, -14); st(54, -9); funkel(W(54) + .2, -18); st(55, -10); klirr(W(55), -22); funkel(W(55) + .1, -18); schnitt(56); st(57, -8); boom(W(57), -12, 1.2); schnitt(58); st(58, -12); sang(W(59) + .5, [69, 72, 76, 81], -18, .3); funkel(W(59) + .8, -18)
'''
open('sfx.py','w').write(s[:i]+neu+s[j:])
