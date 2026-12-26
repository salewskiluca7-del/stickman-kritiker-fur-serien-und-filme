# fügt nach "Wait." eine Atempause ein und verschiebt alle späteren Zeiten
import json, wave
P=.45
w=json.load(open('woerter.json')); i=next(k for k,x in enumerate(w) if x[0]=='Wait.'); s=(w[i][2]+w[i+1][1])/2
f=wave.open('stimme_final.wav'); p=f.getparams(); d=f.readframes(p.nframes); f.close(); b=p.sampwidth*p.nchannels; n=int(s*p.framerate)*b
g=wave.open('stimme_final.wav','wb'); g.setparams(p); g.writeframes(d[:n]+bytes(int(P*p.framerate)*b)+d[n:]); g.close()
for x in w[i+1:]: x[1]+=P; x[2]+=P
json.dump(w,open('woerter.json','w')); z=json.load(open('zeit.json'))
for x in z:
    if x[1]>=s-.01: x[1]+=P
json.dump(z,open('zeit.json','w')); print(s,z[-4:],w[-1])
