#!/bin/bash
# film.sh dauer ausgabe
cd "$(dirname "$0")"; D=$1; q=$(python3 -c "d=$D;print(*[round(d*i/4*30)/30 for i in range(5)])"); set -- $q $2; O=$6
for i in 1 2 3 4; do a=$(eval echo \${$i}); e=$(eval echo \${$((i+1))}); START=$a PORT=898$i node render.js $e > r$i.log 2>&1 & done; wait
ls frames | wc -l; grep -v Bild r?.log
ffmpeg -y -loglevel error -framerate 30 -i frames/f_%05d.jpg -i mix.wav -af loudnorm=I=-14:TP=-1.5 -c:v libx264 -preset fast -crf 22 -maxrate 14M -bufsize 28M -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest $O
ffmpeg -i $O -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
ffmpeg -y -loglevel error -i $O -vf "fps=1/2,scale=190:-1,tile=9x4" -frames:v 1 /tmp/claude-0/s/564450714656/scratchpad/k_$(basename $O .mp4).png
ffprobe -v error -show_entries stream=codec_name,width,height,nb_frames,duration:format=size -of compact $O
