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
v 01-susana-a    s1  1.0                       # "¿Tenés el cosito del coso?" (P1 y Q1, el mismo audio)
v 02-nahuel-d    n2  1.0                       # "¿Qué coso?" (la única en que el STT oye "qué")
v 03-susana-a    s3  1.0                       # "El del cosito."
v 04-nahuel-b    n4  1.0                       # "Le pregunto a Gustavo."
v 05-gustavo-a   g5  1.0                       # "¿Joa?"
v 06-nahuel-b    n6  1.28                       # "Jefe, Susana quiere el cosito del coso."
v 07-gustavo-a   g7  1.0                       # "¡El jlotajó!"
v 08-nahuel-d    n8  1.0                       # "¿El qué?"
v 09-dentista-a  d9  1.0                       # "El flotador."
v 10-nahuel-d    n10 1.0                       # "¡Ah! ¡El flotador!"
v 11-susana-b    s11 1.0                       # "Es para la cisterna, m'hijo."
v 12-susana-a    s12 1.0                       # "Ahí hago pie."
v 13-gustavo-b   g13 1.05                      # "Ejtaba ahí."
v 14-narrador-b  narrador 1.12 1.722:1.993:0.1  # "Un buscador de cositos más tarde."
v 15-nahuel-b    n15 1.0                       # "¿Cuál de estos cositos?"
v 16-susana-a    s16 1.12 0.6:0.807:0.03      # "¡Ese coso!"
v 17-nahuel-b    n17 1.0                       # "Gaveta ciento quince."
v 18-susana-b    s18 1.0                       # "Y ese otro, para mi nieto."
v 19-dentista-a  d19 1.08 0.787:1.33:0.25      # "Qué raro. Hoy no lo llaman."
v 20-dentista-b  d20 1.12 0.486:0.636:0.04 1.0:1.432:0.2   # "Ya que está… ¿tiene el cosito de esta canilla?"
v 21-dentista-b  d21 1.1 1.36:1.459:0.02                      # "¿Y me hace precio?"
v 22-gustavo-b   g22 1.05 1.51:1.861:0.12      # "Ñaj ñoj ñajñaj."
v 23-dentista-b  d23 1.06                      # "Justo eso no se le entendió."
v 24-gustavo-a   g24 1.14 0.579:0.792:0.08 1.292:1.553:0.06 2.109:2.223:0.05   # "Comentá COSITO y te mando cómo funciona para tu ferretería."
# las palabras del cierre y del narrador: de los pal-*.json que dejó medir-tomas.sh (sin volver a llamar al STT)
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/tmp/pal-24-gustavo-a.json","assets/voice/palabras-g24.json",1.14,[[0.579,0.792,0.08],[1.292,1.553,0.06],[2.109,2.223,0.05]]);
esc("partes/tmp/pal-14-narrador-b.json","assets/voice/palabras-nar.json",1.12,[[1.722,1.993,0.1]]);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
