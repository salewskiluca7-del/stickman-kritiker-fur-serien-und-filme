"""Findet in einer fertigen Sprachaufnahme Start/Ende jeder Drehbuchzeile (Whisper-Wortzeiten).

Aufruf:  python ausrichten.py zeilen.txt aufnahme.wav zeiten.json
"""
import sys, re, json, difflib, os
import numpy as np, soundfile as sf
from faster_whisper import WhisperModel

norm = lambda w: re.sub(r"[^a-zäöüß0-9]", "", w.lower()).replace("9112", "neuntausendeinhundertzwölf").replace("25", "fünfundzwanzig").replace("15", "fifteen").replace("11", "eleven").replace("9", "nine").replace("120", "ahundredandtwenty").replace("4", "four").replace("5", "five")
zeilen = []
for z in open(sys.argv[1], encoding="utf-8"):
    if z.strip() and not z.startswith("#"):
        t = [x.strip() for x in z.split("|")]
        zeilen.append((t[1], t[2] if len(t) > 2 else "normal"))

a, sr = sf.read(sys.argv[2], dtype="float32")
a = a.mean(1) if a.ndim > 1 else a
x = np.linspace(0, len(a), int(len(a) * 16000 / sr), endpoint=False)
a16 = np.interp(x, np.arange(len(a)), a).astype("float32")
segs, _ = WhisperModel("medium", device="cpu", compute_type="int8").transcribe(
    a16, language=os.environ.get("LANG_ASR","de"), word_timestamps=True, beam_size=5)
woerter = [w for s in segs for w in s.words if norm(w.word)]
ist = [norm(w.word) for w in woerter]

# Drehbuch-Wörter mit Zeilennummer
soll, zeile_von = [], []
for i, (text, _) in enumerate(zeilen):
    for w in text.split():
        if norm(w):
            soll.append(norm(w)); zeile_von.append(i)

# Zuordnung Drehbuch-Wort -> gehörtes Wort
zuordnung = {}
for blk in difflib.SequenceMatcher(None, soll, ist, autojunk=False).get_matching_blocks():
    for k in range(blk.size):
        zuordnung[blk.a + k] = blk.b + k
print(f"{len(zuordnung)}/{len(soll)} Drehbuch-Wörter gefunden")

out = []
for i, (text, stil) in enumerate(zeilen):
    idx = [zuordnung[j] for j in range(len(soll)) if zeile_von[j] == i and j in zuordnung]
    if not idx:
        print("!! Zeile nicht gefunden:", text); continue
    s, e = woerter[min(idx)].start, woerter[max(idx)].end
    ws = [{"w": woerter[zuordnung[j]].word.strip(), "s": round(woerter[zuordnung[j]].start, 2), "e": round(woerter[zuordnung[j]].end, 2)} for j in range(len(soll)) if zeile_von[j] == i and j in zuordnung]
    out.append({"nr": i + 1, "text": text, "stil": stil, "start": round(s, 2), "ende": round(e, 2), "woerter": ws})
# Lücken: Ende nie nach dem nächsten Start
for a_, b_ in zip(out, out[1:]):
    a_["ende"] = min(a_["ende"], b_["start"] - .02)
json.dump([{"w": w.word, "s": round(w.start,2)} for w in woerter], open(os.environ.get("ROH","roh.json"),"w"), ensure_ascii=False)
json.dump(out, open(sys.argv[3], "w"), ensure_ascii=False, indent=1)
for z in out:
    print(f"{z['nr']:2} {z['start']:6.2f}-{z['ende']:6.2f} {z['stil']:6} {z['text']}")
