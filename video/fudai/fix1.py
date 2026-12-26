import re
w=open('welt.js').read(); m=open('main.js').read(); s=open('stick.js').read()
def W(a,b,n=1):
    global w; assert a in w,a[:70]; w=w.replace(a,b)
def M(a,b):
    global m; assert a in m,a[:70]; m=m.replace(a,b)
# Schild
a="g.rotate(-.05); pf(q => q.roundRect(-190, -110, 380, 220, 14)); fi('#fff6e0'); st(14);"
assert a in s; s=s.replace(a,a+" if (o.flip) g.scale(-1, 1);")
s=s.replace("g.translate(8, -498); g.rotate(.78);","g.translate(8, -498); g.rotate(.78); if (o.flip) g.scale(-1, 1);")
# Welt
W("if (Math.hypot(x + 26, z - 74) < 13) return;","if ((x < -9 && z < 61) || (x < 0 && z > 61 && z < 101)) return;")
W("[-9.8, 46], ",""); W("[9.6, 58], [-12, 45.5], ","[-34, 47], ")
W("[-10, 95], ","")
W("auto(b, 12.1, 2.1, 31, -Math.PI / 2, '#ffc83a')","auto(b, 14.8, 2.1, 112, Math.PI / 2, '#ffc83a')")
W("if (Math.abs(x) < 7) continue; const y","if (Math.abs(x) < 7 || (Math.abs(x + 16.5) < 4.2 && z > 26 && z < 48)) continue; const y")
W("b.unter(R(12, 34) * (i % 2 ? 1 : -1), 1.4, 18 + i * 8","b.unter(i % 2 ? R(12, 34) : -R(25, 36), 1.4, 18 + i * 8")
W("boot(b, -14, 3.1, 30, 1.1, '#8a6a4a')","boot(b, -21.5, 3.2, 21, 1.1, '#8a6a4a'); b.unter(-13.2, 1.6, 20, .5, () => { b.prisma(6, 2.6, 6, '#c9a45a', 0, 0, 0); b.box(6.4, .4, .6, '#8a6a3a', 0, 2.6, 0); })")
W("Math.hypot(x - H.grab.x, z - H.grab.z) < 15 ||","(x > H.grab.x - 6 && Math.hypot(x - H.grab.x, z - H.grab.z) < 18) ||")
W("b.mesh(H.feld, { cast: false });","b.mesh(H.feld, { cast: false }).layers.set(2);")
W("H.grab = V(-60, 0, 74);","H.grab = V(-57, 0, 96);")
W("wasserMat({ fluss: [0, .9], sk: .3","wasserMat({ fluss: [0, .9], sk: .3"); W("new THREE.Mesh(gitter(4, 80)","new THREE.Mesh(gitter(24, 80)"); W("Math.abs(u - .5) > .49 ? .7 : 0]","Math.abs(u - .5) > .47 ? .62 : 0]")
W("sm, 700)","sm, 1000)"); W("n >= 700","n >= 1000")
# Himmel neu: 3x gekachelte Kuppel
a=w.index("// ---- Himmel"); w=w[:a]+'''// ---- Himmel (Kuppel 52° bis -8°, dreifach gekachelt)
export function himmel(k) { const c = document.createElement('canvas'); c.width = 3072; c.height = 1400; const g = c.getContext('2d'); let sd = k.length * 97 + 5; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647; const HO = 1213;
  const P = { tag: ['#1668d8', '#3f9df2', '#a8dcf8', ['#ffffff', '#eaf4ff', '#bcd9f6'], 30], abend: ['#5a62c8', '#f09a86', '#ffe0a0', ['#ffeccc', '#ffb89a', '#c87a9a'], 30], sturm: ['#182566', '#32509f', '#8a9ccc', ['#8294d0', '#4c60ac', '#26337a'], 58], grau: ['#707a96', '#9ca4b8', '#d8d2ca', ['#dcdade', '#b4b8c8', '#8c92a8'], 46], winter: ['#5a9ade', '#a0ccf0', '#eaf6ff', ['#ffffff', '#eaf2fc', '#cfe0f4'], 34] }[k];
  const l = g.createLinearGradient(0, 0, 0, HO); l.addColorStop(0, P[0]); l.addColorStop(.6, P[1]); l.addColorStop(1, P[2]); g.fillStyle = l; g.fillRect(0, 0, 3072, 1400);
  const L = []; for (let i = 0; i < P[4]; i++) L.push([r() * 3072, 40 + Math.pow(r(), .8) * 1060]); L.sort((a, b) => b[1] - a[1]);
  for (const [x, y] of L) { const s = .3 + 1.15 * (1 - y / HO), W = (120 + r() * 170) * s, n = 9 + Math.floor(r() * 7); const str = []; for (let j = 0; j < n; j++) { const u = (r() - .5) * 2; str.push([u * W * 1.25, (r() - .5) * 60 * s - (1 - u * u) * 42 * s, (70 + r() * 130) * s * (1.15 - Math.abs(u) * .7), (13 + r() * 26) * s * (1.2 - Math.abs(u) * .7), (r() - .5) * .16]); }
    for (let q = 2; q >= 0; q--) { g.fillStyle = P[3][q]; for (const [dx, dy, ww, hh, ro] of str) for (const o of [-3072, 0, 3072]) { const X = x + dx + o; if (X < -400 || X > 3472) continue; g.save(); g.translate(X + (2 - q) * -5 * s, y + dy + (q - 1) * 13 * s); g.rotate(ro); const k2 = q === 0 ? .8 : 1; g.scale(k2, k2); g.beginPath(); g.moveTo(-ww, hh * .2); g.quadraticCurveTo(-ww * .5, -hh * 1.3, 0, -hh); g.quadraticCurveTo(ww * .5, -hh * 1.1, ww, -hh * .1); g.quadraticCurveTo(ww * .4, hh * .3, ww * .15, hh * .7); g.quadraticCurveTo(-ww * .4, hh, -ww, hh * .2); g.fill(); g.restore(); } } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.set(3, 1); t.anisotropy = 8; t.oben = P[0]; return t; }
'''
# Main
M("new THREE.SphereGeometry(700, 40, 24)","new THREE.SphereGeometry(700, 60, 24, 0, Math.PI * 2, Math.PI * 38 / 180, Math.PI * 60 / 180)")
M("himmelK.material.map = HIM[k];","himmelK.material.map = HIM[k]; HG.set(HIM[k].oben);"); M("let SR = 30","const HG = new THREE.Color(); let SR = 30"); M("ren.setClearColor(0, 1);","ren.setClearColor(HG, 1);")
M("const POOL = []; let nF = 0,","const POOL = []; let TROCKEN = false, nF = 0,"); M("h = 1.75) { if (!POOL[nF])","h = 1.75) { if (TROCKEN) return; if (!POOL[nF])")
a=m.index("s[1](t, cl((t - s.a) / (s.b - s.a)), t - s.a, w); s[1].length;"); b=m.index("  const st = himmelK.material.map === HIM.sturm")
m=m[:a]+'''const ruf = () => s[1](t, cl((t - s.a) / (s.b - s.a)), t - s.a, w);
  TROCKEN = true; ruf(); TROCKEN = false; NACH.length = 0; ruf();
'''+m[b:]
# WACK vor kam: Wert aus dem Trockenlauf bleibt erhalten
M("NACH.length = 0; WACK = 0; TINT","NACH.length = 0; WACK = 0; TINT")
i=m.index("[0, (t, u, d, w)"); j=m.index("[15, (t, u")
m=m[:i]+'''[0, (t, u, d, w) => { licht('tag', { d: V(-.5, .72, .6) }); w.bau = 1; w.offen = .75; const k = ss(d / 1.9); kam(mix(V(-20.4, 3.5, 28.4), V(-19.8, 2.7, 30.4), k), mix(V(-20.1, 4.2, 20), V(-18.4, 10.4, 0), k), 58, 34, V(-16, 6, 12));
  fig('buerger', -21.1, 2, 23.8, { m: 'stolz', armV: [84, 116, 1], armH: [-60, 120, -1], breit: .5, look: [.4, -.3] }); fig('arbeiter', -18.3, 2, 22.6, { m: 'froh', armV: [150, -120 + Math.sin(t * 9) * 40] }); for (let i = 0; i < 5; i++) fig('arbeiter', -26 + i * 4.4 + d * (i % 2 ? -1 : 1), 2, 10.5 - (i % 2), { ...geh(t + i), flip: i % 2, armV: [100, 60] }); fig('moewe', -19 + d * 2, 13, 8, {}, 1.6); fig('moewe', -14 + d * 1.6, 15.5, 5, { s: 2 }, 1.6); }],
[8, (t, u, d, w) => { licht('tag', { d: V(.5, .72, .6) }); w.bau = 1; w.offen = .75; kam(mix(V(-20, 3.5, 33.6), V(-20, 3.35, 32.2), ss(u)), V(-20, 3.7, 22), 50, 22, V(-20, 3, 24));
  fig('oma', -21.5, 2, 24.4, lach(1, { armV: [170, -90] })); fig('fischer', -18.4, 2, 24.2, lach(2, { flip: 1, armV: [190, -80], armH: [60, 150, 1], armHvorn: 1 })); fig('bauer', -20.7, 2, 22.4, lach(3, { armV: [60, 150], armH: [-60, 140] }), 2.1); fig('mann', -19.2, 2, 22, lach(4, { flip: 1, armV: [170, -110] }), 2.2); fig('frau', -22.3, 2, 23, lach(5, { armV: [120, -60] })); fig('bauer2', -17.4, 2, 22.8, lach(6, { flip: 1, armV: [150, -70] })); fig('buerger', -20, 2, 26.6, { m: d < .9 ? 'schock' : 'skept', look: [d < 1 ? -.8 : .8, 0], armV: [60, 150], schweiss: 1 }, 1.5); }],
'''+m[j:]
M("kam(mix(V(5, 9, 66), V(4, 11, 74), u), mix(V(0, 9, 0), V(0, 12, 0), u), 56,","kam(mix(V(1.5, 8, 64), V(1, 10, 74), u), mix(V(0, 9, 0), V(0, 12, 0), u), 62,")
M("[9.6, 12.5, 11, 14.6, -9.6, -11.8, 16.5][i]","[8.9, 11.4, 9.9, 12.6, -8.9, -10.6, 10.8][i]")
M("kam(mix(V(-7, 11, 58), V(-10, 5.2, 41), sm(u)), mix(V(-16, 2, 20), V(-17, 3, 22), sm(u))","kam(mix(V(-20, 10, 56), V(-17.4, 4.6, 40), sm(u)), mix(V(-15, 3, 14), V(-16.4, 3.6, 24), sm(u))")
M("kam(mix(V(-15, 3.4, 90), V(-15.4, 3.7, 87), ss(u)), V(-17.2, 3.75, 80), 50, 26, V(-17, 3, 82))","kam(mix(V(-16.4, 3.9, 94), V(-16.6, 4, 91.4), ss(u)), V(-17, 4.1, 80), 50, 26, V(-17, 3, 82))")
M("fig(a, -20.4 + i * 1.35 + (i > 2 ? .5 : 0), 2, 83.4 + (i % 2) * .7,","fig(a, -17 + [-2.3, -1.35, -.35, .75, 1.6, 2.5][i], 2, 82.8 + (i % 2) * .7,")
M("fig('buerger', -8.6, 2, 47, { m: 'entschl', inV: 'plan', armV: [120, 60], flip: 0 }, 3.2); fig('arbeiter', -12.4, 2, 45, { m: 'froh', armV: [100, -180 + Math.sin(t * 8) * 30] }, 3.0);","fig('buerger', 1.4, 3.05, 38, { m: 'entschl', inV: 'plan', armV: [120, 60] }, 3.4); fig('arbeiter', -2.2, 3.05, 37.6, { m: 'froh', armV: [100, -180 + Math.sin(t * 8) * 30] }, 3.2);")
M("mix(V(-17.6, 7.6, 22.4), V(-18.6, 5.6, 20.6), sm(u)), mix(V(-19, 5.5, 11), V(-19, 3.6, 11), sm(u)), 52,","mix(V(-18, 8, 26.5), V(-18.8, 5.4, 25), sm(u)), mix(V(-19, 5.6, 11), V(-19, 4.6, 11), sm(u)), 52,")
M("fig('rat3', -15.6, 2, 14,","fig('rat3', -17, 2, 15.4,"); M("fig('arbeiter', -22.4, 2, 14.3,","fig('arbeiter', -21.4, 2, 15.2,")
M("w.tisch = 1; w.bau = 1; w.offen = .75; kam(mix(V(-25.4, 3.9, 20.6), V(-25.8, 3.7, 19.2), ss(u)), V(-26, 3.25, 13), 52,","w.tisch = 1; w.frei = 1; w.offen = .75; kam(mix(V(-25.6, 4.3, 24.6), V(-25.9, 4.1, 23), ss(u)), V(-26, 3.7, 13), 50,")
M("[['rat1', -28.5, 0], ['rat2', -26, 1], ['rat3', -23.6, 2]]","[['rat1', -28.0, 0], ['rat2', -26, 1], ['rat3', -24.0, 2]]")
M("kam(mix(V(27.6, 3.3, 41.4), V(27.8, 3.5, 39.4), ss(d / .5)), V(28, 4.0, 32), 50,","kam(mix(V(27.8, 3.5, 43.6), V(28, 3.6, 41.8), ss(d / .5)), V(28.1, 4.0, 32), 50,")
M("kam(mix(V(13.8, 3.1, 19), V(14.2, 3.3, 21), sm(u)), mix(V(13.4, 4.2, 9), V(13, 6.2, 6), sm(u)), 54,","kam(mix(V(13.5, 3.5, 16.6), V(13.7, 3.6, 18), sm(u)), mix(V(13.3, 3.9, 9), V(13.2, 5, 7), sm(u)), 54,")
M("sitz: 1, m: ['froh'","sitz: 1, look: [.3, 0], m: ['froh'"); M("hop: 210, ",""); M("fig('buerger', -20, 2.05, 45.2, {","fig('buerger', -19.6, 2.12, 45.45, {"); M("schal: j === 3 }, 1.9)","schal: j === 3 }, 2.3)")
M("fig('hut', -20, 1.38, 45.35, {}, 1.75)","fig('hut', -19.6, 2.84, 45.4, {}, 2.1)")
M("kam(mix(V(-16.6, 4.4, 54.6), V(-17.6, 4.1, 53), ss(cl(u / 1.3))), V(-18.6, 6.3, 40), 52,","kam(mix(V(-17.4, 4.3, 54), V(-18.2, 4.0, 52), ss(cl(u / 1.3))), V(-18.6, 5.7, 40), 52,")
M("fig('katze', -17.4, 2, 46.4","fig('katze', -18.4, 2.93, 45.3"); M("fig('katze', -18.9, 2.95, 45.2","fig('katze', -18.4, 2.93, 45.3")
M("kam(mix(V(-27.6, 4.2, 13), V(-29.4, 4.4, 10.4), ss(d / .4)), V(-31, 4.5, 2.6), 50, 14, V(-31, 3, 4))","kam(mix(V(-28.4, 4, 16), V(-29.4, 4.2, 13.6), ss(d / .4)), V(-30.2, 4.6, 2.6), 50, 14, V(-31, 3, 4))"); M("fig('mann', -28, 2, 5,","fig('mann', -28.4, 2, 5.4,")
M("kam(mix(V(-26, 3.9, 9.6), V(-26.6, 3.7, 8.6), u), V(-29.3, 3.6, 3), 50,","kam(mix(V(-26.6, 4.1, 11.6), V(-27, 3.8, 10.2), u), V(-28.5, 3.7, 3), 50,")
M("[9.9, 15.6","[9.9, 15.6") if "[9.9, 15.6" in m else None
M("kam(mix(V(-15.2, 3.0, 51.6), V(-15.4, 3.2, 52.4), u), V(-16.4, 3.4, 38), 50,","kam(mix(V(-15.4, 3.1, 50.6), V(-15.6, 3.3, 51.6), u), V(-16.6, 3.0, 40), 50,")
M("kam(mix(V(-9.4, 4.6, 75.4), V(-10.4, 4.8, 75), u), V(-21, 5.6, 74), 58,","kam(mix(V(-7.4, 4.4, 75), V(-8.6, 4.6, 74.6), u), V(-21, 5.4, 74), 56,")
M("[['oma', 2.2, -1.7], ['bauer', 2.9, .3], ['fischer', 2.5, 2.0], ['rat2', 4.6, -.9], ['frau', 4.8, 1.5]]","[['oma', 1.7, -1.35], ['bauer', 1.5, 1.45], ['fischer', 2.6, -2.2], ['rat2', 2.8, 2.35], ['frau', 3.4, -1.25]]")
M("m: dank ? 'selig' : 'traurig', flip: 1,","m: dank ? 'selig' : 'traurig', flip: z < 0,")
M("fig('hut', G.x - .95, G.y + 2.58, G.z + .1, {}, 1.75); }","fig('hut', G.x + .12, G.y + 1.08, G.z, {}, 1.6); }"); M("fig('hut', G.x - .95, G.y + 2.58, G.z + .1, {}, 1.75);","fig('hut', G.x + .12, G.y + 1.08, G.z, {}, 1.6);")
M("mix(V(G.x + 15, G.y + 3.4, G.z + 5), V(G.x + 11.5, G.y + 2.9, G.z + 4), sm(u)), V(G.x + 1, G.y + 1.9, G.z)","mix(V(G.x + 14, G.y + 3.2, G.z + 3), V(G.x + 10.6, G.y + 2.7, G.z + 1.6), sm(u)), V(G.x + 1, G.y + 2.2, G.z)")
M("mix(V(G.x + 8.4, G.y + 2.6, G.z + 2.6), V(G.x + 7.6, G.y + 2.4, G.z + 2.2), u), V(G.x, G.y + 1.9, G.z)","mix(V(G.x + 9.4, G.y + 2.4, G.z + .6), V(G.x + 8.6, G.y + 2.2, G.z + .5), u), V(G.x, G.y + 2, G.z)")
M("mix(V(G.x + 3, G.y + 3.4, G.z + 6), V(G.x + 1, G.y + 9, G.z + 17), k), mix(V(G.x + .6, G.y + 3, G.z - 2), V(-14, 8, 6), k)","mix(V(G.x + 5, G.y + 2.3, G.z + 3.4), V(G.x + 4, G.y + 9, G.z + 17), k), mix(V(G.x + .2, G.y + 1.8, G.z), V(-14, 8, 6), k)")
M("fig('kind', G.x + 2, G.y + .15, G.z + 1.2, { m: 'froh', flip: 1,","fig('kind', G.x + 1.5, G.y + .15, G.z + 1.25, { m: 'froh', flip: 0,")
M("kam(mix(V(-15.2, 3.7, 90), V(-15.6, 3.8, 87.6), ss(u)), V(-17.2, 3.9, 80)","kam(mix(V(-16.4, 3.9, 94), V(-16.6, 4, 91.4), ss(u)), V(-17, 4.1, 80)")
M("fig(a, -20.2 + i * 1.6, 2, 83.6 + (i % 2) * .7,","fig(a, -17 + [-2.1, -1, 1.1, 2.1, .1][i], 2, 82.8 + (i % 2) * .7,"); M("i === 1 ? 1.35 : 1.6)); }\n// Podest","i === 1 ? 1.35 : i === 4 ? 1.3 : 1.6)); }\n// Podest")
M("(.45 + hs(i + 6) * 1.7)","(.25 + Math.pow(hs(i + 6), 2) * 1.8)"); M("(.35 + hs(i + 5) * 1.1) * st","(.25 + Math.pow(hs(i + 5), 1.6) * 1.1) * st")
open('welt.js','w').write(w); open('main.js','w').write(m); open('stick.js','w').write(s)
