#!/bin/bash
cd "$(dirname "$0")"
/home/user/kok-env/bin/python tts.py am_fenrir ${1:-1.08} roh.wav 2>&1 | grep -iv warn | grep -i error; /home/user/kok-env/bin/python kappen.py roh.wav k.wav && ffmpeg -y -loglevel error -i k.wav -ar 44100 stimme_final.wav && ffprobe -v error -show_entries format=duration -of csv=p=0 k.wav && timeout 250 /home/user/asr-env/bin/python woerter.py && python3 bauText.py x && python3 -c "
import json;W=json.load(open('zeit.json'));print([(i,w[0],w[1]) for i,w in enumerate(W) if w[1]>=0])"
