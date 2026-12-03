#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas recortadas de partes/rec/ (ver voces.md)
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
v() { local src=partes/rec/$1.wav; if [ -n "$4" ]; then python3 -I partes/comprimir.py $src partes/tmp/c-$2.wav $4 > /dev/null; src=partes/tmp/c-$2.wav; fi; ffmpeg -loglevel error -y -i $src -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
# el 4.º argumento de v: acorta cada silencio interno a esos segundos (partes/comprimir.py)
# el TELÉFONO DE LÍNEA de Fernández: banda 300-3400 Hz, un poco de saturación y compresor
TEL="highpass=f=300,highpass=f=300,lowpass=f=3400,lowpass=f=3400,volume=4dB,asoftclip=type=atan,volume=-2dB,acompressor=threshold=-22dB:ratio=3:attack=4:release=80:makeup=2"
v ${F1:-01-fernandez-c} f1 "$TEL"                 # Fernández (Sadachbia, teléfono) "Adriana, ¿lo mío no vencía el dieciocho?" (P1 y Q4)
v ${A1:-02-adriana-b}   a1                        # Adriana (Autonoe) "¿Lo de Fernández lo presentaste vos?"
v ${L1:-03-lucas-c}     l1                        # Lucas (Sadaltager) "Yo pensé que vos."
v ${B1:-04-belen-b}     b1                        # Belén (Despina) "Yo pensé que vos."
v ${A2:-05-adriana-b}   a2 anull 0.38          # "Acá dice yo. ¿Quién es yo?" (la pausa de 0,81 s → 0,38)
v ${L2:-06d-lucas-b}    l2                        # "Depende de quién lo abra." (r2: 06d, texto "ábra" para forzar la llana; STT oye "abra")
v ${A3:-07-adriana-b}   a3 "atempo=1.06" 0.2           # "Fernández, el recargo lo pagamos nosotros."
v ${F2:-08-fernandez-b} f2 "$TEL" 0.12     # "¡Gracias, Adriana! ¿Y lo del BPS?"
v ${A4:-09-adriana-a}   a4                        # "El otro."
v ${NA:-10-narrador-a}  narrador "atempo=1.12" 0.06   # Rasalgethi "Un sistema de vencimientos más tarde."
v ${A5:-11-adriana-a}   a5 anull 0.22          # "Fernández: Lucas. El BPS: Belén."
v ${L3:-12-lucas-a}     l3                        # "Mío."
v ${A6:-13-adriana-b}   a6 anull 0.16          # "Presentado el quince. Te mando el comprobante."
v ${F3:-14-fernandez-b} f3 "$TEL"                 # "¿Y lo del BPS?" (Q4, liviano)
v ${A7:-15-adriana-a}   a7 anull 0.18          # "Belén. El dieciséis."
v ${F4:-16b-fernandez-b} f4 "$TEL"                 # "¿Y quién me lo presentó?"
v ${L4:-17-lucas-b}     l4 anull 0.24          # "Yo. Lucas."
v ${A8:-18b-adriana-b}  a8 anull 0.14          # "Comentá vencimientos y te mando cómo funciona para tu estudio."
node ../../herramientas/tiempos.mjs assets/voice/a8.wav partes/18b-adriana.txt assets/voice/palabras-a8.json 2>&1 | grep -i "oyó"
node ../../herramientas/tiempos.mjs assets/voice/narrador.wav partes/10-narrador.txt assets/voice/palabras-nar.json 2>&1 | grep -i "oyó"
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
