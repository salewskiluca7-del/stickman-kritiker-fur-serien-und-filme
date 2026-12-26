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
spann(.6, W(4), -15, 36, 118); marimba(W(4), W(8), 124, -13, G3); marimba(W(8), W(13), 132, -13, G2); spann(W(13), W(16), -17, 38, 120); spann(W(16), W(17) + .35, -13, 36, 128); marimba(W(20), W(26), 112, -14, G2); marimba(W(26), W(30), 134, -12, G3); marimba(W(33), W(38), 130, -13, G3); spann(W(39) + .3, W(42), -18, 36, 100); marimba(W(43), EZ + 1.1, 140, -11, G3)
klirr(.0, -9); klirr(.08, -14); whoosh(0, .4, -11); boom(.02, -8, 1.0); thud(.55, -9); [klirr(.5 + .16 * k, -25) for k in range(4)]; [tap(1.0 + .14 * k, -24) for k in range(6)] if 'tap' in globals() else None
glocke(W(1) + .75, -24); [klick(W(1) + .8 + .1 * k, -25) for k in range(4)]; funkel(W(2) + .7, -21); whoosh(W(3) - .2, .3, -17); [[whoosh(W(3) + .25 + .1 * k, .18, -24), pop(W(3) + .3 + .1 * k, -21, 420 + 35 * k, 900 + 60 * k)] for k in range(12)]
boom(W(4), -11, 1.2); whoosh(W(5) - .1, .35, -14); funkel(W(5) + .15, -17); [pop(W(6) + .33 * k, -19, 500 + 60 * k, 1100) for k in range(3)]; whoosh(W(7) - .15, .5, -15); [pop(W(7) + .05 * k, -21, 500 + 70 * k, 1200) for k in range(8)]
schritte(W(8) + .2, W(9) + .3, -25, .27); [[whoosh(W(k), .28, -23), knistern(W(k) + .1, .3, -19), pop(W(k) + .1, -17, 400, 900)] for k in (9, 10, 11, 12)]; [[piep(W(13) + .1 + .5 * k, -25, 660), piep(W(13) + .35 + .5 * k, -25, 520)] for k in range(5)]; quietsch(W(12) + .5, W(12) + .75, -24); funkel(W(15) + .3, -26)
whoosh(W(16) + .1, .6, -21); schritte(W(16) + .2, W(16) + 1.1, -21, .22); stich(W(17) + .45, -4); whoosh(W(18) - .1, .5, -12); thud(W(18) + .75, -10); boom(W(19) - .05, -8, 1.4); quietsch(W(19) + .5, W(19) + .8, -25)
[knistern(W(20) + .35 * k, .15, -22) for k in range(4)]; [pop(W(21) - .25 + .06 * k, -18, 480 + 60 * k, 1100) for k in range(8)]; whoosh(W(23) + .05, .25, -21); funkel(W(23) + .25, -23); whoosh(W(24) + .05, .3, -23); thud(W(24) + .1, -21); pop(W(25), -17, 600, 1300)
whoosh(W(26) - .15, .4, -13); boom(W(26) - .05, -9, 1.0); [pop(W(26) + .2 + .085 * k, -19, 450 + 50 * k, 1100 + 40 * k) for k in range(12)]; stempel(W(27) - .02, -13); riser(W(28) - .9, .85, -20); stempel(W(28) + .02, -5); kasse(W(28) + .05, -13); boom(W(28) + .02, -6, 1.2); funkel(W(28) + .3, -19); whoosh(W(29), .3, -23); glocke(W(29) + .1, -22)
whoosh(W(30), .3, -25); boom(W(31), -9, 1.0); quietsch(W(31) + .1, W(31) + .35, -26); klick(W(32) + .45, -15); glocke(W(32) + .5, -24); whoosh(W(33), .2, -18); [tick(W(33) + .25 + .075 * k, -21) for k in range(12)]; kasse(W(34) + .55, -17); funkel(W(34) + .6, -22)
whoosh(W(35), .4, -24); whoosh(W(37) - .35, .4, -11); thud(W(37) + .06, -3); boom(W(37) + .06, -8, .9); klirr(W(37) + .1, -24); quietsch(W(38) + .1, W(38) + .3, -25); whoosh(W(38) + .3, .45, -13); herz(W(39) + .3, -17); knistern(W(40) + .25, .35, -19); whoosh(W(40) + .2, .3, -17); whoosh(W(42) - .1, .25, -18)
stempel(EZ + .1, -4); boom(EZ + .1, -5, 1.2); whoosh(EZ, .35, -11); [pop(EZ + .15 + .06 * k, -16, 500 + 80 * k, 1200) for k in range(7)]; funkel(EZ + .2, -14); kasse(EZ + .45, -15)
'''
open('sfx.py','w').write((s[:i]+neu+s[j:]).replace('(mix * .8 +','(mix * .62 +'))
