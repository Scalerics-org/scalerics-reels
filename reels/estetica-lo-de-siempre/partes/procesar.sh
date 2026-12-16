#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas recortadas de partes/rec/ (ver partes/voces.md)
cd "$(dirname "$0")/.."
v() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
# acorta una pausa interna: corta [a, b] y pega con 30 ms de cruce (entrada $1, salida $4 o $1-p)
pausa() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -filter_complex "[0]atrim=0:$2,asetpts=N/SR/TB[a];[0]atrim=$3,asetpts=N/SR/TB[b];[a][b]acrossfade=d=0.03" partes/rec/${4:-$1-p}.wav; }
v 01-carolina-c c1 "atempo=1.06"   # "Lore, haceme lo de siempre." (P1 y Q1: el MISMO audio)
v 02-lorena-a   l2                 # "¿Qué es lo de siempre?"
v 03-carolina-a c3                 # "Lo que me hace Vale."
v 04-lorena-b   l4                 # "Lo de siempre, entonces."
v 05-carolina-b c5                 # "Lore, ¿esto era lo de siempre?" (nota de voz)
v 06-lorena-c   l6                 # "Gracias, Vale." (seco)
v 07-graciela-c g7                 # "Lorena, lo de siempre." (P5 y Q4: el MISMO audio)
v 08-lorena-c   l8                 # "¿Vale cuándo vuelve?"
v 10-lorena-a   l10                # "El de veinte. Cuatro minutos."
v 11-lorena-c   l11                # "Gracias, Vale." (sincero)
v 12-carolina-c c12 "atempo=1.06"  # "Divina. Reservame para el mes que viene." (nota de voz)
pausa 13-lorena-b 0.70 1.03; v 13-lorena-b-p l13   # "Sin vapor. ¿Y los nietos?" (pausa 0,58 → 0,25)
v 14-graciela-c g14                # "¡Ay! Te cuento."
v 15-lorena-b   l15                # "Comentá FICHA y te mando cómo funciona para tu centro."
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
