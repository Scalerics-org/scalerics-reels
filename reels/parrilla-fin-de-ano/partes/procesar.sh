#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas recortadas de partes/rec/ (ver voces.md)
# CS: comprime los silencios internos (deja como mucho 0,12 s); después atempo donde hace falta
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
CS="silenceremove=stop_periods=-1:stop_duration=0.15:stop_threshold=-42dB:stop_silence=0.12"
v() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
v ${V01A:-01a-leandro-c} v01a "$CS,atempo=1.2"    # Leandro (Puck) "Raúl, la cena de fin de año. Somos treinta." (P1 y Q1)
v ${V01B:-01b-leandro-b} v01b "$CS,atempo=1.1"             # "Después te confirmo." (P1 y Q1)
v ${V02:-02-raul-c}      v02  "$CS"               # Raúl (Iapetus) "¿Y la seña?"
v ${V03:-03-leandro-b}   v03  "$CS,atempo=1.1"    # "¡Raúl! ¡Somos de confianza!"
v ${V04:-04-fabian-b}    v04  "$CS"               # Fabián (Achird) "¿Cuántos son?" (P3 y Q2)
v ${V05:-05-raul-c}      v05  "$CS,atempo=1.1"   # "Entre veintiocho y vegetarianos."
v ${V06:-06-leandro-c}   v06  "$CS,atempo=1.18"    # "Raúl, somos muchos. ¿Hacés precio?"
v ${V07:-07-raul-b}      v07  "$CS"               # "Muchos eran el lunes."
v ${V08:-08-leandro-c}   v08  "$CS,atempo=1.18"    # "¡El año que viene, cuarenta! Después te confirmo." (P5 y Q5)
v ${V09:-09-raul-b}      v09  "$CS"               # "Poné dieciocho."
v ${NA:-10-narrador-a}   narrador "$CS,atempo=1.12"  # Rasalgethi "Una reserva con seña más tarde."
v ${V11:-11-raul-b}      v11  "$CS"               # "Te mando el link."
v ${V12:-12-raul-b}      v12  "$CS"               # "Confirma cada uno."
v ${V13:-13-raul-b}      v13  "$CS,atempo=1.1"   # "Dieciocho. Tres vegetarianos."
v ${V14:-14-leandro-b}   v14  "$CS,atempo=1.12"   # "¡Raúl! ¡Somos dieciocho!"
v ${V15:-15-raul-c}      v15  "$CS"               # "Ya sé."
v ${V16:-16-raul-b}      v16  "$CS"               # "Ya te llegó el link."
v ${V17:-17-raul-a}      v17  "$CS,atempo=1.05"   # "Comentá grupos y te mando cómo funciona para tu parrilla."
# (r1) v13: 0,17 s más de silencio en el valle de 0,72 s (entre "Dieciocho." y "Tres"): queda ~0,25 s
ffmpeg -loglevel error -y -i assets/voice/v13.wav -filter_complex "[0]atrim=0:0.72,afade=t=out:st=0.69:d=0.03[a];[0]atrim=start=0.72,asetpts=PTS-STARTPTS,afade=t=in:d=0.02[b];anullsrc=r=48000:cl=mono,atrim=0:0.17[s];[a][s][b]concat=n=3:v=0:a=1" -ar 48000 -ac 1 partes/tmp/v13.wav && mv partes/tmp/v13.wav assets/voice/v13.wav
node ../../herramientas/tiempos.mjs assets/voice/narrador.wav partes/10-narrador.txt assets/voice/palabras-nar.json 2>&1 | grep -i "oyó"
node ../../herramientas/tiempos.mjs assets/voice/v17.wav partes/17-raul.txt assets/voice/palabras-v17.json 2>&1 | grep -i "oyó"
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
