s=open('../laufrad/sfx.py').read(); i=s.index('marimba(0, K(2)'); j=s.index('# ---------------- Mischung')
neu=r'''def st(i, db=-9, v=.05): stempel(W(i) - v, db)
def zischel(t0, db=-20, d=.6): n = int(d * SR); add(hp(noise(d), 4500) * env(n, .08, .3) * (1 + .7 * tone(23, d)), t0, db)
def sang(t0, noten, db=-19, st=.34):   # weiche Singstimme als Melodie ("ah"), eigene Tonfolge
    for k, m in enumerate(noten):
        d = st * 1.25; n = int(d * SR); q = np.arange(n) / SR; f = hz(m) * (1 + .012 * np.sin(2 * np.pi * 5.6 * q)); x = saw(f, d); add((bp(x, 600, 1100) + .5 * bp(x, 1100, 1700) + .25 * lp(x, 600)) * env(n, .06, .14), t0 + k * st, db)
MEL = [69, 72, 76, 74, 72, 69, 71, 67, 69]
def laser(t0, d=.5, db=-15): n = int(d * SR); add((bp(noise(d), 900, 3200) + .4 * saw(110, d)) * (1 + .8 * tone(37, d)) * env(n, .01, d * .4), t0, db)
def amboss(t0, db=-15): klirr(t0, db); thud(t0, db + 3)
spann(0, W(2) - .05, -13, 38, 144); drohn(K(3), K(5), -16, 49); marimba(K(5), K(7), 112, -15, G2); spann(K(7), K(9), -13, 38, 132); pad([45, 52, 57, 64], K(9), K(13), -16, 900, .3); spann(K(13), K(19), -14, 38, 126); marimba(K(19), K(22), 140, -13, G1); spann(K(22), W(25) - .1, -11, 38, 152)
drohn(W(25), K(27), -15, 49); pad([48, 55, 60, 64, 72], K(27), K(29), -14, 1700, .3); marimba(K(29), K(32), 132, -14, G1); marimba(K(32), K(34), 108, -15, G2); spann(K(34), K(38), -13, 38, 130); drohn(K(38), K(40), -15, 45); spann(K(40), W(41) - .1, -12, 38, 156); marimba(K(42), K(44), 136, -13, G1)
drohn(K(44), K(46), -16, 49); spann(K(46), W(53) - .1, -14, 38, 122); drohn(K(54), K(56), -17, 45); pad([45, 52, 57, 60], K(56), W(59), -17, 1000, .3); pad([48, 55, 60, 64, 72], W(59), K(60), -14, 1700, .3); pad([48, 55, 60, 64, 72], K(60), K(61), -16, 1300, .3); marimba(K(61), END - .4, 124, -14, G1)
whoosh(.1, .4, -14); st(1, -9); whoosh(W(2) - .3, .25, -12); boom(W(2) - .1, -8, 1.2); klirr(W(2), -20); wabbel(W(2) + .15, -20); schnitt(3); st(4, -8); schnitt(5); whoosh(W(6) - .4, .3, -14); st(6, -8); schnitt(7); st(8, -9)
c0 = K(7) + .72 * (K(9) - K(7)); riser(K(7) + .3, c0 - K(7) - .35, -20); boom(c0, -7, 1.6); donner(c0 + .05, -17); schnitt(9); st(10, -9); funkel(W(10), -19); schnitt(11); st(12, -9); laser(W(12) - .1, .8, -18); schnitt(13); st(14, -9); funkel(W(14), -20)
schnitt(15); whoosh(K(15) + .1, .35, -15); pop(K(15) + .42, -14); st(16, -9); schnitt(17); st(18, -9); zisch(W(18) - .1, -23, .9); schnitt(19); [pop(K(19) + .1 + .22 * k, -15) for k in range(3)]; schnitt(20); [pop(K(20) + .08 + .14 * k, -15) for k in range(6)]; st(21, -10)
[whoosh(K(22) + .3 + .26 * k, .25, -21) for k in range(4)]; st(23, -10); schnitt(24); boom(W(25) - .1, -4, 1.9); zisch(W(25), -17, .9); laser(W(25) + .8, max(.4, K(27) - W(25) - .9), -20); st(26, -10); schnitt(27); st(28, -7); boom(W(28), -11, 1.2); funkel(W(28) + .1, -17); st_e = W(28) + .8; stempel(st_e, -13)
schnitt(29); riser(K(29) + .2, W(31) - K(29) - .3, -21); [pop(K(29) + .3 + .25 * k, -19) for k in range(8)]; boom(W(31), -10, 1.1); st(31, -9); schnitt(32); st(33, -11); wabbel(W(33) + .3, -22); boom(W(35) - .06, -7, 1.3); st(35, -9); schnitt(36); st(37, -8); schnitt(38); st(39, -7); boom(W(39), -11, 1)
schnitt(40); whoosh(W(41) - .35, .25, -13); boom(W(41) - .08, -6, 1.3); [klick(W(41) + .05 * k, -15) for k in range(8)]; klirr(W(41) + .1, -20); schnitt(42); wabbel(K(42) + .1, -17); thud(K(42) + .3, -9); st(43, -9); glocke(W(43) + .1, -16)
schnitt(44); st(45, -9); schnitt(46); schritte(K(46), K(46) + .7, -17, .24); st(48, -9); schnitt(49); st(50, -9); pling(W(50), 1318, -16); schnitt(51); boom(W(53) - .05, -8, 1.4); st(53, -7); schnitt(54); zisch(K(54) + .2, -23, 1.2); st(55, -10); thud(W(55) + .2, -10)
schnitt(56); st(57, -11); schnitt(58); funkel(W(59) - .1, -13); st(59, -11); schnitt(60); schnitt(61); st(62, -9); pling(W(62), 1568, -16); pop(W(62) + .42, -13)
'''
open('sfx.py','w').write(s[:i]+neu+s[j:])
