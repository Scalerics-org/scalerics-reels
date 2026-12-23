#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
#   v <toma> <salida> <atempo> [a:b:s ...]: recorta cada silencio interno [a, b] (segundos de la toma) a s segundos
# Elegidas leyendo partes/rec/medidas.tsv (STT medido una sola vez; acá no se vuelve a llamar al STT).
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
v() {
  local in=partes/rec/$1.wav out=assets/voice/$2.wav at=$3; shift 3
  local fc="" n=0 prev=0 cat=""
  for c in "$@"; do
    IFS=: read a b s <<< "$c"
    fc+="[0]atrim=$prev:$a,asetpts=PTS-STARTPTS$([ $n -gt 0 ] && echo ",afade=t=in:st=0:d=0.01"),afade=t=out:st=$(printf "%.3f" $(echo "$a-$prev-0.025" | bc)):d=0.025[p$n];anullsrc=r=48000:cl=mono,atrim=0:$s[s$n];"
    cat+="[p$n][s$n]"; prev=$b; n=$((n+1))
  done
  fc+="[0]atrim=$prev,asetpts=PTS-STARTPTS$([ $n -gt 0 ] && echo ",afade=t=in:st=0:d=0.01")[pf];${cat}[pf]concat=n=$((2*n+1)):v=0:a=1,atempo=$at"
  ffmpeg -loglevel error -y -i $in -filter_complex "$fc" -ar 48000 -ac 1 $out
}
# Elegidas leyendo partes/rec/medidas.tsv (23-12; STT medido una sola vez, sin oído humano)
v 01-oscar-a    o1  1.0                      # "¿Quién tiene la de diez?" (P1 y Q2, el mismo audio)
v 02-maxi-a     m2  1.0                      # "Ayer estaba."
v 03-oscar-a    o3  1.0                      # "Ayer la compré."
v 04-maxi-b     m4  1.0                      # "Hay de ocho, de nueve y de once."
v 05-oscar-a    o5  1.0                      # "Andá a comprar otra."
v 06-maxi-a     m6  1.12                     # "En la ferretería preguntan si las coleccionamos." (la b: "preguntaron")
v 07-walter-a   w7  1.06 0.48:0.69:0.16      # "Óscar, me hace un ruidito."
v 08-oscar-a    o8  1.0                      # "¿Desde cuándo?"
v 09-walter-b   w9  1.0                      # "Desde que vengo acá." (la a: "dice que")
v 10-maxi-b     m10 1.0  0.61:1.42:0.36      # "Jefe… la de diez."
v 11-oscar-a    o11 1.0                      # "¿Cuál?"
v 12-walter-c   w12 1.0                      # "¿No venían con el auto?" (la única que dice "no")
v 13-narrador-b narrador 1.06                 # "Un código en cada llave más tarde."
v 14-maxi-a     m14 1.05 0.75:1.21:0.18      # "Yo, jefe. En el de Walter."
v 15-oscar-b    o15 1.0                      # "Cuando termines, pasámela."
v 16-maxi-b     m16 1.12                     # "¡Pará, Walter! Falta la de diez."
v 17-walter-a   w17 1.05                      # "¿Esa tampoco venía con el auto?"
v 18-oscar-a    o18 1.0                      # "Esa es mía, Walter." (STT "mi agua": "mía, Wal-")
v 19-walter-b   w19 1.0  0.47:1.2:0.42       # "Óscar… no hace ruido."
v 20-walter-d   w20 1.0                      # "¿Será grave?"
v 21-oscar-b    o21 1.0                      # "Andá, Walter."
v 22-oscar-a    o22 1.14                     # "Comentá DIEZ y te mando cómo funciona para tu taller."
# las palabras de o22 y del narrador: de los pal-*.json que dejó medir-tomas.sh (sin volver a llamar al STT), escaladas
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/tmp/pal-"+"22-oscar-a"+".json","assets/voice/palabras-o22.json",1.14);
esc("partes/tmp/pal-"+"13-narrador-b"+".json","assets/voice/palabras-nar.json",1.06);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
