s=open('../laufrad/sfx.py').read().replace('[-1][2] + 1.6;','[-1][2] + 2.4;',1); i=s.index('marimba(0, K(2)'); j=s.index('# ---------------- Mischung')
neu=r'''def st(i, db=-9, v=.05): stempel(W(i) - v, db)
def zischel(t0, db=-20, d=.6): n = int(d * SR); add(hp(noise(d), 4500) * env(n, .08, .3) * (1 + .7 * tone(23, d)), t0, db)
def sang(t0, noten, db=-19, st=.34):   # weiche Singstimme als Melodie ("ah"), eigene Tonfolge
    for k, m in enumerate(noten):
        d = st * 1.25; n = int(d * SR); q = np.arange(n) / SR; f = hz(m) * (1 + .012 * np.sin(2 * np.pi * 5.6 * q)); x = saw(f, d); add((bp(x, 600, 1100) + .5 * bp(x, 1100, 1700) + .25 * lp(x, 600)) * env(n, .06, .14), t0 + k * st, db)
MEL = [69, 72, 76, 74, 72, 69, 71, 67, 69]
def laser(t0, d=.5, db=-15): n = int(d * SR); add((bp(noise(d), 900, 3200) + .4 * saw(110, d)) * (1 + .8 * tone(37, d)) * env(n, .01, d * .4), t0, db)
def amboss(t0, db=-15): klirr(t0, db); thud(t0, db + 3)
laute(0, W(6) - .2, 112, -13, G1); spann(W(6) - .1, W(8) + .3, -13, 38, 120); laute(W(9) - .2, W(12) - .1, 118, -14, G2); spann(W(12), W(14) - .1, -14, 38, 116); drohn(W(14), W(17), -13, 45); spann(W(14), W(17), -15, 38, 92); marimba(W(17), W(20) - .1, 100, -15, G1); marimba(W(20) - .1, W(22) - .1, 116, -14, G2)
laute(W(22) - .1, W(25) - .1, 126, -13, G1); drohn(W(25), W(26), -14, 49); spann(W(25), W(26), -15, 38, 100); laute(W(26), W(29) - .1, 116, -14, G2); drohn(W(29), W(34) - .15, -12, 45); spann(W(30) + .4, W(34) - .15, -12, 38, 150); spann(W(36), W(37), -12, 38, 168)
[grunz(x, -21) for x in (.1, .7, 1.5, 2.2)]; [quiek(x, -25) for x in (.4, 1.9)]; jog(.05, 2.4, -25); whoosh(W(1) - .1, .7, -18); whoosh(W(3) - .1, 2.2, -19); st(4, -14); whoosh(W(4) + .2, 1.2, -13); klirr(W(5) + .9, -24); kasse(W(5) + 1.3, -24)
whoosh(W(6) - .25, .4, -21); quietsch(W(7) - .2, W(7) + .25, -23); whoosh(W(7) + .28, .5, -11); boom(W(8) + .38, -10, 1.2); thud(W(8) + .38, -5); wabbel(W(8) + .5, -18); lacher(W(10) - .2, -17); lacher(W(10) + .2, -19, 380); lacher(W(10) + .5, -20, 240); lacher(W(11) + 1, -23, 340)
whoosh(W(12) - .2, .35, -21); [(thud(x, -14, 140), riesel(x, x + .3, -22)) for x in np.arange(W(13), W(14) + .1, .476)]; whoosh(W(14) - .3, .9, -15); [hammer(x, -24) for x in np.arange(W(14) + .3, W(17) - .2, .52)]; riesel(W(15), W(17), -24); quietsch(W(16) + .9, W(16) + 1.6, -25)
whoosh(W(17) - .25, .35, -20); [riesel(x, x + .12, -21) for x in np.arange(W(17), W(20) - .6, .2)]; stempel(W(20) - .5, -12); whoosh(W(20) - .3, .5, -20); pop(W(21), -16); tek(W(21) + .3, -16)
whoosh(W(22) - .25, .35, -20); jog(W(22) - .1, W(23) + .4, -19); [grunz(x, -19) for x in np.arange(W(22), W(23) + .3, .31)]; [quiek(x, -23) for x in (W(22) + .2, W(22) + .8, W(23) + 1.4)]; whoosh(W(23) - .05, .5, -15); stempel(W(23) + .55, -12); whoosh(W(24) - .1, .6, -15); [thud(W(24) + .15 + .3 * k, -15) for k in range(4)]
whoosh(W(25) - .25, .35, -20); [platsch(W(25) + .1 + .55 * k, -23) for k in range(4)]; whoosh(W(26) - .25, 1.0, -16); funkel(W(27) - .1, -22); lacher(W(28) + .4, -20); lacher(W(28) + .9, -21, 380); klirr(W(28) + 1.2, -22)
whoosh(W(29) - .25, .35, -20); knistern(W(29), W(34) - W(29), -20); whoosh(W(30) - .05, .5, -17); thud(W(30) + .45, -9); zisch(W(30) + .5, -14, 1.0); boom(W(30) + .55, -13, 1); welle(W(31), W(34) - .2, -20); riser(W(32), 1.4, -20); klirr(W(33) + .7, -22); [thud(W(33) + .6 + .2 * k, -12) for k in range(6)]; donner(W(33) + .8, -13, 1.2)
moewe(W(34) + .5, -26); klick(W(35) + .5, -22); [riesel(W(36) + .3 * k, W(36) + .3 * k + .3, -21) for k in range(8)]; drohn(W(36), W(37), -14, 38); whoosh(W(36) + .3, 1.6, -16); knistern(W(36) + .6, 2.0, -16)
boom(W(37), -7, 2.4); donner(W(37) + .05, -9, 2.4); [thud(W(37) + .25 + .13 * k, -11 + (k % 3)) for k in range(18)]; boom(W(37) + 1.5, -8, 2.6); donner(W(37) + 1.5, -10, 2.4); pop(W(37) + .8, -17); pfeife(W(38) + .55, -20)
'''
open('sfx.py','w').write(s[:i]+neu+s[j:])
