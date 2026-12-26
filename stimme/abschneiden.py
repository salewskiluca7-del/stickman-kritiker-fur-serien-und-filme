"""Schneidet Gebrabbel ab: Whisper findet das Ende des letzten Drehbuch-Worts,
alles danach fliegt raus.

Aufruf:  python abschneiden.py traum_zeilen.txt traum_stimme_teile 15 21
"""
import sys, re, subprocess
import numpy as np, soundfile as sf
from faster_whisper import WhisperModel

zeilen = [z.split("|", 1)[1].strip() for z in open(sys.argv[1], encoding="utf-8")
          if z.strip() and not z.startswith("#")]
ordner, nummern = sys.argv[2], [int(n) for n in sys.argv[3:]]
norm = lambda s: re.sub(r"[^a-zäöüß]", "", s.lower())
model = WhisperModel("medium", device="cpu", compute_type="int8")

for nr in nummern:
    f = f"{ordner}/{nr:02}.wav"
    soll = [norm(w) for w in zeilen[nr - 1].split() if norm(w)]
    a, sr = sf.read(f, dtype="float32")
    a = a.mean(1) if a.ndim > 1 else a
    x = np.linspace(0, len(a), int(len(a) * 16000 / sr), endpoint=False)
    a = np.interp(x, np.arange(len(a)), a).astype("float32")  # Whisper will 16 kHz
    segs, _ = model.transcribe(a, language="de", word_timestamps=True, beam_size=5,
                               condition_on_previous_text=False)
    woerter = [w for s in segs for w in s.words]
    i, ende = 0, None
    for w in woerter:  # Drehbuch-Wörter der Reihe nach wiederfinden
        if i < len(soll) and norm(w.word) == soll[i]:
            i += 1
            if i == len(soll):
                ende = w.end
                break
    if ende is None:
        print(f"Zeile {nr}: Drehbuch-Wörter nicht vollständig gefunden -> {[w.word for w in woerter]}")
        continue
    ende += 0.12
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f, "-t", f"{ende:.2f}",
                    "-af", f"afade=t=out:st={ende - 0.08:.2f}:d=0.08", f + ".tmp.wav"], check=True)
    subprocess.run(["mv", f + ".tmp.wav", f], check=True)
    print(f"Zeile {nr}: abgeschnitten bei {ende:.2f}s  (gehört: {' '.join(w.word for w in woerter)})")
