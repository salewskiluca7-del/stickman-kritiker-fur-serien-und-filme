s=open('../laufrad/sfx.py').read().replace('[-1][2] + 1.6;','[-1][2] + 2.4;',1); i=s.index('marimba(0, K(2)'); j=s.index('# ---------------- Mischung')
neu=r'''def st(i, db=-9, v=.05): stempel(W(i) - v, db)
def zischel(t0, db=-20, d=.6): n = int(d * SR); add(hp(noise(d), 4500) * env(n, .08, .3) * (1 + .7 * tone(23, d)), t0, db)
def sang(t0, noten, db=-19, st=.34):   # weiche Singstimme als Melodie ("ah"), eigene Tonfolge
    for k, m in enumerate(noten):
        d = st * 1.25; n = int(d * SR); q = np.arange(n) / SR; f = hz(m) * (1 + .012 * np.sin(2 * np.pi * 5.6 * q)); x = saw(f, d); add((bp(x, 600, 1100) + .5 * bp(x, 1100, 1700) + .25 * lp(x, 600)) * env(n, .06, .14), t0 + k * st, db)
MEL = [69, 72, 76, 74, 72, 69, 71, 67, 69]
def laser(t0, d=.5, db=-15): n = int(d * SR); add((bp(noise(d), 900, 3200) + .4 * saw(110, d)) * (1 + .8 * tone(37, d)) * env(n, .01, d * .4), t0, db)
def amboss(t0, db=-15): klirr(t0, db); thud(t0, db + 3)
drohn(0, K(3), -14, 45); pad([45, 52, 57, 60], .05, K(3), -16, 1100, .3); marimba(K(3), K(5), 104, -14, G2); marimba(K(5), K(7), 116, -14, G2); spann(K(7), K(9), -12, 38, 148); marimba(K(9), K(11), 120, -14, G1); spann(K(11), K(13), -15, 38, 116); spann(K(13), K(17), -12, 38, 144); marimba(K(17), K(19), 92, -15, G2)
marimba(K(19), K(21), 128, -14, G1); pad([48, 55, 60, 64], K(21), K(24), -15, 1400, .3); spann(K(24), W(27) - .2, -13, 38, 138); zart(W(27) - .1, K(28), -14, [[60, 64, 67, 72]], .2); drohn(K(28), K(30), -13, 45); spann(K(30), K(36), -14, 38, 108); marimba(K(36), K(38), 112, -14, G1); spann(K(38), K(41), -12, 38, 144)
marimba(K(41), K(43), 100, -14, G2); drohn(K(43), K(45), -14, 49); marimba(K(45), K(47), 112, -14, G2); spann(K(47), K(49), -11, 38, 156); marimba(K(49), K(51), 132, -14, G1); pad([48, 55, 60, 64, 72], K(51), K(54), -14, 1600, .3); marimba(K(54), END - .4, 124, -13, G1)
whoosh(.05, .35, -15); [pop(.3 + .23 * k, -23) for k in range(12)]; st(1, -10); st(2, -7); boom(W(2), -11, 1.2); schnitt(3); whoosh(K(3) + .1, .8, -18); st(4, -10); schnitt(5); st(6, -9); schnitt(7); klirr(K(7) + .3, -18); laser(K(7) + .6, .6, -20); klirr(K(7) + 1.3, -19); st(8, -8); schnitt(9); klirr(K(9) + .06, -14); thud(K(9) + .06, -9); st(10, -8)
schnitt(11); st(12, -9); schnitt(13); whoosh(W(14) - .5, .45, -13); st(14, -6); boom(W(14), -6, 1.4); schnitt(15); whoosh(W(16) - .4, .35, -13); st(16, -6); boom(W(16), -6, 1.4); schnitt(17); [pop(K(17) + .3 * k, -20) for k in range(6)]; st(18, -10); schnitt(19); pling(W(20), 1318, -15); st(20, -10)
schnitt(21); funkel(W(21), -17); st(21, -10); klick(K(21) + 1.05, -15); wabbel(K(21) + 1.3, -18); st(23, -10); schnitt(24); wabbel(K(24), -19); st(25, -10); schnitt(26); [klirr(K(26) + .1 + .22 * k, -19) for k in range(4)]; st(27, -9); funkel(W(27), -17); schnitt(28); st(29, -8); boom(W(29), -11, 1.4)
schnitt(30); zisch(K(30) + .5, -18, 1.4); st(31, -9); schnitt(32); riser(K(32), W(33) - K(32), -21); st(33, -9); schnitt(34); pop(K(34) + .05, -12); st(35, -9); schnitt(36); [pop(K(36) + .22 * k, -21) for k in range(9)]; st(37, -10); schnitt(38); zisch(K(38) + .3, -20, 1.2); st(39, -9); st(40, -8); boom(W(40), -12, 1.2)
schnitt(41); st(42, -9); schnitt(43); st(44, -8); boom(W(44), -13, 1.2); schnitt(45); st(46, -11); schnitt(47); st(48, -7); boom(W(48), -9, 1.4); schnitt(49); wabbel(K(49), -18); st(50, -10); schnitt(51); whoosh(K(51) + .1, .7, -17); st(53, -10); schnitt(54); st(55, -9); pling(W(55) + .1, 1046, -17); pop(W(55) + .72, -14); pling(W(55) + 1.1, 784, -18)
'''
open('sfx.py','w').write(s[:i]+neu+s[j:])
