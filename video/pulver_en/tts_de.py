# python tts_de.py k n  -> spricht jede n-te Einheit (Rest k); je Einheit V Versuche
import os, sys, re, time, torch, torchaudio
torch.set_num_threads(2); _l = torch.load; torch.load = lambda *a, **k: _l(*a, **{**k, "map_location": torch.device("cpu")})
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
k, n = int(sys.argv[1]), int(sys.argv[2]); nur = [int(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None; V = [int(x) for x in os.environ.get('V', '1,2').split(',')]
E = []
for z in open('text.txt').read().strip().split('\n'):
    cur = ''
    for s in re.split(r'(?<=[.!?])\s+', z):
        if cur and len(cur) + len(s) > 95: E.append(cur); cur = s
        else: cur = (cur + ' ' + s).strip()
    E.append(cur)
open('einheiten.txt', 'w').write('\n'.join(E)); os.makedirs('teile', exist_ok=True)
m = ChatterboxMultilingualTTS.from_pretrained(device=torch.device('cpu'))
for i, s in enumerate(E):
    if i % n != k or (nur and i not in nur): continue
    for v in V:
        t = time.time(); torch.manual_seed(v * 101 + i)
        w = m.generate(s, language_id='de', audio_prompt_path='ref.wav', exaggeration=.75, cfg_weight=.4, temperature=.7)
        torchaudio.save(f'teile/{i:02}_{v}.wav', w, m.sr); print(i, v, round(w.shape[-1] / m.sr, 1), 's in', round(time.time() - t), s, flush=True)
