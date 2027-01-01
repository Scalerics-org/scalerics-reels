#!/bin/bash
# video-cuadro.sh: el cuadro del 3D que se ve como miniatura del video en el celular (assets/video-cuadro.png). Volver a correrlo si cambia el baúl
cd "$(dirname "$0")/.."
LIMPIO=1 VER=vid SINAUDIO=1 node gen.mjs >/dev/null; FULL=1 flock /tmp/hyperframes.lock node prev.mjs 1 renders/prev/vid 2>&1 | grep -v "404\|consola"
ffmpeg -loglevel error -y -i renders/prev/vid/t-001.000.png -vf "crop=1080:600:0:${1:-505}" assets/video-cuadro.png; SINAUDIO=1 node gen.mjs >/dev/null
