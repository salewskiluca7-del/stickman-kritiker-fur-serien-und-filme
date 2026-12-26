import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
SR=44100; D=14.2; N=int(SR*D); rng=np.random.default_rng(4); M=np.zeros((N,2)); V=np.zeros(N)
f=lambda x,k,c:sosfilt(butter(2,c,k,fs=SR,output='sos'),x)
def add(x,t,db,pan=0):
    i=int(t*SR); x=x[:max(0,N-i)]*10**(db/20); M[i:i+len(x),0]+=x*min(1,1-pan); M[i:i+len(x),1]+=x*min(1,1+pan)
T=lambda d:np.arange(int(d*SR))/SR
no=lambda d:rng.standard_normal(int(d*SR))
nrm=lambda x:x/(np.abs(x).max()+1e-9)
def bumm(t,db=-6,d=1.2,h=95): q=T(d); add(nrm(np.sin(2*np.pi*(38*q+h/9*(1-np.exp(-q*9))))*np.exp(-q*4/d)+.35*f(no(d),'low',900)*np.exp(-q*9)),t,db)
def schlag(t,db=-7): q=T(.35); add(np.tanh(2.5*nrm(f(no(.35),'band',[180,2600])*np.exp(-q*26)+.9*np.sin(2*np.pi*(70*q+9*(1-np.exp(-q*30))))*np.exp(-q*13))),t,db)
def wusch(t,d=.4,db=-15,pan=0,a=400,b=3500):
    q=T(d); e=np.sin(np.pi*(q/d)**1.6)**2; add(nrm((f(no(d),'band',[a,b]))*e),t,db,pan)
def wind(t,d,db): q=T(d); x=f(no(d),'band',[250,900])*(.6+.4*np.sin(2*np.pi*.4*q))*np.minimum(1,np.minimum(q/.3,(d-q)/.3)); add(nrm(x),t,db)
def knister(t,d,db): q=T(d); g=(rng.random(len(q))>.9993)*1.; g=np.convolve(g,np.exp(-np.arange(900)/160))[:len(q)]; add(nrm(f(no(d),'high',2200)*g),t,db)
def kraft(t,d,db,f0=55,f1=150):
    q=T(d); fr=f0*(f1/f0)**(q/d); ph=2*np.pi*np.cumsum(fr)/SR; x=sum(np.sin(k*ph)/k for k in range(1,9))*(1+.5*np.sin(2*np.pi*19*q)); x=x+1.2*nrm(f(no(d),'band',[300,1800]))*(q/d); add(nrm(x*np.minimum(1,q/.15)*np.minimum(1,(d-q)/.08)),t,db)
def pling(t,db=-13): q=T(1.3); add(nrm(sum(np.sin(2*np.pi*a*q)*np.exp(-q*b) for a,b in[(2093,4),(3140,5),(4190,7)])),t,db)
hz=lambda m:440*2**((m-69)/12)
def ton(m,t,d,db,art='s',pan=0):
    q=T(d+.4); x=np.zeros(len(q))
    for dt in (.996,1,1.004):
        p=2*np.pi*hz(m)*dt*q+.03*np.sin(2*np.pi*5.5*q); x+=sum(np.sin(k*p)/k for k in range(1,12))
    e=np.minimum(1,q/(.02 if art=='s' else .35))*np.where(q>d,np.exp(-(q-d)*12),1); x=f(x*e,'low',2600 if art=='s' else 1300); add(nrm(x),t,db,pan)
def taiko(t,db,h=1): q=T(.7); add(nrm(np.sin(2*np.pi*(62*h*q+5*(1-np.exp(-q*28))))*np.exp(-q*7)+.25*f(no(.7),'band',[200,1600])*np.exp(-q*40)),t,db)
# Musik: ruhiger Anfang, Antrieb ab 4.3, Chaos, Auflösung
for m in (45,52,57,60): ton(m,0,4.1,-27,'p')
for k,m in enumerate((76,72,69,71)): ton(m,.2+k*.55,.5,-27)
for t in (2.6,3.4,3.85): taiko(t,-13)
st=.1425; pat=[45,45,57,45,55,45,52,57]; n=0; t=4.3
while t<8.45:
    if not 6.12<t<6.5: ton(pat[n%8]-(0 if (n//16)%2==0 else 2),t,st*.8,-21); 
    if n%4==0 or n%8==3: taiko(t,-12)
    t+=st;n+=1
for k,(m,d) in enumerate([(69,.55),(72,.28),(76,.56),(74,.28),(72,.28),(71,.28),(72,.55),(76,.56),(79,.56)]): ton(m,4.35+sum([.55,.28,.56,.28,.28,.28,.55,.56,.56][:k])*1.0,d,-19)
for m in (41,48,53,57,65): ton(m,8.5,1.75,-23,'p')
for m in (43,50,55,59,67,74): ton(m,10.3,1.35,-21,'p')
for k in range(12): taiko(10.3+k*.12,-15+k*.5,1+.03*k)
for m in (45,52,57,61,64,69): ton(m,11.95,1.9,-24,'p')
for k,m in enumerate((69,73,76,81)): ton(m,12.2+k*.3,.6,-26)
# Geräusche
wind(0,4.2,-24); wind(11.8,2.3,-23); wusch(2.5,.3,-17); kraft(3.85,.45,-19,110,240); knister(3.85,.5,-14)
wusch(4.2,.25,-14); bumm(4.32,-11,.8); pling(4.58,-15); wusch(5.0,.3,-11,0,600,5000); wusch(5.15,.8,-13,-.5); wusch(5.3,.7,-13,.5)
wusch(5.92,.24,-9); bumm(6.15,-3,1.6,150); schlag(6.15,-4); knister(6.15,.9,-11); wusch(6.25,.8,-13,0,150,1200)
for k in range(5):
    h=7.1+k*.3; wusch(h-.13,.16,-13,(-1)**k*.5,700,5000); schlag(h,-6); bumm(h,-13,.4)
bumm(8.62,-8,1); kraft(8.6,1.75,-15,50,170); knister(8.95,1.4,-15); bumm(9.0,-8,1.2)
wusch(10.2,.25,-10); kraft(10.32,1.5,-13,140,420); knister(10.35,1.4,-11); bumm(10.55,-5,1.2); bumm(11.5,-2,2.4,160); wusch(11.4,1.3,-11,0,120,1500)
for n,t,db in (('h1',.45,0),('r1',2.6,2),('h2',8.8,4)):
    a,s=sf.read(n+'.wav'); a=resample_poly(a,147,80)*.62*10**(db/20); i=int(t*SR); V[i:i+len(a)]+=a[:N-i]
    k=np.nonzero(np.abs(a)>.02)[0]; print(n,round(t+k[0]/SR,2),round(t+k[-1]/SR,2))
e=np.convolve(np.abs(V),np.ones(4000)/4000,'same'); du=1-.84*np.minimum(1,e/.03)
Y=np.tanh((M*1.0*du[:,None]+V[:,None])*1.0); Y[-int(.35*SR):]*=np.linspace(1,0,int(.35*SR))[:,None]; print('peak',np.abs(Y).max()); sf.write('mix.wav',Y,SR)
for n,a,b in (('h1',.7,1.35),('r1',2.9,4.1),('h2',9.05,10.05)):
    i,j=int(a*SR),int(b*SR); r=lambda z:20*np.log10(np.sqrt((z**2).mean())+1e-9); print(n,'Stimme minus Rest dB',round(r(V[i:j])-r((M*du[:,None])[i:j].mean(1)),1))
