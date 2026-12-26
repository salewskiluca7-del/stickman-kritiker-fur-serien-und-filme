import json, re, numpy as np, soundfile as sf
a,sr=sf.read('stimme.wav'); W=json.load(open('stimme_w.json'))
norm=lambda w: re.sub(r"[^a-zäöüß0-9]","",w.lower())
# (Startwörter der neuen Abschnitte, Pause in s)
marken=[(['das','ist','paula'],.35),(['das','ist','mama'],.5),(['ach','ja'],.45),(['das','ist','lea'],.5),(['und','leas'],.45),
        (['das','ist','lara'],.5),(['zusammen','sind','lea'],.45),(['das','ist','mina'],.5),(['und','dann','ist'],.5),(['eins','steht'],.55),(['chaotisch'],.45)]
N=[norm(w[0]) for w in W]; cuts=[]
for m,p in marken:
    for i in range(len(N)):
        if N[i:i+len(m)]==m:
            g=(W[i-1][2]+W[i][1])/2 if i else W[i][1]; cuts.append((g,p)); break
    else: print('fehlt',m)
cuts.sort(); out=[]; last=0; shift=0; sh=[]
for g,p in cuts:
    k=int(g*sr); out+= [a[last:k], np.zeros(int(p*sr))]; last=k; sh.append((g,p))
out.append(a[last:]); b=np.concatenate(out); sf.write('stimme_final.wav',b,sr)
def T(t): return t+sum(p for g,p in sh if g<=t)
json.dump([[w,round(T(s),3),round(T(e),3)] for w,s,e in W],open('woerter.json','w'),ensure_ascii=False)
print(len(b)/sr, [round(T(g),2) for g,_ in cuts])
