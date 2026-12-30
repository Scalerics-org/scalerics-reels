#!/bin/bash
# paso10.sh: re-codificación del paso 10 con loudnorm en DOS PASADAS lineal (mismos objetivos: -14 LUFS, TP -1,5, LRA 30: con menos de lo que mide la mezcla pasa a dinámico y bombea)
# Hace el render (con el candado de Chrome) y después la re-codificación. SINRENDER=1 salta el render.
cd "$(dirname "$0")"
set -e
if [ -z "$SINRENDER" ]; then
  SINAUDIO=1 node gen.mjs   # por las dudas: tiempos3d.js con LIMPIO = false y VER vacío
  mkdir -p renders
  time flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -f ${FPS:-30} -o renders/taller-quien-te-hizo-esto.mp4
fi
IN=renders/taller-quien-te-hizo-esto.mp4; OUT=renders/taller-quien-te-hizo-esto-final.mp4
J=$(ffmpeg -hide_banner -nostats -i $IN -vn -af loudnorm=I=-14:TP=-1.5:LRA=30:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
v() { echo "$J" | python3 -c "import json,sys; print(json.load(sys.stdin)['$1'])"; }
AF="loudnorm=I=-14:TP=-1.5:LRA=30:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true:print_format=json"
echo "$AF"
ffmpeg -y -hide_banner -nostats -i $IN -c:v libx264 -preset slow -crf 16 -tune animation -profile:v high -pix_fmt yuv420p -g 60 -maxrate 14M -bufsize 28M -movflags +faststart -af "$AF" -ar 48000 -c:a aac -b:a 192k $OUT 2>&1 | grep -E '"normalization_type"|"output_i"|"output_tp"'
