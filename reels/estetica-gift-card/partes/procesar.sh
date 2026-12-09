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
pausa 05-graciela-c 0.92 1.13; v 05-graciela-c-p g5 "atempo=1.12"   # "Lorena, ¿esto vale?" (P3 y Q3: el MISMO audio; pausa 0,36 → 0,15)
v 06-lorena-b   l6                   # "Lo firmó Vale."
v 07-graciela-c g7                   # "¿Y vale?"
v 08-lorena-f   l8                   # "Vale, ¿vale?" (retoma f: el segundo "vale" sube; P3 y Q3: el MISMO audio)
v 09-lorena-b   l9                   # "¿Cuántos hicimos?"
v 10-lorena-c   l10                  # "Están dando cría."
v 11-graciela-a g11 "atempo=1.1"                # "El mío es el original, eh." (P5 y Q4: el MISMO audio)
v 12-lorena-a   l12 "atempo=1.12"    # "Escaneá el código, Walter."
v 13-graciela-c g13 "atempo=1.22"     # "¡Ay, Walter! Con código y todo." (retoma c, el STT oye "Ay gualter")
v 14-lorena-a   l14                  # "Vale."
v 15-lorena-c   l15                  # "Acá son todos originales."
v 16-lorena-a   l16 "atempo=1.24"    # "Comentá REGALO y te mando cómo funciona para tu centro de estética."
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
