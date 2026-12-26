"""Fügt die ausgewählten Zeilen zur Sprachspur zusammen.

Aufruf:  python zusammenbauen.py traum_zeilen.txt traum_v2_teile traum_v2.wav
Pausen aus der Zeilendatei werden mit PAUSEN_FAKTOR verkürzt, danach wird das Tempo
(ohne Tonhöhenänderung) um TEMPO beschleunigt. Zeiten landen in traum_v2.json.
"""
import os, sys, json, subprocess
import numpy as np, soundfile as sf

PAUSEN_FAKTOR = float(os.environ.get("PAUSEN_FAKTOR", 0.5))
MIN_PAUSE = 0.15
TEMPO = float(os.environ.get("TEMPO", 1.05))
DAEMPFEN = {18}  # Zeilen, deren Wortlücken gedämpft werden (Atem-/Störgeräusche)

zeilen = []
for z in open(sys.argv[1], encoding="utf-8"):
    if z.strip() and not z.startswith("#"):
        p, t = z.split("|", 1)
        zeilen.append((float(p), t.strip()))
ordner, out = sys.argv[2], sys.argv[3]

if DAEMPFEN:
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from bewerten import whisper, auf16k

teile, zeiten, pos, sr = [], [], 0.0, None
for nr, (pause, text) in enumerate(zeilen, 1):
    a, sr = sf.read(f"{ordner}/{nr:02}.wav", dtype="float32")
    if nr in DAEMPFEN:  # alles außerhalb erkannter Wörter um 18 dB leiser
        segs, _ = whisper().transcribe(auf16k(a, sr), language="de", word_timestamps=True)
        g = np.full(len(a), 0.125, dtype="float32")
        for w in (w for s in segs for w in s.words):
            g[max(0, int((w.start - .05) * sr)):int((w.end + .08) * sr)] = 1.0
        k = int(.02 * sr)  # weiche Übergänge
        g = np.convolve(g, np.ones(k) / k, mode="same").astype("float32")
        a = a * g
    p = 2.0 if nr == len(zeilen) else max(MIN_PAUSE, pause * PAUSEN_FAKTOR)
    d = len(a) / sr
    zeiten.append({"nr": nr, "text": text, "start": round(pos / TEMPO, 2), "ende": round((pos + d) / TEMPO, 2)})
    teile += [a, np.zeros(int(p * sr), dtype="float32")]
    pos += d + p

roh = out + ".roh.wav"
sf.write(roh, np.concatenate(teile), sr)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", roh, "-af", f"atempo={TEMPO}", out], check=True)
os.remove(roh)
json.dump(zeiten, open(out.rsplit(".", 1)[0] + ".json", "w"), ensure_ascii=False, indent=1)
print(f"Fertig -> {out}: {pos / TEMPO:.1f}s")
