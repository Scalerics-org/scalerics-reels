#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas recortadas de partes/rec/ (ver voces.md)
cd "$(dirname "$0")/.."
v() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
CEL="highpass=f=320,lowpass=f=3600,equalizer=f=1800:t=q:w=1.2:g=4"   # el audio de WhatsApp (filtro de celular)
v ${C1:-01-carolina-a} c1                   # "Lore, ¿arrancamos?" (P1, P4 y Q2: el mismo audio)
v ${L1:-02-lorena-h}   l1 "atempo=1.1"   # "Ya va. Estoy contestando las de ayer." (r2: "contesto" se oía "contestó")
v ${L2:-03-lorena-a}   l2 "atempo=1.12"     # "Hola, linda. Sale mil novecientos. ¿Te reservo?"
v ${J1:-04-jimena-a}   j1 "atempo=1.18,$CEL"   # audio: "Lore, ya me hice las pestañas en otro lado. ¿Te gustan?"
v ${L3:-05-lorena-b}   l3                   # "Divinas."
v ${J2:-06-jimena-a}   j2 "atempo=1.1,$CEL"           # audio: "¡Gracias! ¿Y el láser? Contestame rápido, eh."
v ${L4:-07-lorena-b}   l4                   # "Arrancamos."
v ${L5:-09-lorena-d}   l5                   # "Ya arrancamos."
v ${J3:-10-jimena-f}   j3 "atempo=1.08"     # "Divinas. ¿Y el láser?"
v ${L6:-11-lorena-b}   l6                   # "Ya te contestó."
v ${J4:-12-jimena-b}   j4                   # "Ah. Rápido, eh."
v ${L7:-13-lorena-a}   l7 "${L7F:-atempo=1.04}"   # "Comentá RESERVAS y te mando cómo funciona para tu centro."
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
