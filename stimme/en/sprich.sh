#!/bin/bash
# Stimme Satz für Satz: cd video/<projekt> && ../../stimme/en/sprich.sh [tempo] [stimme]
D="$(cd "$(dirname "$0")" && pwd)"; python3 bauText.py || exit 1; rm -rf saetze
K=/home/user/kok-env/bin/python; for t in 0 1; do $K "$D/synth.py" "${2:-am_fenrir}" "${1:-1.2}" $t 2 2>&1 | grep -i "^[0-9]\|error" & done; wait
A=/home/user/asr-env/bin/python; $A "$D/pruefe.py" 0 2 & $A "$D/pruefe.py" 1 2 & wait
$A "$D/baue.py" && python3 bauText.py x && python3 -c "
import json;W=json.load(open('zeit.json'));print([(i,w[0],w[1]) for i,w in enumerate(W) if w[1]>=0])"
