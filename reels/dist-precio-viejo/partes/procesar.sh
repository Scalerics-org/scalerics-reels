#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh),
# elegidas por el "oyó:" del STT y la duración (no escuchadas). El narrador del cartel (narrador.wav) es el reusado de
# reels/ya-lo-cargo y NO se toca.
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
for f in assets/voice/*.wav; do [ "$(basename $f)" = narrador.wav ] || rm -f $f; done
tal() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
# ---- parte 1 (* = se reusa en la parte 2 con el MISMO archivo) ----
tal 01-ruben-b  r1 "atempo=1.12"   # * Rubén "Nico, ¿a cuánto vendiste el aceite?" (P1 y Q4)
tal 02-nico-c   n1 "atempo=1.1"   # Nico "A lista. Mil doscientos."
tal 03-ruben-b  r2                 # * Rubén "¿Qué lista?" (P1 y Q4)
tal 04-nico-b   n2                 # Nico "La que me mandaste."
tal 05-ruben-a  r3 "atempo=1.14"    # Rubén "Esa es la vieja. La nueva la tengo acá."
tal 06-nico-c   n3 "atempo=1.04"   # Nico "Ah. En tu compu. Ahí no vendo." (remate)
tal 07b-ruben-c r4 "atempo=1.06"   # (ronda 1) Rubén "Veinticuatro pesos por caja. Laburamos para el proveedor."
tal 08-hector-a h1 "atempo=1.14"    # Héctor "Rubén, sos el único que no aumentó. Les pasé tu número a todos." (remate del remate)
# ---- parte 2 ----
tal 09-ruben-c  r5 "atempo=1.08"   # Rubén "Doce por ciento. Cargado."
tal 10-nico-c   n4                 # Nico "Ya me llegó."
# (sin voz: recorte por duración) tal 11-graciela-c g1 "atempo=1.08" # Graciela "¿Subió el aceite? Bueno. Mandame veinte."
tal 12-nico-a   n5 "atempo=1.12"   # Nico "A lista. Mil trescientos cuarenta y cuatro."
tal 13-nico-b   n6                 # Nico "La única que hay."
tal 14-hector-b h2 "atempo=1.1"   # Héctor "Rubén, subiste el aceite."
tal 15-ruben-b  r6 "atempo=1.1"   # Rubén "El día uno. Como el proveedor."
tal 16-hector-b h3                 # Héctor "Mandá igual."
tal 17b-ruben-a r7 "atempo=1.12,adelay=30"   # (ronda 1) Rubén "Comentá lista…": acento en co-men-TÁ (elegida por energía y F0 de la 3.ª sílaba)
saca() { ffmpeg -loglevel error -y -i assets/voice/$1.wav -filter_complex "[0]atrim=0:$2,asetpts=PTS-STARTPTS[a];[0]atrim=$3,asetpts=PTS-STARTPTS[b];[a][b]acrossfade=d=0.01" -ar 48000 -ac 1 partes/tmp/c.wav && mv partes/tmp/c.wav assets/voice/$1.wav; }
# acorta el silencio interno n.º $2 (desde 0) de la voz $1 en $3 s (saca el centro del silencio)
acorta() { read a b <<< "$(ffmpeg -hide_banner -i assets/voice/$1.wav -af silencedetect=n=-38dB:d=0.1 -f null - 2>&1 | python3 -c '
import re,sys; t=sys.stdin.read(); i=[float(x) for x in re.findall(r"silence_start: ([\d.]+)",t)]; f=[float(x) for x in re.findall(r"silence_end: ([\d.]+)",t)]
L=[(x,y) for x,y in zip(i,f) if x>0.05]; x,y=L[int(sys.argv[1])]; c=(x+y)/2; d=float(sys.argv[2])/2; print(round(c-d,3), round(c+d,3))' $2 $3)"; saca $1 $a $b; }
acorta n3 1 0.12; acorta n3 0 0.18
acorta r5 0 0.3
acorta n5 0 0.2
acorta r6 0 0.2
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
