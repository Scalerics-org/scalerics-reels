#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh),
# elegidas por el "oyó:" del STT y la duración. El cartel (narrador.wav, "Un sistema más tarde.", Rasalgethi) es el
# reusado (partes/narrador-original.wav, de reels/ya-lo-cargo) → assets/voice/nar.wav.
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
rm -f assets/voice/*.wav
tal() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
# ---- parte 1 (n1 y r2 se reusan en Q4 con el MISMO archivo) ----
tal 01-nico-a      n1 "atempo=1.28"   # Nico "Jefe, Héctor quiere veinte fardos de papel."
tal 02-ruben-c     r2 "atempo=1.06"   # Rubén "Darío, cargale veinte."
tal 03-dario-b     d3                 # Darío "No hay."
tal 04-ruben-a     r4                 # Rubén "¿No pediste?"
tal 05-dario-a     d5 "atempo=1.08"   # Darío "Pensé que pedías vos."
tal 06-nico-a      n6 "atempo=1.08"   # Nico "Pensé que pedía Darío." (el STT oye "pedí a Darío": es lo mismo)
tal 07-hector-e    h7 "atempo=1.2"    # Héctor "Rubén, el papel se te acaba todos los primeros lunes." (teléfono; r2)
tal 08-ruben-c     r8 "atempo=1.05"   # Rubén "Quince empleados. Y el stock lo lleva Héctor." (remate)
tal 09-papelera-b  p9 "atempo=1.3"   # la papelera "Rubén, tres pedidos iguales. ¿Es un error?" (altavoz)
tal 10-ruben-a     r10 "atempo=1.05"  # Rubén "No. Es un equipo." (remate del remate)
# ---- parte 2 ----
tal 11-ruben-c     r11                # Rubén "¿Doscientos? Dale."
tal 12-nico-a      n12                # Nico "Jefe, ¿pediste el papel?"
tal 13-dario-d     d13                # Darío "Pensé que pedías vos." (de memoria)
tal 14-ruben-a     r14 "atempo=1.1"   # Rubén "Pidió este. Yo dije que sí."
tal 15-dario-b     d15                # Darío "Hay."
tal 16-ruben-a     r16 "atempo=1.15"  # Rubén "Quince empleados. Y nadie se tiene que acordar."
tal 17-ruben-a     r17 "atempo=1.24"  # Rubén "Comentá reponer y te mando cómo funciona para tu distribuidora."
saca() { ffmpeg -loglevel error -y -i assets/voice/$1.wav -filter_complex "[0]atrim=0:$2,asetpts=PTS-STARTPTS[a];[0]atrim=$3,asetpts=PTS-STARTPTS[b];[a][b]acrossfade=d=0.01" -ar 48000 -ac 1 partes/tmp/c.wav && mv partes/tmp/c.wav assets/voice/$1.wav; }
# acorta el silencio interno n.º $2 (desde 0) de la voz $1 en $3 s (saca el centro del silencio)
acorta() { read a b <<< "$(ffmpeg -hide_banner -i assets/voice/$1.wav -af silencedetect=n=-38dB:d=0.1 -f null - 2>&1 | python3 -c '
import re,sys; t=sys.stdin.read(); i=[float(x) for x in re.findall(r"silence_start: ([\d.]+)",t)]; f=[float(x) for x in re.findall(r"silence_end: ([\d.]+)",t)]
L=[(x,y) for x,y in zip(i,f) if x>0.05]; x,y=L[int(sys.argv[1])]; c=(x+y)/2; d=float(sys.argv[2])/2; print(round(c-d,3), round(c+d,3))' $2 $3)"; saca $1 $a $b; }
acorta n1 0 0.2
acorta r2 0 0.3     # (r3) "Darío, [0,25 s] cargale veinte." (P1 y Q4)
acorta p9 0 0.25
acorta r10 0 0.48   # (r3) ~0,5 s entre "No." y "Es un equipo."
acorta r16 0 0.2
ffmpeg -loglevel error -y -i partes/narrador-original.wav -af "atempo=1.25" -ar 48000 -ac 1 assets/voice/nar.wav
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
