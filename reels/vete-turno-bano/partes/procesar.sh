#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/tomas/ (elegidas por STT "oyó:" y duración, ver
# partes/rec/medidas.tsv). f1 se usa en P1 y en Q1 (el mismo audio); v11 es v2 cortada en "sa".
cd "$(dirname "$0")/.."
mkdir -p partes/tmp assets/voice
rec() { ffmpeg -loglevel error -y -i partes/tomas/$1.wav -af "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.04,areverse" -ar 48000 -ac 1 partes/tmp/r-$1.wav; }
v() { rec $1; ffmpeg -loglevel error -y -i partes/tmp/r-$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
HUECO="silenceremove=stop_periods=-1:stop_duration=0.15:stop_threshold=-42dB:stop_silence"
v 01-fede-c      f1                    # (r1) Fede "¿Es alérgico a algo?" (P1 y Q1): la b venía recortada (clipping)
v 02-vero-b      v2                    # Vero "Eso lo sabe Inés."
v 03-fede-e      f3  "$HUECO=0.25,atempo=1.1"   # (r1) toma nueva sin clipping (lineas-r2), más rápida
v 04-bruno-c     b4                    # Bruno "Eso lo sabe Inés."
v 05-ines-a      i5                    # (r1) Inés "¡¿Qué?! ¡Hay viento!" (la b venía recortada)
v 06-bruno-e     b6                    # Bruno "¿Toto es alérgico a algo?" (por teléfono, gritando; lineas-r1.tsv)
v 07-ines-a      i7                    # Inés "¡Está en la ficha!"
v 08-fede-g      f8                    # (r1) Fede "Hay una mancha de mate." (toma nueva sin clipping, lineas-r2)
v 09-fede-c      f9                    # Fede "Le hacemos todo de nuevo."
v 10-narrador-b  narrador "atempo=1.12" # (r1) "Una historia clínica más tarde." (la c venía recortada)
# (r1) Vero "Eso lo s—": la misma toma de v2 cortada EN SECO en la "s" (r2: 0,65 s, fundido 0,012; el STT oye "eso los", no "eso lo sé"): con más vocal el STT oía
# "eso lo sé"; así oye "eso lo" y se corta
ffmpeg -loglevel error -y -i partes/tmp/r-02-vero-b.wav -af "atrim=0:0.65,afade=t=out:st=0.638:d=0.012" -ar 48000 -ac 1 assets/voice/v11.wav
v 12-fede-b      f12                   # Fede "Al pollo."
v 13-fede-b      f13                   # Fede "Y alegre."
v 14-vero-f      v14 "$HUECO=0.18"     # Vero "¡Ay, ya me llegó!" (lineas-r1.tsv)
v 15b-fede-e     f15 "silenceremove=stop_periods=-1:stop_duration=0.15:stop_threshold=-40dB:stop_silence=0.25"   # (r1) "Bruno… ¡Pollo, no!" (partes/15b-fede.txt, lineas-r2; "Pollo" arranca a 1,03 s)
v 16-ines-c      i16 "atempo=1.14"     # Inés "Comentá FICHA y te mando cómo funciona para tu veterinaria."
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
