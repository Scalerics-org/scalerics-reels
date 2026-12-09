#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh),
# elegidas por el "oyó:" del STT y la duración. El narrador del cartel (narrador.wav, "Un sistema más tarde.", Rasalgethi)
# es el reusado (partes/narrador-original.wav, de reels/ya-lo-cargo) con atempo 1,1 → assets/voice/nar.wav.
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
rm -f assets/voice/*.wav
tal() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
# ---- parte 1 (* = se reusa en la parte 2 con el MISMO archivo) ----
tal 01-ruben-b    r1 "atempo=1.3"   # * Rubén "Diez días sin la distribuidora." (P1 y Q1)
tal 02-nico-c     n1 "atempo=1.33"    # Nico "Jefe, ¿a cuánto le vendo a Héctor?" (teléfono)
tal 03-ruben-a    r2 "atempo=1.25"    # Rubén "Al precio de Héctor."
tal 04-nico-c     n2                 # Nico "¿Y cuál es?" (teléfono)
tal 05-ruben-b    r3 "atempo=1.25"    # Rubén "Está en el cuaderno."
tal 06-ruben-a    r4                 # Rubén "Que está acá."
tal 07-graciela-a g1 "atempo=1.3"   # Graciela "¿Estás de vacaciones? No te molesto. Le pido a otro." (teléfono)
tal 08-ruben-c    r5 "atempo=1.15" # Rubén "¡No! ¡Molestame!" (remate)
tal 09-nico-b     n3 "atempo=1.15" # Nico "¿No eran diez días?"
tal 10-ruben-c    r6 "atempo=1.12" # Rubén "Acá descanso más." (remate del remate)
# ---- parte 2 ----
tal 11b-nico-c    n4 "atempo=1.25"    # (r1) Nico "Mil ciento cincuenta, Héctor. Y estás al día." (otro producto y precio)
tal 12b-hector-c  h1 "atempo=1.2"  # (r1) Héctor "¿Sin llamar a Rubén?" retomado marcando el SIN (el STT oye "sin")
tal 13-nico-b     n5                 # Nico "Lo tengo acá."
tal 14-graciela-b g2 "atempo=1.28"   # Graciela "¿Estás de vacaciones? No te molesto. Le pido a Nico." (teléfono)
tal 15-ruben-b    r7 "atempo=1.2"   # Rubén "Eso. Molestalo a él."
tal 16b-ruben-d   r8 "atempo=1.25"   # (r1) Rubén "Dieciocho pedidos. Ninguno me esperó."
tal 17-ruben-b    r9 "atempo=1.15"   # Rubén "Comentá playa y te mando cómo funciona para tu distribuidora."
saca() { ffmpeg -loglevel error -y -i assets/voice/$1.wav -filter_complex "[0]atrim=0:$2,asetpts=PTS-STARTPTS[a];[0]atrim=$3,asetpts=PTS-STARTPTS[b];[a][b]acrossfade=d=0.01" -ar 48000 -ac 1 partes/tmp/c.wav && mv partes/tmp/c.wav assets/voice/$1.wav; }
# acorta el silencio interno n.º $2 (desde 0) de la voz $1 en $3 s (saca el centro del silencio)
acorta() { read a b <<< "$(ffmpeg -hide_banner -i assets/voice/$1.wav -af silencedetect=n=-38dB:d=0.1 -f null - 2>&1 | python3 -c '
import re,sys; t=sys.stdin.read(); i=[float(x) for x in re.findall(r"silence_start: ([\d.]+)",t)]; f=[float(x) for x in re.findall(r"silence_end: ([\d.]+)",t)]
L=[(x,y) for x,y in zip(i,f) if x>0.05]; x,y=L[int(sys.argv[1])]; c=(x+y)/2; d=float(sys.argv[2])/2; print(round(c-d,3), round(c+d,3))' $2 $3)"; saca $1 $a $b; }
acorta g1 0 0.18
acorta n4 0 0.28
acorta r7 0 0.2
acorta r8 0 0.2
ffmpeg -loglevel error -y -i partes/narrador-original.wav -af "atempo=1.25" -ar 48000 -ac 1 assets/voice/nar.wav   # el cartel, un poco más rápido
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
