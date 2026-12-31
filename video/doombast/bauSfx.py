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
marimba(.05, W(2) - .1, 96, -17, G2); marimba(W(2), W(8), 126, -15, G3); spann(W(8), W(11), -17, 38, 118); drohn(W(11), W(15), -21, 44); drohn(W(16), W(17), -24, 44); marimba(W(17), W(19), 96, -18, G2); drohn(W(19), W(23), -20, 38); marimba(W(23), W(29), 104, -18, G2); drohn(W(29), W(32), -20, 44); marimba(W(32), W(35), 138, -14, G3); marimba(W(35), W(38) - .1, 92, -18, G2); drohn(W(39), W(43), -19, 40); drohn(W(43), EZ + 1.1, -20, 46)
boom(.02, -11, 1.8); funkel(.15, -16); summen(.1, W(1), -23, 90); glocke(W(1) + .1, -17); funkel(W(1) + .3, -18); pop(W(1) + .1, -17, 400, 900)
whoosh(W(2) + .1, .5, -20); boom(W(3) + .05, -13, 1.4); funkel(W(3) + .1, -15); summen(W(3), W(4), -23, 130); whoosh(W(4) + .1, 1.4, -19); glocke(W(5) + .05, -18); thud(W(6) + .3, -9); klirr(W(6) + .32, -18); menge(W(6) + .4, W(7), -21); schritte(W(7), W(8) - .1, -14, .39)
thud(W(8) + .33, -9); klirr(W(8) + .35, -9); klick(W(8) + .4, -16); thud(W(9) + .18, -9); klirr(W(9) + .2, -9); klick(W(9) + .27, -16); pop(W(10) + .5, -17, 700, 250); alarm(W(10) + .7, W(10) + 1.2, -25)
klick(W(11) + .2, -18); pop(W(11) + .4, -16, 700, 200); [piep(W(12) + .05 + .11 * k, -22, 900 + 90 * k) for k in range(4)]; summen(W(12) + .5, W(12) + .8, -16, 110); herz(W(13) + .3, -15); herz(W(13) + 1.0, -14); funkel(W(14) + .1, -17); quietsch(W(15) + .3, W(15) + .42, -21); quietsch(W(15) + 1.0, W(15) + 1.12, -22); [tap(W(16) + .2 + .25 * k, -25) for k in range(3)]
klirr(W(17) + .5, -12); thud(W(17) + .52, -12); zisch(W(17) + .5, -19, .6); schritte(W(18), W(19) - .1, -17, .35); summen(W(18), W(19), -23, 110); riser(W(18) + .2, .8, -19); boom(W(19) + .05, -9, 1.8); grunz(W(19) + .5, -17); funkel(W(20) + .1, -17); glocke(W(20) + .2, -19); grunz(W(20) + .9, -18)
zap(W(21) + .1, -21); summen(W(21), W(23), -26, 140); herz(W(22) + .2, -18); pop(W(23) + .1, -15, 300, 900); funkel(W(23) + .3, -17); [pop(W(24) - .05 + .06 * k, -19, 400 + 60 * k, 900 + 60 * k) for k in range(12)]
zisch(W(25) + .05, -15, 1.3); knistern(W(25), 1.6, -18); boom(W(25) + .1, -14, 1.2); whoosh(W(26) + .05, 1.0, -17); klirr(W(26) + .2, -20); funkel(W(26) + .4, -20); sang(W(27) + .1, [72, 76, 79, 84], -21, .3); lacher(W(27) + .5, -24, 640, 4); glocke(W(28) + .35, -15); funkel(W(28) + .4, -17)
summen(W(29), W(31), -24, 120); zap(W(29) + .2, -21); herz(W(30) + .1, -16); glocke(W(30) + .2, -18); herz(W(31) + .2, -16); funkel(W(31) + .4, -20)
maschine(W(32), W(33) - .1, -19); boom(W(32) + .1, -12, 1.4); klirr(W(32) + .1, -19); funkel(W(32) + .7, -14); [klirr(W(33) + .2 + .25 * k, -20) for k in range(4)]; lacher(W(33) + .3, -20, 170, 5); [klirr(W(34) + .1 + .31 * k, -16) for k in range(6)]; summen(W(34), W(35), -22, 90)
lacher(W(35) + .5, -22, 170, 5); pop(W(36) + .6, -14, 500, 1200); glocke(W(36) + .62, -18); herz(W(37) + .1, -15); herz(W(37) + .6, -15); klick(W(38) + .42, -10); boom(W(38) + .45, -7, 1.6); zap(W(38) + .47, -15)
whoosh(W(39) + .05, 1.4, -14); summen(W(39), W(40), -22, 70); zisch(W(40) + .15, -13, .9); klirr(W(40) + .2, -13); thud(W(40) + .3, -13); pop(W(40) + .5, -16, 500, 120); quietsch(W(41) + .25, W(41) + .5, -19); zisch(W(41) + .3, -16, .8); [klirr(W(41) + .5 + .12 * k, -21) for k in range(4)]; tropf(W(42) + .5, -20); tropf(W(42) + 1.2, -21)
thud(W(43) + .55, -8); klirr(W(43) + .57, -18); funkel(W(44) + .1, -19); sang(W(44) + .4, [69, 72, 76], -25, .4); glocke(W(45) + .05, -20); boom(EZ + .45, -11, .9); glocke(EZ + .47, -17)
'''
open('sfx.py','w').write((s[:i]+neu+s[j:]).replace('(mix * .8 +','(mix * .62 +'))
