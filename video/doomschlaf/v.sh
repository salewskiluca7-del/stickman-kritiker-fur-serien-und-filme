#!/bin/bash
# v.sh "nr nr .." "stellen" prozent ausgabe spalten : Vorschau parallel, Bogen nach /dev/shm/<ausgabe>.png
rm -f /dev/shm/v/*; L=($1); for p in 0 1 2 3; do T=""; for ((i=p;i<${#L[@]};i+=4)); do T="$T,${L[$i]}"; done; [ -n "$T" ] && timeout 560 /dev/shm/b/env/bin/python rend.py vorschau "${T:1}" "$2" $3 1 2>&1 | grep -A9 -E "^FEHLER" & done; wait
ffmpeg -y -loglevel error -pattern_type glob -i '/dev/shm/v/*.jpg' -vf "tile=$5x$(( ($(ls /dev/shm/v | wc -l) + $5 - 1) / $5 ))" -frames:v 1 /dev/shm/$4.png
