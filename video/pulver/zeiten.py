import json,re
w=json.load(open('woerter.json')); m=open('main.js').read(); a=m.index('const SZ = ['); ix=[int(x) for x in re.findall(r'^\[(\d+), \(t, u, d, w\)',m[a:],re.M)]
S=[0 if i==0 else w[k][1]-.12 for i,k in enumerate(ix)]+[w[-1][2]+1.6]
json.dump([[ix[i],S[i],S[i+1]] for i in range(len(ix))],open('shots.json','w'))
for i in range(len(ix)): print(ix[i],round(S[i],2),round(S[i+1]-S[i],2),end=' | ')
