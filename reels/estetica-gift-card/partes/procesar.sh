#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas recortadas de partes/rec/ (ver partes/voces.md)
cd "$(dirname "$0")/.."
v() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
# acorta una pausa interna: corta [a, b] y pega con 30 ms de cruce (entrada $1, salida $4 o $1-p)
pausa() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -filter_complex "[0]atrim=0:$2,asetpts=N/SR/TB[a];[0]atrim=$3,asetpts=N/SR/TB[b];[a][b]acrossfade=d=0.03" partes/rec/${4:-$1-p}.wav; }
pausa 01-walter-c 0.65 0.77 01-walter-c-p1; pausa 01-walter-c-p1 1.64 1.84 01-walter-c-p
v 01-walter-c-p w1 "atempo=1.14"     # "Lorena, ¿tenés gift card? Es para mi suegra." (P1 y Q1: el MISMO audio)
v 02-lorena-f   l2 "atempo=1.1"      # "Vale, hacele una." (el STT oye "vale hace luna")
v 03-walter-c   w3                   # "¿Te transfiero?"
v 04-lorena-b   l4                   # "Dale, dale."
pausa 05-graciela-c 0.88 1.12; v 05-graciela-c-p g5 "atempo=1.08"   # "Lorena, ¿esto vale?" (P3 y Q3: el MISMO audio; r1: otro corte de la pausa y menos atempo: con el anterior se oía "Lorena no vale")
v 06-lorena-b   l6                   # "Lo firmó Vale."
v 07-graciela-c g7                   # "¿Y vale?"
# "Vale, ¿vale?" (retoma f; P3 y Q3: el MISMO audio). (r1) el "-le" del segundo "vale" sube como pregunta: dos tramos
# con rubberband (+1 y +2,3 semitonos, mismo tempo) pegados con cruces de 20 ms
ffmpeg -loglevel error -y -i partes/rec/08-lorena-f.wav -filter_complex "[0]asplit=3[x][y][z];[x]atrim=0:1.13,asetpts=N/SR/TB[a];[y]atrim=1.11:1.25,asetpts=N/SR/TB,rubberband=pitch=1.06:pitchq=quality[b];[z]atrim=1.23,asetpts=N/SR/TB,rubberband=pitch=1.14:pitchq=quality[c];[a][b]acrossfade=d=0.02[ab];[ab][c]acrossfade=d=0.02" -ar 48000 partes/rec/08-lorena-f-sube.wav
v 08-lorena-f-sube l8
v 09-lorena-b   l9                   # "¿Cuántos hicimos?"
v 10-lorena-c   l10                  # "Están dando cría."
v 11-graciela-a g11 "atempo=1.1"                # "El mío es el original, eh." (P5 y Q4: el MISMO audio)
v 12-lorena-a   l12 "atempo=1.12"    # "Escaneá el código, Walter."
v 13-graciela-j g13 "atempo=1.1"      # "¡Ay, Walter! Con código y todo." (r1: retoma j, más clara; el STT oye "Ay gualter")
v 14-lorena-a   l14                  # "Vale."
v 15-lorena-c   l15                  # "Acá son todos originales."
v 16-lorena-g   l16 "atempo=1.1"     # "Comentá REGALO y te mando…" (r1: retoma g, más rápida de origen: menos aceleración)
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
