#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
# corta <entrada> <salida> <a> <b> <silencio> [filtro]: corta el silencio interno [a, b] y deja <silencio> s
corta() { ffmpeg -loglevel error -y -i $1 -filter_complex "[0]atrim=0:$3,afade=t=out:st=$(printf "%.3f" $(echo "$3-0.03" | bc)):d=0.03,asetpts=PTS-STARTPTS[a];[0]atrim=$4,afade=t=in:st=0:d=0.02,asetpts=PTS-STARTPTS[b];anullsrc=r=48000:cl=mono,atrim=0:$5[s];[a][s][b]concat=n=3:v=0:a=1,${6:-anull}" -ar 48000 -ac 1 $2; }
hueco() { corta partes/rec/$1.wav assets/voice/$2.wav $3 $4 $5 "$6"; }
tal() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
# n1 (ronda 1): "Jefe," de la toma e (la única donde el STT sin sesgo oye "Jefe", 0,83) + 0,12 s + "atrás de la mayonesa hay más
# mayonesa." de la toma c (el "hay" 0,91; su "Jefe" se oía "qué se"), atempo 1,08 → 2,66 s. P1 y Q2, MISMO archivo.
ffmpeg -loglevel error -y -i partes/rec/01-nico-e.wav -i partes/rec/01-nico-c.wav -filter_complex "[0]atrim=0:0.47,afade=t=out:st=0.44:d=0.03,volume=-1.5dB,asetpts=PTS-STARTPTS[a];[1]atrim=0.81,afade=t=in:st=0:d=0.02,asetpts=PTS-STARTPTS[b];anullsrc=r=48000:cl=mono,atrim=0:0.17[s1];[a][s1][b]concat=n=3:v=0:a=1,atempo=1.08" -ar 48000 -ac 1 assets/voice/n1.wav
tal   02-ruben-a    r2                                   # Rubén (Algenib) "Mejor. … Más stock."
tal   03-nico-c     n3 "atempo=1.12"                    # Nico "Venció en octubre." (ronda 1: la b se oía "pensión octubre" sin sesgo)
tal   04-nico-b     n4                                   # Nico "¿La ponemos en oferta?" (P4 y Q3, MISMO archivo)
tal   05-ruben-b    r5 "atempo=1.08"                    # (ronda 1: la c se tragaba "era en"; la b es la más grave y plana) Rubén "La oferta era en septiembre, Nico." (texto "septiembre"; el STT oye "septiembre")
tal   06-nico-c     n6                                   # Nico "Jefe… atrás hay otro." (P5 y Q5, MISMO archivo)
tal   07-ruben-b    r7                                   # Rubén "No mires."
ffmpeg -loglevel error -y -i ../ya-lo-cargo/assets/voice/narrador.wav -af "atempo=1.08" -ar 48000 -ac 1 assets/voice/narrador.wav   # narrador (Rasalgethi) "Un sistema más tarde." (reusado de ya-lo-cargo)
# r9 (ronda 3): "Ya sé." de la toma r3d (102 Hz) + 0,24 s + "Es la que sale primero." de la r3c (en la d el STT oía "y la"),
# atempo 1,1 → ~2,2 s, ~115 Hz (la vieja 09-ruben-c tenía 150 Hz). Tomas en partes/lineas-r3.tsv.
ffmpeg -loglevel error -y -i partes/rec/09-ruben-r3d.wav -i partes/rec/09-ruben-r3c.wav -filter_complex "[0]atrim=0:0.62,afade=t=out:st=0.58:d=0.04,asetpts=PTS-STARTPTS[a];[1]atrim=0.76,afade=t=in:st=0:d=0.02,asetpts=PTS-STARTPTS[b];anullsrc=r=48000:cl=mono,atrim=0:0.24[s];[a][s][b]concat=n=3:v=0:a=1,atempo=1.1" -ar 48000 -ac 1 assets/voice/r9.wav
tal   10-ruben-c    r10 "atempo=1.05"                   # (ronda 2: la b estaba fuera del registro de Rubén, 167 Hz; la c 99 Hz)
#                   # Rubén "Ya salió. … En septiembre."
tal   11-graciela-b g11 "atempo=1.06"                   # Graciela (Gacrux) "¿Veinte por ciento? … Mandame diez." (con el hueco recortado el STT la perdía)
tal   12-ruben-c    r12                                  # Rubén "Mirá tranquilo." (ronda 1: la b era aguda, f0 194 Hz; la c 99 Hz y la "á" más fuerte que la "i"; las 12m "Mirá, tranquilo." no la superan)
tal   13-ruben-r3a  r13 "atempo=1.18"                   # (ronda 3) toma nueva grave (113 Hz; la a vieja tenía 147). Rubén "Comentá VENCE y te mando cómo funciona para tu distribuidora."
for p in "n1 01-nico" "r2 02-ruben" "r5 05-ruben" "r9 09-ruben" "r10 10-ruben" "g11 11-graciela" "r13 13-ruben" "narrador 08-narrador"; do set -- $p; printf "%s " $1; node ../../herramientas/tiempos.mjs assets/voice/$1.wav partes/$2.txt partes/tmp/fin-$1.json 2>&1 | grep -i "oyó"; done
cp partes/tmp/fin-r13.json assets/voice/palabras-r13.json
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
