s=open('../laufrad/sfx.py').read(); i=s.index('marimba(0, K(2)'); j=s.index('# ---------------- Mischung')
neu=r'''def motor(a, b, db, f=62):
    d = b - a; n = int(d * SR); q = np.arange(n) / SR; ff = f * (1 + .16 * np.sin(2 * np.pi * 1.7 * q)) ; x = saw(ff, d) + .7 * saw(ff * 2.01, d) + .5 * noise(d); add(bp(x, 90, 2600) * (1 + .35 * tone(f / 2, d)) * env(n, .04, .1), a, db)
def saegen(a, b, db, st=.2):
    for k, x in enumerate(np.arange(a, b - .1, st)): d = st * .85; n = int(d * SR); add(bp(noise(d), 1100 + 500 * (k % 2), 5200) * env(n, .03, .06) * (1 + .6 * tone(70, d)), x, db)
def kettel(a, b, db, r=22): [klick(x, db - (k % 3) * 2) for k, x in enumerate(np.arange(a, b, 1 / r))]
def saeugling(t0, db):
    for k in range(2): d = .42; n = int(d * SR); f = np.concatenate([np.linspace(430, 620, n // 3), np.linspace(620, 420, n - n // 3)]); add(bp(saw(f, d), 500, 3000) * env(n, .04, .14), t0 + k * .5, db)
def st(i, db=-9, v=.05): stempel(W(i) - v, db)
MA = [50, 0, 57, 62, 60, 57, 53, 0, 57, 60, 57, 53, 48, 0, 55, 60, 59, 55, 50, 57, 0, 62, 57, 53]
marimba(0, K(3), 132, -14, G1); spann(K(3), K(5), -14, 38, 132); laute(K(5), K(10), 146, -16, MA); pad([45, 52, 57, 60], K(10), K(12), -18, 900); zart(K(10), K(12), -19, [[45, 52, 57, 60]], .4); marimba(K(12), K(16), 120, -15, G2); spann(K(16), K(23), -16, 38, 126)
laute(K(23), K(32), 156, -15, MA); marimba(K(32), K(40), 138, -13, G1); laute(K(40), K(44), 162, -15, MA); spann(K(44), K(50), -15, 38, 132); zart(K(50), K(53), -16, [[60, 64, 67, 72]], .28); marimba(K(53), K(55), 116, -15, G2)
spann(K(55), K(61), -16, 38, 126); marimba(K(61), K(66), 132, -13, G1); marimba(K(66), K(72), 120, -13, G2); marimba(K(72), END - .3, 136, -13, G1); pad([48, 55, 60, 64, 72], W(77), END, -18, 1800, .4)
motor(0, K(2), -19); riesel(0, K(2), -27); schnitt(2); st(2, -8); boom(W(2), -14, 1); stempel(K(2) + .3, -11); stempel(K(2) + .42, -11); schnitt(3); schritte(K(3), K(3) + .7, -17, .2); motor(K(3) + .7, K(4), -22); schnitt(4); st(4, -6); boom(K(4) + .05, -11, 1.4); quiek(K(4) + .2, -18)
schnitt(5); welle(K(5), K(7), -31, 1); st(6, -9); glocke(W(6) - .05, -22); schnitt(7); schnitt(8); st(8, -9); [wuerg(K(8) + x, -25) for x in np.arange(.2, K(10) - K(8) - .6, .7)]; schnitt(10); stempel(K(10) + .05, -11); schnitt(11, -26); glocke(K(11) + .1, -17)
schnitt(12); pop(K(12) + .3, -14); schnitt(13); st(15, -7); wabbel(W(15), -15); funkel(W(15) + .1, -19); saeugling(W(15) + .15, -26); schnitt(16); st(17, -10, .12); klirr(W(17) - .1, -19); schnitt(18); saegen(K(18), K(20), -21, .24); st(19, -9, .12)
schnitt(20); saegen(K(20), K(21), -23, .62); [tick(K(20) + k * .22, -20) for k in range(int((K(21) - K(20)) / .22))]; stempel(K(20) + .1, -12); schnitt(21); quiek(K(21) + .1, -14); quiek(K(21) + .38, -16); st(22, -8); boom(W(22) - .05, -13, 1)
schnitt(23); st(24, -11, .3); st(24, -11, -.15); schnitt(25); kettel(K(25), K(25) + .7, -17, 34); stempel(K(25) + .1, -12); schnitt(27); [tick(K(27) + .1 + k * .3, -16, 1500 + 500 * (k % 2)) for k in range(int((K(28) - K(27)) / .3))]; schnitt(28); klirr(W(29) - .25, -15); st(29, -9); schnitt(30); hammer(W(31) - .02, -15); hammer(W(31) + .08, -17); st(31, -11, .1)
schnitt(32); whoosh(K(32), .35, -13); saegen(K(32), K(32) + .3, -16, .3); stempel(K(32), -11); st(33, -10); whoosh(W(33) - .1, .35, -13); saegen(W(33) - .1, W(33) + .3, -16, .3); schnitt(34); st(35, -9, .12); st(36, -9, .12); schnitt(37); saegen(K(37), W(38), -17, .17); st(38, -8); boom(W(38), -12, 1); klirr(W(38), -20)
schnitt(40); stempel(K(40) + .35, -11); schnitt(41); st(41, -9); quietsch(K(41) + .1, K(43), -25, .45); kettel(K(41) + .1, K(43), -21, 26); schnitt(43); kettel(K(43), K(44), -18, 34); maschine(K(43), K(44), -25); schnitt(44); kettel(K(44), K(50), -24, 26); motor(K(44) + .3, K(50), -25); st(45, -9, .12)
schnitt(50); piep(K(50) + .2, -28); piep(K(50) + .9, -28); schnitt(51); saeugling(K(51) + .2, -24); st(52, -9); funkel(W(52), -17); schnitt(53); pop(W(54), -9, 300, 900); zisch(W(54), -17, .5); stempel(W(54) + .05, -11)
schnitt(55); welle(K(55), K(57), -31, 1); st(56, -7); boom(W(56) - .05, -12, 1.4); schnitt(57); st(58, -11); st(60, -9); pling(W(60), 1568, -13); schnitt(61); stempel(K(61) + .2, -11); klick(W(62) - .06, -12); st(62, -8); schnitt(63); motor(K(63), K(65), -18, 44); saegen(K(63), K(65), -25, .15); stempel(K(63) + .05, -9)
schnitt(65); knistern(K(65), .7, -10); whoosh(K(65) + .5, .8, -10, 200, 1600); boom(min(K(65) + 1.3, K(66) - .05), -7, 1.6); schnitt(66); motor(K(66), W(67) - .05, -23, 50); st(67, -6); boom(W(67), -8, 1.4); schnitt(68); schritte(K(68), K(70), -17, .3); st(69, -9); motor(K(68), K(70), -28, 50)
schnitt(70); motor(K(70), K(72), -20); stempel(K(70) + .3, -11); st(71, -9); schnitt(72); schritte(K(72), K(74), -19, .3); motor(K(72), K(74), -24); schnitt(74); motor(K(74), W(75) + .1, -26); whoosh(W(75), .3, -13); pop(W(75) + .25, -10); schnitt(76); schritte(K(76), K(76) + .45, -17, .15); motor(K(76), END - .4, -20); quiek(W(77) + .15, -13); st(77, -9, -.15); schritte(W(77) + 1.0, END - .1, -13, .11); lacher(W(77) + .75, -21, 210, 4)
'''
open('sfx.py','w').write(s[:i]+neu+s[j:])
