#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/tomas/ (elegidas por STT "oyó:" y duración, ver
# partes/rec/medidas.tsv). w1 se usa en P1 y en Q3 (el mismo audio); g9 en P5 y en Q5. El narrador del cartel es la toma
# de reels/estetica-turnos (Rasalgethi, "Una agenda online más tarde.").
cd "$(dirname "$0")/.."
mkdir -p partes/tmp assets/voice
rec() { ffmpeg -loglevel error -y -i partes/tomas/$1.wav -af "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.04,areverse" -ar 48000 -ac 1 partes/tmp/r-$1.wav; }
v() { rec $1; ffmpeg -loglevel error -y -i partes/tmp/r-$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
HUECO="silenceremove=stop_periods=-1:stop_duration=0.15:stop_threshold=-42dB:stop_silence"
# audio de chat (Bruno lo escucha del celular): pasabanda de parlante chico
CEL="highpass=f=380,lowpass=f=3300,acompressor=threshold=-22dB:ratio=3:makeup=2"
v ${W1:-01-walter-a}   w1   "$HUECO=0.2,atempo=1.06"          # Walter "Bruno, ¿me lo cuidás? Es una noche nomás." (P1 y Q3)
v ${B2:-02-bruno-a}    b2   "volume=0.5dB"                        # Bruno "¿Hasta cuándo?"
v ${W3:-03-walter-a}   w3                         # Walter "Hasta el dos."
v ${W4:-04-walter-e}   w4                         # Walter "Ese está vacío."
v ${B5:-05-bruno-b}    b5   "volume=0.5dB"                        # Bruno "Es de Coco."
v ${W6:-06-walter-d}   w6                         # Walter "¿Y Coco?"
v ${B7:-07-bruno-b}    b7   "volume=2dB"                        # Bruno "Viene."
v ${G8:-08-gerardo-a}  g8   "$HUECO=0.2,atempo=1.07,$CEL"     # papá de Coco (audio) "¡Felices fiestas, Bruno! Al final a Coco lo llevamos a la playa."
v ${G9:-09-gerardo-a}  g9   "$HUECO=0.2,$CEL"     # papá de Coco (audio) "¿Me lo guardás para Turismo?" (P5 y Q5)
v ${B10:-10-bruno-a}   b10                        # Bruno "Reservado." (resignado)
v ${G12:-12-gerardo-a} g12  "$HUECO=0.2,atempo=1.08"          # papá de Coco (en persona) "Bruno, guardame a Coco para las fiestas."
v ${B13:-13-bruno-a}   b13                        # Bruno "Te mando el link."
v ${B14:-14-bruno-a}   b14  "$HUECO=0.25,atempo=1.06"         # Bruno "Nueve. Ya las reservaste."
v ${I15:-15-ines-d}    i15                        # Inés "¿Y Coco?"
v ${B16:-16-bruno-a}   b16                        # Bruno "Avisó."
v ${B17:-17-bruno-g}   b17                        # Bruno "Reservado." (contento)
v ${I18:-18-ines-f}    i18  "${I18F:-$HUECO=0.12,atempo=1.15}"  # Inés "Comentá GUARDERÍA y te mando cómo funciona para tu veterinaria."
ffmpeg -loglevel error -y -i ../estetica-turnos/assets/voice/narrador.wav -ar 48000 -ac 1 assets/voice/narrador.wav   # reusada
for f in assets/voice/*.wav; do printf "%s %s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f) "$(ffmpeg -hide_banner -nostats -i $f -af astats=metadata=0 -f null - 2>&1 | grep -m1 'Peak level' | sed 's/.*: //')"; done
