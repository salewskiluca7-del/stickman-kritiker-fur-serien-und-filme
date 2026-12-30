import json,subprocess,sys,glob,os
z=[a[1] for a in json.load(open('zeit.json'))]
for f in glob.glob('frames/still_*.png'): os.remove(f)
L=[eval(x,{'z':z}) for x in sys.argv[1].split()]
k=-(-len(L)//3)
p=[subprocess.Popen(['python3','sheet.py',f'c{i}',str(8971+i),','.join(f'{x:.2f}' for x in L[i*k:i*k+k])]) for i in range(3)]
[q.wait() for q in p]
