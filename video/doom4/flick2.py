import re
s=open('szenen.js').read()
def r(a,b,n=1):
    global s; assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
r("g(p, r * (1 + .12 * Math.sin(t * 30)), t * 3, rc(.92)); for","for (let i = 0; i < 46; i++) { const a = hs(i) * 6.28 + t * 5, b = hs(i + 9) * 3 - 1.5, q = r * .8 * Math.sqrt(hs(i + 3)); g(V(p.x + Math.cos(a) * Math.cos(b) * q, p.y + Math.sin(b) * q, p.z + Math.sin(a) * Math.cos(b) * q), r * .3, i + t * 6, rc(.8 + .2 * hs(i + 2)), 1); } for")
i=s.index("[Z(26) + .2, .9, 29.0"); j=s.index("],",s.index("[Z(30) + .2, .2, 28.0",i))
s=s[:i]+"[Z(26) + .15, .9, 29.0, -4.4, .4, 29.6, -19, 56, 20], [Z(27) + .5, .4, 29.2, -5.4, .3, 29.7, -19.4, 55, 19], [Z(28) + .1, .4, 28.2, -4.8, -.1, 30.0, -19.4, 58, 20], [Z(29) + .5, .2, 27.8, -5.6, -.3, 30.2, -20, 58, 20], [Z(30) + .2, 0, 28.0, -5.2, -.5, 30.2, -20, 58, 20"+s[j:]
r("[TR() - .1, ...qa(138.2, .4, 1.0), ...qa(129, 0, 1.35), 56, 14], [TR() + .5, ...qa(137.2, .2, 1.3), ...qa(129, 0, 1.3), 56, 14], [ENDE, ...qa(141, -.6, 1.4), ...qa(129, 0, .4), 58, 18]","[TR() - .08, ...qa(136.0, .3, 1.0), ...qa(129, 0, 1.3), 56, 14], [TR() + .45, ...qa(134.7, .1, 1.2), ...qa(129, 0, 1.2), 56, 13], [ENDE, ...qa(135.6, -.3, 1.2), ...qa(129, 0, .8), 58, 14]")
r("[Z(39) - .2, -1.4, 1.4, 6.2, 0, 2.1, -2, 56, 13]","[Z(39) - .2, .5, 1.4, 6.2, 0, 2.1, -2, 56, 13]"); r("[Z(40) + .2, .0, 1.8, 3.6,","[Z(40) + .2, .3, 1.8, 3.6,")
r("breit: 1.9, look: [0, 0]","breit: 1.5, look: [0, 0], blink: 0")
r("t - h - .75) * 3","t - h - .75) * 1"); r("Math.pow(Math.max(0, t - TR() - .75), 2) * 7","Math.pow(Math.max(0, t - TR() - .8), 2) * 3.2")
r("{ const p = P11(t); reit(","{ w.dreh = 1.75; const p = P11(t); reit(")
open('szenen.js','w').write(s)
f=open('film.js').read(); i=f.index('const E1 = V(1'); j=f.index('window.SZEN'); open('film.js','w').write(f[:i]+s+f[j:])
q=open('stick.js').read(); a="if (o.kipp) g.rotate(o.kipp);"; assert a in q
q=q.replace(a,"if (o.kipp) { g.translate(0, -520); g.rotate(o.kipp); g.translate(0, 520); }")
a="ell(ex + L[0] * 16, Y + 2 + L[1] * 6, 11, 12 * zu, o.auge || '#fff', 0); }"; assert a in q
q=q.replace(a,"if (o.m === 'schock') { ell(ex, Y - 4, 40, 46, '#fff', 10); ell(ex, Y - 2, 11, 13, o.auge === '#fff' ? '#171028' : o.auge || '#171028', 0); } else "+a)
open('stick.js','w').write(q)
q=open('sets.js').read(); k=q.index("w.zeig"); L=q.rfind("export function anim",0,k); L=q.rfind("anim = ",0,k) if L<0 else L; b=q.index("{",q.index(")",L)); print(q[L:b+40])
q=q[:b+1]+" H.erde.rotation.z = H.ew.rotation.z = w.dreh || 0;"+q[b+1:]; open('sets.js','w').write(q)
z=open('bauSfx.py').read(); i=z.index("laute(0, W(6)"); j=z.index("'''",i)
neu='''def ladung(a, b, db): d = b - a; n = int(d * SR); f = np.geomspace(90, 760, n); add((lp(saw(f, d), 1800) * .5 + tone(f * 2, d) * .3) * np.linspace(.2, 1, n) * (1 + .5 * tone(13, d)) * env(n, .1, .05), a, db)
marimba(0, W(4) - .1, 118, -13, G3); marimba(W(4) - .1, W(9) - .1, 112, -14, G1); spann(W(9) - .1, W(11) - .15, -15, 38, 116); marimba(W(11) - .05, W(13) - .1, 128, -13, G2); zart(W(13) - .1, W(16) - .1, -15, [[57, 60, 64, 69], [53, 57, 60, 65]], .3); spann(W(16) - .1, W(18), -13, 38, 132); drohn(W(18), W(21), -13, 49); spann(W(18), W(21) - .1, -14, 40, 150); zart(W(21), W(22), -16, [[45, 52, 57, 60]], .3); drohn(W(21), W(23), -17, 45)
marimba(W(22), W(23) - .1, 112, -14, G3); spann(W(23) - .1, W(26) - .2, -12, 38, 156); marimba(W(26), W(28) - .1, 126, -13, G3); spann(W(28) - .1, W(30) - .2, -12, 40, 156); marimba(W(30) - .1, W(33), 124, -14, G1); spann(W(33), W(34), -13, 43, 150); spann(W(35) + .1, W(39) - .2, -12, 38, 168); zart(W(39) - .1, W(43) - .1, -15, [[57, 60, 64, 69], [53, 57, 60, 65]], .32); drohn(W(43), W(46), -14, 45); pad([57, 64, 69, 76], W(43), W(46), -18, 1800, .5); spann(W(46) - .1, W(49) + .05, -12, 38, 168)
whoosh(.0, .8, -15, auf=False); laser(W(1) - .3, .9, -19); funkel(W(1) - .2, -20); whoosh(W(2) - .1, .7, -18); pop(W(3) - .2, -18); quiek(W(3) + .3, -26); whoosh(W(4) - .25, .4, -19); whoosh(W(7) - .15, .7, -12); welle(W(7), W(8), -24, 1); laser(W(8) + .15, .8, -11); boom(W(8) + .4, -9, 1.6); thud(W(8) + .4, -6); riesel(W(8) + .5, W(8) + 1.3, -19)
whoosh(W(9) - .25, .4, -20); lacher(W(9) + .3, -22, 200, 4); whoosh(W(10) + .15, .9, -13); bimmel(W(11) - .1, -20, 5); pop(W(11) + .1, -14); [thud(W(11) + .1 + k * .26, -19, 140) for k in range(4)]; whoosh(W(12) - .2, .8, -14); funkel(W(12) + .7, -20); [pop(W(12) + .3 + k * .13, -23, 500 + 60 * k, 1000) for k in range(6)]
whoosh(W(13) - .25, .4, -20); funkel(W(13) + .5, -21); tropf(W(14) + 1.1, -15); [thud(W(14) + .5 + k * .175, -20, 170) for k in range(int((W(16) - W(14) - .7) / .175))]; whoosh(W(16) - .25, .35, -19); hammer(W(17) + .16, -13); thud(W(17) + .3, -6); whoosh(W(17) + .3, .3, -14, auf=False); klirr(W(17) + .6, -14); alarm(W(17) + .7, W(18) + .2, -27)
ladung(W(18) - .1, W(20) + .25, -17); welle(W(18), W(20) + .2, -19, 1.5); [pling(W(18) + k * .2, 1500 * .94 ** k, -23) for k in range(12)]; boom(W(20) + .3, -9, 1.4); laser(W(20) + .3, .8, -14); lacher(W(20) + .45, -17, 190, 5)
whoosh(W(21) - .25, .35, -19); hammer(W(21) + .5, -9); boom(W(21) + .5, -11, 1.2); klirr(W(21) + .55, -13); whoosh(W(22) + .1, .4, -16); pling(W(22) + .45, 1318, -17); lacher(W(22) + .8, -21, 190, 4)
whoosh(W(23) - .1, .9, -10); boom(W(23) + .1, -12, 1.2); whoosh(W(24) - .1, 1.2, -13); welle(W(24), W(25) - .1, -21, 1); laser(W(25) + .18, .6, -11); boom(W(25) + .4, -6, 2.2); donner(W(25) + .45, -11, 1.8); [thud(W(25) + .8 + .11 * k, -13 + k % 3) for k in range(8)]
whoosh(W(26) - .3, .4, -14); zisch(W(26) - .05, -14, W(28) - W(26) - .1); knistern(W(26), W(28) - W(26), -16); welle(W(26), W(28) - .1, -19, .4); [klirr(W(26) + .25 + .3 * k, -26) for k in range(5)]; [whoosh(W(28) - .3 + k * .12, .4, -16) for k in range(3)]; boom(W(29) - .05, -8, 1.4); [stempel(W(29) - .05 + .16 * k, -8) for k in range(3)]; [whoosh(W(29) + .1 + k * .4, .6, -14) for k in range(3)]; pfeife(W(29) + .6, -24)
whoosh(W(30) - .25, .35, -19); pling(W(31) - .05, 1568, -16); [hammer(W(32) - .15 + k * .393, -17) for k in range(int((W(33) - W(32) + .1) / .393))]; klick(W(33) - .1, -16); whoosh(W(33) + .05, W(34) - W(33), -10); maschine(W(33) + .1, W(34) + .1, -17); hammer(W(34) + .1, -7); thud(W(34) + .1, -4); wabbel(W(34) + .16, -12); [pling(W(34) + .4 + .13 * k, 1800 + 260 * (k % 3), -26) for k in range(5)]
zisch(W(35) - .1, -13, 1.1); pfeife(W(35) + .1, -19); riser(W(35), W(36) - W(35), -18); whoosh(W(36) - .15, .8, -10); boom(W(36) - .05, -11, 1.4); welle(W(36), W(38), -17, 1.5); maschine(W(36), W(38), -20); whoosh(W(38) - .35, .5, -11); drohn(W(38), W(39), -19, 49); maschine(W(38), W(39), -23)
tropf(W(39) + .3, -20); tropf(W(40) + .4, -21); tropf(W(41) + .4, -22); pling(W(42) + .45, 1568, -17); pling(W(42) + .55, 1976, -19); funkel(W(43) + .15, -16); laser(W(43) + .1, .9, -21); whoosh(W(44) + .1, .9, -17); maschine(W(45) - .2, W(46) + .3, -22); whoosh(W(45) + .1, .8, -16); pling(W(46) - .2, 1318, -22)
welle(W(46), W(49) + .1, -14, 2.4); ladung(W(46), W(49) + .15, -19); h = We(49) - (We(49) - W(49)) + .16; thud(h, -1, 170); boom(h, -4, 1.7); hammer(h + .01, -13); klirr(h + .02, -11); stempel(h, -5); glocke(h, -13); wabbel(h + .08, -13); [pling(h + .15 + .09 * k, 2600 * .9 ** k, -23) for k in range(9)]; quietsch(h + .85, h + 1.7, -17, .28)
'''
z=z[:i]+neu+z[j:]; z=re.sub(r"\+ 2\.4;',1\)","+ 1.75;',1)",z); assert '1.75' in z; open('bauSfx.py','w').write(z)
