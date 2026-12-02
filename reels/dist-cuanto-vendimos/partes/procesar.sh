#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
# Elegidas por STT, duración y f0 (Rubén entre 100 y 130 Hz): NO se escucharon.
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
# corta <entrada> <salida> <a> <b> <silencio> [filtro]: corta el silencio interno [a, b] y deja <silencio> s
corta() { ffmpeg -loglevel error -y -i $1 -filter_complex "[0]atrim=0:$3,afade=t=out:st=$(printf "%.3f" $(echo "$3-0.03" | bc)):d=0.03,asetpts=PTS-STARTPTS[a];[0]atrim=$4,afade=t=in:st=0:d=0.02,asetpts=PTS-STARTPTS[b];anullsrc=r=48000:cl=mono,atrim=0:$5[s];[a][s][b]concat=n=3:v=0:a=1,${6:-anull}" -ar 48000 -ac 1 $2; }
tal() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
tal 01-patricia-c pa1                     # Patricia (Pulcherrima) "Rubén, ¿cuánto vendieron en noviembre?" (P1 y Q2, MISMO archivo)
tal 02-ruben-c    r2                      # Rubén (Algenib, 104 Hz) "Cuatro millones. … Redondo."
tal 03-patricia-c pa3                     # Patricia "¿Me mostrás?" (la única donde el STT oye el "me")
tal 04-ruben-a    r4 "atempo=1.17"         # Rubén (101 Hz) "Tres ocho… cuatro dos… tres seis." (el STT oye 38 / 42 / 36 separados)
tal 05-patricia-b pa5                     # Patricia "¿Cuál pongo?" (P3 y Q2, MISMO archivo)
tal 06-ruben-c    r6                      # Rubén (105 Hz) "Poné aproximadamente."
tal 07-patricia-b pa7                     # Patricia "Perfecto. … Ahora octubre." (P4 y Q4, MISMO archivo)
tal 08-ruben-c    r8                      # Rubén (126 Hz) "Nico. … Calentá más agua."
tal 09-narrador-c narrador "atempo=1.04"  # narrador (Rasalgethi) "Un panel de ventas más tarde."
tal 10-ruben-c    r10                     # Rubén (120 Hz) "Hay uno solo."
corta partes/rec/11-ruben-c.wav assets/voice/r11.wav 0.9 1.68 0.3 "atempo=1.06"   # (hueco de 0,8 s → 0,3 s) Rubén (127 Hz) "Te mandé el año. … Nico: apagá la pava."
tal 12-ruben-c    r12 "atempo=1.1"        # Rubén (127 Hz) "Comentá VENTAS y te mando cómo funciona para tu distribuidora."
node ../../herramientas/tiempos.mjs assets/voice/r12.wav partes/12-ruben.txt assets/voice/palabras-r12.json 2>&1 | grep -i "oyó"
node ../../herramientas/tiempos.mjs assets/voice/r4.wav partes/04-ruben.txt assets/voice/palabras-r4.json 2>&1 | grep -i "oyó"
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
