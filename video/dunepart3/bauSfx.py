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
spann(.2, W(4), -15, 38, 120); marimba(W(4), W(7), 112, -14, G3); spann(W(7), W(11), -16, 33, 84); spann(W(11), W(14), -16, 36, 112); marimba(W(14), W(15), 138, -14, G3); spann(W(15), W(18), -17, 38, 96); marimba(W(18), W(20), 132, -14, G2); spann(W(20), W(25), -16, 36, 108); marimba(W(25), W(29), 116, -14, G2); spann(W(29), W(34), -14, 34, 116); marimba(W(34), W(39), 130, -14, G3); marimba(W(39), W(43), 118, -14, G2); marimba(W(43), W(48), 126, -14, G3); spann(W(48), EZ, -14, 38, 128)
bruell(0, .9, -13); drohn(0, W(4), -21, 48); welle(0, W(4), -25) if welle.__code__.co_argcount > 2 else None; boom(.02, -8, 1.0); [thud(.7 + .62 * k, -19) for k in range(6)]; whoosh(W(3) - .15, .4, -15); boom(W(3), -8, 1.4)
whoosh(W(4) - .15, .5, -14); boom(W(4), -11, 1.3); menge(W(4), W(6), -27); glocke(W(5) + .1, -21); funkel(W(6) + .1, -20)
whoosh(W(7) - .15, .5, -17); boom(W(8), -9, 1.8); [tick(W(8) + .4 + .11 * k, -25) for k in range(14)]; drohn(W(8), W(11), -23, 46); boom(W(10), -10, 1.4)
whoosh(W(11) - .15, .35, -17); [klirr(W(12) + .02 + .09 * k, -22) for k in range(4)]; [herz(W(12) + .6 + .7 * k, -18) for k in range(4)]; boom(W(14) - .05, -11, .9); menge(W(14) - .1, W(15), -23); [pop(W(14) + .1 * k, -22, 500 + 50 * k, 1100) for k in range(6)]
whoosh(W(15) - .15, .6, -17); whoosh(W(16) - .05, .4, -18); boom(W(17), -13, 1.2); [klirr(W(18) + .05 + .48 * k, -19) for k in range(3)]; pop(W(19), -17, 400, 900); [knistern(W(19) + .3 + .2 * k, .12, -21) for k in range(3)]
whoosh(W(20) - .15, .5, -17); drohn(W(20), W(21), -23, 50); [[whoosh(x - .1, .22, -17), zap(x, -20)] for x in (W(21) + .25, W(21) + .7, W(21) + 1.1, W(22) - .02, W(23) - .02, W(24) - .05)]; boom(W(24), -11, 1.1)
boom(W(25), -10, 1.6); schritte(W(25), W(25) + 1.0, -17, .34); quietsch(W(26), W(26) + .25, -25); whoosh(W(28) - .15, .3, -17); knistern(W(28) + .1, .2, -17); knistern(W(28) + .35, .2, -17)
whoosh(W(29) - .15, .6, -14); drohn(W(29), W(33) + .3, -17, 41); boom(W(29) + .3, -9, 1.8); drohn(W(30), W(32), -15, 36); [pop(W(31) + .07 * k, -21, 600 + 40 * k, 1300) for k in range(10)]; riser(W(33) - .55, .8, -18); boom(W(33) + .32, -2, 1.5); thud(W(33) + .32, -4)
whoosh(W(34) - .15, .35, -17); [pop(W(34) + .1 + .16 * k, -20, 480 + 50 * k, 1050) for k in range(10)]; [knistern(W(36) + .1 + .18 * k, .12, -21) for k in range(4)]; whoosh(W(37), 1.2, -13); whoosh(W(38), .8, -16)
whoosh(W(39) - .15, .35, -18); whoosh(W(40) - .15, .35, -16); thud(W(40) + .28, -9); glocke(W(41), -22); menge(W(41), W(42), -28); whoosh(W(42) - .15, .35, -16); thud(W(42) + .28, -10); boom(W(42) + .28, -13, 1.2)
whoosh(W(43) - .15, .4, -16); drohn(W(43), W(48), -25, 48); [thud(W(43) + .62 * k, -22) for k in range(9)]; whoosh(W(44) - .2, .3, -16); stempel(W(44), -9); glocke(W(44), -20); funkel(W(44) + .05, -21); boom(W(47) + .4, -12, 1.4)
drohn(W(48), EZ, -20, 45); bruell(W(49) + .1, .8, -15); boom(W(49) + .1, -8, 1.1); riser(EZ - .7, .7, -18); boom(EZ + .1, -3, 1.0); whoosh(EZ, .7, -10); pop(EZ + .32, -13, 350, 900)
'''
open('sfx.py','w').write((s[:i]+neu+s[j:]).replace('(mix * .8 +','(mix * .62 +'))
