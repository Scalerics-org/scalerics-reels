#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
#   v <toma> <salida> <atempo> [a:b:s ...]: recorta cada silencio interno [a, b] (segundos de la toma) a s segundos
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
v() {
  local in=partes/rec/$1.wav out=assets/voice/$2.wav at=$3; shift 3
  local fc="" n=0 prev=0 cat=""
  for c in "$@"; do
    IFS=: read a b s <<< "$c"
    fc+="[0]atrim=$prev:$a,asetpts=PTS-STARTPTS,afade=t=out:st=$(printf "%.3f" $(echo "$a-$prev-0.025" | bc)):d=0.025[p$n];anullsrc=r=48000:cl=mono,atrim=0:$s[s$n];"
    cat+="[p$n][s$n]"; prev=$b; n=$((n+1))
  done
  fc+="[0]atrim=$prev,asetpts=PTS-STARTPTS$([ $n -gt 0 ] && echo ",afade=t=in:st=0:d=0.02")[pf];${cat}[pf]concat=n=$((2*n+1)):v=0:a=1,atempo=$at"
  ffmpeg -loglevel error -y -i $in -filter_complex "$fc" -ar 48000 -ac 1 $out
}
v ${W1:-01-walter-c}    w1  1.1                        # Walter "¡Óscar! Me dijiste el lunes."
v ${O2:-02-oscar-f}     o2  1.12                       # Óscar "Y es lunes, Walter."
v ${G3:-03-graciela-b}  g3  1.0                        # Graciela "¡A mí también!"
v ${D4:-04-daniel-c}    d4  1.0                        # Daniel "¡Y a mí!"
v ${O5:-05-oscar-c}     o5  1.2                        # Óscar "Maxi, ¿a cuántos les dije el lunes?"
v ${M6:-06-maxi-b}      m6  1.0                        # Maxi "A todos."
v ${D7:-07-daniel-b}    d7  1.15 0.822:1.008:0.15      # Daniel "Óscar, me voy. Tengo que trabajar."
v ${O8:-08-oscar-b}     o8  1.15 0.395:0.754:0.22      # Óscar "¿Hoy? Uh, imposible. Estoy tapado." (se reusa en Q5)
v ${O9:-09-oscar-c}     o9  1.0                        # Óscar "Traelo el lunes." (EL remate: sin acelerar)
v ${M10:-10-maxi-f}     m10 1.0                        # Maxi "Van diez, jefe."
v ${O11:-11-oscar-c}    o11 1.15 0.742:1.019:0.2       # Óscar "Tranquilo. El lunes es largo."
v ${W12:-12-walter-c}   w12 1.15                       # Walter "¡Óscar! Tengo turno a las ocho."
v ${O13:-13-oscar-b}    o13 1.0                        # Óscar "Y son las ocho, Walter."
v ${M14:-14-maxi-c}     m14 1.0                        # Maxi "¿Y los otros siete?"
v ${O15:-15-oscar-c}    o15 1.0                        # Óscar "En su día."
v ${M16:-16-maxi-a}     m16 1.1  1.169:1.562:0.28      # Maxi "Lunes, seis. Viernes, seis."
v ${O17:-17-oscar-c}    o17 1.0                        # Óscar "El lunes ya no es largo."
v ${O18:-18-oscar-c}    o18 1.05 0.63:1.473:0.3       # Óscar "Traelo el lu… Te mando el link y elegís."
v ${D19:-19-daniel-b}   d19 1.08 1.012:1.478:0.22      # Daniel "Jueves diez y media. Ahí puedo."
v ${M20:-20-maxi-a}     m20 1.0                        # Maxi "Esta vez es verdad."
v ${O21:-21-oscar-a}    o21 1.1 0.411:0.745:0.15 1.212:1.587:0.18 # Óscar a cámara "Comentá LUNES y te mando cómo funciona para tu taller."
node ../../herramientas/tiempos.mjs assets/voice/o21.wav partes/21-oscar.txt assets/voice/palabras-o21.json 2>&1 | grep -i "oyó"
node ../../herramientas/tiempos.mjs assets/voice/narrador.wav partes/tmp/nar.txt assets/voice/palabras-nar.json 2>&1 | grep -i "oyó"
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
