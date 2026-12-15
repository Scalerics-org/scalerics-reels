#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas recortadas de partes/rec/ (ver voces.md); elegidas por STT y duración
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
v() { local src=partes/rec/$1.wav; if [ -n "$4" ]; then python3 -I partes/comprimir.py $src partes/tmp/c-$2.wav $4 > /dev/null; src=partes/tmp/c-$2.wav; fi; ffmpeg -loglevel error -y -i $src -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
# el ALTAVOZ DEL CELULAR (audio de WhatsApp de Gustavo), el de contable-papeles/contable-honorarios
ALT="highpass=f=200,lowpass=f=5000,acompressor=threshold=-24dB:ratio=3:attack=4:release=80:makeup=2"
v ${G1:-01-gustavo-c} g1 "atempo=1.08,$ALT" 0.22   # Gustavo (Algieba, audio) "Adri, hoy cobro lo de la licitación. ¿Me mandás el certificado del BPS?" (P1 y Q3)
v ${A1:-02-adriana-a} a1                          # Adriana (Autonoe) "¡Ya te lo mando!"
v ${A2:-03-adriana-a} a2 "atempo=1.05" 0.15       # "Lucas, ¿el certificado de Gustavo?"
v ${L1:-04-lucas-c}   l1 anull 0.3                # Lucas (Sadaltager) "En el mail. O en la carpeta. O en el celular."
v ${A3:-05-adriana-a} a3                          # "Lo encontré."
v ${A4:-06-adriana-a} a4                          # "Venció el dos."
v ${G2:-07-gustavo-c} g2 "$ALT" 0.15              # (r1: 07-c; la b sonaba "Yo estoy") audio "¡Dale, Adri! Ya estoy en la ventanilla."
v ${L2:-08-lucas-a}   l2                          # "Lo de Gustavo vence en diez días."
v ${A5:-09c-adriana-b} a5 anull 0.2               # (r2) "Dale, renovalo vos. Está todo listo." (la STT oía "renovado" en las tomas de "Renovalo.")
v ${A6:-10-adriana-a} a6                          # "Ya te lo mandé."
v ${G3:-11-gustavo-b} g3 "$ALT" 0.2               # audio "¡Cobré, Adri! ¿Cómo hiciste?"
v ${A7:-12-adriana-c} a7                          # "Lo encontré." (divertida)
v ${L3:-13-lucas-b}   l3                          # "Y no venció."
v ${A8:-14-adriana-a} a8 "atempo=1.08"             # "Comentá certificado y te mando cómo funciona para tu estudio."
ffmpeg -loglevel error -y -i assets/voice/g1.wav -af "atrim=start=2.36,asetpts=PTS-STARTPTS" assets/voice/g1c.wav   # (r1) el callback de Q3: solo "¿Me mandás el certificado del BPS?"
cp ../ya-lo-cargo/assets/voice/narrador.wav assets/voice/narrador.wav   # Rasalgethi "Un sistema más tarde.", toma reusada de ya-lo-cargo
node ../../herramientas/tiempos.mjs assets/voice/a8.wav partes/14-adriana.txt assets/voice/palabras-a8.json 2>&1 | grep -i "oyó"
node ../../herramientas/tiempos.mjs assets/voice/l1.wav partes/04-lucas.txt assets/voice/palabras-l1.json 2>&1 | grep -i "oyó"
node ../../herramientas/tiempos.mjs assets/voice/g1.wav partes/01-gustavo.txt assets/voice/palabras-g1.json 2>&1 | grep -i "oyó"
node ../../herramientas/tiempos.mjs assets/voice/g2.wav partes/07-gustavo.txt partes/tmp/pal-g2.json 2>&1 | grep -i "oyó"
node ../../herramientas/tiempos.mjs assets/voice/g1c.wav partes/tmp/g1c.txt partes/tmp/pal-g1c.json 2>&1 | grep -i "oyó"
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
