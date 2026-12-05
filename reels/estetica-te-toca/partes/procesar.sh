#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas recortadas de partes/rec/ (ver partes/voces.md)
cd "$(dirname "$0")/.."
v() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
# acorta una pausa interna: corta [a, b] y pega con 30 ms de cruce
pausa() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -filter_complex "[0]atrim=0:$2,asetpts=N/SR/TB[a];[0]atrim=$3,asetpts=N/SR/TB[b];[a][b]acrossfade=d=0.03" partes/rec/$1-p.wav; }
v ${L1:-01-lorena-a}   l1 "atempo=1.2"     # "¡Caro! Tanto tiempo. ¿Qué te trae?"
v ${C1:-02-carolina-a} c1                   # "Se casa mi prima."
v ${L2:-03-lorena-c}   l2                   # "¿Y en marzo?"
v ${C2:-04-carolina-b} c2                   # "Se casaba mi amiga."
v ${L3:-05-lorena-a}   l3                   # "¿Y no se casa nadie más?"
pausa 06-carolina-a 0.72 0.92; v 06-carolina-a-p c3 "atempo=1.05"   # "Mi hermana. En dos años." (pausa interna 0,33 → 0,13)
v ${L4:-07-lorena-b}   l4                   # "Te espero."
v ${L5:-08-lorena-b}   l5 "atempo=1.1"                # "Vale, ¿alguna se comprometió?" (P5 y Q3: el MISMO audio)
pausa 09-lorena-e 1.17 1.46; v 09-lorena-e-p l6 "atempo=1.12"   # "Felicitalas. Y pasales precio." (r1: retoma e, el STT oye "pásales")
v 11-carolina-fe c4 "atempo=1.12"   # "¿Ya? Si no se casa nadie." (r1: el "¿Ya?" de la toma f, que el STT oye, con 0,3 s de pausa, + el resto de la e)
v ${L7:-12-lorena-a}   l7                   # "Que se casen tranquilas."
v ${L8:-13-lorena-a}   l8                   # "¡Caro! ¿Qué te trae?"
v ${C5:-14-carolina-a} c5                   # "Me tocaba."
v ${L9:-15-lorena-b}   l9 "atempo=1.12"     # "Mirá vos. Sin casamiento."
v ${L10:-16-lorena-a}  l10 "atempo=1.17"    # "Comentá AVISO y te mando cómo funciona para tu centro de estética."
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
