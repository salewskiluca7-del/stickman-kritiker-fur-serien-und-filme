s=open('../pulver_en/sfx.py').read(); i=s.index('# Musik\nmarimba(0'); j=s.index('# ---------------- Mischung')
neu=r'''# Musik
def quietsch(a, b, db, st=.45):
    for x in np.arange(a, b - .1, st): d = .22; n = int(d * SR); add(bp(saw(np.linspace(rng.uniform(300, 380), rng.uniform(420, 520), n), d), 500, 1800) * env(n, .06, .1), x, db); thud(x + .05, db + 5, 95)
def pfeife(t0, db): d = .45; n = int(d * SR); add(tone(2300 + 160 * np.sign(tone(24, d)), d) * env(n, .01, .08), t0, db)
def bimmel(t0, db, n=6):
    for k in range(n): d = .3; add((tone(1500, d) + .6 * tone(2260, d) + .4 * tone(3480, d)) * dec(d, 13), t0 + k * .15, db - (k % 2) * 3)
def jog(a, b, db, st=.285): [thud(x, db, 140) for x in np.arange(a, b - .05, st)]; maschine(a, b, db - 12)
marimba(0, K(2), 132, -13, G1); spann(K(2), K(5), -14, 38, 132); marimba(K(5) + .5, K(7), 126, -15, G2)
MA = [50, 0, 57, 62, 60, 57, 53, 0, 57, 60, 57, 53, 48, 0, 55, 60, 59, 55, 50, 57, 0, 62, 57, 53]
laute(K(7), K(14), 150, -16, MA); laute(K(14), K(24), 162, -15, MA); spann(K(24), K(40), -16, 38, 126); marimba(K(40), K(50), 132, -14, G2); laute(K(50), K(55), 160, -15, MA); zart(K(55), K(60), -17, [[57, 60, 64, 69]], .3)
laute(K(60), K(63), 150, -16, MA); pad([45, 52, 57, 60], K(63), K(67), -18, 900); zart(K(63), K(67), -19, [[45, 52, 57, 60]], .4); marimba(K(67), K(70), 132, -14, G1); spann(K(70), K(72), -14, 38, 132)
marimba(K(72), K(80), 116, -13, G2); marimba(K(80), END - .3, 132, -13, G1); pad([48, 55, 60, 64, 72], W(87), END, -18, 1800, .4)
# Effekte
jog(0, K(2), -17); schnitt(2); quietsch(K(2), K(5), -21); stempel(W(3) - .05, -7); boom(W(3) - .05, -13, 1); schnitt(5); jog(K(5), K(7), -18, .2); wuerg(K(5) + .15, -24)
schnitt(7); welle(K(7), K(9), -32, 1); stempel(W(8) - .05, -9); schnitt(9); [tropf(K(9) + .4 + k * .9, -22) for k in range(3)]; schnitt(11); stempel(K(11) + .15, -13); schnitt(12); schritte(K(12), K(12) + 1.1, -18, .27); stempel(W(13) - .05, -10)
schnitt(14); [klick(K(14) + k * .2, -22) for k in range(4)]; pling(W(15) - .05, 1568, -12); funkel(W(15), -17); schnitt(16); pop(K(16) + .1, -13); quietsch(K(16), K(17), -22, .2); schnitt(17); quietsch(K(17), K(20), -18); boom(W(18) - .15, -12, 1.4); stempel(W(18) - .15, -8)
schnitt(20); thud(K(20) + .45, -11); schnitt(21); quietsch(K(21), K(22), -17); whoosh(K(21) + .05, .5, -16); schnitt(22); quietsch(K(22), K(24), -18); stempel(W(22) + .55, -11); stempel(W(23) - .06, -10); schnitt(24); quietsch(K(24), K(26), -21); stempel(W(25) - .05, -9)
schnitt(26); quietsch(K(26), K(30), -20); stempel(W(28) - .05, -9); stempel(W(28) + .3, -8); schnitt(30); quietsch(K(30), K(32), -22); [tick(W(31) + k * .1, -20) for k in range(12)]; stempel(W(31) - .05, -10); schnitt(32); quietsch(K(32), K(34), -20); pfeife(K(32) + .05, -24); stempel(W(33) - .15, -11)
schnitt(34); thud(K(34) + .1, -13, 90); [zisch(K(34) + x, -25, .35) for x in (.15, .7)]; stempel(W(35) - .15, -11); schnitt(36); quietsch(K(36), K(37), -21); schnitt(37); [pop(K(37) + k * .09, -23, 300, 420) for k in range(4)]; zisch(W(38) - .02, -11, .6); stempel(W(38) - .05, -11)
schnitt(40); quietsch(K(40), K(42), -21); [tick(W(41) - .4 + k * .07, -21, 1200 + k * 60) for k in range(18)]; stempel(W(41) + .9, -10); schnitt(42); thud(K(42) + .25, -8, 110); hammer(K(42) + .25, -20); schnitt(44); [(thud(K(44) + k / 5.6 + .12, -9, 100 + 16 * k), pop(K(44) + k / 5.6 + .1, -16, 400 + 90 * k, 800 + 160 * k)) for k in range(8)]; boom(K(44) + 1.4, -13, 1.2)
schnitt(50); quietsch(K(50), K(51), -23); pop(K(50) + .3, -14); schnitt(51); drohn(K(51), K(53), -24, 70); riesel(K(51), K(53), -25); stempel(W(52) - .05, -11); schnitt(53); gluck(K(53), K(55), -15); stempel(W(54) - .05, -11); schnitt(55); welle(K(55), K(58), -27, .5); quietsch(K(55), K(58), -25, .6); stempel(W(57) - .05, -8); [lacher(W(57) + .4, -27, 180, 4)]
schnitt(58); quietsch(K(58), K(60), -20); schnitt(60); [klick(K(60) + k * .13, -23) for k in range(8)]; stempel(W(61) - .1, -10); schnitt(62); quietsch(K(62), K(63), -18); wuerg(K(62) + .1, -28); schnitt(63); thud(K(63) + .1, -12, 90); stempel(W(64) - .05, -12); schnitt(65, -26); quietsch(K(65), K(67), -27, .7); glocke(W(66) - .1, -20)
schnitt(67); hammer(K(67) + .15, -16); menge(W(68) + .3, K(70), -27); [lacher(W(68) + x, -26, f, 5) for x, f in ((0, 220), (.25, 300))]; stempel(W(68) - .05, -8); schnitt(70); quietsch(K(70), K(72), -20, .8); boom(W(71) - .05, -9, 1.6); stempel(W(71) - .05, -9)
schnitt(72); jog(K(72), K(74), -24, .35); stempel(K(72) + .5, -11); pling(W(73), 1318, -20); schnitt(74); jog(K(74), K(80), -20); lacher(K(74) + .4, -28, 340, 4); stempel(W(75) - .05, -11); funkel(W(75), -19)
schnitt(80); jog(K(80), K(82), -19); schnitt(82); kasse(W(82) + .1, -12); jog(K(82), K(83), -22); schnitt(83); jog(K(83), K(85), -21); [tap(K(83) + k * .12, -18) for k in range(4)]; stempel(K(83) + .6, -9); schnitt(85); jog(K(85), W(87), -19); quiek(W(87) + .28, -17); stempel(W(87) - .05, -14); whoosh(W(87) + .2, .45, -11); boom(W(87) + .55, -7, 1); klirr(W(87) + .58, -15); lacher(W(87) + .8, -20, 210, 5)
'''
s=s[:i]+neu+s[j:]
open('sfx.py','w').write(s)
