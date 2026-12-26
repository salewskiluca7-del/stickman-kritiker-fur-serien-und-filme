#!/bin/bash
cd "$(dirname "$0")"; IFS=, read -ra T <<<"$1"; n=${#T[@]}; rm -f frames/still_*
for w in 0 1 2; do L=; for ((i=w;i<n;i+=3)); do L=$L,${T[i]}; done; PORT=897$w node render.js 14.2 ${L:1} & done; wait
cd frames; ffmpeg -v error -y $(for x in "${T[@]}"; do echo -i still_$x.png; done) -filter_complex "$(for ((i=0;i<n;i++)); do echo -n "[$i]scale=400:-1[a$i];"; done)$(for ((i=0;i<n;i++)); do echo -n "[a$i]"; done)xstack=inputs=$n:layout=$(python3 -c "print('|'.join(f'{(i%6)*400}_{(i//6)*711}' for i in range($n)))")" ../k.png
