#!/bin/bash
# sheet.sh "t1,t2,..." -> scratchpad/sheet.jpg
cd /home/user/stickman-kritiker-fur-serien-und-filme/video/flug; rm -f frames/still_*; timeout 900 node render.js 71 "$1" 2>&1 | grep -E "ERR|PAGE" | grep -v GPU; cd frames; ls still_*.png | sort -t_ -k2 -g > ../l.txt; n=$(wc -l < ../l.txt)
ffmpeg -y -loglevel error $(for f in $(cat ../l.txt); do echo -i $f; done) -filter_complex "$(for i in $(seq 0 $((n-1))); do printf "[$i]scale=240:-1[s$i];"; done; for i in $(seq 0 $((n-1))); do printf "[s$i]"; done; echo "xstack=inputs=$n:layout=$(python3 -c "print('|'.join(f'{(i%5)*240}_{(i//5)*427}' for i in range($n)))")")" /tmp/claude-0/s/564450714656/scratchpad/sheet.jpg
