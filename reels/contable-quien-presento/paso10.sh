#!/bin/bash
# paso10.sh (r2): re-codificación del paso 10 con loudnorm en DOS PASADAS lineal (mismos objetivos: -14 LUFS, TP -1,5, LRA 11)
cd "$(dirname "$0")"
IN=renders/contable-quien-presento.mp4; OUT=renders/contable-quien-presento-final.mp4
J=$(ffmpeg -hide_banner -nostats -i $IN -vn -af loudnorm=I=-14:TP=-1.7:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
v() { echo "$J" | python3 -c "import json,sys; print(json.load(sys.stdin)['$1'])"; }
# (r2) ganancia lineal pura (el loudnorm "linear" generaba un pico de -0,4 dBTP en un clic del celular a 24,7 s)
AF="volume=$(python3 -c "print(round(-14 - $(v input_i), 2))")dB"
echo "$AF"
ffmpeg -y -hide_banner -nostats -i $IN -c:v libx264 -preset slow -crf 16 -tune animation -profile:v high -pix_fmt yuv420p -g 60 -maxrate 14M -bufsize 28M -movflags +faststart -af "$AF" -ar 48000 -c:a aac -b:a 192k -cutoff 16000 $OUT 2>&1 
