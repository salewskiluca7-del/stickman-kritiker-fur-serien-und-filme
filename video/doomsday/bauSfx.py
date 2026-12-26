s=open('../laufrad/sfx.py').read().replace('[-1][2] + 1.6;','[-1][2] + 1.25;',1); i=s.index('marimba(0, K(2)'); j=s.index('# ---------------- Mischung')
a=open('../doom4/bauSfx.py').read(); neu=a[a.index("def st(i"):a.index("marimba(0, W(4)")]
neu+=r'''
def bruell(t0, d, db):  # tiefes Hai-/Monstergrollen
    n = int(d * SR); q = np.arange(n) / SR; add(lp(saw(62 + 9 * np.sin(2 * np.pi * 5 * q), d) + .8 * noise(d), 520) * (1 + .6 * tone(19, d)) * env(n, .12, d * .4), t0, db)
def ticken(a, b, db=-22, dt=.12):
    for k in range(int((b - a) / dt)): klick(a + k * dt, db)
EZ = We(len(WO) - 1) if 'WO' in globals() else W(53) + 1.6
def stich(t0, db=-6): whoosh(t0 - .12, .3, db - 6); klirr(t0, db - 6); thud(t0, db); boom(t0, db - 5, 1.2)
def luke(t0, db=-13): stempel(t0, db); whoosh(t0, .4, db - 3); klirr(t0 + .3, db - 9)
marimba(0, W(3), 100, -21, G2); drohn(.3, W(3), -22, 41); spann(W(3), W(7), -11, 36, 150); marimba(W(9), W(16), 134, -11, G3); marimba(W(16), W(21), 122, -12, G2); spann(W(21), W(26), -13, 34, 104); spann(W(26), W(30), -9, 38, 140); drohn(W(30), W(34), -15, 44); marimba(W(34), W(42), 126, -12, G2); spann(W(42), W(43), -15, 38, 130); marimba(W(43), W(51), 126, -12, G3); spann(W(51), W(53), -16, 36, 110); drohn(W(53) - .1, EZ + .9, -11, 39)
whoosh(0, .32, -9); thud(.3, -9); klirr(.32, -20); boom(.31, -14, 1.0); boom(W(1) + .1, -13, .9); bruell(W(2) - .2, .6, -28); herz(W(2) + .4, -20)
whoosh(W(3) - .05, .5, -17); boom(W(3) + .1, -13, 2); welle(W(4), W(7), -15, 2); riser(W(5), W(7) - W(5), -13); [thud(W(6) + .12 * k, -14 + k * .5, 70) for k in range(8)]; boom(W(7) - .02, -1, 2.4); knistern(W(7), 1.0, -13); wabbel(W(8), -17)
[[whoosh(W(k) - .1, .3, -13), thud(W(k) + .22, -7), thud(W(k) + .3, -9), thud(W(k) + .38, -10), glocke(W(k) + .24, -20)] for k in (11, 12, 13, 14)]; menge(W(11), W(16), -26); quietsch(W(15) + .1, W(15) + .6, -22); quietsch(W(15) + .9, W(15) + 1.3, -30)
whoosh(W(17) - .15, .25, -13); glocke(W(17) + .1, -19); [[whoosh(W(18) + x - .1, .25, -13), thud(W(18) + x + .1, -6), klirr(W(18) + x + .1, -19)] for x in (.05, .62, 1.16, 1.66)]; [tick(W(19) + .1 + .2 * k, -22) for k in range(5)]
[[piep(W(20) + .1 + x, -19, f), piep(W(20) + .1 + x, -20, f * 1.26)] for x, f in ((0, 330), (.28, 392), (.5, 330), (.86, 294), (1.04, 294))]; menge(W(20) - .1, W(21), -19)
boom(W(22) - .1, -5, 2); [boom(W(22) + .35 + .42 * k, -11, .7) for k in range(7)]; whoosh(W(24), .6, -13); riser(W(25) + .1, W(26) - W(25) - .2, -14); boom(W(26) - .1, -3, 2); glocke(W(26) - .05, -14); whoosh(W(26) - .1, .7, -10); bruell(W(27), .7, -18); summen(W(28) - .1, W(30), -24, 120); funkel(W(28), -20)
klirr(W(31) - .12, -11); glocke(W(31) - .1, -15); zap(W(33) - .1, -15); boom(W(33) + .25, -4, 1.8); klirr(W(33) + .27, -13); herz(W(34), -10); herz(W(34) + .4, -11); [pop(W(35) + .05 * k, -23, 500 + 70 * k, 1100 + 60 * k) for k in range(8)]; funkel(W(35), -25)
stempel(W(37), -9); quietsch(W(38) - .1, W(38) + .22, -21); stempel(W(38) + .32, -1); boom(W(38) + .34, -5, 1); whoosh(W(38) + .36, .6, -11); thud(W(38) + .92, -7)
thud(W(39) - .1, -9); [tropf(W(39) + .1 * k, -19) for k in range(15)]; [[boom(W(40) + .1 + .26 * k, -8, .5), alarm(W(40) + .1 + .26 * k, W(40) + .22 + .26 * k, -24)] for k in range(6)]
riser(W(42) + .2, W(43) - W(42) - .2, -14); stempel(W(43), -5); glocke(W(43) + .02, -19); klick(W(44), -14); whoosh(W(44) - .02, .25, -23); pop(W(45), -13, 500, 1300); whoosh(W(46) - .15, .25, -12); stempel(W(46) + .05, -6); funkel(W(46) + .1, -19)
whoosh(W(47) - .2, .4, -14); funkel(W(48), -20); whoosh(W(49), .6, -12); kasse(W(50) + .1, -15); [pop(W(50) + .2 + .05 * k, -19, 600 + 60 * k, 1200) for k in range(6)]
whoosh(W(51) - .2, .4, -15); boom(W(53) - .1, -9, 2); herz(W(53) + .4, -13); herz(W(53) + .85, -12); riser(W(53) + .3, EZ + .1 - W(53) - .3, -19); stempel(EZ + .12, -1); boom(EZ + .13, -1, 1.2); klirr(EZ + .14, -8)
'''
open('sfx.py','w').write((s[:i]+neu+s[j:]).replace('(mix * .8 +','(mix * .62 +'))
