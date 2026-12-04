#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
rm -f assets/voice/*.wav
tal() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
# ---- parte 1 (las marcadas con * se reusan en la parte 2 con el MISMO archivo) ----
tal   01-hector-a      h1       "adeclip,atempo=1.12"   # * Héctor (Sadaltager) "Rubén, ¿me apartás un pallet de sidra?" (P1 y Q1)
tal   02-ruben-a       r1       "atempo=1.08"   # * Rubén (Algenib) "Héctor. Es tuyo." (P1 y Q1)
tal   03-graciela-c    g1       "atempo=1.1"   # * Graciela (Gacrux) "Nico, ¿y la sidra de las fiestas?" (P2 y Q2)
tal   04-nico-b        n1       "anull"   # Nico (Fenrir) "Tuya, Graciela. Palabra."
tal   05-marta-b       m1       "atempo=1.14"   # * Marta (Aoede) "Darío, ¿esa sidra es de alguien?" (P3 y Q3)
tal   06-dario-a     d1                   # Darío (Schedar) "Ahora es suya."
tal   07b-ruben-b      r2       "atempo=1.06"   # Rubén "Darío, cargá la de Héctor."
tal   08-dario-b       d2       "atempo=1.1"   # Darío "¿Héctor? Es de Marta."
tal   09-nico-b      n2                   # Nico "De Graciela."
tal   10-nico-c        n3       "atempo=1.05"   # Nico "Tranquilo, jefe. Le queda un costado." (el remate)
tal   11d-hector-pegado h2      "anull"        # (r2) 11-hector-a (adeclip, atempo 1,12) hasta 0,90 s + el "sidra?" de h1 (adeclip, atempo 1,12) desde 1,80 s, acrossfade 12 ms
#   # * Héctor "Rubén, ¿y mi sidra?" (P5 y Q5)
tal   12-ruben-a       r3       "atempo=1.25"   # Rubén "Héctor…"
tal   13b-hector-a     h3       "adeclip"   # Héctor "Conseguí en otro lado." (recorte de voces.md)
tal   14-hector-c    h4                   # Héctor "¿Te vendo?" (el remate del remate)
tal   15-narrador-b    narrador "atempo=1.08"   # cartel (Rasalgethi) "Un sistema de reservas más tarde."
# ---- parte 2 ----
tal   16b-nico-cs      n4       "atempo=1.08"   # Nico "Esa es de Héctor. Te reservo otra." (recorte de voces.md)
tal   17-dario-c       d3       "anull"   # Darío "De Héctor. De los cuatro lados."
tal   18-ruben-a       r4       "atempo=1.1"   # Rubén "En el camión. ¿Te vendo pan dulce?"
tal   19-hector-a      h5       "atempo=1.05"   # Héctor "Mandame dos cajas."
tal   20-ruben-c       r5       "atempo=1.12"   # Rubén "Comentá reserva y te mando cómo funciona para tu distribuidora."
# (r1) n3: 0,28 s más de aire antes de "Le queda un costado." (el hueco interno de la toma está en ~1,0 s)
ffmpeg -loglevel error -y -i assets/voice/n3.wav -filter_complex "[0]atrim=0:1.0,asetpts=PTS-STARTPTS[a];[0]atrim=1.0,asetpts=PTS-STARTPTS[b];anullsrc=r=48000:cl=mono,atrim=0:0.25[s];[a][s][b]concat=n=3:v=0:a=1" -ar 48000 -ac 1 partes/tmp/n3.wav && mv partes/tmp/n3.wav assets/voice/n3.wav
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
