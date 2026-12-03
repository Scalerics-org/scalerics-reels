#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas elegidas de partes/tomas/ (completar al elegir las tomas)
cd "$(dirname "$0")/.."
mkdir -p partes/tmp assets/voice
CEL="highpass=f=260,lowpass=f=4200,acompressor=threshold=-24dB:ratio=2.5:attack=4:release=80:makeup=1.5"   # audio de chat (pasabanda leve)
rec() { ffmpeg -loglevel error -y -i partes/tomas/$1.wav -af "silenceremove=start_periods=1:start_threshold=-38dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-38dB:start_silence=0.04,areverse" -ar 48000 -ac 1 partes/tmp/r-$1.wav; }
v() { rec $1; ffmpeg -loglevel error -y -i partes/tmp/r-$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
# hueco <toma> <salida> <a> <b> <silencio> [filtro]: corta el silencio interno [a, b] y deja <silencio> s
hueco() { rec $1; ffmpeg -loglevel error -y -i partes/tmp/r-$1.wav -filter_complex "[0]atrim=0:$3,afade=t=out:st=$(printf "%.3f" $(echo "$3-0.03" | bc)):d=0.03,asetpts=PTS-STARTPTS[a];[0]atrim=$4,afade=t=in:st=0:d=0.02,asetpts=PTS-STARTPTS[b];anullsrc=r=48000:cl=mono,atrim=0:$5[s];[a][s][b]concat=n=3:v=0:a=1,${6:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
# v 01-paola-a pa1 ... (completar)
ffmpeg -loglevel error -y -i ../hacen-envios/assets/voice/narrador.wav -af "atempo=1.1" -ar 48000 -ac 1 assets/voice/narrador.wav   # Rasalgethi "Una tienda online más tarde."
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
