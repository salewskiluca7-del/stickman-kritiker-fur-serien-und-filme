#!/bin/bash
# sheet.sh von bis port -> je Einstellung Anfang/Mitte/Ende
cd /home/user/stickman-kritiker-fur-serien-und-filme/video/pulver_en; T=$(python3 -c "
import json;S=json.load(open('shots.json'))[$1:$2]
print(','.join(f'{a+f*(b-a):.2f}' for _,a,b in S for f in (.04,.5,.96)))")
timeout 580 node -e 0; PORT=$3 timeout 580 node render.js 200 "$T" 2>&1 | sort | uniq -c | head -5
i=0; L=(${T//,/ }); n=${#L[@]}; A=""; for t in "${L[@]}"; do A="$A -i frames/still_$(node -p "+'$t'").png"; done
F=""; for ((k=0;k<n;k++)); do F="$F[$k]scale=232:-1[v$k];"; done; X=""; for ((k=0;k<n;k++)); do F="$F[v$k]"; c=$((k%9)); r=$((k/9)); X="$X|$((c*234))_$((r*414))"; done
ffmpeg -y -loglevel error $A -filter_complex "${F}xstack=inputs=$n:layout=${X:1}:fill=black" -frames:v 1 /tmp/claude-0/s/564450714656/scratchpad/sh_$1.png
