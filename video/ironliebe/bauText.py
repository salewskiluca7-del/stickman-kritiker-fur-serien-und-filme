import json, re, sys
S = open('skript.txt').read().strip()
R = re.sub(r'\{\d+\}', '', S); open('anzeige.txt','w').write(R)
T = R
for a, b in (json.load(open('sprech.json')) if __import__('os').path.exists('sprech.json') else []): assert a in T, a; T = T.replace(a, b)
open('text.txt','w').write(T)
M = {int(m[1]): i for i, w in enumerate(S.split()) if (m := re.match(r'\{(\d+)\}', w))}; assert sorted(M) == list(M), 'Reihenfolge'
if len(sys.argv) > 1:
    W = json.load(open('woerter.json')); json.dump([W[M[i]] if i in M else ['', -9, -9] for i in range(max(M) + 1)] + [W[-1]], open('zeit.json','w'))
print(len(R.split()), len(M))
