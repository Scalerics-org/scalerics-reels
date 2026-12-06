#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
# elegidas por el "oyó:" del STT y la duración (no escuchadas)
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
rm -f assets/voice/*.wav
tal() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
# ---- parte 1 (las marcadas con * se reusan en la parte 2 con el MISMO archivo) ----
tal 01-graciela-b g1 "atempo=1.08"   # * Graciela "Nico, con un diez te lo cierro." (P1 y Q1)
tal 02-nico-b     n1                 # Nico "Hecho. Para cerrarlo."
tal 03-hector-b   h1 "atempo=1.08"   # * Héctor "Graciela tiene diez. Yo, quince." (P2 y Q2)
tal 04-nico-c     n2 "atempo=1.1"   # Nico "Quince. Y el flete te lo regalo."
tal 05-ruben-b    r1                 # Rubén "Este Nico es un fenómeno."
tal 06-ruben-c    r2 "atempo=1.15"              # Rubén "Nico. Vendimos más que nunca. Y ganamos menos."
tal 07-ruben-c    r3 "atempo=1.1"   # Rubén "Con Héctor perdemos en cada caja."
tal 08-nico-c     n3                 # Nico "Por eso hay que venderle más." (remate)
tal 09-hector-c   h2 "atempo=1.08"   # * Héctor "Rubén, mandame lo mismo. Con el quince." (P5 y Q5, remate del remate)
ffmpeg -loglevel error -y -i ../ya-lo-cargo/assets/voice/narrador.wav -af "atempo=1.08" -ar 48000 -ac 1 assets/voice/narrador.wav   # cartel "Un sistema más tarde." (Rasalgethi, reusado; r1 atempo 1,08)
# ---- parte 2 ----
tal 11-nico-b     n4                 # Nico "Diez, si el jefe dice que sí."
tal 12-ruben-b    r4                 # Rubén "Quince, ni a mi madre."
tal 14-ruben-b    r5 "atempo=1.2"    # Rubén "Nico. Vendimos lo mismo. Y ganamos casi el doble."
tal 15-nico-b     n5                 # Nico "Entonces vendamos menos."
tal 16-ruben-b    r6                 # Rubén "Con el ocho."
tal 17-hector-c   h3                 # Héctor "Mandá."
tal 18-ruben-a    r7 "atempo=1.17"   # Rubén "Comentá descuento y te mando cómo funciona para tu distribuidora."
# (r1) pausas internas más cortas: saca el tramo [a, b] (s) de la voz
saca() { ffmpeg -loglevel error -y -i assets/voice/$1.wav -filter_complex "[0]atrim=0:$2,asetpts=PTS-STARTPTS[a];[0]atrim=$3,asetpts=PTS-STARTPTS[b];[a][b]acrossfade=d=0.01" -ar 48000 -ac 1 partes/tmp/c.wav && mv partes/tmp/c.wav assets/voice/$1.wav; }
# acorta el silencio interno n.º $2 (desde 0) de la voz $1 en $3 s (saca el centro del silencio)
acorta() { read a b <<< "$(ffmpeg -hide_banner -i assets/voice/$1.wav -af silencedetect=n=-38dB:d=0.1 -f null - 2>&1 | python3 -c '
import re,sys; t=sys.stdin.read(); i=[float(x) for x in re.findall(r"silence_start: ([\d.]+)",t)]; f=[float(x) for x in re.findall(r"silence_end: ([\d.]+)",t)]
L=[(x,y) for x,y in zip(i,f) if x>0.05]; x,y=L[int(sys.argv[1])]; c=(x+y)/2; d=float(sys.argv[2])/2; print(round(c-d,3), round(c+d,3))' $2 $3)"; saca $1 $a $b; }
acorta n1 0 0.27
acorta r2 1 0.07; acorta r2 0 0.14
acorta r5 1 0.16; acorta r5 0 0.18
acorta h2 0 0.2
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
