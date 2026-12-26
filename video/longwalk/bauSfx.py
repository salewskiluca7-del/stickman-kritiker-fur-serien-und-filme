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
spann(.3, W(4), -15, 36, 122); marimba(W(4), W(7), 116, -14, G3); spann(W(7), W(10), -18, 34, 96); marimba(W(10), W(13), 124, -14, G2); spann(W(13), W(15), -16, 38, 118); marimba(W(18), W(22), 128, -13, G3); spann(W(22), W(28), -15, 34, 104); marimba(W(28), W(30), 136, -14, G2); marimba(W(30), W(34), 100, -17, G2); marimba(W(34), W(36), 120, -14, G3); marimba(W(36), W(42), 124, -14, G2); marimba(W(42), W(47), 128, -13, G3); spann(W(47) + .5, EZ, -14, 36, 126)
[schritte(a, b, d, .365) for a, b, d in ((0, W(2), -24), (W(3), W(7), -27), (W(7), W(12), -26), (W(13), W(15), -27), (W(18), W(27) - .3, -27), (W(28), W(32), -26), (W(36), W(42), -26))]
whoosh(0, .35, -14); drohn(W(1) - .2, W(2) + .3, -25, 58); piep(W(1) + .1, -25, 700); boom(W(2) + .3, -4, 1.0); thud(W(2) + .3, -6); klirr(W(2) + .34, -20); schritte(W(2) + .4, W(3) - .1, -18, .16)
whoosh(W(3) - .15, .5, -14); boom(W(3), -11, 1.2); whoosh(W(4) - .15, .35, -15); thud(W(4) + .12, -12); funkel(W(4) + .15, -24)
drohn(W(5), W(7), -27, 55); whoosh(W(6) - .05, .3, -16); stempel(W(6) + .28, -11); whoosh(W(7) - .05, .4, -15); glocke(W(7) + .15, -21); quietsch(W(8) - .1, W(8) + .35, -24); whoosh(W(8), .5, -19); [wabbel(W(9) + .1, -24) for k in range(1)]; glocke(W(9) + .75, -25)
whoosh(W(10) - .15, .9, -13); boom(W(10) + .5, -13, 1.4); [pop(W(11) + .2 + .16 * k, -20, 700 - 80 * k, 300) for k in range(4)]; funkel(W(12) - .1, -20); kasse(W(12) + 1.1, -19); menge(W(12), W(13), -31)
whoosh(W(13) - .15, .35, -15); [[alarm(W(13) + a, W(13) + a + .28, -21), thud(W(13) + a, -13)] for a in (.45, .85, 1.2)]; whoosh(W(15) - .1, .3, -16); funkel(W(15) + .05, -15); glocke(W(16) + .2, -23); boom(W(17) - .05, -7, 1.4); drohn(W(17), W(18), -20, 48); whoosh(W(17) + .15, .4, -17)
whoosh(W(18) - .2, .5, -15); [pop(W(19) + .1 + .14 * k, -20, 500 + 70 * (k % 3), 1100) for k in range(6)]; menge(W(19), W(20), -27); whoosh(W(20) - .1, .3, -18); pop(W(20), -16, 400, 900); klick(W(20) + .4, -21); funkel(W(21), -16)
boom(W(22) - .05, -12, 1.6); [herz(W(22) + .3 + .8 * k, -17) for k in range(4)]; drohn(W(23), W(25), -22, 50); boom(W(24), -9, 1.2); whoosh(W(24), .6, -18)
quietsch(W(25) + .1, W(25) + .4, -24); knistern(W(26) + .1, .3, -19); riser(W(27) - .95, .75, -20); boom(W(27) - .16, -3, 1.3); thud(W(27) - .16, -5); klick(W(27) + .3, -14); stempel(W(27) + .36, -10)
menge(W(28) - .1, W(30) + .1, -22); whoosh(W(28) - .15, .6, -15); [pop(W(29) - .1 + .07 * k, -20, 500 + 60 * k, 1200) for k in range(9)]; glocke(W(29), -21)
whoosh(W(30) - .1, .5, -18); whoosh(W(32) - .15, .4, -17); [tropf(W(32) + .2 + .22 * k, -20) for k in range(5)]; [knistern(W(33) + .13 * k, .1, -20) for k in range(9)]
whoosh(W(34) - .15, .4, -17); [klick(W(34) + .1 + .1 * k, -22 - (k % 3)) for k in range(21)]; glocke(W(35) + .5, -20)
whoosh(W(36) - .1, .4, -17); wabbel(W(36) + .7, -22); [pop(W(37) - .1 + .07 * k, -18, 450 + 60 * k, 1150) for k in range(9)]; whoosh(W(37) + .5, .6, -20)
whoosh(W(38) - .15, .3, -16); klick(W(38) + .42, -9); stempel(W(38) + .42, -10); whoosh(W(39) + .3, .4, -16); [pop(W(39) + .47 + .04 * k, -20, 900 - 50 * k, 300) for k in range(8)]; stempel(W(39) + .55, -14); whoosh(W(40) - .1, .3, -16); thud(W(40) + .22, -9); funkel(W(41) + .15, -22)
quietsch(W(42), W(42) + .25, -24); whoosh(W(43) - .2, .3, -15); stempel(W(43), -8); glocke(W(43), -20); funkel(W(43) + .05, -21); menge(W(43), W(44), -30); pop(W(44), -18, 500, 1000); whoosh(W(45) - .1, .25, -17); thud(W(45) + .12, -15); whoosh(W(46) - .1, .25, -17); klick(W(46) + .15, -20)
boom(W(47), -11, 1.2); drohn(W(47), W(49), -23, 56); quietsch(W(47) + .4, W(47) + .65, -22); [herz(W(48) + .7 * k, -16) for k in range(4)]; whoosh(W(49) - .1, .5, -15); riser(EZ - .75, .7, -19)
[[alarm(EZ + .12 + .28 * k, EZ + .36 + .28 * k, -17), thud(EZ + .12 + .28 * k, -10)] for k in range(3)]; boom(EZ + .12, -5, 1.1); schritte(EZ + .2, DUR - .05, -16, .15)
'''
open('sfx.py','w').write((s[:i]+neu+s[j:]).replace('(mix * .8 +','(mix * .62 +'))
