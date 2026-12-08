#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas recortadas de partes/rec/ (ver voces.md)
# elegidas por STT y duración; 08 y 11 ("deseé"): el STT oye "deseo" en todas: elegidas por la vocal larga después de la
# "s" (análisis de bandas, la "o" cae a -40 dB enseguida; la "é" acentuada se sostiene ~150 ms)
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
v() { local src=partes/rec/$1.wav; if [ -n "$4" ]; then python3 -I partes/comprimir.py $src partes/tmp/c-$2.wav $4 > /dev/null; src=partes/tmp/c-$2.wav; fi; ffmpeg -loglevel error -y -i $src -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
# el ALTAVOZ DEL CELULAR (audio de WhatsApp de Marcelo), el de contable-papeles
ALT="highpass=f=200,lowpass=f=5000,acompressor=threshold=-24dB:ratio=3:attack=4:release=80:makeup=2"
v ${M1:-01-marcelo-c} m1 "atempo=1.06"                         # Marcelo (Enceladus) "Adri, ¿cómo vengo este mes?"
v ${A1:-02-adriana-a} a1 "atempo=1.08" 0.2              # Adriana (Autonoe) "IVA, catorce mil trescientos. Vence el veintitrés."
v ${M2:-03-marcelo-b} m2                         # "¡Qué crack!"
v ${M3:-04-marcelo-e} m3                         # "¿Y a vos cuánto te debo?" (P1 y Q4)
v ${A2:-05-adriana-c} a2                         # "¿Me pagaste noviembre?"
v ${M4:-06-marcelo-b} m4 "atempo=1.06" 0.28              # "No sé. Vos sos la contadora."
v ${L1:-07-lucas-b}   l1                         # Lucas (Sadaltager) "¿Le cobraste?" (P3 y Q3)
v ${A3:-08-adriana-e} a3 "atempo=1.06" 0.12      # "Le deseé buen fin de semana."
v ${M5:-09-marcelo-b} m5 "atempo=1.05,$ALT" 0.25            # audio: "¡Igualmente, Adri! Che, una consultita…"
v ${M6:-10-marcelo-b} m6                         # "Ahí va, Adri."
v ${A4:-11-adriana-h} a4 "atempo=1.05,deesser=i=0.5:m=0.5:f=0.5:s=o" 0.26      # "Sí. Y le deseé buen fin de semana." (r3: 11-h, la única de 24 tomas en que el STT es-UY oye "desee"; de-esser suave en la "S" de "Sí.")
v ${A5:-12-adriana-b} a5 anull 0.22              # "Nada. Pagaste el día uno."
v ${M7:-13-marcelo-b} m7 anull 0.26              # "Claro. Vos sos la contadora."
v ${A6:-14-adriana-b} a6 "atempo=1.15" 0.06   # r2: 14-b (la c: es-ES oía "un horario"); comprimir 0,06 + atempo 1,15 = 3,36 s
#v 14-adriana-c a6                         # "Comentá honorarios y te mando cómo funciona para tu estudio."
cp ../pilates-cuota/assets/voice/narrador.wav assets/voice/narrador.wav   # Rasalgethi, toma reusada de pilates-cuota
node ../../herramientas/tiempos.mjs assets/voice/a6.wav partes/14-adriana.txt assets/voice/palabras-a6.json 2>&1 | grep -i "oyó"
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
