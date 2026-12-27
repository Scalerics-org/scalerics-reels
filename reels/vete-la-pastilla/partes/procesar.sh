#!/bin/bash
# arma assets/voice/ desde partes/rec/ (ya recortadas y medidas; elegidas por "oyó:" y duración). g2, i7 y g8 se usan dos veces y g4 tres
# (el mismo audio en la parte 1 y en la 2).
cd "$(dirname "$0")/.."
# cada voz queda en -17 LUFS (solo ganancia, con limitador de pico)
v() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 partes/tmp/n.wav; I=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af apad=pad_dur=1,ebur128 -f null - 2>&1 | grep 'I:' | tail -1 | grep -o '[-0-9.]*' | head -1); ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "volume=$(python3 -c "print(-17-($I))")dB,alimiter=limit=0.85:level=false" -ar 48000 -ac 1 assets/voice/$2.wav; }
T="silenceremove=stop_periods=-1:stop_threshold=-38dB"   # acorta las pausas internas al largo pedido
v 01-ines-a i1
v 02-gerardo-g g2
v 04-gerardo-d g4 "atempo=1.16"
v 05-bruno-b b5 "atempo=1.06"
v 06-ines-a i6a "atrim=0:1.26,asetpts=PTS-STARTPTS,afade=t=out:st=1.2:d=0.06,atempo=1.05"        # "La pata, igual."
v 06-ines-a i6b "atrim=2.56:3.84,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.02,atempo=1.05"       # "Coco, no."
v 07-ines-a i7 "atempo=1.05"
v 08-gerardo-b g8
v 09-ines-b i9 "atempo=0.92"
v 10-gerardo-d g10 "atempo=1.08"
v 11-narrador-b narrador "atempo=1.2"
v 12-gerardo-b g12 "atempo=1.06"
v 13-ines-h i13 "atempo=1.06"
v 15-ines-b i15a "atrim=0:1.05,asetpts=PTS-STARTPTS,afade=t=out:st=1.0:d=0.05"       # "Tres bolitas."
v 15-ines-b i15b "atrim=1.34:2.5,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.02"       # "En la del medio."
v 16-ines-a i16 "atempo=1.12"
v 17-bruno-b b17
v 18-ines-a i18 "areverse,afade=t=in:st=0:d=0.07,areverse"
v 19-ines-a i19 "atempo=1.15"
for f in assets/voice/*.wav; do printf "%s %s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f) "$(ffmpeg -hide_banner -nostats -i $f -af ebur128 -f null - 2>&1 | grep 'I:' | tail -1)"; done
