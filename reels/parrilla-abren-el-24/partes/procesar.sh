#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas recortadas de partes/rec/
# CS: comprime los silencios internos (deja como mucho 0,12 s); después atempo donde hace falta
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
CS="silenceremove=stop_periods=-1:stop_duration=0.15:stop_threshold=-42dB:stop_silence=0.12"
v() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
v ${V01:-01-raul-a}   v01 "$CS,atempo=1.14"   # Raúl (Iapetus) "Sí. Hasta las diez. Sí. Mil cuatrocientos."
v ${V02:-02-fabian-c} v02 "$CS,atempo=1.1"               # Fabián (Achird) "Raúl, no te escucha."
v ${V03:-03-raul-a}   v03 "$CS"               # "Contestale vos."
v ${V04:-04-fabian-a} v04 "$CS"               # "¿Con qué mano?"
v ${V05:-05-walter-c} v05 "$CS,atempo=1.17"    # Walter (Umbriel) "Raúl, ya encargué. ¿Y vos qué hacés el veinticuatro?" (P4 y Q4)
v ${V06:-06-raul-b}   v06 "$CS"               # "Ahora, nada."
v ${V07:-07-raul-c}   v07 "$CS"               # "Sí."
v ${V08:-08-fabian-c} v08 "$CS"               # "No te escucha."
v ${V10:-10-raul-b}   v10 "$CS"               # "Sí. Hasta las..."
v ${V11:-11-fabian-b} v11 "$CS"               # "Ya le contestó."
v ${V12:-12-raul-b}   v12 "$CS"               # "Me ganó de mano."
v ${V13:-13d-raul-b}  v13 "$CS"               # "Es tu asado." (r2: la STT oye "y tú asado"; "Tu asado." solo daba "asado")
v ${V14:-14-raul-c}   v14 "$CS,atempo=1.06"               # "Comentá fiestas y te mando cómo funciona para tu parrilla."
cp ../abren-hoy-completo/assets/voice/narrador.wav assets/voice/narrador.wav   # Rasalgethi "Un agente de IA más tarde." (reusado)
node ../../herramientas/tiempos.mjs assets/voice/narrador.wav partes/09-narrador.txt assets/voice/palabras-nar.json 2>&1 | grep -i "oyó"
node ../../herramientas/tiempos.mjs assets/voice/v01.wav partes/01-raul.txt assets/voice/palabras-v01.json 2>&1 | grep -i "oyó"
node ../../herramientas/tiempos.mjs assets/voice/v10.wav partes/10-raul.txt assets/voice/palabras-v10.json 2>&1 | grep -i "oyó"
node ../../herramientas/tiempos.mjs assets/voice/v14.wav partes/14-raul.txt assets/voice/palabras-v14.json 2>&1 | grep -i "oyó"
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
