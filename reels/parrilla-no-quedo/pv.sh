#!/bin/bash
# pv.sh "t1,t2,..." nombre: vista rápida de la capa 3D (con el candado) y una hoja grande (5 por fila)
cd "$(dirname "$0")"
flock /tmp/hyperframes.lock node prev.mjs "$1" renders/prev/$2 2>&1 | tee renders/prev/ult.log | grep "avisos\":\[\"\|ERROR\|consola\|plano corto" | grep -v 404
n=$(ls renders/prev/$2/t-*.png | wc -l); cols=$(( n < 5 ? n : 5 ))
ffmpeg -loglevel error -y -pattern_type glob -i "renders/prev/$2/t-*.png" -vf "scale=324:-1,tile=${cols}x$(( (n + cols - 1) / cols ))" -frames:v 1 renders/prev/$2/hoja.png; echo renders/prev/$2/hoja.png
