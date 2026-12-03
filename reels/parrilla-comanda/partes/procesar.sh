#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas recortadas de partes/rec/ (ver voces.md)
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
v() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
v ${S1:-01-susana-c}  s1 "atempo=1.22"   # Susana (Sulafat) "Dos entrañas, jugosas. Y una provoleta." (P1 y Q1)
v ${F1:-02-fabian-c}  f1                 # Fabián (Achird) "¡Ya sale!" (P1 y Q1)
v ${S2:-03b-susana-c} s2                 # "¿Y lo nuestro?" (P3, paciente)
v ${F2:-04-fabian-c}  f2                 # "Ya sale." (P3, al vuelo)
v ${S3:-03b-susana-b} s3                 # "¿Y lo nuestro?" (P4, seca)
v ${F3:-05-fabian-a}  f3 "atempo=1.18"    # "Raúl, ¿y la de la nueve?"
v ${R1:-06-raul-a}    r1                 # Raúl (Iapetus) "¿Qué nueve?"
v ${F4:-07-fabian-c}  f4                 # "Ya sale…"
v ${S4:-08-susana-c}  s4 "atempo=1.08"               # "Ya salimos nosotros."
v ${R2:-09-raul-a}    r2                 # "Ya salió."
v ${NA:-10-narrador-c} narrador          # Rasalgethi "Un sistema de comandas más tarde."
v ${R3:-11-raul-b}    r3                 # "Nueve. Jugosas."
v ${F5:-12-fabian-c}  f5 "atempo=1.05"   # "Queda una. ¿Te la marco?"
v ${S5:-13-susana-a}  s5                 # "¿Ya?"
v ${F6:-14-fabian-b}  f6                 # "Ya salió."
v ${R4:-15-raul-c}    r4                 # "Costumbre."
v ${R5:-16-raul-b}    r5 "atempo=1.08"   # "Comentá COMANDA y te mando cómo funciona para tu parrilla."
node ../../herramientas/tiempos.mjs assets/voice/narrador.wav partes/10-narrador.txt assets/voice/palabras-nar.json 2>&1 | grep -i "oyó"
node ../../herramientas/tiempos.mjs assets/voice/r5.wav partes/16-raul.txt assets/voice/palabras-r5.json 2>&1 | grep -i "oyó"
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
