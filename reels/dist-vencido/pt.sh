#!/bin/bash
# pt.sh "t1,t2,..." nombre [cols]: prev (capa 3D) con el candado y una hoja grande (360 px por cuadro)
cd "$(dirname "$0")"
flock /tmp/hyperframes.lock node prev.mjs "$1" renders/prev/$2 2>&1 | grep -v "^renders" | cut -c1-220
n=$(ls renders/prev/$2/t-*.png | wc -l); cols=${3:-6}
ffmpeg -loglevel error -y -pattern_type glob -i "renders/prev/$2/t-*.png" -vf "scale=360:-1,tile=${cols}x$(( (n + cols - 1) / cols ))" -frames:v 1 renders/prev/$2/g.png
echo renders/prev/$2/g.png
