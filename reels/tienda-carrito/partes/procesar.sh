#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas elegidas (partes/rec = tomas sin silencios en los bordes)
cd "$(dirname "$0")/.."
mkdir -p partes/tmp assets/voice
CEL="highpass=f=260,lowpass=f=4200,acompressor=threshold=-24dB:ratio=2.5:attack=4:release=80:makeup=1.5"   # audio de chat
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
cortar 01-mica-b     mi1 ""                                      "atempo=1.05"        # Mica "Pao, ¿y estos quiénes son?" (se reusa en Q3)
cortar 02-paola-b    pa2 "0.57:0.84:0.2"                          "atempo=1.06"        # Paola "Ni idea. Llenaron el carrito y se fueron."
cortar 03-graciela-c g1  "3.16:3.73:0.22"                         "atempo=1.1"         # Graciela "La freidora para Susana, las copas para Marta… ¿y el envío cuánto sale?"
cortar 03-graciela-c g1c ""                                       "atempo=1.1" 3.66    # Q1: la cola "¿Y el envío cuánto sale?" (mismo audio)
cortar 04-graciela-c g2  ""                                       "anull"              # Graciela "¡Hola, mi amor!" (se reusa en Q1)
cortar 05-graciela-c g3  ""                                       "$CEL,atempo=1.06"   # Graciela (audio de chat) "Pao, ¿cuánto salía el envío de la freidora? Es para Navidad."
cortar 06-paola-a    pa3 ""                                       "anull"              # Paola, seca "¿Para la del año que viene?"
cortar 07-mica-c     mi2 ""                                       "anull"              # Mica "¿Y estos veintidós?"
cortar 08-paola-b    pa4 ""                                       "anull"              # Paola "Esos vuelven para Carnaval."
cortar 09-graciela-a g4  "0.71:0.96:0.14"                         "atempo=1.04"        # Graciela "¡Justo! Eso iba a preguntar."
cortar 10-paola-a    pa5 "0.77:1.10:0.2 1.78:2.18:0.2 2.88:3.17:0.22" "atempo=1.04"    # Paola "Graciela, Lucía, Rodrigo… Y pagaron."
cortar 11-graciela-b g5  ""                                       "atempo=1.04"        # Graciela "¡Pao, llegó! Y es para Navidad."
cortar 12-paola-c    pa6 ""                                       "anull"              # Paola "De esta."
cortar 13-mica-c     mi3 ""                                       "anull"              # Mica "¿Y los de Carnaval?"
cortar 14-paola-c    pa7 ""                                       "anull"              # Paola "Volvieron hoy."
cortar 15-paola-b    pa8 ""                                       "atempo=1.13"        # Paola a cámara "Comentá CARRITO y te mando cómo funciona para tu tienda."
# narrador del cartel: la toma de contable-papeles ("Una automatización más tarde.", Rasalgethi), tal cual
cp ../contable-papeles/assets/voice/narrador.wav assets/voice/narrador.wav
printf "%s\n" "Comentá CARRITO y te mando cómo funciona para tu tienda." > partes/tmp/pa8.txt
node ../../herramientas/tiempos.mjs assets/voice/pa8.wav partes/tmp/pa8.txt assets/voice/palabras-pa8.json 2>&1 | grep -i "oyó" | sed "s/^/pa8 /"
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
