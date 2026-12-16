#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh),
# elegidas por el "oyó:" del STT (partes/rec/medidas.tsv) y la duración. El cartel (nar.wav, "Un sistema más tarde.",
# Rasalgethi) es el reusado de los dist-* (partes/narrador-original.wav).
# n2 ("Treinta y ocho.") y c6 ("Rubén, ¿y el inventario?") se oyen dos veces con el MISMO archivo (P2/Q2 y P4/Q4).
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
rm -f assets/voice/*.wav
tal() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
# ---- parte 1 ----
tal 01-ruben-c     r1  "atempo=1.1"    # Rubén "Cada uno, su planilla. Y a las nueve, la cena."
tal 02-nico-a      n2                  # Nico "Treinta y ocho." (P2 y Q2)
tal 03-dario-a     d3                  # Darío "Cuarenta y uno."
tal 04-ruben-a     r4  "atempo=1.05"   # Rubén "¿El mismo pallet?"
# (r1) r5 "Recuenten." sacada: después de "¿El mismo pallet?" y de que asienten, corte seco al reloj
tal 06-contador-b  c6  "atempo=1.08"   # el contador (altavoz) "Rubén, ¿y el inventario?" (P4 y Q4)
tal 07-ruben-b     r7                  # Rubén "Tengo cuatro. Elegí uno." (remate; 0,5 s entre las dos frases)
tal 08-nico-a      n8                  # Nico "Jefe, ¿y la cena?" (cansado)
tal 09-ruben-a     r9  "atempo=1.12"   # Rubén "Abrí una de galletitas. Total, nadie sabe cuántas hay." (remate del remate)
# ---- parte 2 ----
tal 10-ruben-a     r10 "atempo=1.05"   # Rubén "Cada uno, su pasillo."
tal 11-dario-b     d11                 # Darío "¿Recontamos?"
tal 12-ruben-b     r12 "atempo=1.05"   # Rubén "No. Coincide."
tal 13-ruben-c     r13 "atempo=1.05"   # Rubén "¿Tres? Esas sí: recuenten."
tal 14-ruben-a     r14 "atempo=1.05"   # Rubén "Ya te llegó. No tenés que elegir."
tal 15-nico-b      n15 "atempo=1.05"   # Nico "Jefe, ¿y la cena?" (liviano)
tal 16-ruben-a     r16 "atempo=1.12"   # Rubén "A las nueve. Y las galletitas, contadas."
tal 17-ruben-c     r17 "atempo=1.15"   # (r1) toma nueva "ritmo ágil" (3,26 s; oyó: "Comenta inventario y te mando cómo funciona para tu distribuidora")
saca() { ffmpeg -loglevel error -y -i assets/voice/$1.wav -filter_complex "[0]atrim=0:$2,asetpts=PTS-STARTPTS[a];[0]atrim=$3,asetpts=PTS-STARTPTS[b];[a][b]acrossfade=d=0.01" -ar 48000 -ac 1 partes/tmp/c.wav && mv partes/tmp/c.wav assets/voice/$1.wav; }
# acorta el silencio interno n.º $2 (desde 0) de la voz $1 en $3 s (saca el centro del silencio)
acorta() { read a b <<< "$(ffmpeg -hide_banner -i assets/voice/$1.wav -af silencedetect=n=-38dB:d=0.1 -f null - 2>&1 | python3 -c '
import re,sys; t=sys.stdin.read(); i=[float(x) for x in re.findall(r"silence_start: ([\d.]+)",t)]; f=[float(x) for x in re.findall(r"silence_end: ([\d.]+)",t)]
L=[(x,y) for x,y in zip(i,f) if x>0.05]; x,y=L[int(sys.argv[1])]; c=(x+y)/2; d=float(sys.argv[2])/2; print(round(c-d,3), round(c+d,3))' $2 $3)"; saca $1 $a $b; }
# estira el silencio interno n.º $2 de la voz $1 en $3 s (mete silencio en el centro)
estira() { c="$(ffmpeg -hide_banner -i assets/voice/$1.wav -af silencedetect=n=-38dB:d=0.1 -f null - 2>&1 | python3 -c '
import re,sys; t=sys.stdin.read(); i=[float(x) for x in re.findall(r"silence_start: ([\d.]+)",t)]; f=[float(x) for x in re.findall(r"silence_end: ([\d.]+)",t)]
L=[(x,y) for x,y in zip(i,f) if x>0.05]; x,y=L[int(sys.argv[1])]; print(round((x+y)/2,3))' $2)"; ffmpeg -loglevel error -y -i assets/voice/$1.wav -filter_complex "[0]atrim=0:$c,asetpts=PTS-STARTPTS[a];[0]atrim=$c,asetpts=PTS-STARTPTS[b];anullsrc=r=48000:cl=mono,atrim=0:$3[s];[a][s][b]concat=n=3:v=0:a=1" -ar 48000 -ac 1 partes/tmp/c.wav && mv partes/tmp/c.wav assets/voice/$1.wav; }
estira r12 0 0.3    # (r1) "No." [≥ 0,45 s] "Coincide." (tenía 0,19)
acorta r13 0 0.4    # "¿Tres?" [~0,4 s] "Esas sí: recuenten."
acorta r14 0 0.2
ffmpeg -loglevel error -y -i partes/narrador-original.wav -af "atempo=1.25" -ar 48000 -ac 1 assets/voice/nar.wav
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
