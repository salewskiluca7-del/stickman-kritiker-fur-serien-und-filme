f=open('../doom4/film.js').read(); i=f.index('const E1 = V(1'); j=f.index('window.SZEN'); k=open('kopf_sz.js').read(); s=open('szenen.js').read()
t=f[j:]
def r(a,b):
    global t; assert t.count(a)==1,a; t=t.replace(a,b)
r("const [k, p, ti] = OL2[o];","const [k, p, ti] = OL2[w.licht || o];")
r("himmelK.visible = o === 'berg' || o === 'stadt';","himmelK.visible = o === 'berg' || o === 'stadt' || o === 'weg';")
r("HG.set(o === 'raum' ? '#0c0a34' : '#241848')","HG.set({ raum: '#0c0a34', meer: '#0a62b8', zeit: '#1a0a48' }[o] || '#3a1a30')")
r("OL2.stadt = OL2.berg;","""OL2.stadt = OL2.berg; OL2.weg = ['tag', { d: V(-.5, .6, .66), c: '#fff0d0', i: 2.95, hs: '#cfe0ff', hg: '#9a80c0', hi: 1.45, fog: '#b8d0f8', fn: 60, ff: 260 }, '#fff']; HIM.gold = HIM.abend || HIM.gold; OL2.abend = ['gold', { d: V(.5, .5, .72), fn: 70, ff: 430 }, '#fff4ea'];
OL2.schule = ['tag', { d: V(.4, .8, .55), c: '#ffe0c0', i: 1.7, hs: '#ffd8c8', hg: '#8a3a5a', hi: 1.35, fog: '#5a2438', fn: 30, ff: 120 }, '#fff']; OL2.meer = ['tag', { d: V(.3, .9, .4), c: '#d8f8ff', i: 2.1, hs: '#a0e8ff', hg: '#2a4aa8', hi: 1.5, fog: '#0a62b8', fn: 14, ff: 92 }, '#eaf8ff']; OL2.zeit = ['tag', { d: V(.3, .6, .7), c: '#ffd8ff', i: 2, hs: '#ffc0f0', hg: '#6a2ac0', hi: 1.5, fog: '#1a0a48', fn: 400, ff: 900 }, '#fff'];""")
r("s[2] === 'berg' || s[2] === 'stadt' ? .42","s[2] === 'berg' || s[2] === 'stadt' || s[2] === 'weg' || s[2] === 'schule' || s[2] === 'meer' ? .42")
t=t.replace("OL2.schule = [","OL2.kino = ['tag', { d: V(.35, .75, .7), c: '#ffe0c0', i: 1.9, hs: '#ffd0e0', hg: '#6a2a7a', hi: 1.45, fog: '#3a1238', fn: 30, ff: 90 }, '#fff']; OL2.schule = [",1).replace("s[2] === 'schule' ||","s[2] === 'schule' || s[2] === 'kino' ||")
open('film.js','w').write(f[:i].replace('EN + 1.75','EN + 1.0')+k+s+t)
