#!/bin/bash
# arma assets/voice/ desde partes/tomas/ (elegidas por "oyó:" y duración, ver partes/rec/medidas.tsv). w1, w5, i8 y w9 se
# usan dos veces (el mismo audio en la parte 1 y en la 2). El narrador es la toma de reels/gym-baja (Rasalgethi).
cd "$(dirname "$0")/.."
mkdir -p partes/tmp assets/voice
rec() { ffmpeg -loglevel error -y -i partes/tomas/$1.wav -af "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.04,areverse" -ar 48000 -ac 1 partes/tmp/r-$1.wav; }
v() { rec $1; ffmpeg -loglevel error -y -i partes/tmp/r-$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
HUECO="silenceremove=stop_periods=-1:stop_duration=0.15:stop_threshold=-42dB:stop_silence"
v ${W1:-01-walter-a} w1 "$HUECO=0.18"
v ${I2:-02-ines-a} i2
v ${W3:-03-walter-a} w3
v ${I4:-04-ines-b} i4 "atempo=1.04"
v ${W5:-05-walter-a} w5
v ${B6:-06-bruno-a} b6
v ${I7:-07-ines-a} i7
v ${I8:-08-ines-b} i8 "atrim=start=0.18,asetpts=PTS-STARTPTS,atempo=1.06"
v ${W9:-09-walter-a} w9
v ${B11:-11-bruno-a} b11 "$HUECO=0.16,atempo=1.05"
v ${I12:-12-ines-a} i12
v ${I13:-13-ines-a} i13
v ${W14:-14-walter-a} w14
v ${I15:-15-ines-a} i15
v ${I16:-16-ines-b} i16 "$HUECO=0.1,atempo=1.07"
ffmpeg -loglevel error -y -i ../gym-baja/assets/voice/narrador.wav -ar 48000 -ac 1 assets/voice/narrador.wav   # reusada
for f in assets/voice/*.wav; do printf "%s %s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f) "$(ffmpeg -hide_banner -nostats -i $f -af astats=metadata=0 -f null - 2>&1 | grep -m1 'Peak level' | sed 's/.*: //')"; done
