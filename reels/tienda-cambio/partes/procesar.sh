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
# (r1) -3 dB antes de atempo (sin muestras recortadas) y, al final, cada voz normalizada por SONORIDAD (momentánea máxima
# a -15 LUFS, no por pico): Paola queda al nivel de Graciela, Mica y Walter. extra = dB de más para esa línea.
V="volume=-3dB,atempo=1.07"; N="volume=-3dB"
norm() { local f=assets/voice/$1.wav extra=${2:-0}
  local m=$(ffmpeg -hide_banner -nostats -i $f -af "apad=pad_dur=0.6,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | sed 's/M: *//' | sort -n | tail -1)
  local g=$(echo "-15 - ($m) + $extra" | bc -l)
  ffmpeg -loglevel error -y -i $f -af "volume=${g}dB,alimiter=limit=0.95:attack=2:release=40:level=false" -ar 48000 -ac 1 partes/tmp/n.wav && mv partes/tmp/n.wav $f; }
cortar 01-graciela-b g1   ""                              "volume=-3dB,atempo=1.03"            # Graciela "Pao, vengo a cambiar esto." (r1: la toma b, con la "P" de "Pao")
cortar 02-paola-b    pa1  ""                              "$V"            # Paola "¿Tenés el ticket?"
cortar 03-graciela-a g2   ""                              "$V" 0.87       # Graciela "Es un regalo." (r1: sin "¿Qué ticket?"; la cola de la misma toma)
cortar 04-paola-b    pa2  ""                              "$V"            # Paola "¿Y cuánto salió?"
cortar 05-graciela-c g3   ""                              "volume=-3dB,atempo=1.07"   # Graciela "Es un regalo. No se pregunta."
cortar 06-mica-b     mi1  ""                              "$N"            # Mica "¿Y esta dónde la anoto?" (se reusa en Q3)
cortar 07-paola-a    pa3  ""                              "$N"            # Paola "Después."
cortar 09-paola-b    pa4  "0.62:1.05:0.22"                "$V"            # Paola "Walter. Esto no es de acá."
cortar 10-walter-c   w2   ""                              "$N"            # Walter "¿Segura?"
cortar 11-paola-c    pa5  ""                              "$N"            # Paola, seca "Tiene el precio en reales." (el remate)
cortar 12-walter-a   w3   ""                              "$N"            # Walter "El Chuy me queda lejos." (r2: la toma a, "Chuy" más claro sin contexto)
cortar 13-graciela-a g4   "0.88:1.08:0.12 2.08:2.66:0.18" "$V"            # Graciela "¡Mirá! Tenía ticket. Y sin precio." (r1: la toma a, "ticket" bien acentuado)
cortar 14-paola-b    pa6  ""                              "$V"            # Paola "¿El código, Graciela?"
# (r3) g5 = "¿Ya está?" de la toma 21-graciela-b (la única que el STT es-US oye "ya está") + 0,22 s + "¿Y mi nuera se entera?"
# de 15-graciela-c (desde 1,25 s, con su hueco recortado); cada mitad normalizada por separado, sin el refuerzo de +5,5 dB
cortar 21-graciela-b g5ya ""                              "$V"
cortar 15-graciela-c g5cola "2.02:2.38:0.08"              "$V" 1.25
cortar 16-paola-a    pa7  ""                              "volume=-3dB,atempo=1.04"   # Paola "Es un regalo. No se pregunta."
cortar 17-paola-f    pa8  ""                              "$N"            # Paola "Ya se anotó sola."
cortar 18-paola-a    pa9  ""                              "$N"            # Paola "¿El código, Walter?"
cortar 19-walter-a   w4   ""                              "$N"            # Walter "Me voy al Chuy."
cortar 20-paola-b    pa10 ""                              "$N"            # Paola a cámara "Comentá CAMBIO y te mando cómo funciona para tu tienda."
rm -f assets/voice/w1.wav
for v in g1 pa1 g2 pa2 g3 mi1 pa4 w2 pa5 w3 g4 pa6 g5ya g5cola pa7 pa8 pa9 w4 pa10; do norm $v; done
ffmpeg -loglevel error -y -i assets/voice/g5ya.wav -i assets/voice/g5cola.wav -filter_complex "[0]apad=pad_dur=0.22[a];[a][1]concat=n=2:v=0:a=1" -ar 48000 -ac 1 assets/voice/g5.wav && rm -f assets/voice/g5ya.wav assets/voice/g5cola.wav
norm pa3 2     # "Después." va fuera de cuadro: 2 dB más
# narrador del cartel: la toma de tienda-paysandu ("Una tienda online más tarde.", Rasalgethi), tal cual
cp ../tienda-paysandu/assets/voice/narrador.wav assets/voice/narrador.wav
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
