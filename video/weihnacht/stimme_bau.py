import numpy as np, soundfile as sf
a1,sr=sf.read('teil1.wav'); a2,_=sf.read('teil2.wav')
a2=a2[:int(31.45*sr)]                     # danach folgen nur Anweisungen
a=np.concatenate([a1, np.zeros(int(.3*sr)), a2])
n=int(.01*sr); r=np.sqrt(np.convolve(a*a,np.ones(n)/n,'same'))[::n]; d=20*np.log10(r+1e-9)
laut=d>-46
# Kleine Lücken in Sprache (<60ms) zusammenfassen
idx=np.where(laut)[0]
seg=[]; s=idx[0]; p=idx[0]
for i in idx[1:]:
    if i-p>6: seg.append((s,p)); s=i
    p=i
seg.append((s,p))
PAD=4   # 40 ms Rand
MAXP=22 # Pausen max 0.22 s
out=[]; xf=int(.012*sr)
prev_end=None
for s,e in seg:
    if prev_end is None:
        st=max(0,s-PAD)
    else:
        gap=s-prev_end
        if gap>MAXP+2*PAD:
            out.append(np.zeros(int((MAXP)*n)))
            st=s-PAD
        else:
            st=prev_end+PAD  # Pause unverändert lassen
    en=min(len(r)-1,e+PAD)
    chunk=a[st*n:en*n].copy()
    f=min(xf,len(chunk)//2); w=np.linspace(0,1,f)
    chunk[:f]*=w; chunk[-f:]*=w[::-1]
    out.append(chunk); prev_end=e
b=np.concatenate(out)
sf.write('stimme_kurz.wav',b,sr)
print(len(a)/sr,'->',len(b)/sr)
