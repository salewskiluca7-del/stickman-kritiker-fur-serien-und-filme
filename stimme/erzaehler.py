"""Erzählerspur aus einer Zeilendatei erzeugen (Chatterbox, deine geklonte Stimme).

Zeilendatei: pro Zeile  "<pause_danach_in_s> | <text>"
Gleicher Text = gleiche Aufnahme (wichtig für die Endlosschleife).

Aufruf:  python erzaehler.py zeilen.txt ausgabe.wav
Ergebnis: ausgabe.wav + ausgabe.json (Start/Ende jeder Zeile für die Untertitel)
"""
import os, sys, json, time, torch, torchaudio

_load = torch.load  # kein Grafikchip: alles auf die CPU laden
torch.load = lambda *a, **k: _load(*a, **{**k, "map_location": torch.device("cpu")})
from chatterbox.mtl_tts import ChatterboxMultilingualTTS

HIER = os.path.dirname(os.path.abspath(__file__))
REF = os.environ.get("STIMME", os.path.join(HIER, "meine_stimme2_probe.wav"))
AUSDRUCK = float(os.environ.get("AUSDRUCK", 0.75))  # Variante B
CFG = float(os.environ.get("CFG", 0.4))


def kuerzen(wav, sr, schwelle=0.01, rest=0.10):
    f = int(sr * .02)
    rms = wav[0].unfold(0, f, f).pow(2).mean(1).sqrt()
    laut = (rms > schwelle * rms.max()).nonzero()
    if len(laut) == 0:
        return wav
    return wav[:, max(0, int(laut[0]) * f - int(rest * sr)):min(wav.shape[-1], (int(laut[-1]) + 1) * f + int(rest * sr))]


def sprich(model, s, nr):
    grenze, ziel = 1.5 + 0.11 * len(s), 0.07 * len(s)
    beste = None
    for versuch in range(1, 6):
        torch.manual_seed(versuch * 101 + nr)
        wav = kuerzen(model.generate(s, language_id="de", audio_prompt_path=REF,
                                     exaggeration=AUSDRUCK, cfg_weight=CFG, temperature=0.7), model.sr)
        d = wav.shape[-1] / model.sr
        if beste is None or abs(d - ziel) < abs(beste[1] - ziel):
            beste = (wav, d)
        if 0.04 * len(s) < d <= grenze:
            break
        print(f"   {d:.1f}s passt nicht (max {grenze:.1f}s) - neuer Versuch", flush=True)
    return beste


zeilen = []
for z in open(sys.argv[1], encoding="utf-8"):
    if z.strip() and not z.startswith("#"):
        p, t = z.split("|", 1)
        zeilen.append((float(p), t.strip()))
out = sys.argv[2]

ORDNER = out.rsplit(".", 1)[0] + "_teile"
os.makedirs(ORDNER, exist_ok=True)
SEED = int(os.environ.get("SEED", 0))  # anderer Wert = andere Versuche beim Neu-Erzeugen
model = None
erste = {}  # gleicher Text -> Datei der ersten Zeile mit diesem Text
cache, teile, zeiten, pos = {}, [], [], 0.0
for nr, (pause, text) in enumerate(zeilen, 1):
    t0 = time.time()
    datei = os.path.join(ORDNER, f"{erste.setdefault(text, nr):02}.wav")
    if not os.path.exists(datei):
        if model is None:
            model = ChatterboxMultilingualTTS.from_pretrained(device=torch.device("cpu"))
        w, _ = sprich(model, text, nr + SEED * 1000)
        torchaudio.save(datei, w, model.sr)
    wav, sr = torchaudio.load(datei)
    d = wav.shape[-1] / sr
    zeiten.append({"nr": nr, "text": text, "start": round(pos, 2), "ende": round(pos + d, 2)})
    teile += [wav, torch.zeros(1, int(pause * sr))]
    pos += d + pause
    print(f"Zeile {nr:2}/{len(zeilen)}: {d:4.1f}s  ({time.time() - t0:3.0f}s)  {text}", flush=True)

torchaudio.save(out, torch.cat(teile, dim=-1), sr)
json.dump(zeiten, open(out.rsplit(".", 1)[0] + ".json", "w"), ensure_ascii=False, indent=1)
print(f"Fertig -> {out} ({pos:.1f}s)")
