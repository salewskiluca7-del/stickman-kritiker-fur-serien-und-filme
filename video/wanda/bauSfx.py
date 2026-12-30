s=open('../laufrad/sfx.py').read().replace('[-1][2] + 1.6;','[-1][2] + 1.25;',1); i=s.index('marimba(0, K(2)'); j=s.index('# ---------------- Mischung')
a=open('../doom4/bauSfx.py').read(); neu=a[a.index("def st(i"):a.index("marimba(0, W(4)")]
neu+=r'''
def bruell(t0, d, db):  # tiefes Hai-/Monstergrollen
    n = int(d * SR); q = np.arange(n) / SR; add(lp(saw(62 + 9 * np.sin(2 * np.pi * 5 * q), d) + .8 * noise(d), 520) * (1 + .6 * tone(19, d)) * env(n, .12, d * .4), t0, db)
def ticken(a, b, db=-22, dt=.12):
    for k in range(int((b - a) / dt)): klick(a + k * dt, db)
EZ = DUR - 1.25
def stich(t0, db=-6): whoosh(t0 - .12, .3, db - 6); klirr(t0, db - 6); thud(t0, db); boom(t0, db - 5, 1.2)
def luke(t0, db=-13): stempel(t0, db); whoosh(t0, .4, db - 3); klirr(t0 + .3, db - 9)
spann(.05, W(2) - .1, -14, 34, 118); marimba(W(2), W(4), 132, -15, G3); marimba(W(4), W(5), 80, -18, G2); marimba(W(5), W(7), 126, -14, G3); marimba(W(7), W(9) + .7, 104, -17, G2); drohn(W(9) + .7, W(10), -20, 44); marimba(W(10), W(12), 96, -20, G2); marimba(W(12), W(13) + .7, 124, -17, G3); spann(W(14), W(16), -13, 34, 140); drohn(W(16), W(17), -20, 40); spann(W(17), W(20), -20, 36, 80); riser(W(20) + .1, W(21) - W(20) + .3, -17); marimba(W(22) + .2, W(26), 140, -13, G3); marimba(W(26), W(28), 96, -17, G2); spann(W(28), W(30), -17, 38, 120); spann(W(30), W(33), -13, 38, 152); drohn(W(33), W(34), -20, 41); spann(W(34), W(35), -18, 34, 92); drohn(W(35), W(36) + .1, -24, 36); spann(W(37), EZ + .2, -13, 34, 150)
summen(.05, W(1), -21, 90); zap(.05, -15); boom(.55, -9, 1.3); whoosh(.55, .6, -13); [whoosh(.75 + .22 * k, .5, -21, 300, 3000, False) for k in range(5)]; thud(1.75, -15); thud(1.95, -16); whoosh(W(1) - .05, .4, -18); zap(W(1) + .3, -19)
glocke(W(2) + .1, -19); menge(W(2) + .1, W(3) - .2, -23); funkel(W(2) + .5, -18); zap(W(3) + .5, -18); pop(W(3) + .85, -12, 300, 900); [quietsch(W(4) - .2 + .15 * k, W(4) - .12 + .15 * k, -23) for k in range(2)]; lacher(W(4) - .15, -27, 420, 2)
tropf(W(4) + .5, -20); tropf(W(4) + 1.1, -21); summen(W(5), W(6), -21, 110); riser(W(5) + .3, W(6) - W(5) - .3, -19); pop(W(6) + .02, -13, 300, 900); pop(W(6) + .16, -14, 400, 1000); lacher(W(6) + .6, -23, 560, 5); funkel(W(6) + .2, -17)
[zap(W(7) + .4 + .28 * k, -21, .12) for k in range(4)]; funkel(W(8) + .1, -18); summen(W(8), W(9) - .1, -24, 130); boom(W(9) + .75, -14, 1.2); zisch(W(9) + .76, -17, .9); klirr(W(9) + .8, -21)
[quietsch(W(10) + .1 + .15 * k, W(10) + .2 + .15 * k, -21) for k in range(8)]; pop(W(11) + .1, -18, 900, 300); funkel(W(11) + .1, -26); schritte(W(12), W(13) - .1, -24, .3); [quietsch(W(12) + .5 + .5 * k, W(12) + .6 + .5 * k, -31) for k in range(3)]; [tap(W(13) + .15 + .16 * k, -23) for k in range(4)]; stich(W(13) + .78, -15); klirr(W(13) + 1.05, -12)
bruell(W(14) + .1, 1.2, -16); zap(W(14) + .3, -14); zap(W(14) + .9, -15); alarm(W(15), W(16) - .1, -23); [boom(W(15) + .1 + .4 * k, -15, .6) for k in range(4)]; [klirr(W(15) + .3 + .5 * k, -18) for k in range(3)]; whoosh(W(15) + .1, 1.0, -14); [thud(W(16) + .1 + .14 * k, -9) for k in range(3)]; glocke(W(16) + .6, -16)
menge(W(17) + .1, W(18), -22); stempel(W(17) + .5, -18); klick(W(18) + .3, -18); pop(W(19) + .02, -16, 400, 800); pop(W(19) + .12, -16, 300, 600); herz(W(20) + .1, -17); herz(W(20) + .7, -16); boom(W(21) + .15, -10, 1.6); zisch(W(21) + .2, -18, 1.0)
funkel(W(22) + .15, -14); whoosh(W(22) + .1, .8, -13); thud(W(22) + .9, -13); sang(W(22) + .5, [69, 72, 76], -24, .3); quiek(W(23) + .3, -20); [quietsch(W(23) + .2 + .2 * k, W(23) + .27 + .2 * k, -24) for k in range(3)]; glocke(W(23) + 1.1, -17); menge(W(23) + 1.0, W(23) + 1.7, -23); schluck(W(23) + 2.1, -19); lacher(W(24) + .3, -21, 540, 5); pling(W(25) + .3, 880, -20); pling(W(25) + .6, 1109, -21)
quietsch(W(26) + .3, W(26) + .5, -21); [klick(W(27) + .1 + .2 * k, -19) for k in range(9)]; [whoosh(W(28) + .1 + .14 * k, .2, -20) for k in range(8)]; [tek(W(28) + .2 + .14 * k, -20) for k in range(7)]; klirr(W(29) + .3, -10); zisch(W(29) + .3, -15, .4); bruell(W(29) + .4, .7, -16)
[quietsch(W(30) + .05 + .1 * k, W(30) + .11 + .1 * k, -21) for k in range(6)]; pop(W(30) + .6, -12, 800, 200); klirr(W(30) + .62, -17); schritte(W(31), W(32), -11, .08); menge(W(31), W(32), -18); boom(W(31) + .5, -15, .6); klirr(W(32) + .2, -9); boom(W(32) + .3, -9, 1.6); donner(W(32) + .4, -14, 1.4); [klirr(W(32) + .6 + .3 * k, -17) for k in range(4)]
zisch(W(33) + .55, -16, 1.1); funkel(W(33) + .6, -20); tropf(W(33) + 1.2, -19); zap(W(34) + .5, -14); summen(W(34) + .5, W(35), -21, 80); herz(W(35) + .2, -17); herz(W(35) + .9, -16); herz(W(35) + 1.5, -15)
riser(W(37) - .75, .4, -16); boom(W(37) - .33, -7, 1.6); whoosh(W(37) - .33, .8, -10); zap(W(37) - .3, -14); summen(W(37), W(38), -20, 70); alarm(W(38), EZ, -26); [whoosh(W(38) + .1 + .2 * k, .5, -19, 300, 3000, False) for k in range(6)]; [thud(W(38) + .9 + .3 * k, -13) for k in range(4)]; menge(W(38), EZ + .8, -20)
whoosh(EZ - .1, .75, -10, 300, 3000, False); thud(EZ + .62, -6); boom(EZ + .62, -9, .6); quietsch(EZ + .7, EZ + .85, -13)
'''
open('sfx.py','w').write((s[:i]+neu+s[j:]).replace('(mix * .8 +','(mix * .62 +'))
