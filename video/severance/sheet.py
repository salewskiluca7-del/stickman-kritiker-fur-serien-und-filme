# sheet.py name n i : Teil i von 3, je 9 Bilder
import sys,subprocess,json
name,port,ts=sys.argv[1],sys.argv[2],[f'{float(x):.2f}'.rstrip('0') for x in sys.argv[3].split(',')]
ts=[t if t[-1]!='.' else t+'01' for t in ts]
r=subprocess.run(['timeout','300','node','render.js','200',','.join(ts)],env={**__import__('os').environ,'PORT':port},capture_output=True,text=True); print((r.stdout+r.stderr)[:600])
a=[]; 
for t in ts: a+=['-i',f'frames/still_{float(t):g}.png']
n=len(ts); c=(n+1)//2 if n>6 else n
f=''.join(f'[{i}]scale=330:-1[v{i}];' for i in range(n))+''.join(f'[v{i}]' for i in range(n))+f'xstack=inputs={n}:fill=black:layout='+'|'.join(f'{(i%c)*332}_{(i//c)*589}' for i in range(n))
subprocess.run(['ffmpeg','-y','-loglevel','error',*a,'-filter_complex',f,'-frames:v','1',f'/tmp/claude-0/s/564450714656/scratchpad/{name}.png'])
