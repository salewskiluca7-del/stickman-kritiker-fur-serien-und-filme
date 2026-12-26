from PIL import Image, ImageFilter
import numpy as np
P='/tmp/claude-0/s/564450714656/scratchpad/'
A=np.load(P+'bars.npy'); bg=np.array([84,184,224.]); H,W=A[0].shape[:2]
L=[];R=[]
for i in (0,3,7,4):
    d=np.abs(A[i]-bg).sum(2); l=np.zeros(H);r=np.zeros(H)
    for y in range(H):
        q=np.where(d[y]>110)[0]; l[y]=q[0] if len(q) else W/2; r[y]=q[-1] if len(q) else W/2
    L.append(l);R.append(r)
l=np.median(L,0); r=np.median(R,0)
Mk=np.zeros((H,W)); 
for y in range(H): Mk[y,int(l[y])+3:int(r[y])-2]=1
out=[]
for i,a in enumerate(A):
    a=a.copy(); m=Mk.copy()
    dd=np.abs(a-bg).sum(2)
    bot=max(y for y in range(1250,H) if (np.abs(A[7][y]-bg).sum(1)>150).sum()>120)
    n=96
    for j in range(n):
        s=bot-j; k=1 if j<84 else (n-j)/12
        a[j+4]=a[s]*k+a[j+4]*(1-k); 
        if j<84: m[j+4]=m[s]
    m[:4]=0
    if i!=2:
        d3=np.abs(a-bg).sum(2); z=np.zeros((H,W),bool); z[:46]=1; z[bot-46:]=1; b=Image.fromarray(((d3<175)&z).astype('uint8')*255).filter(ImageFilter.MaxFilter(5 if i!=5 else 3)); m[np.array(b)>0]=0
    im=Image.fromarray(np.dstack([a,m*255]).astype('uint8'),'RGBA'); al=im.split()[3].filter(ImageFilter.GaussianBlur(1.6)); im.putalpha(al)
    c=Image.new('RGBA',(W+40,H+40),(0,0,0,0)); big=Image.new('L',c.size,0); big.paste(al,(20,20)); o=big.filter(ImageFilter.MaxFilter(17)).filter(ImageFilter.GaussianBlur(1.5)); c.paste((34,20,48,255),(0,0),o); c.alpha_composite(im,(20,20)); c.save(f'riegel{i}.png'); out.append(c)
sh=Image.new('RGBA',(8*480,1400),(250,240,220,255))
for i,c in enumerate(out): sh.alpha_composite(c,(i*480+10,0))
I=Image.open(__import__('sys').argv[1]).convert('RGB'); k=1179/923
b=I.crop((round(248*k),round(655*k),round(670*k),round(1001*k))).resize((1024,840),Image.LANCZOS); b.save('box.png'); sh2=Image.new('RGB',(3840,2260)); sh2.paste(sh.convert('RGB'),(0,0)); sh2.paste(b,(100,1410)); sh2.resize((1600,942)).save(P+'cut.png')
