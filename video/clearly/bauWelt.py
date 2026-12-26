t=eval(open('teile.py').read()); s=open('sets.js').read()
for k,v in dict(GYM=t['gym'],GISS=t['giss'],M4=t['m4'],FLAMME=t['flamme'],STRAHL=t['strahl'],TEIL=t['teil']).items(): s=s.replace('@'+k+'@',v)
open('welt.js','w').write(t['kopf']+'\n'+s)
m=open('../pulver_en/main.js').read(); a=m.index('const SZ = ['); e=m.index('const ENDE')
kopf=m[:a].replace("import { stick, ritt, CW","import { stick, ritt, baby, CW").replace('const ZEICH = { kuh, schwein, eiweiss, wasser, zucker, fisch, ei, pudding };','const ZEICH = { eiweiss, baby, kuh, zucker, packung, dose, amino, farbe };'); assert 'packung, dose, amino, farbe }' in kopf; kopf="import { packung, dose, amino, farbe } from './tiere.js';\n"+kopf
open('main.js','w').write(kopf+open('szenen.js').read()+m[e:])
