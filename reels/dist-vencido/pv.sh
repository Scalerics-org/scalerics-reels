#!/bin/bash
# pv.sh "t@cam t@cam ..." nombre [cols]: prev2 con el candado y una hoja grande (cada cuadro a 360 px) para mirar encuadres
cd "$(dirname "$0")"
flock /tmp/hyperframes.lock node prev2.mjs "$1" renders/prev/$2 2>&1 | grep -v "^renders" | cut -c1-200
n=$(ls renders/prev/$2/t-*.png | wc -l); cols=${3:-3}
ffmpeg -loglevel error -y -pattern_type glob -i "renders/prev/$2/t-*.png" -vf "scale=360:-1,tile=${cols}x$(( (n + cols - 1) / cols ))" -frames:v 1 renders/prev/$2/g.png
echo renders/prev/$2/g.png
