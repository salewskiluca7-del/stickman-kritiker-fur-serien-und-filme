import numpy as np, soundfile as sf, json
from scipy.signal import butter, sosfilt
o=np.arctanh(np.clip(sf.read('mix.wav')[0][:,0]*1.2,-.999,.999))/1.2; v,sr=sf.read('stimme_final.wav'); v=v.mean(1) if v.ndim>1 else v
v=v/(np.sqrt(np.mean(v[np.abs(v)>1e-3]**2))+1e-9)*.12; n=min(len(v),len(o)); b=o[:n]-v[:n]
s=butter(3,[300,4000],'band',fs=sr,output='sos'); vb,bb=sosfilt(s,v[:n]),sosfilt(s,b); r=[]
for i,(w,a,e) in enumerate([x[:3] for x in json.load(open('woerter.json'))]):
    p,q=int(a*sr),int(max(e,a+.08)*sr); f=lambda x:np.sqrt(np.mean(x[p:q]**2)+1e-12); r.append((20*np.log10(f(vb)/f(bb)),i,w))
x=np.array([k[0] for k in r]); print('median',np.median(x)); print([(round(a,1),i,w) for a,i,w in sorted(r)[:22]])
