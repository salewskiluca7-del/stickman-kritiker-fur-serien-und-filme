# pr.py "i,i,.." "anteile" name : Vorschau einzelner Einstellungen, 4 parallel
import re,sys,json,subprocess,glob,os
Z=[a[1] for a in json.load(open('zeit.json'))]; EN=json.load(open('woerter.json'))[-1][2]
S=[eval(re.sub(r'Z\((\d+)\)',lambda m:str(Z[int(m[1])]),x)) for x in re.findall(r'^ \[([^\[]+?), \'\w+\', \[',open('szenen.js').read(),re.M) for x in ['('+x+')']]
I=range(len(S)) if sys.argv[1]=='alle' else map(int,sys.argv[1].split(',')); T=[]
for i in I:
    a,b=S[i]; b=min(b,EN+1.2)
    for u in map(float,sys.argv[2].split(',')): T.append(round(a+.14+(b-a-.28)*u,2))
for f in glob.glob('frames/still_*'): os.remove(f)
P=[subprocess.Popen(['timeout','500','node','render.js','200',','.join(f'{x:g}' for x in T[k::4])],env={**os.environ,'PORT':str(8960+k)},stdout=subprocess.PIPE,text=True) for k in range(min(4,len(T)))]
print(set(l[:300] for p in P for l in p.communicate()[0].split('\n') if l))
a=sum((['-i',f'frames/still_{t:g}.png'] for t in T),[]); n=len(T); c=min(n,int(sys.argv[4]) if len(sys.argv)>4 else 10)
f=''.join(f'[{i}]scale=230:-1[v{i}];' for i in range(n))+''.join(f'[v{i}]' for i in range(n))+f'xstack=inputs={n}:fill=black:layout='+'|'.join(f'{(i%c)*232}_{(i//c)*411}' for i in range(n))
subprocess.run(['ffmpeg','-y','-loglevel','error',*a,'-filter_complex',f,'-frames:v','1',f'/dev/shm/{sys.argv[3]}.png']); print(len(S),T[:3],n)
