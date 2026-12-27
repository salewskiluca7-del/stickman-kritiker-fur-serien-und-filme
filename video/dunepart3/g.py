import re,sys
from misaki import en
g=en.G2P(trf=False,british=False,fallback=None)
for s in re.split(r'(?<=[.!?])\s+',open('/home/user/stickman-kritiker-fur-serien-und-filme/video/dunepart3/text.txt').read()):
    try:
        r=g(s); bad=[t.text for t in r[1] if t.phonemes is None]
    except Exception as e: bad=['EXC']
    if bad: print(bad,s)
