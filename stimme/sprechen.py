"""Text -> Sprache auf Deutsch mit Chatterbox (MIT-Lizenz), läuft auf CPU.

Aufruf:
  python sprechen.py "Dein Text" ausgabe.wav [stimmprobe.wav]
Ohne Stimmprobe wird meine_stimme2_probe.wav benutzt (Variante B: Ausdruck 0.75, CFG 0.4).
Der Text wird in Sätze geteilt und Satz für Satz gesprochen; die Zeiten
jedes Satzes landen in ausgabe.json (für Untertitel und Szenenwechsel).
"""
import os, sys, re, json, time, torch, torchaudio

# Kein Grafikchip: Modelldateien immer auf die CPU laden
_load = torch.load
torch.load = lambda *a, **k: _load(*a, **{**k, "map_location": torch.device("cpu")})

from chatterbox.mtl_tts import ChatterboxMultilingualTTS

text, out = sys.argv[1], sys.argv[2]
ref = sys.argv[3] if len(sys.argv) > 3 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "meine_stimme2_probe.wav")
PAUSE = float(os.environ.get("PAUSE", 0.4))       # Sekunden Stille zwischen Sätzen
AUSDRUCK = float(os.environ.get("AUSDRUCK", 0.75))  # 0.25 ruhig ... 1.0 sehr betont
CFG = float(os.environ.get("CFG", 0.4))            # kleiner = langsamer, bewusster

def kuerzen(wav, sr, schwelle=0.01, rest=0.12):
    """Stille/Rauschen am Anfang und Ende abschneiden."""
    rms = wav[0].unfold(0, int(sr * .02), int(sr * .02)).pow(2).mean(1).sqrt()
    laut = (rms > schwelle * rms.max()).nonzero()
    if len(laut) == 0:
        return wav
    a = max(0, int(laut[0]) * int(sr * .02) - int(rest * sr))
    b = min(wav.shape[-1], (int(laut[-1]) + 1) * int(sr * .02) + int(rest * sr))
    return wav[:, a:b]

saetze = [s.strip() for s in re.split(r"(?<=[.!?…])\s+", text) if s.strip()]
model = ChatterboxMultilingualTTS.from_pretrained(device=torch.device("cpu"))

teile, zeiten, pos = [], [], 0.0
stille = torch.zeros(1, int(PAUSE * model.sr))
for i, s in enumerate(saetze, 1):
    t0 = time.time()
    grenze = 1.5 + 0.11 * len(s)  # länger als das = Modell plappert weiter
    beste = None
    for versuch in range(1, 5):
        torch.manual_seed(versuch * 101 + i)
        wav = kuerzen(model.generate(s, language_id="de", audio_prompt_path=ref,
                                     exaggeration=AUSDRUCK, cfg_weight=CFG, temperature=0.7), model.sr)
        dauer = wav.shape[-1] / model.sr
        if beste is None or abs(dauer - 0.07 * len(s)) < abs(beste[1] - 0.07 * len(s)):
            beste = (wav, dauer)
        if 0.04 * len(s) < dauer <= grenze:
            break
        print(f"  Satz {i}: {dauer:.1f}s passt nicht (max {grenze:.1f}s) - neuer Versuch", flush=True)
    wav, dauer = beste
    zeiten.append({"text": s, "start": round(pos, 2), "ende": round(pos + dauer, 2)})
    teile += [wav, stille]
    pos += dauer + PAUSE
    print(f"Satz {i}/{len(saetze)}: {dauer:.1f}s Audio in {time.time() - t0:.0f}s", flush=True)

torchaudio.save(out, torch.cat(teile, dim=-1), model.sr)
json.dump(zeiten, open(out.rsplit(".", 1)[0] + ".json", "w"), ensure_ascii=False, indent=1)
print(f"Fertig -> {out} ({pos:.1f}s)")
