s=open('../eisen/sfx.py').read()
s=s.replace("WJ = json.load(open('woerter.json'))","WJ = json.load(open('zeit.json'))").replace("DUR = 77.2;","DUR = json.load(open('woerter.json'))[-1][2] + 1.6;").replace("END = 77.1","END = DUR - .1")
i=s.index("R1 = [62"); j=s.index("# ---------------- Mischung")
neu='''
def marimba(a, b, bpm, db, riff, trommel=True):   # verspielter Groove: Zupfer, Bass, Snap
    B = 60 / bpm / 2
    for k, t0 in enumerate(np.arange(a, b - .08, B)):
        m = riff[k % len(riff)]
        if m: d = .5; M((tone(hz(m), d) + .35 * tone(hz(m) * 4, d) * dec(d, 30)) * dec(d, 9) + pluck(hz(m), d) * .35, t0, db - 3)
        if k % 4 == 0: d = .28; M(lp(saw(hz(riff[0] - 24 if (k // 8) % 2 == 0 else riff[0] - 29), d), 420) * dec(d, 6), t0, db - 1)
        if trommel:
            if k % 8 in (0, 5): kick(t0, db + 1)
            if k % 8 == 4: tek(t0, db - 5); M(bp(noise(.1), 900, 5000) * dec(.1, 30), t0, db - 6)
            hat(t0, db - (14 if k % 2 else 18))
G1 = [60, 0, 64, 67, 0, 64, 69, 67, 60, 0, 64, 67, 72, 0, 69, 67]; G2 = [65, 0, 69, 72, 0, 69, 74, 72, 67, 0, 71, 74, 0, 71, 76, 74]; G3 = [57, 0, 60, 64, 0, 60, 65, 64, 57, 0, 60, 64, 69, 0, 67, 64]
def gluck(a, b, db):   # Flüssigkeit läuft
    t = a
    while t < b - .1: d = .09; f = rng.uniform(260, 620); add(tone(np.linspace(f, f * 1.7, int(d * SR)), d) * dec(d, 30), t, db + rng.uniform(-4, 1)); t += rng.uniform(.05, .13)
    d = b - a; add(bp(noise(d), 500, 3500) * env(int(d * SR), .1, .15), a, db - 9)
def muh(t0, db=-13): d = .85; n = int(d * SR); f = np.concatenate([np.linspace(150, 185, n // 3), np.linspace(185, 135, n - n // 3)]); x = saw(f, d); add((lp(x, 520) * 1.2 + bp(x, 700, 1100) * .7) * env(n, .12, .25), t0, db)
def quiek(t0, db=-17): d = .28; n = int(d * SR); f = np.concatenate([np.linspace(700, 1300, n // 2), np.linspace(1300, 800, n - n // 2)]); add(bp(saw(f, d), 700, 3800) * env(n, .02, .1), t0, db)
def wabbel(t0, db=-15): d = .6; n = int(d * SR); q = np.arange(n) / SR; add(tone(210 + 90 * np.sin(2 * np.pi * 9 * q) * np.exp(-q * 3), d) * dec(d, 5), t0, db)
def riesel(a, b, db): d = b - a; add(hp(noise(d), 4500) * env(int(d * SR), .12, .2), a, db)
def schritte(a, b, db, st=.27): [thud(x, db, 150) for x in np.arange(a, b - .05, st)]
def menge(a, b, db): d = b - a; n = int(d * SR); add(bp(noise(d), 350, 1300) * (1 + .5 * tone(5.3, d)) * env(n, .15, .2), a, db)
def maschine(a, b, db): d = b - a; n = int(d * SR); add((lp(saw(58, d), 260) + .5 * lp(noise(d), 400)) * (1 + .3 * tone(4, d)) * env(n, .15, .2), a, db)
def schnitt(k, db=-21): whoosh(K(k) - .2, .32, db)
# Musik
marimba(0, K(5), 126, -13, G1); marimba(K(5) + .75, K(15), 126, -15, G2); marimba(K(15), K(31), 118, -16, G1); marimba(K(31), K(53), 126, -16, G3); marimba(K(53), K(66), 126, -15, G2)
marimba(K(66), K(76), 132, -14, G1); pad([48, 55, 60, 64], K(76), K(92), -21, 1200); zart(K(76), K(92), -18, [[60, 64, 67, 72], [57, 60, 64, 69]], .24)
marimba(K(92), K(107), 126, -15, G1); marimba(K(107), K(121), 120, -16, G3); spann(K(121), K(133), -16, 38, 132); marimba(K(133), K(151), 126, -14, G2); spann(K(151), K(164), -16, 40, 132)
marimba(K(164), K(179), 126, -14, G1); marimba(K(179), K(193), 138, -14, G2); marimba(K(193), K(206), 126, -16, G3); zart(K(206), K(210), -17, [[57, 60, 64, 69]], .3); marimba(K(210) + .1, END - .3, 126, -14, G1); pad([48, 55, 60, 64, 72], W(210), END, -18, 1800, .4)
# Effekte
menge(0, K(3), -31); [klick(x, -21) for x in np.arange(.1, K(3), .3)]; gluck(.1, K(3), -25); whoosh(0, .3, -16)
schnitt(3); [grunz(K(3) + x, -17) for x in (.1, .5, .95)]; quiek(K(3) + .72, -20); stempel(W(4) - .05, -8); pop(W(4), -13)
zisch(K(5) + .1, -17, .3); wuerg(K(5) + .1, -20); stempel(K(5) + .08, -15); [tropf(K(5) + .5 + k * .1, -23) for k in range(3)]
schnitt(7); muh(W(11) - .02, -11); glocke(K(7) + .3, -34); schnitt(12); stempel(W(14) - .05, -9); funkel(W(14), -18)
schnitt(15); gluck(K(15), K(25), -20); maschine(K(15), K(25), -30); stempel(K(22) + .1, -8); boom(K(22) + .1, -12, 1)
schnitt(25); [tropf(W(28) + .6 + k * .09, -15) for k in range(6)]; stempel(W(30) - .05, -7); pling(W(30), 1318, -17)
schnitt(31); [wabbel(K(31) + x, -17) for x in (.05, .65, 1.3)]; pop(W(36) - .1, -13)
schnitt(37); [(zisch(K(37) + .25 + x, -17, .2), hammer(K(37) + .27 + x, -19)) for x in (0, .42, .84)]; gluck(K(44), K(50), -22); stempel(W(48) - .05, -11); schnitt(50); stempel(W(52) - .1, -7); boom(W(52) - .1, -14, .9); platsch(W(52) + .1, -20)
schnitt(53); stempel(W(57) - .05, -10); funkel(W(57), -19); pop(K(58) + .15, -21, 400, 900); tick(K(58) + .5, -24); schnitt(61); [pop(K(61) + .55 + k * .1, -15, 300, 600) for k in range(2)]; lacher(K(61) + .9, -27, 230, 4)
schnitt(66); gluck(K(66) + .1, K(71), -18); schritte(K(66), K(66) + 1.1, -19, .13); [quiek(K(66) + x, -19) for x in (.2, .7)]; [grunz(K(66) + x, -18) for x in (.45, 1.1)]
schnitt(71); welle(K(71), K(76), -23, .3); platsch(K(71) + .3, -8); platsch(K(71) + 1.2, -16); tropf(K(71) + .5, -17)
schnitt(76); funkel(K(76) + .1, -15); stempel(W(79) - .03, -9); [tropf(K(76) + .3 + k * .25, -23) for k in range(5)]; add(tone(np.linspace(900, 260, int(.7 * SR)), .7) * env(int(.7 * SR), .02, .2), K(81) + .3, -28); stempel(W(83) - .05, -8)
schnitt(87); [tropf(K(87) + k * .11, -21) for k in range(14)]; pop(W(91) - .05, -11)
schnitt(92); maschine(K(92), K(99), -22); zisch(K(92) + .5, -24, .8); schnitt(99); pling(W(100), 2093, -19); stempel(W(100) - .05, -13)
schnitt(102); [tropf(K(102) + k * .16, -18) for k in range(int((K(107) - K(102)) / .16))]; pling(W(105), 1568, -16); schnitt(107); [(thud(K(107) + .18 + x, -9, 170), wabbel(K(107) + .2 + x, -19)) for x in (0, .3, .6)]; stempel(W(110) - .05, -8)
schnitt(115); gluck(K(115), K(121), -23); [tap(K(115) + k * .4, -21) for k in range(5)]; stempel(W(119) - .05, -12)
schnitt(121); knistern(K(121), K(130) - K(121), -20); gluck(K(121), K(125), -19); stempel(W(123) - .05, -6); piep(W(123), -20, 700); piep(W(123) + .18, -20, 700); zisch(K(125) + .3, -20, .8); stempel(K(125) + .5, -8)
schnitt(130); zisch(K(130), -16, K(133) - K(130)); knistern(K(130), K(133) - K(130), -17); klick(K(130) + .02, -10)
schnitt(133); whoosh(K(133), .9, -14, 200, 2400); drohn(K(133), K(143), -30); funkel(W(137), -18); add(tone(np.linspace(300, 1100, int(.5 * SR)), .5) * env(int(.5 * SR), .02, .1), K(138), -21); pling(K(138) + .5, 1568, -18)
schnitt(143); zisch(K(143) + .05, -17, K(151) - K(143)); pop(W(149) - .05, -13); schnitt(151); welle(K(151), K(159), -25, .2); knistern(K(151), K(159) - K(151), -24); stempel(W(155) - .1, -6); boom(W(155) - .1, -10, 1.2)
schnitt(159); zisch(W(161), -9, .7); pop(W(161), -9); funkel(W(161) + .4, -18)
schnitt(164); riesel(K(164), K(169), -22); stempel(W(167) - .05, -8); [lacher(K(164) + .9, -28, f, 5) for f in (260, 340)]
schnitt(169); thud(K(169) + .1, -10); stempel(W(172) - .1, -9); schnitt(173); [thud(K(173) + .12 + k * .12 * 1.0, -11, 130 + 14 * k) for k in range(9)]; stempel(W(176) - .05, -6); boom(W(176) - .05, -11, 1.2)
schnitt(179); maschine(K(179), K(186), -30); [(whoosh(W(i) - .3, .2, -17), riesel(W(i) + .05, W(i) + .9, -20), pop(W(i) - .05, -14)) for i in (181, 182, 184)]
schnitt(186); maschine(K(186), K(192), -25); [klick(K(186) + k * .2, -17) for k in range(6)]; stempel(K(186) + .15, -13); whoosh(K(190) + .1, .22, -14); stempel(K(190) + .32, -4); hammer(K(190) + .32, -11); boom(K(190) + .32, -10, .8)
funkel(K(192) + .4, -18); stempel(K(192) + .02, -16); schnitt(193); menge(K(193), K(206), -32); wuerg(K(193) + .8, -28); kasse(W(202) - .1, -11); stempel(W(202) - .08, -8)
schnitt(206); add(tone(np.linspace(420, 230, int(.8 * SR)), .8) * env(int(.8 * SR), .05, .3), K(206) + .05, -20); pop(K(206) + .3, -14); schnitt(208); [tap(K(208) + k * .18, -20) for k in range(5)]; gluck(K(208), K(208) + .7, -26); [grunz(K(208) + x, -12) for x in (.85, 1.35)]; stempel(K(208) + .85, -11); quiek(K(208) + 1.75, -17)
'''
s=s.replace('(mix + mus * 1.25) * (1 - .62 * venv)','(mix * .8 + mus * 1.15) * (1 - .74 * venv)'); assert '.74 * venv' in s
open('sfx.py','w').write(s[:i]+neu+s[j:])
