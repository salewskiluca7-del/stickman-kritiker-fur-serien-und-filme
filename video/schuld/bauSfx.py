s=open('../laufrad/sfx.py').read().replace('[-1][2] + 1.6;','[-1][2] + 2.4;',1); i=s.index('marimba(0, K(2)'); j=s.index('# ---------------- Mischung')
neu=r'''def st(i, db=-9, v=.05): stempel(W(i) - v, db)
def zischel(t0, db=-20, d=.6): n = int(d * SR); add(hp(noise(d), 4500) * env(n, .08, .3) * (1 + .7 * tone(23, d)), t0, db)
def sang(t0, noten, db=-19, st=.34):   # weiche Singstimme als Melodie ("ah"), eigene Tonfolge
    for k, m in enumerate(noten):
        d = st * 1.25; n = int(d * SR); q = np.arange(n) / SR; f = hz(m) * (1 + .012 * np.sin(2 * np.pi * 5.6 * q)); x = saw(f, d); add((bp(x, 600, 1100) + .5 * bp(x, 1100, 1700) + .25 * lp(x, 600)) * env(n, .06, .14), t0 + k * st, db)
MEL = [69, 72, 76, 74, 72, 69, 71, 67, 69]
def laser(t0, d=.5, db=-15): n = int(d * SR); add((bp(noise(d), 900, 3200) + .4 * saw(110, d)) * (1 + .8 * tone(37, d)) * env(n, .01, d * .4), t0, db)
def amboss(t0, db=-15): klirr(t0, db); thud(t0, db + 3)
drohn(0, K(4), -13, 45); spann(.05, K(2), -14, 38, 112); spann(K(2), K(4), -13, 38, 138); marimba(K(4), K(6), 120, -13, G1); marimba(K(6), W(7) - .55, 84, -16, G2); drohn(W(7) - .55, K(8), -11, 45); marimba(K(8), K(12), 96, -15, G2); drohn(K(12), K(14), -13, 49); marimba(K(14), K(17), 116, -14, G1); spann(K(17), K(21), -13, 38, 126)
spann(K(21), W(23) - .5, -11, 38, 166); marimba(W(23) - .5, K(24), 144, -15, G1); spann(K(24), K(27), -14, 38, 104); spann(K(27), K(29), -12, 38, 144); marimba(K(29), K(31), 104, -14, G2); spann(K(31), W(32), -13, 38, 132); marimba(K(33), K(37), 112, -14, G2); drohn(K(37), K(41), -12, 45); spann(K(39), K(41), -15, 38, 60); spann(K(41), K(43), -11, 38, 150)
marimba(K(43), K(45), 108, -14, G2); marimba(K(45), K(47), 128, -14, G1); marimba(K(47), K(49), 124, -13, G1); spann(K(49), W(51) - .1, -14, 38, 116); marimba(W(51) + .1, END - .4, 100, -14, G2)
quietsch(.02, 1.0, -24); schritte(.1, 1.1, -21); st(1, -9); schnitt(2); boom(K(2) + .1, -12, 1.6); st(3, -8); boom(W(3) + .1, -12, 1.4); schnitt(4); whoosh(W(5) - .4, .4, -14); st(5, -9); funkel(W(5) + .1, -20); schnitt(6); grunz(K(6) + .3, -22); zap(W(7) - .55, -18, .5); st(7, -9)
schnitt(8); schritte(K(8), K(10), -22); st(9, -10); schnitt(10); thud(K(10) + .1, -14); st(11, -10); schnitt(12); st(13, -9); boom(W(13) + .1, -15, 1); schnitt(14); st(15, -10); st(16, -9); schnitt(17); quietsch(K(17) + .1, K(17) + .9, -23); st(18, -9); klick(W(18) + .1, -16)
schnitt(19); klirr(W(20) + .3, -25); st(20, -10); schnitt(21); [thud(K(21) + .06 + .21 * k, -13) for k in range(6)]; klirr(K(21) + .5, -17); st(22, -10); schritte(W(23) - .45, W(23) + .8, -17, .13); st(23, -10); schnitt(24); whoosh(W(25) - .15, .3, -16); thud(W(25) + .22, -7); boom(W(25) + .25, -12, 1); st(26, -11)
schnitt(27); [thud(K(27) + .05 + .16 * k, -13) for k in range(3)]; st(28, -9); boom(W(28) + .85, -13, 1); schnitt(29); st(30, -10); kasse(W(30) + .2, -20); schnitt(31); pop(K(31) + .35, -14); wabbel(W(32) - .1, -18); thud(W(32) + .5, -6); boom(W(32) + .5, -11, 1)
schnitt(33); st(34, -10); schnitt(35); lacher(K(35) + .1, -21); pop(W(36) - .1, -15); lacher(W(36) + .3, -20); schnitt(37); st(38, -9); boom(W(38) + .1, -13, 1.4); schnitt(39); [tick(K(39) + .1 + .3 * k, -15, 2400 if k % 2 else 1900) for k in range(7)]; st(40, -10)
schnitt(41); boom(K(41) + .1, -13, 1.4); st(42, -8); boom(W(42) + .12, -12, 1.6); schnitt(43); thud(K(43) + .36, -7); st(44, -10); schnitt(45); [thud(K(45) + .3 + .26 * k, -10) for k in range(5)]; st(46, -9); schnitt(47); whoosh(W(48) - .4, .4, -15); st(48, -9); pling(W(48) + .3, 1318, -18)
schnitt(49); pop(K(49) + .45, -15); st(51, -10); whoosh(W(51) + .15, .3, -17); pop(W(51) + .55, -11); lacher(W(51) + 1.25, -19)
'''
open('sfx.py','w').write(s[:i]+neu+s[j:])
