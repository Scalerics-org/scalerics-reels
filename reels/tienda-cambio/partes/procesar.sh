#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas elegidas (partes/rec = tomas sin silencios en los bordes)
cd "$(dirname "$0")/.."
mkdir -p partes/tmp assets/voice
# cortar <toma> <salida> "<a:b:s> ..." [filtro] [desde]: saca los silencios internos [a,b] y deja s segundos; desde = recorte inicial
cortar() {
  local f=partes/rec/$1.wav out=assets/voice/$2.wav huecos="$3" filtro="${4:-anull}" desde="${5:-0}"
  local fc="" ins="" n=0 prev=$desde
  for h in $huecos; do IFS=: read a b s <<< "$h"
    fc+="[0]atrim=$prev:$a,asetpts=PTS-STARTPTS,afade=t=in:d=0.015,afade=t=out:st=$(printf "%.3f" $(echo "$a-$prev-0.02" | bc)):d=0.02[p$n];anullsrc=r=48000:cl=mono,atrim=0:$s[s$n];"
    ins+="[p$n][s$n]"; n=$((n+1)); prev=$b; done
  fc+="[0]atrim=$prev,asetpts=PTS-STARTPTS,afade=t=in:d=0.015[p$n];"; ins+="[p$n]"
  ffmpeg -loglevel error -y -i $f -filter_complex "${fc}${ins}concat=n=$((2*n+1)):v=0:a=1,$filtro" -ar 48000 -ac 1 $out
}
V="atempo=1.07"
cortar 01-graciela-c g1   ""                              "$V"            # Graciela "Pao, vengo a cambiar esto."
cortar 02-paola-b    pa1  ""                              "$V"            # Paola "¿Tenés el ticket?"
cortar 03-graciela-a g2   "0.62:0.86:0.16"                "$V"            # Graciela "¿Qué ticket? Es un regalo."
cortar 04-paola-b    pa2  ""                              "$V"            # Paola "¿Y cuánto salió?"
cortar 05-graciela-c g3   ""                              "atempo=1.04"   # Graciela "Es un regalo. No se pregunta."
cortar 06-mica-b     mi1  ""                              "anull"         # Mica "¿Y esta dónde la anoto?" (se reusa en Q3)
cortar 07-paola-a    pa3  ""                              "anull"         # Paola "Después."
cortar 08-walter-b   w1   ""                              "anull"         # Walter "Vengo a cambiar esto."
cortar 09-paola-b    pa4  "0.62:1.05:0.22"                "$V"            # Paola "Walter. Esto no es de acá."
cortar 10-walter-c   w2   ""                              "anull"         # Walter "¿Segura?"
cortar 11-paola-c    pa5  ""                              "anull"         # Paola, seca "Tiene el precio en reales." (el remate)
cortar 12-walter-c   w3   ""                              "anull"         # Walter "El Chuy me queda lejos." (el remate del remate)
cortar 13-graciela-c g4   ""                              "atempo=1.1"    # Graciela "¡Mirá! Tenía ticket. Y sin precio."
cortar 14-paola-b    pa6  ""                              "$V"            # Paola "¿El código, Graciela?"
cortar 15-graciela-c g5   "0.72:1.25:0.2 2.02:2.38:0.08"  "$V"            # Graciela "¿Ya está? ¿Y mi nuera se entera?"
cortar 16-paola-a    pa7  ""                              "atempo=1.04"   # Paola "Es un regalo. No se pregunta."
cortar 17-paola-f    pa8  ""                              "anull"         # Paola "Ya se anotó sola."
cortar 18-paola-a    pa9  ""                              "anull"         # Paola "¿El código, Walter?"
cortar 19-walter-a   w4   ""                              "anull"         # Walter "Me voy al Chuy."
cortar 20-paola-b    pa10 ""                              "anull"         # Paola a cámara "Comentá CAMBIO y te mando cómo funciona para tu tienda."
# narrador del cartel: la toma de tienda-paysandu ("Una tienda online más tarde.", Rasalgethi), tal cual
cp ../tienda-paysandu/assets/voice/narrador.wav assets/voice/narrador.wav
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
