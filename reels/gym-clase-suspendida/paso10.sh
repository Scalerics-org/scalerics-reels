#!/bin/bash
# paso10.sh: re-codificación del paso 10 con loudnorm en DOS PASADAS, LINEAL (-14 LUFS, TP -1,5).
# (ronda 1, C1) El LRA objetivo va POR ENCIMA del medido (medido + 1, mínimo 11) en las dos pasadas: con LRA=11 fijo y una
# mezcla de LRA mayor, loudnorm caía a modo dinámico y subía los huecos sin voz. -t DUR: el audio no dura más que el video.
# Correr después de: flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/gym-clase-suspendida.mp4
# PRUEBA=1 bash paso10.sh: solo audio, sobre assets/audio/mezcla.wav (no toca el mp4), para ver que da "linear".
cd "$(dirname "$0")"
IN=renders/gym-clase-suspendida.mp4; OUT=renders/gym-clase-suspendida-final.mp4
[ -n "$PRUEBA" ] && IN=assets/audio/mezcla.wav
DUR=$(grep -oP 'export const DUR = \K[\d.]+' assets/tiempos3d.js)
M=$(ffmpeg -hide_banner -nostats -i $IN -vn -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
m() { echo "$M" | python3 -c "import json,sys; print(json.load(sys.stdin)['$1'])"; }
LRA=$(python3 -c "import math; print(min(50, max(11, math.ceil(float('$(m input_lra)')) + 1)))")
J=$(ffmpeg -hide_banner -nostats -i $IN -vn -af loudnorm=I=-14:TP=-1.5:LRA=$LRA:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
v() { echo "$J" | python3 -c "import json,sys; print(json.load(sys.stdin)['$1'])"; }
AF="loudnorm=I=-14:TP=-1.5:LRA=$LRA:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true:print_format=json"
echo "$AF"
if [ -n "$PRUEBA" ]; then
  ffmpeg -y -hide_banner -nostats -i $IN -t $DUR -af "$AF" -ar 48000 -f null - 2>&1 | grep -E '"normalization_type"|"output_i"|"output_tp"|"output_lra"'
else
  ffmpeg -y -hide_banner -nostats -i $IN -t $DUR -c:v libx264 -preset slow -crf 16 -tune animation -profile:v high -pix_fmt yuv420p -g 60 -maxrate 14M -bufsize 28M -movflags +faststart -af "$AF" -ar 48000 -c:a aac -b:a 192k $OUT 2>&1 | grep -E '"normalization_type"|"output_i"|"output_tp"|"output_lra"'
fi
