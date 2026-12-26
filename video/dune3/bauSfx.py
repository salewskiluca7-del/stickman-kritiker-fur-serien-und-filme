s=open('../laufrad/sfx.py').read().replace('[-1][2] + 1.6;','[-1][2] + 2.4;',1); i=s.index('marimba(0, K(2)'); j=s.index('# ---------------- Mischung')
neu=r'''def st(i, db=-9, v=.05): stempel(W(i) - v, db)
def zischel(t0, db=-20, d=.6): n = int(d * SR); add(hp(noise(d), 4500) * env(n, .08, .3) * (1 + .7 * tone(23, d)), t0, db)
def sang(t0, noten, db=-19, st=.34):   # weiche Singstimme als Melodie ("ah"), eigene Tonfolge
    for k, m in enumerate(noten):
        d = st * 1.25; n = int(d * SR); q = np.arange(n) / SR; f = hz(m) * (1 + .012 * np.sin(2 * np.pi * 5.6 * q)); x = saw(f, d); add((bp(x, 600, 1100) + .5 * bp(x, 1100, 1700) + .25 * lp(x, 600)) * env(n, .06, .14), t0 + k * st, db)
MEL = [69, 72, 76, 74, 72, 69, 71, 67, 69]
def laser(t0, d=.5, db=-15): n = int(d * SR); add((bp(noise(d), 900, 3200) + .4 * saw(110, d)) * (1 + .8 * tone(37, d)) * env(n, .01, d * .4), t0, db)
def amboss(t0, db=-15): klirr(t0, db); thud(t0, db + 3)
drohn(0, K(2), -13, 45); boom(.1, -10, 1.6); pad([45, 52, 57, 60], .1, K(2), -17, 1100, .3); spann(K(2), K(4), -13, 38, 132); marimba(K(4), K(7), 104, -15, G2); marimba(K(7), K(13), 124, -14, G1); spann(K(13), K(17), -12, 38, 126); spann(K(17), K(19), -13, 38, 148); drohn(K(19), K(21), -14, 45); pad([45, 52, 57, 60], K(21), K(23), -16, 900)
marimba(K(23), K(25), 92, -14, G2); marimba(K(25), K(27), 100, -15, G2); spann(K(27), K(30), -13, 38, 120); drohn(K(30), K(32), -15, 45); marimba(K(32), K(36), 112, -14, G1); zart(K(36), K(38), -15, [[60, 64, 67, 72], [57, 60, 64, 69]], .3); pad([45, 52, 57, 60], K(38), K(42), -15, 1000, .4); spann(K(42), K(45), -15, 38, 112)
marimba(K(45), K(48), 132, -13, G1); drohn(K(48), K(50), -13, 45); pad([45, 52, 57, 64], K(50), K(54), -15, 1200, .5); pad([48, 55, 60, 64, 72], K(54), W(55) + .6, -14, 1700, .4); drohn(W(55) + .5, END, -11, 41)
wabbel(W(1), -18); st(1, -9); schnitt(2); st(3, -7); boom(W(3), -10, 1.2); schnitt(4); funkel(W(5) - .1, -17); st(5, -10); schnitt(7); st(8, -10); funkel(W(8), -18); schnitt(9); whoosh(W(10) - .4, .3, -12); klirr(W(10) - .02, -19); st(10, -10); schnitt(11); glocke(W(12) - .05, -16); st(12, -9)
schnitt(13); klirr(K(13) + .25, -19); klirr(K(13) + .8, -20); st(14, -7); boom(W(14), -10, 1.4); schnitt(15); menge(K(15), K(17), -26); [thud(K(15) + .4 + .4 * k, -14) for k in range(6)]; st(16, -9); schnitt(17); schritte(K(17), K(19), -15, .16); st(18, -10); schnitt(19); riser(K(19), W(20) - K(19), -20); st(20, -8)
schnitt(21); [klick(K(21) + .06 * k, -22) for k in range(14)]; st(22, -7); boom(W(22), -8, 1.8); schnitt(23); st(24, -8); schnitt(25); st(26, -11); pling(W(26) + .1, 659, -18); schnitt(27); schritte(K(27), K(30) - .3, -17, .36); st(28, -10); [klick(K(27) + .5 * k, -15) for k in range(7)]
boom(K(30), -4, 2.0); zisch(K(30) + .05, -15, 1); st(31, -9); schnitt(32); whoosh(K(32) + .45, .25, -15); st(33, -10); klirr(K(32) + .75, -20); schnitt(34); wabbel(K(34), -19); st(35, -10); schnitt(36); st(37, -11); funkel(W(37), -20); schnitt(38); wabbel(K(38), -19); st(39, -10); schnitt(40); st(41, -12)
schnitt(42); [thud(K(42) + .55 * k, -17) for k in range(5)]; st(44, -11); schnitt(45); st(45, -7); [pling(W(45) + .1 * k, f, -16) for k, f in enumerate((1046, 1318, 1568))]; schnitt(46); pop(K(46) + .2, -15); st(47, -9); funkel(W(47), -18); schnitt(48); wabbel(K(48), -19); st(49, -7); boom(W(49), -9, 1.6)
schnitt(50); schritte(K(50), K(52), -19, .55); st(51, -10); schnitt(52); st(53, -11); schnitt(54); st(55, -10); funkel(W(55) + .05, -18); boom(W(55) + .6, -7, 2.2); riser(W(55) + .4, 1.0, -19); boom(W(55) + 1.35, -6, 1.6)
'''
open('sfx.py','w').write(s[:i]+neu+s[j:])
