# hört viele kurze Sätze gebündelt ab (mit Stille dazwischen) und ordnet die Wörter den Sätzen zu
import numpy as np
LUECKE = .9
def hoeren(M, clips, sr=24000, beam=1):
    out = [[] for _ in clips]; i = 0
    while i < len(clips):  # Bündel von höchstens 28 s, damit kein Satz über eine Fenstergrenze fällt
        teile, pos, t = [np.zeros(int(.4 * sr))], [], .4; j = i
        while j < len(clips) and (j == i or t + len(clips[j]) / sr + LUECKE < 28): d = len(clips[j]) / sr; pos.append((j, t, t + d)); teile += [clips[j], np.zeros(int(LUECKE * sr))]; t += d + LUECKE; j += 1
        z = np.concatenate(teile); x = np.interp(np.linspace(0, len(z), len(z) * 2 // 3, endpoint=False), np.arange(len(z)), z).astype('float32')
        for g in M.transcribe(x, language='en', beam_size=beam, word_timestamps=True, condition_on_previous_text=False, temperature=0)[0]:
            for w in g.words: m = (w.start + w.end) / 2; k, a, _ = min(pos, key=lambda p: max(p[1] - m, m - p[2], 0)); out[k].append((w.word, w.start - a, w.end - a, w.probability))
        i = j
    return out
