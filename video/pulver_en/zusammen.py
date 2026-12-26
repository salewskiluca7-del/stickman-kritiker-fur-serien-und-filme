import numpy as np, soundfile as sf, subprocess
W = {0:1,1:2,2:2,3:1,4:1,5:1,6:1,7:2,8:2,9:2,10:1,11:2,12:2,13:2,14:1,15:1,16:2,17:1,18:1,19:2}
E = open('einheiten.txt').read().split('\n'); ab = {z.strip()[-12:] for z in open('text.txt').read().strip().split('\n')}; O = []
for i in range(20):
    a, sr = sf.read(f'teile/{i:02}_{W[i]}.wav'); f = int(sr * .01); e = np.array([np.sqrt(np.mean(a[k:k+f]**2)) for k in range(0, len(a) - f, f)]); th = .02 * np.percentile(e, 95) + .0015
    l = np.where(e > th)[0]; s0, s1 = max(0, l[0] - 3), min(len(e), l[-1] + 7); o = []; k = s0
    while k < s1:   # Pausen im Satz auf 0,26 s kürzen
        j = k
        while j < s1 and e[j] <= th: j += 1
        if j > k: o += list(range(k, min(j, k + 13))) + list(range(max(k + 13, j - 13), j)); k = j
        else: o.append(k); k += 1
    x = np.concatenate([a[k*f:(k+1)*f] for k in o])
    if i in {5: 1, 8: 1, 9: 1}: x = x[:int({5: 1.0, 8: 5.67, 9: 4.6}[i] * sr)]
    x *= .1 / np.sqrt(np.mean(x[np.abs(x) > .01]**2)); n = int(.008 * sr); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    O += [x, np.zeros(int(sr * (.3 if E[i][-12:] in ab else .16)))]; print(i, round(len(a)/sr, 2), round(len(x)/sr, 2), end=' | ')
sf.write('roh.wav', np.concatenate([np.zeros(int(sr*.08))] + O[:-1]), sr)
subprocess.run('ffmpeg -y -loglevel error -i roh.wav -af "highpass=f=70,atempo=1.05,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120,alimiter=limit=0.9" -ar 44100 -ac 1 stimme_final.wav', shell=True); print('\n', sf.info('stimme_final.wav').duration)
