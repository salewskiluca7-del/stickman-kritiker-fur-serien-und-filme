from PIL import Image, ImageFilter
import numpy as np
I=Image.open(__import__('sys').argv[1]).convert('RGB')
k=1179/1500; ox,oy=0,round(2556*.13); S=4
cx=[148,318,489.5,660,831,1002,1176,1348.5]; y0=[92,92,94,94,95,95,95,96]; y1=[515,518,520,521,523,525,526,527]
A=[]
for i in range(8):
    w,h=134,436
    x=cx[i]*k; a=(x-w/2*k, oy+(y0[i]-2)*k, x+w/2*k, oy+(y1[i]+6)*k)
    r=I.transform((round(w*k*S),round((y1[i]-y0[i]+8)*k*S)),Image.EXTENT,a,Image.BICUBIC).resize((420,1360),Image.LANCZOS); A.append(np.array(r).astype(float))
# Maske aus Riegel 5 (blau) und 8 (rot): Abstand zum Hintergrund
def maske(a):
    bg=np.array([84,184,224.]); d=np.abs(a-bg).sum(2); return d
np.save('/tmp/claude-0/s/564450714656/scratchpad/bars.npy',np.array(A))
sh=Image.new('RGB',(8*430,1360*2+20))
for i,a in enumerate(A):
    sh.paste(Image.fromarray(a.astype('uint8')),(i*430,0)); d=maske(a); sh.paste(Image.fromarray(np.clip(d,0,255).astype('uint8')),(i*430,1380))
sh.resize((1720,1370)).save('/tmp/claude-0/s/564450714656/scratchpad/bars.png')
