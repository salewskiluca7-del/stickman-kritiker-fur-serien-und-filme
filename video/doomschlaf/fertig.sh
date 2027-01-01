#!/bin/bash
# fertig.sh ausgabe.mp4 : Untertitel drüber (4 Teile parallel), Ton dazu
N=$(python3 -c "import json,math;print(math.ceil((json.load(open('woerter.json'))[-1][2]+1.25)*30-1e-6))"); ls /dev/shm/fr/f_*.jpg | wc -l; rm -f /dev/shm/t_*.mp4
for i in 0 1 2 3; do a=$((N*i/4)); b=$((N*(i+1)/4)); (/dev/shm/b/env/bin/python ueber.py $a $b | ffmpeg -y -loglevel error -f rawvideo -pix_fmt rgb24 -s 1080x1920 -r 30 -i - -threads 1 -c:v libx264 -preset medium -crf 19 -maxrate 14M -bufsize 28M -pix_fmt yuv420p /dev/shm/t_$i.mp4) & done; wait
for i in 0 1 2 3; do echo "file '/dev/shm/t_$i.mp4'"; done > /dev/shm/t.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i /dev/shm/t.txt -i mix.wav -af loudnorm=I=-14:TP=-1.5 -c:v copy -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest $1 && rm -f /dev/shm/t_*.mp4
ffprobe -v error -show_entries stream=nb_frames,duration:format=size -of compact $1
ffmpeg -i $1 -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2; ffmpeg -i $1 -vf "scale=180:-1,blackdetect=d=0.03:pix_th=.06" -an -f null - 2>&1 | grep -c black_start
