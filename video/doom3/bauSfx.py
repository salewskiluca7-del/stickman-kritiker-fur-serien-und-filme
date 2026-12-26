s=open('../laufrad/sfx.py').read().replace('[-1][2] + 1.6;','[-1][2] + 2.4;',1); i=s.index('marimba(0, K(2)'); j=s.index('# ---------------- Mischung')
neu=r'''def st(i, db=-9, v=.05): stempel(W(i) - v, db)
def zischel(t0, db=-20, d=.6): n = int(d * SR); add(hp(noise(d), 4500) * env(n, .08, .3) * (1 + .7 * tone(23, d)), t0, db)
def sang(t0, noten, db=-19, st=.34):   # weiche Singstimme als Melodie ("ah"), eigene Tonfolge
    for k, m in enumerate(noten):
        d = st * 1.25; n = int(d * SR); q = np.arange(n) / SR; f = hz(m) * (1 + .012 * np.sin(2 * np.pi * 5.6 * q)); x = saw(f, d); add((bp(x, 600, 1100) + .5 * bp(x, 1100, 1700) + .25 * lp(x, 600)) * env(n, .06, .14), t0 + k * st, db)
MEL = [69, 72, 76, 74, 72, 69, 71, 67, 69]
def laser(t0, d=.5, db=-15): n = int(d * SR); add((bp(noise(d), 900, 3200) + .4 * saw(110, d)) * (1 + .8 * tone(37, d)) * env(n, .01, d * .4), t0, db)
def amboss(t0, db=-15): klirr(t0, db); thud(t0, db + 3)
drohn(0, W(1) - .1, -15, 49); boom(W(1) - .05, -9, 1.2); marimba(K(2), K(4), 92, -14, G2); marimba(K(4), K(6), 116, -15, G1); spann(K(6), K(8), -15, 38, 120); marimba(K(8), K(11), 132, -14, G1); spann(K(11), K(14), -14, 38, 132); spann(K(14), W(18) - .1, -13, 38, 148); drohn(W(18), K(22), -14, 45)
spann(K(22), K(26), -12, 38, 126); marimba(K(26), K(30), 112, -14, G2); marimba(K(30), K(36), 128, -14, G1); drohn(K(36), K(38), -17, 49); zart(K(38), K(41), -15, [[60, 64, 67, 72]], .34); marimba(K(41), K(43), 116, -14, G1); spann(K(43), K(46), -14, 38, 138); spann(K(46), K(49), -11, 38, 156)
drohn(K(49), K(51), -14, 45); marimba(K(51), K(57), 84, -14, G2); drohn(K(57), K(59), -17, 49); marimba(K(59), K(61), 100, -15, G2); spann(K(61), K(63), -12, 38, 144); marimba(K(63), END - .4, 124, -13, G1)
whoosh(.05, .35, -15); st(1, -9); schnitt(2); wabbel(W(3) - .05, -18); st(3, -11); schnitt(4); funkel(W(5), -20); st(5, -11); schnitt(6); st(7, -10); schnitt(8); pop(W(9) - .1, -14); [wabbel(W(10) - .1 + .48 * k, -20) for k in range(3)]
schnitt(11); schritte(K(11), K(11) + .7, -17, .24); whoosh(W(13) - .4, .3, -14); thud(W(13) - .12, -9); klirr(W(13) - .1, -20); st(12, -11); schnitt(14); riser(K(14), W(15) - K(14), -21); laser(K(14) + .1, 1.6, -22); st(15, -9); schnitt(16); klick(K(16) + .1, -14); st(17, -11); st(18, -6); boom(W(18), -9, 1.6); wabbel(W(19) + .3, -20)
schnitt(20); whoosh(K(20) + .1, .6, -18); st(21, -11); st(22, -9); st(23, -9); schritte(K(23), K(24), -15, .2); schnitt(24); st(25, -9); schnitt(26); st(27, -10); schnitt(28); [klick(K(28) + .16 * k, -22) for k in range(8)]; st(29, -11); pling(W(29) + .1, 1318, -18)
schnitt(30); klirr(K(30) + .12, -17); pop(W(31) - .1, -13); st(31, -10); schnitt(32); menge(K(32), K(34), -28); st(33, -10); funkel(W(33) + .1, -19); schnitt(34); st(35, -10); pling(W(35), 1568, -17); schnitt(36); wabbel(W(37), -19); st(37, -9); schnitt(38); [pop(K(38) + .4 + .55 * k, -22) for k in range(6)]; st(39, -11)
schnitt(41); menge(K(41), K(43), -28); st(42, -11); schnitt(43); pop(W(44), -14); pop(W(45), -14); pop(W(45) + .4, -14); st(44, -12); schnitt(46); whoosh(K(46), .4, -12); st(46, -7); boom(W(46), -9, 1); schnitt(47); boom(K(47) + .05, -13, .6); boom(K(47) + .45, -12, .6); st(48, -9)
schnitt(49); riser(K(49) + .1, W(50) - K(49), -20); st(50, -8); boom(W(50), -12, 1.2); schnitt(51); st(52, -10); schnitt(53); [pop(K(53) + .12 + .14 * k, -19) for k in range(14)]; thud(W(53), -11); thud(W(54), -11); thud(W(56), -10); schnitt(57); pop(W(58) + .1, -14); st(58, -11)
schnitt(59); thud(K(59) + .3, -8); wabbel(W(60), -19); st(60, -12); schnitt(61); laser(K(61), 1.4, -23); st(62, -8); schnitt(63); st(64, -10); funkel(W(64) + .1, -18); pop(W(64) + .48, -14); [pling(W(64) + .9 + .14 * k, f, -17) for k, f in enumerate((1046, 1318, 1568))]
'''
open('sfx.py','w').write(s[:i]+neu+s[j:])
