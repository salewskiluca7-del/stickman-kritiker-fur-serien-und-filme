s=open('../laufrad/sfx.py').read(); i=s.index('marimba(0, K(2)'); j=s.index('# ---------------- Mischung')
neu=r'''def st(i, db=-9, v=.05): stempel(W(i) - v, db)
def zischel(t0, db=-20, d=.6): n = int(d * SR); add(hp(noise(d), 4500) * env(n, .08, .3) * (1 + .7 * tone(23, d)), t0, db)
def sang(t0, noten, db=-19, st=.34):   # weiche Singstimme als Melodie ("ah"), eigene Tonfolge
    for k, m in enumerate(noten):
        d = st * 1.25; n = int(d * SR); q = np.arange(n) / SR; f = hz(m) * (1 + .012 * np.sin(2 * np.pi * 5.6 * q)); x = saw(f, d); add((bp(x, 600, 1100) + .5 * bp(x, 1100, 1700) + .25 * lp(x, 600)) * env(n, .06, .14), t0 + k * st, db)
MEL = [69, 72, 76, 74, 72, 69, 71, 67, 69]
def laser(t0, d=.5, db=-15): n = int(d * SR); add((bp(noise(d), 900, 3200) + .4 * saw(110, d)) * (1 + .8 * tone(37, d)) * env(n, .01, d * .4), t0, db)
def amboss(t0, db=-15): klirr(t0, db); thud(t0, db + 3)
marimba(0, K(2), 132, -13, G1); spann(K(2), K(4), -15, 38, 120); marimba(K(4), K(6), 108, -13, G2); spann(K(6), K(10), -15, 38, 116); marimba(K(10), K(13), 120, -15, G2); spann(K(13), K(19), -14, 38, 126); marimba(K(19), K(25), 116, -14, G2); spann(K(25), W(27) - .1, -13, 38, 138)
pad([48, 55, 60, 64, 72], K(27), K(28), -17, 1700, .3); marimba(K(28), K(41), 128, -14, G1); spann(K(41), K(43), -15, 38, 120); marimba(K(43), K(53), 132, -14, G1); spann(K(53), W(54) - .1, -15, 38, 130); pad([48, 55, 60, 64, 72], K(55), K(57), -17, 1700, .3); marimba(K(57), END - .4, 132, -13, G1)
whoosh(0, .35, -14); st(1, -8); boom(W(1), -14, .8); funkel(W(1) + .1, -20); schnitt(2); wabbel(K(2) + .2, -21); st(3, -10); schnitt(4); whoosh(K(4) + .05, .3, -15); st(5, -9); pling(W(5), 1568, -17)
schnitt(6); [thud(K(6) + .18 + .16 * k, -11) for k in range(3)]; st(7, -10); schnitt(8); st(9, -9); schnitt(10); [klick(K(10) + .15 * k, -22) for k in range(16)]; pling(W(12), 1318, -15); schnitt(13); [pop(K(13) + .3 + .3 * k, -18) for k in range(7)]; st(14, -11)
schnitt(15); riser(K(15), .9, -20); pling(W(16), 1760, -17); schnitt(17); wabbel(K(17) + .1, -20); st(18, -11); schnitt(19); zisch(K(19), -26, 2.2); st(20, -10); thud(W(22) - .05, -12); st(22, -12); schnitt(23); [pop(K(23) + .25 * k, -19) for k in range(8)]; st(24, -11)
schnitt(25); st(26, -8); boom(W(26), -13, 1); schnitt(27); funkel(K(27) + .05, -15); st(27, -13); schnitt(28); funkel(K(28) + .2, -22); st(29, -10); schnitt(30); st(31, -10); st(32, -10); schnitt(33); pop(W(33), -14); whoosh(W(33) + .75, .35, -15); pop(W(34), -14); whoosh(W(35) + .5, .35, -16)
schnitt(36); st(37, -12); klirr(W(38) - .1, -21); pop(W(38), -14); schnitt(39); [klick(K(39) + .07 * k, -21) for k in range(20)]; st(40, -10); funkel(W(40), -18); schnitt(41); st(42, -10); wabbel(K(41) + .4, -22); schnitt(43); st(44, -12); st(45, -10); [klick(W(46) + .06 * k, -23) for k in range(10)]; st(48, -9); pling(W(48), 1568, -15)
schnitt(49); pop(K(49) + .1, -14); pop(W(50) - 1, -14); schnitt(51); glocke(K(51) + .1, -20); st(52, -9); boom(W(52), -14, .8); schnitt(53); st(54, -10); pling(W(54), 1760, -15); schnitt(55); funkel(W(56), -16); st(56, -9); schnitt(57); boom(W(58), -7, 1); stempel(W(58), -6)
schnitt(59); st(60, -10); pop(K(59) + .2, -16); schnitt(61); zisch(K(61) + .5, -25, 1.3); st(62, -12); quiek(W(62) + .4, -19); pop(W(62) + .42, -14)
'''
open('sfx.py','w').write(s[:i]+neu+s[j:])
