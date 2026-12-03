#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
# corta <entrada> <salida> <a> <b> <silencio> [filtro]: corta el silencio interno [a, b] y deja <silencio> s
corta() { ffmpeg -loglevel error -y -i $1 -filter_complex "[0]atrim=0:$3,afade=t=out:st=$(printf "%.3f" $(echo "$3-0.03" | bc)):d=0.03,asetpts=PTS-STARTPTS[a];[0]atrim=$4,afade=t=in:st=0:d=0.02,asetpts=PTS-STARTPTS[b];anullsrc=r=48000:cl=mono,atrim=0:$5[s];[a][s][b]concat=n=3:v=0:a=1,${6:-anull}" -ar 48000 -ac 1 $2; }
hueco() { corta partes/rec/$1.wav assets/voice/$2.wav $3 $4 $5 "$6"; }
# dos huecos: el segundo (a2, b2) en tiempos de la toma original; se corrige por lo que sacó el primero
hueco2() { corta partes/rec/$1.wav partes/tmp/h2-$2.wav $3 $4 $5; local d=$(echo "$4 - $3 - $5" | bc); corta partes/tmp/h2-$2.wav assets/voice/$2.wav $(echo "$6 - $d" | bc) $(echo "$7 - $d" | bc) $8 "$9"; }
tal() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
hueco 01-ruben-a    r1 0.67 0.9 0.12 "atempo=1.08"      # Rubén (Algenib) "Darío, ¿está todo?" (P1 y Q3)
tal   02-dario-b    d1                                    # Darío (Schedar) "¡Todo, jefe!" (P1 y Q3)
tal   03-graciela-a g1                                    # Graciela (Gacrux) "Rubén, me llegó todo." (P3 y Q4)
tal   04-graciela-b g2 "volume=-3dB,adeclip"            # Graciela "Todo aceite." (r2: la toma llega a 0 dBFS: -3 dB y adeclip antes del compresor)
hueco 05-ruben-c    r2 0.64 1.08 0.2 "atempo=1.07"      # Rubén "Darío. … ¿Estaba todo?"
tal   06-dario-d    d2                                    # Darío "Todo, jefe." (quieto)
hueco 07-dario-a    d3 0.73 1.06 0.3                      # Darío "Cambiado. … Pero todo." (el remate)
tal   08c-hector-b  h1 "volume=-3dB,adeclip"            # Héctor (Sadaltager) "Me quedo con el arroz." (r2: el STT la oye bien; venía recortada: adeclip)
tal   09-hector-a   h2                                    # Héctor "Con descuento."
tal   10-ruben-e    r3                                    # Rubén "¿Descuento de qué?" (P5 y Q5; r1: la c venía saturada de Gemini)
tal   11-hector-c   h3                                    # Héctor "De no haberlo pedido."
tal   12-narrador-a narrador "atempo=1.12"                # narrador (Rasalgethi) "Un sistema de armado más tarde."
tal   13-dario-c    d4                                    # Darío "El de al lado."
hueco 14c-ruben-c  r4 0.47 0.92 0.18                    # Rubén "Lo vi. … Antes que el camión." (r2: más filo; pausa interna 0,18)
tal   15-graciela-f g3                                    # Graciela "Todo arroz."
tal   16b-hector-d  h4 "volume=-3dB,adeclip,atempo=1.05" # Héctor "Llegó todo. ¿Me hacés descuento?" (r2: -3 dB y adeclip antes del compresor)
tal   17-hector-c   h5                                    # Héctor "De haberlo pedido."
tal   18-ruben-c    r5                                    # Rubén "No."
hueco2 19b-ruben-d  r6 0.54 0.82 0.14 1.48 1.69 0.1 "atempo=1.08" # Rubén "Comentá: armado. Y te mando cómo funciona para tu distribuidora."
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
