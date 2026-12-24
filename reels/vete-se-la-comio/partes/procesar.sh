#!/bin/bash
# arma assets/voice/ desde partes/rec/ (ya recortadas y medidas; elegidas por "oyó:" y duración). g1, b2, b4 e i9 se usan dos
# veces (el mismo audio en la parte 1 y en la 2). El narrador es la toma de reels/ferreteria-gremio (Rasalgethi).
cd "$(dirname "$0")/.."
v() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
v 01-gerardo-a g1
v 02-bruno-a b2
v 03-gerardo-a g3
v 04-bruno-c b4
v 05-bruno-b b5 "atempo=1.1"
v 06-gerardo-a g6
v 07-ines-b i7 "atempo=1.05"
v 08-ines-b i8
v 09-ines-b i9
v 10-bruno-a b10
v 11-bruno-a b11
v 12-gerardo-b g12
v 14-gerardo-a g14
v 15-gerardo-a g15
v 16-bruno-b b16
v 17-graciela-a gr17
v 18-gerardo-b g18
v 19-ines-a i19
v 20-ines-a i20
v 21-ines-b i21 "atempo=1.05"
ffmpeg -loglevel error -y -i ../ferreteria-gremio/assets/voice/narrador.wav -ar 48000 -ac 1 assets/voice/narrador.wav   # reusada
for f in assets/voice/*.wav; do printf "%s %s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f) "$(ffmpeg -hide_banner -nostats -i $f -af ebur128 -f null - 2>&1 | grep 'I:' | tail -1)"; done
