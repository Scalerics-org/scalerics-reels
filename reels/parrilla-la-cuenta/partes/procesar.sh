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
v 01-leandro-b  l1  1.0                     # "¿Nos dividís la cuenta?" (P1 y Q1, el mismo audio)
v 02-fabian-b   f2  1.0                      # "¿En partes iguales?"
v 03-carolina-a c3  1.05                     # "Yo comí ensalada."
v 04-walter-b   w4  1.0                      # "Yo no tomé vino."
v 05-fabian-a   f5  1.18                     # "¿Quién pidió la provoleta?" (P2, Q3 y Q5, el mismo audio; la b: "progresa")
v 06-susana-c   s6  1.06                     # "Pérez dejó doscientos." (a: sin "Pérez"; b: "dijo")
v 07-fabian-a   f7  1.0                      # "¿Y qué comió?" (vuelve en r1)
v 08-susana-a   s8  1.0                      # "Entrecot."
v 09-graciela-a g9  1.06                     # "¿Falta mucho?" (P3 y Q4, el mismo audio)
v 10-fabian-a   f10 1.0                      # "Casi dos mil."
v 11-raul-b     r11 1.0                      # "¿Y la provoleta?"
v 12-susana-b   s12 1.1                     # "Pensamos que invitaba la casa."
v 13-raul-b     r13 1.0                      # "Ahora sí."
v 14-perez-b    p14 1.06 0.04:0.27:0.01 0.714:0.869:0.34                     # "Perdón… ¿sobró vuelto?"
v 15-narrador-a narrador 1.0                 # "Una cuenta que se divide sola más tarde."
v 16-fabian-b   f16 1.1                     # "Cada uno marca lo suyo."
v 17-walter-b   w17 1.1                     # "El vino… lo probé."
v 18-fabian-a   f18 1.0                      # "Pérez."
v 19-fabian-b   f19 1.08                     # "¿Y esos tenedores?"
v 20-fabian-a   f20 1.0 0.41:0.45:0.22                      # "Nada. Pasen."
v 21-graciela-a g21 1.0                      # "Una provoleta."
v 22-graciela-a g22 1.08 0.447:1.08:0.36     # "Yo. Recién."
v 23-fabian-a   f23 1.0                      # "Gracias."
v 24-raul-a     r24 1.24 0.556:0.82:0.1 1.466:1.634:0.08   # "Comentá CUENTA y te mando cómo funciona para tu parrilla."
# las palabras del cierre y del narrador: de los pal-*.json que dejó medir-tomas.sh (sin volver a llamar al STT), escaladas
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b-0.01) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/tmp/pal-24-raul-a.json","assets/voice/palabras-r24.json",1.24,[[0.556,0.82,0.1],[1.466,1.634,0.08]]);
esc("partes/tmp/pal-15-narrador-a.json","assets/voice/palabras-nar.json",1.0);
'
ffmpeg -loglevel error -y -i assets/voice/s12.wav -af "areverse,afade=t=in:d=0.08,areverse" partes/tmp/s12f.wav && mv partes/tmp/s12f.wav assets/voice/s12.wav   # el final no corta seco
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
