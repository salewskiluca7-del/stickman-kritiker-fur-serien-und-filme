import numpy as np, soundfile as sf, sys
a, sr = sf.read(sys.argv[1]); fr = int(sr*.01)
e = np.array([np.sqrt(np.mean(a[i:i+fr]**2)) for i in range(0, len(a), fr)])
still = e < 0.004; out = []; i = 0; n = len(e)
while i < n:
    if still[i]:
        j = i
        while j < n and still[j]: j += 1
        L = j - i; keep = min(L, 45 if i > 0 else 5)
        out.append(a[i*fr:(i+keep)*fr]); i = j
    else: out.append(a[i*fr:(i+1)*fr]); i += 1
sf.write(sys.argv[2], np.concatenate(out), sr)
