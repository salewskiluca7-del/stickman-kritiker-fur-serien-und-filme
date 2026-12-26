s=open('../laufrad/sfx.py').read().replace('[-1][2] + 1.6;','[-1][2] + 1.0;',1); i=s.index('marimba(0, K(2)'); j=s.index('# ---------------- Mischung')
a=open('../doom4/bauSfx.py').read(); neu=a[a.index("def st(i"):a.index("marimba(0, W(4)")]
neu+=r'''
def bruell(t0, d, db):  # tiefes Hai-/Monstergrollen
    n = int(d * SR); q = np.arange(n) / SR; add(lp(saw(62 + 9 * np.sin(2 * np.pi * 5 * q), d) + .8 * noise(d), 520) * (1 + .6 * tone(19, d)) * env(n, .12, d * .4), t0, db)
def ticken(a, b, db=-22, dt=.12):
    for k in range(int((b - a) / dt)): klick(a + k * dt, db)
marimba(0, W(1) + .1, 118, -13, G3); spann(W(1) + .1, W(3), -12, 38, 160); marimba(W(3) + .1, W(4) - .1, 150, -13, G2); marimba(W(4) - .1, We(4) + 1.2, 118, -13, G3)
[klick(.25 + .45 * k, -22) for k in range(3)]; funkel(W(1) + .1, -20); welle(W(1) + .1, W(2) + .4, -14, 2); riser(W(1) + .2, W(2) - W(1), -16); [pop(W(1) + .5 + .06 * k, -20, 500 + 60 * k, 1100) for k in range(9)]; whoosh(W(2) - .2, .9, -8); boom(W(2) + .25, -9, 1.4); drohn(W(2) + .2, W(3), -16, 45); whoosh(W(3) - .35, .5, -12); boom(W(3) + .02, -3, 1.8); thud(W(3) + .02, -3); wabbel(W(3) + .08, -13); bruell(W(3) + .2, .8, -9); schritte(W(3) + .42, W(4) - .1, -15); [thud(W(3) + .45 + .22 * k, -12, 90) for k in range(4)]
whoosh(W(4) - .25, .5, -14); whoosh(W(4) + .4, .35, -13); stempel(W(4) + .72, -8); glocke(W(4) + .74, -13); funkel(W(4) + .8, -16)
'''
open('sfx.py','w').write((s[:i]+neu+s[j:]).replace('(mix * .8 +','(mix * .62 +'))
