s=open('../laufrad/sfx.py').read(); i=s.index('marimba(0, K(2)'); j=s.index('# ---------------- Mischung')
neu=r'''def st(i, db=-9, v=.05): stempel(W(i) - v, db)
def zischel(t0, db=-20, d=.6): n = int(d * SR); add(hp(noise(d), 4500) * env(n, .08, .3) * (1 + .7 * tone(23, d)), t0, db)
def sang(t0, noten, db=-19, st=.34):   # weiche Singstimme als Melodie ("ah"), eigene Tonfolge
    for k, m in enumerate(noten):
        d = st * 1.25; n = int(d * SR); q = np.arange(n) / SR; f = hz(m) * (1 + .012 * np.sin(2 * np.pi * 5.6 * q)); x = saw(f, d); add((bp(x, 600, 1100) + .5 * bp(x, 1100, 1700) + .25 * lp(x, 600)) * env(n, .06, .14), t0 + k * st, db)
MEL = [69, 72, 76, 74, 72, 69, 71, 67, 69]
marimba(0, K(2), 132, -13, G1); drohn(K(2), K(4), -17, 49); marimba(K(4), K(9), 124, -14, G2); spann(K(9), K(11), -14, 38, 132); pad([45, 52, 57, 60], K(11), K(14), -19, 900)
marimba(K(14), K(18), 116, -14, G2); spann(K(18), K(24), -13, 38, 132); drohn(K(24), K(26), -19); marimba(K(26), K(28), 136, -12, G1); drohn(K(28), K(30), -18, 49); zart(K(30), K(33), -17, [[45, 52, 57, 60]], .32); zart(K(33), K(37), -16, [[60, 64, 67, 72]], .28)
spann(K(37), K(44), -15, 38, 120); spann(K(44), K(48), -12, 38, 144); pad([45, 52, 57, 60], K(48), K(54), -18, 1000, .4); drohn(K(54), K(57), -17, 49); pad([45, 52, 57, 64], K(57), K(59), -18, 1300, .3); marimba(K(59), END - .3, 124, -13, G1); pad([48, 55, 60, 64, 72], K(63), END, -18, 1700, .5)
menge(0, K(2), -26); st(1, -7); funkel(W(1), -18); schnitt(2); st(3, -7); riser(K(3) - .5, .5, -22); boom(W(3), -10, 1.4); zisch(W(3), -19, .9); schnitt(4); pop(K(4) + .2, -15); st(5, -8); schnitt(6); thud(K(6) + .15, -10); thud(K(6) + .3, -10); quiek(K(6) + .5, -20); schnitt(7); st(8, -9); sang(K(7) + .1, MEL[:3], -21)
schnitt(9); schritte(K(9), K(9) + 1.4, -18, .22); whoosh(W(10) - .3, .35, -11); zischel(W(10) - .1, -16); st(10, -8); quiek(W(10) + .25, -13); quiek(W(10) + .55, -14); quiek(W(10) + .85, -16); schnitt(11); menge(K(11), W(13) - .1, -29); st(13, -9); sang(W(13), MEL[:2], -20, .3)
schnitt(14); schritte(K(14), K(14) + 1.6, -17, .38); st(15, -9); schnitt(16); glocke(K(16) + .1, -19); st(17, -7); klirr(W(17), -19); schnitt(18); zischel(K(18) + .1, -22); st(19, -8); wabbel(W(19) + .15, -19)
schnitt(20); boom(K(20) + .05, -13, 1.6); [zischel(K(20) + .4 + k * .42, -19 + (k % 2) * 2) for k in range(5)]; st(21, -7); schnitt(22); st(23, -9); pling(W(23), 1568, -14); schnitt(24); whoosh(K(24) + .6, .5, -17); pop(K(24) + 1.3, -15); funkel(K(24) + 1.4, -19); st(25, -9)
schnitt(26); menge(K(26), K(28), -24); st(27, -7); funkel(W(27), -17); schnitt(28); kettel_ = [klick(K(28) + .05 * k, -21) for k in range(14)]; st(29, -4); boom(W(29), -8, 1.3); schnitt(30); schritte(K(30), K(32), -19, .34); st(31, -11); schnitt(32); pop(K(32) + .4, -13, 300, 900); schnitt(33); st(34, -10); funkel(W(34), -17); schnitt(35); schritte(K(35), K(37), -16, .18)
schnitt(37); st(39, -6); boom(W(39), -10, 1.5); schnitt(40); regen(K(40), K(44), -26); pop(K(40) + .35, -14); schnitt(42); st(43, -8); glocke(W(43) - .05, -15); schnitt(44); regen(K(44), K(48), -25); schritte(K(44), K(46), -15, .16); schnitt(46)
for k in range(3): boom(W(47) + k * .3125, -7, .5); klirr(W(47) + k * .3125, -22); stempel(W(47) + k * .3125, -7)
schnitt(48); sang(K(48) + .1, MEL[:5], -17, .32); st(49, -11); schnitt(50); regen(K(50), K(51), -25); stempel(K(50) + .25, -10); schnitt(51); schritte(K(51), K(52), -16, .18); stempel(K(51) + .3, -10); schnitt(52); wabbel(K(52) + .1, -16); schnitt(54); donner(K(54) + .1, -15); st(56, -7); boom(W(56), -11, 1.2)
schnitt(57); sang(K(57) + 1.3, MEL[:7], -20, .33); st(58, -10); schnitt(59); st(60, -7); pling(W(60) + .03, 1568, -14); schnitt(61); boom(K(61) + .02, -21, 1.0); st(62, -10); schnitt(63); schritte(K(63) + .1, K(63) + 1.4, -24, .2); stempel(K(63) + .55, -18); sang(W(64) + .42, [69, 72, 76, 81], -17, .3); funkel(W(64) + .7, -18)
'''
open('sfx.py','w').write(s[:i]+neu+s[j:])
