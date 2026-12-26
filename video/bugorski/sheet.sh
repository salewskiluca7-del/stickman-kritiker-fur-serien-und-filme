#!/bin/bash
# ./sheet.sh "t1,t2,..."  → Kontaktbogen
cd /home/user/stickman-kritiker-fur-serien-und-filme/video/bugorski && rm -f frames/still_*.png && node render.js 90 "$1" >/dev/null 2>&1
IFS=',' read -ra T <<< "$1"; n=${#T[@]}; args=""; lay=""
for i in "${!T[@]}"; do args="$args -i frames/still_${T[$i]}.png"; done
cols=4; for ((i=0;i<n;i++)); do c=$((i%cols)); r=$((i/cols)); lay="$lay|$((c*1080))_$((r*1920))"; done
ffmpeg -v error -y $args -filter_complex "xstack=inputs=$n:layout=${lay:1}:fill=black,scale=1600:-1" /tmp/claude-0/s/564450714656/scratchpad/st.jpg
