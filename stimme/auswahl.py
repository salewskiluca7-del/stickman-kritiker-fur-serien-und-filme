"""Beste Version jeder Zeile auswählen: mehrere Kandidaten erzeugen, objektiv bewerten,
die sauberste nehmen und exakt auf die Wörter zuschneiden.

Aufruf:  python auswahl.py traum_zeilen.txt alte_teile/ neue_teile/
"""
import os, sys, json, time
import numpy as np, soundfile as sf, torch

_load = torch.load  # kein Grafikchip
torch.load = lambda *a, **k: _load(*a, **{**k, "map_location": torch.device("cpu")})
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bewerten import bewerte, punkte

HIER = os.path.dirname(os.path.abspath(__file__))
REF = os.path.join(HIER, "meine_stimme2_probe.wav")
MAX_NEU = 5

zeilen = [z.split("|", 1)[1].strip() for z in open(sys.argv[1], encoding="utf-8")
          if z.strip() and not z.startswith("#")]
alt, neu = sys.argv[2], sys.argv[3]
os.makedirs(neu, exist_ok=True)


def gut(b):
    return (b["exakt"] and b["doppelt"] == 0 and b["stoer"] <= .03
            and b["sicher"] >= .85 and b["tempo"] >= 9 and punkte(b) <= 1.0)


def zuschneiden(a, sr, b):
    a = a[int(max(0, b["start"] - .04) * sr):int((b["ende"] + .02) * sr)].copy()
    fi, fo = int(.015 * sr), int(.04 * sr)  # weiche Kanten gegen Knackser
    a[:fi] *= np.linspace(0, 1, fi)
    a[-fo:] *= np.linspace(1, 0, fo)
    return a


model, bericht, erledigt = None, [], {}
for nr, text in enumerate(zeilen, 1):
    if text in erledigt:  # gleicher Text (Endlosschleife) = gleiche Aufnahme
        sf.write(f"{neu}/{nr:02}.wav", *erledigt[text])
        continue
    t0 = time.time()
    kandidaten = []
    f_alt = f"{alt}/{nr:02}.wav"
    if os.path.exists(f_alt):
        a, sr = sf.read(f_alt, dtype="float32")
        kandidaten.append(("alt", a, sr, bewerte(a, sr, text)))
    for v in range(MAX_NEU):
        if kandidaten and gut(min(kandidaten, key=lambda k: punkte(k[3]))[3]):
            break
        if model is None:
            model = ChatterboxMultilingualTTS.from_pretrained(device=torch.device("cpu"))
        torch.manual_seed(7000 + nr * 17 + v)
        w = model.generate(text, language_id="de", audio_prompt_path=REF,
                           exaggeration=0.75, cfg_weight=0.4, temperature=0.6)
        a, sr = w[0].numpy().astype("float32"), model.sr
        kandidaten.append((f"neu{v + 1}", a, sr, bewerte(a, sr, text)))
    name, a, sr, b = min(kandidaten, key=lambda k: punkte(k[3]))
    a = zuschneiden(a, sr, b)
    sf.write(f"{neu}/{nr:02}.wav", a, sr)
    erledigt[text] = (a, sr)
    bericht.append({"nr": nr, "gewaehlt": name, "kandidaten": len(kandidaten), "gut": gut(b),
                    "punkte": punkte(b), **{k: b[k] for k in ("stoer", "sicher", "doppelt", "tempo", "gehoert")}})
    print(f"{'OK' if gut(b) else '~ '} {nr:2}: {name:5} von {len(kandidaten)}  P={punkte(b):4}  "
          f"stoer={b['stoer']:.3f} sicher={b['sicher']:.2f} tempo={b['tempo']:4}  ({time.time() - t0:3.0f}s) | {b['gehoert']}",
          flush=True)
json.dump(bericht, open(f"{neu}/bericht.json", "w"), ensure_ascii=False, indent=1)
