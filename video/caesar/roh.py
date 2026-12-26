import numpy as np, soundfile as sf, json
from faster_whisper import WhisperModel
a, sr = sf.read('stimme.wav', dtype='float32'); a=a[:int(20*sr)]
x = np.linspace(0, len(a), int(len(a) * 16000 / sr), endpoint=False); a16 = np.interp(x, np.arange(len(a)), a).astype('float32')
segs, _ = WhisperModel("medium", device="cpu", compute_type="int8").transcribe(a16, language='en', word_timestamps=True, beam_size=5, vad_filter=False, condition_on_previous_text=False)
print(' '.join(f'{w.word.strip()}[{w.start:.2f}-{w.end:.2f}]' for s in segs for w in s.words))
