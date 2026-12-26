"""Bewertet eine gesprochene Zeile objektiv (weil niemand hier zuhören kann).

Misst mit Whisper (Wort-Zeitstempel):
  - text:     stimmt der gesprochene Text exakt mit dem Drehbuch überein?
  - doppelt:  Wiederholungen / Neuanfänge ("Du schaust Du schaust ...")
  - sicher:   mittlere Wort-Wahrscheinlichkeit (niedrig = genuschelt/verhaspelt)
  - stoer:    Anteil Schallenergie außerhalb erkannter Wörter (Störgeräusche, Gebrabbel)
  - tempo:    Zeichen pro Sekunde (zu langsam = Stocken)
"""
import re, difflib
import numpy as np

_norm = lambda s: re.sub(r"[^a-zäöüß]", "", s.lower())
_whisper = None


def whisper():
    global _whisper
    if _whisper is None:
        from faster_whisper import WhisperModel
        _whisper = WhisperModel("medium", device="cpu", compute_type="int8")
    return _whisper


def auf16k(a, sr):
    a = a.mean(1) if a.ndim > 1 else a
    x = np.linspace(0, len(a), int(len(a) * 16000 / sr), endpoint=False)
    return np.interp(x, np.arange(len(a)), a).astype("float32")


def bewerte(audio, sr, text):
    a = auf16k(np.asarray(audio, dtype="float32"), sr)
    segs, _ = whisper().transcribe(a, language="de", word_timestamps=True, beam_size=5,
                                   condition_on_previous_text=False, vad_filter=False)
    woerter = [w for s in segs for w in s.words]
    soll = [_norm(w) for w in text.split() if _norm(w)]
    ist = [_norm(w.word.replace("31", "einunddreißig")) for w in woerter]
    ist = [w for w in ist if w]
    q = difflib.SequenceMatcher(None, soll, ist).ratio()

    # Wiederholungen: ein Wort/Wortpaar direkt doppelt, das im Drehbuch nicht doppelt ist
    doppelt = 0
    for n in (1, 2, 3):
        for i in range(len(ist) - 2 * n + 1):
            if ist[i:i + n] == ist[i + n:i + 2 * n]:
                soll_txt = " ".join(soll)
                if " ".join(ist[i:i + 2 * n]) not in soll_txt:
                    doppelt += 1

    sicher = float(np.mean([w.probability for w in woerter])) if woerter else 0.0

    # Energie außerhalb der Wörter (mit 60 ms Toleranz)
    maske = np.zeros(len(a), bool)
    for w in woerter:
        maske[max(0, int((w.start - .06) * 16000)):int((w.end + .06) * 16000)] = True
    e = a ** 2
    stoer = float(e[~maske].sum() / (e.sum() + 1e-9))

    dauer = len(a) / 16000
    tempo = len(text) / max(dauer, .1)
    start = max(0.0, woerter[0].start - .06) if woerter else 0.0
    ende = min(dauer, woerter[-1].end + .10) if woerter else dauer
    return {"text_q": round(q, 3), "exakt": q >= .999 or (q >= .9 and len(ist) == len(soll)),
            "doppelt": doppelt, "sicher": round(sicher, 3), "stoer": round(stoer, 3),
            "tempo": round(tempo, 1), "start": start, "ende": ende,
            "gehoert": " ".join(w.word.strip() for w in woerter)}


def punkte(b):
    """Niedriger = besser."""
    p = (1 - b["text_q"]) * 10 + b["doppelt"] * 5 + (1 - b["sicher"]) * 4 + b["stoer"] * 8
    if not b["exakt"]:
        p += 5
    if b["tempo"] < 9:      # deutlich langsamer als normal -> Stocken
        p += (9 - b["tempo"]) * .8
    return round(p, 2)
