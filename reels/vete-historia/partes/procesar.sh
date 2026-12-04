#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/tomas/ (elegidas por STT "oyó:" y duración, ver
# partes/rec/medidas.tsv). f1 se usa en P1 y en Q1 (el mismo audio); v11 es v2 cortada en "sa".
cd "$(dirname "$0")/.."
mkdir -p partes/tmp assets/voice
rec() { ffmpeg -loglevel error -y -i partes/tomas/$1.wav -af "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.04,areverse" -ar 48000 -ac 1 partes/tmp/r-$1.wav; }
v() { rec $1; ffmpeg -loglevel error -y -i partes/tmp/r-$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
HUECO="silenceremove=stop_periods=-1:stop_duration=0.15:stop_threshold=-42dB:stop_silence"
v 01-fede-b      f1                    # Fede "¿Es alérgico a algo?" (P1 y Q1)
v 02-vero-b      v2                    # Vero "Eso lo sabe Inés."
v 03-fede-c      f3  "$HUECO=0.3"      # Fede "¿Esto dice 'alérgico' o 'alegre'?" (los huecos de 0,6 s a 0,3)
v 04-bruno-c     b4                    # Bruno "Eso lo sabe Inés."
v 05-ines-b      i5                    # Inés "¡¿Qué?! ¡Hay viento!"
v 06-bruno-e     b6                    # Bruno "¿Toto es alérgico a algo?" (por teléfono, gritando; lineas-r1.tsv)
v 07-ines-a      i7                    # Inés "¡Está en la ficha!"
v 08-fede-a      f8                    # Fede "Hay una mancha de mate."
v 09-fede-c      f9                    # Fede "Le hacemos todo de nuevo."
v 10-narrador-c  narrador              # "Una historia clínica más tarde."
# Vero "Eso lo sa…": la misma toma de v2, cortada en el bajón de energía entre "sa" y "be" (0,70 s: con 0,78 el STT ya oía "sabe") con fundido corto
ffmpeg -loglevel error -y -i partes/tmp/r-02-vero-b.wav -af "atrim=0:0.70,afade=t=out:st=0.66:d=0.04" -ar 48000 -ac 1 assets/voice/v11.wav
v 12-fede-b      f12                   # Fede "Al pollo."
v 13-fede-b      f13                   # Fede "Y alegre."
v 14-vero-f      v14 "$HUECO=0.18"     # Vero "¡Ay, ya me llegó!" (lineas-r1.tsv)
v 15-fede-c      f15                   # Fede "Bruno. Pollo no."
v 16-ines-c      i16 "atempo=1.08"     # Inés "Comentá FICHA y te mando cómo funciona para tu veterinaria."
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
