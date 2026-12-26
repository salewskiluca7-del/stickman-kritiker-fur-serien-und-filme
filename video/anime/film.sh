#!/bin/bash
cd "$(dirname "$0")"; q=(0 3.6 7.1 10.6 14.2)
for i in 0 1 2 3; do START=${q[i]} PORT=898$i node render.js ${q[i+1]} > r$i.log 2>&1 & done; wait
ls frames | wc -l; grep -hv Bild r?.log
ffmpeg -y -loglevel error -framerate 30 -i frames/f_%05d.jpg -i mix.wav -af loudnorm=I=-14:TP=-1.5 -c:v libx264 -preset medium -crf 18 -maxrate 18M -bufsize 36M -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest anime_test.mp4
ffmpeg -i anime_test.mp4 -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
ffmpeg -y -loglevel error -i anime_test.mp4 -vf "fps=2.5,scale=240:-1,tile=9x4" -frames:v 1 k.png
ffprobe -v error -show_entries stream=codec_name,width,height,nb_frames,duration:format=size -of compact anime_test.mp4
