#!/bin/bash
# st.sh out.png t1,t2,.. (max 7 nebeneinander)
cd /home/user/stickman-kritiker-fur-serien-und-filme/video/dunepart3; P=${PORT:-8971}; PORT=$P timeout 400 node render.js 200 "$2" 2>&1 | sort | uniq -c | head -8
a="";n=0; for t in ${2//,/ }; do a="$a -i frames/still_$t.png"; n=$((n+1)); done
f="";for i in $(seq 0 $((n-1))); do f="$f[$i]scale=360:-1[v$i];"; done; for i in $(seq 0 $((n-1))); do f="$f[v$i]"; done
[ $n -gt 1 ] && ffmpeg -y -loglevel error $a -filter_complex "${f}hstack=$n" /tmp/claude-0/s/564450714656/scratchpad/$1
