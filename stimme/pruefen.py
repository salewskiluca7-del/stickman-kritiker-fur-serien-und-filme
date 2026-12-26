"""Prüft per Spracherkennung (Whisper), ob jede Zeile der Erzählerspur richtig gesprochen wurde.

Aufruf:  python pruefen.py traum_stimme.wav   (liest traum_stimme.json daneben)
"""
import sys, json, re, difflib
import numpy as np, soundfile as sf
from faster_whisper import WhisperModel

wav_pfad = sys.argv[1]
zeilen = json.load(open(wav_pfad.rsplit(".", 1)[0] + ".json", encoding="utf-8"))
audio, sr = sf.read(wav_pfad, dtype="float32")
if audio.ndim > 1:
    audio = audio.mean(1)
if sr != 16000:  # Whisper erwartet 16 kHz
    x = np.linspace(0, len(audio), int(len(audio) * 16000 / sr), endpoint=False)
    audio, sr = np.interp(x, np.arange(len(audio)), audio).astype("float32"), 16000

norm = lambda s: re.sub(r"[^a-zäöüß ]", "", s.lower().replace("-", " ")).split()
model = WhisperModel("medium", device="cpu", compute_type="int8")
fehler = []
for z in zeilen:
    stueck = audio[int(z["start"] * sr):int(z["ende"] * sr)]
    segs, _ = model.transcribe(stueck, language="de", beam_size=5, vad_filter=False,
                               condition_on_previous_text=False)
    gehoert = " ".join(s.text.strip() for s in segs)
    soll_w, ist_w = norm(z["text"]), norm(gehoert.replace("31", "einunddreißig"))
    q = difflib.SequenceMatcher(None, soll_w, ist_w).ratio()
    ok = q >= 0.85 and len(ist_w) <= len(soll_w)  # zusätzliche Wörter = Gebrabbel
    if not ok:
        fehler.append(z["nr"])
    print(f"{'OK ' if ok else '!! '} {z['nr']:2} ({q:.0%})  soll: {z['text']}\n{'':10}ist:  {gehoert}", flush=True)
import os
ordner = wav_pfad.rsplit(".", 1)[0] + "_teile"
for nr in fehler:
    f = os.path.join(ordner, f"{nr:02}.wav")
    if os.path.exists(f):
        os.remove(f)
print("\nNeu erzeugen:", fehler or "nichts")
