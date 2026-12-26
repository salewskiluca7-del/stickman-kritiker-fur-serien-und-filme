#!/bin/bash
# Installiert three.js und verlinkt es in jedes Videoprojekt. Einmal nach dem Klonen ausführen.
set -e
cd "$(dirname "$0")/video"
npm ci --no-audit --no-fund
for d in */; do
  d=${d%/}
  [ "$d" = node_modules ] || [ "$d" = frames ] && continue
  mkdir -p "$d/frames"
  [ -e "$d/node_modules" ] || ln -s ../node_modules "$d/node_modules"
done
echo fertig
