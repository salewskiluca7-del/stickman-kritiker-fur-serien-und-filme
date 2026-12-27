# fügt nach bestimmten Wörtern Atempausen ein und verschiebt alle späteren Zeiten (nur einmal nach stimme.sh aufrufen)
import json, wave
for wort, P in [('alone.', .45), ('look.', .6)]:
    w = json.load(open('woerter.json')); i = next(k for k, x in enumerate(w) if x[0] == wort); s = max(w[i][2], (w[i][2] + w[i + 1][1]) / 2); s = min(s, w[i + 1][1])
    f = wave.open('stimme_final.wav'); p = f.getparams(); d = f.readframes(p.nframes); f.close(); b = p.sampwidth * p.nchannels; n = int(s * p.framerate) * b
    g = wave.open('stimme_final.wav', 'wb'); g.setparams(p); g.writeframes(d[:n] + bytes(int(P * p.framerate) * b) + d[n:]); g.close()
    for x in w[i + 1:]: x[1] += P; x[2] += P
    json.dump(w, open('woerter.json', 'w')); z = json.load(open('zeit.json'))
    for x in z:
        if x[1] >= s - .01: x[1] += P
    json.dump(z, open('zeit.json', 'w')); print(wort, s, z[-3:], w[-1])
