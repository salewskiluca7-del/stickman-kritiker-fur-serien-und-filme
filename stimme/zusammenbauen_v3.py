"""Sprachspur v3 zusammensetzen.

Aufruf:  python zusammenbauen_v3.py traum_zeilen_v3.txt traum_v3_teile traum_v3.wav
- normale Zeilen: Tempo x TEMPO_NORMAL (Tonhöhe bleibt gleich)
- Drama-Zeilen:   Originaltempo, DRAMA_DB leiser -> hebt sich ab
- Pausen genau wie in der Zeilendatei
- Wortlücken in DAEMPFEN-Zeilen 18 dB leiser (Atem-/Störgeräusche)
"""
import os, sys, json, subprocess, tempfile
import numpy as np, soundfile as sf

TEMPO_NORMAL = float(os.environ.get("TEMPO", 1.15))
DRAMA_DB = float(os.environ.get("DRAMA_DB", -3.0))
DAEMPFEN = {"Dein Zuhause. Deine Freunde. Dein ganzes Leben."}

zeilen = []
for z in open(sys.argv[1], encoding="utf-8"):
    if z.strip() and not z.startswith("#"):
        t = [x.strip() for x in z.split("|")]
        zeilen.append((float(t[0]), t[1], t[2] if len(t) > 2 else "normal"))
ordner, out = sys.argv[2], sys.argv[3]


def innere_pausen_kuerzen(a, sr, max_pause=0.22):
    """Stille innerhalb eines Satzes, die länger als max_pause ist, auf max_pause kürzen."""
    f = int(.01 * sr)
    rms = np.sqrt(np.mean(a[:len(a) // f * f].reshape(-1, f) ** 2, axis=1))
    leise = rms < 0.02 * rms.max()
    behalten, i, n, gekuerzt = np.ones(len(a), bool), 0, len(leise), 0.0
    while i < n:
        if leise[i]:
            j = i
            while j < n and leise[j]:
                j += 1
            if (j - i) * .01 > max_pause and i > 0 and j < n:  # nur innen, nicht am Rand
                k = int(max_pause / .01)
                behalten[(i + k // 2) * f:(j - k // 2) * f] = False
                gekuerzt += (j - i) * .01 - max_pause
            i = j
        else:
            i += 1
    return a[behalten], gekuerzt


def tempo(a, sr, f):
    if abs(f - 1) < 1e-3:
        return a
    with tempfile.TemporaryDirectory() as d:
        sf.write(f"{d}/i.wav", a, sr)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{d}/i.wav", "-af", f"atempo={f}", f"{d}/o.wav"], check=True)
        return sf.read(f"{d}/o.wav", dtype="float32")[0]


teile, zeiten, pos, sr = [], [], 0.0, None
for nr, (pause, text, stil) in enumerate(zeilen, 1):
    a, sr = sf.read(f"{ordner}/{nr:02}.wav", dtype="float32")
    if text in DAEMPFEN:
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        from bewerten import whisper, auf16k
        segs, _ = whisper().transcribe(auf16k(a, sr), language="de", word_timestamps=True)
        g = np.full(len(a), 0.125, dtype="float32")
        for w in (w for s in segs for w in s.words):
            g[max(0, int((w.start - .05) * sr)):int((w.end + .08) * sr)] = 1.0
        k = int(.02 * sr)
        a = a * np.convolve(g, np.ones(k) / k, mode="same").astype("float32")
    if stil == "drama":
        a = a * 10 ** (DRAMA_DB / 20)
    else:
        a, g = innere_pausen_kuerzen(a, sr)
        if g > .05:
            print(f"  Zeile {nr}: {g:.2f}s Pause im Satz entfernt", flush=True)
        a = tempo(a, sr, TEMPO_NORMAL)
    d = len(a) / sr
    zeiten.append({"nr": nr, "text": text, "stil": stil, "start": round(pos, 2), "ende": round(pos + d, 2)})
    teile += [a, np.zeros(int(pause * sr), dtype="float32")]
    pos += d + pause

sf.write(out, np.concatenate(teile), sr)
json.dump(zeiten, open(out.rsplit(".", 1)[0] + ".json", "w"), ensure_ascii=False, indent=1)
print(f"Fertig -> {out}: {pos:.1f}s")
