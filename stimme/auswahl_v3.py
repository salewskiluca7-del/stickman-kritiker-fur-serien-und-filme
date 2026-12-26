"""v3: normale Zeilen aus v2 übernehmen (gleicher Text), Drama-Zeilen und neue Zeilen
mit ruhigerem Stil erzeugen, mehrere Kandidaten bewerten, die sauberste nehmen.

Aufruf:  python auswahl_v3.py zeilen_v3.txt zeilen_v2.txt teile_v2/ teile_v3/
"""
import os, sys, json, time
import numpy as np, soundfile as sf, torch

_load = torch.load
torch.load = lambda *a, **k: _load(*a, **{**k, "map_location": torch.device("cpu")})
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bewerten import bewerte, punkte

REF = os.path.join(os.path.dirname(os.path.abspath(__file__)), "meine_stimme2_probe.wav")
STIL = {"normal": dict(exaggeration=0.75, cfg_weight=0.4, temperature=0.6),
        "drama": dict(exaggeration=0.45, cfg_weight=0.25, temperature=0.6)}
KANDIDATEN_DRAMA = 4  # bei Drama immer mehrere vergleichen
MAX_NEU = 5


def lies(p):
    out = []
    for z in open(p, encoding="utf-8"):
        if z.strip() and not z.startswith("#"):
            teile = [x.strip() for x in z.split("|")]
            out.append((float(teile[0]), teile[1], teile[2] if len(teile) > 2 else "normal"))
    return out


neu_z, alt_z = lies(sys.argv[1]), lies(sys.argv[2])
alt_ordner, neu_ordner = sys.argv[3], sys.argv[4]
os.makedirs(neu_ordner, exist_ok=True)
alt_datei = {}
for nr, (_, t, _) in enumerate(alt_z, 1):
    alt_datei.setdefault(t, f"{alt_ordner}/{nr:02}.wav")


def gut(b, stil):
    return (b["exakt"] and b["doppelt"] == 0 and b["stoer"] <= .03 and b["sicher"] >= .85
            and b["tempo"] >= (6 if stil == "drama" else 9) and punkte(b) <= 1.0)


def zuschneiden(a, sr, b):
    a = a[int(max(0, b["start"] - .04) * sr):int((b["ende"] + .02) * sr)].copy()
    fi, fo = int(.015 * sr), int(.04 * sr)
    a[:fi] *= np.linspace(0, 1, fi)
    a[-fo:] *= np.linspace(1, 0, fo)
    return a


model, erledigt, bericht = None, {}, []
for nr, (_, text, stil) in enumerate(neu_z, 1):
    ziel = f"{neu_ordner}/{nr:02}.wav"
    if (text, stil) in erledigt:
        sf.write(ziel, *erledigt[(text, stil)])
        continue
    if stil == "normal" and text in alt_datei:  # schon geprüft und zugeschnitten
        a, sr = sf.read(alt_datei[text], dtype="float32")
        sf.write(ziel, a, sr)
        erledigt[(text, stil)] = (a, sr)
        print(f"   {nr:2}: aus v2 übernommen | {text}", flush=True)
        continue
    t0, kand = time.time(), []
    for v in range(MAX_NEU + KANDIDATEN_DRAMA):
        genug = len(kand) >= (KANDIDATEN_DRAMA if stil == "drama" else 1)
        if genug and gut(min(kand, key=lambda k: punkte(k[2]))[2], stil):
            break
        if v >= MAX_NEU + (KANDIDATEN_DRAMA if stil == "drama" else 0):
            break
        if model is None:
            model = ChatterboxMultilingualTTS.from_pretrained(device=torch.device("cpu"))
        torch.manual_seed(9000 + nr * 31 + v)
        w = model.generate(text, language_id="de", audio_prompt_path=REF, **STIL[stil])
        a = w[0].numpy().astype("float32")
        kand.append((a, model.sr, bewerte(a, model.sr, text)))
    a, sr, b = min(kand, key=lambda k: punkte(k[2]))
    a = zuschneiden(a, sr, b)
    sf.write(ziel, a, sr)
    erledigt[(text, stil)] = (a, sr)
    bericht.append({"nr": nr, "text": text, "stil": stil, "punkte": punkte(b), **b})
    print(f"{'OK' if gut(b, stil) else '~ '} {nr:2}: {stil:6} {len(kand)} Kand.  P={punkte(b):4} stoer={b['stoer']:.3f} "
          f"sicher={b['sicher']:.2f} tempo={b['tempo']:4} ({time.time() - t0:3.0f}s) | {b['gehoert']}", flush=True)
json.dump(bericht, open(f"{neu_ordner}/bericht.json", "w"), ensure_ascii=False, indent=1, default=str)
