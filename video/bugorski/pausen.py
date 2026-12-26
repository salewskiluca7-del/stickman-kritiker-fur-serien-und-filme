import json, numpy as np, soundfile as sf
a,sr=sf.read('stimme.wav'); W=json.load(open('woerter.json'))
cuts=[(25.40,.35),(49.10,.55),(71.12,.35),(62.4,.3),(42.85,.25)]
cuts.sort(); out=[]; last=0
for g,p in cuts: k=int(g*sr); out+=[a[last:k],np.zeros(int(p*sr))]; last=k
out.append(a[last:]); b=np.concatenate(out); sf.write('stimme_final.wav',b,sr)
T=lambda t: t+sum(p for g,p in cuts if g<=t)
json.dump([[w,round(T(s),3),round(T(e),3)] for w,s,e in W],open('woerter.json','w'),ensure_ascii=False); print(len(b)/sr)
