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
v ${M1:-01-maxi-c}     m1  1.12 0.634:1.025:0.2           # Maxi (Puck) "Jefe, las pastillas de adelante: en el hierro." (P1 y Q1)
v ${O2:-02-oscar-b}    o2  1.06                           # Óscar (Charon) "No atiende."
v ${M3:-03-maxi-b}     m3  1.0                            # Maxi "Walter siempre dice que sí."
v ${W4:-04-walter-b}   w4  1.06                           # Walter (Umbriel) "¿Y quién te autorizó?" (recuerdo)
v ${O5:-05-oscar-c}    o5  1.06                           # Óscar "Esperamos."
v ${M6:-06-maxi-c}     m6  1.06                           # Maxi "Está Walter."
v ${W7:-07-walter-b}   w7  1.1  0.761:1.092:0.18          # Walter "¡Óscar! ¿Todavía arriba?"
v ${O8:-08-oscar-b}    o8  1.06                           # Óscar "Te llamé cinco veces."
v ${W9:-09-walter-a}   w9  1.06                           # Walter "¿Y por qué no las cambiaste?"
v ${W10:-10-walter-a}  w10 1.0                            # Walter "¡Si yo siempre digo que sí!" (remate)
v ${W11:-11-walter-c}  w11 1.1  0.592:0.760:0.14 1.468:2.223:0.28   # Walter "Uh, el taller. Después llamo."
v ${O13:-13-oscar-f}   o13 1.0                            # Óscar "Sacale foto y bajá el auto." (r1, toma nueva)
v ${M14:-14-maxi-a}    m14 1.0                            # Maxi "Pasá, Graciela."
v ${W15:-15-walter-a}  w15 1.0                            # Walter "Aprobado." (susurro)
v ${W16:-16-walter-b}  w16 1.1  0.889:1.434:0.24          # Walter "¿Y las pastillas? ¿Quién te autorizó?" (en chiste)
v ${O17:-17-oscar-a}   o17 1.06 0.485:1.000:0.32          # Óscar "Vos. A las diez y cuarenta y dos." (la micro pausa queda)
v ${W18:-18-walter-b}  w18 1.06 0.384:0.779:0.2           # Walter "¡Viste! Yo siempre digo que sí."
v ${O19:-19-oscar-c}   o19 1.0                            # Óscar "Y ahora queda con hora."
v ${O20:-20-oscar-b}   o20 1.1                            # Óscar a cámara "Comentá APROBADO y te mando…"
v ${NAR:-12-narrador-c} narrador 1.1                      # narrador (Rasalgethi) "Una aprobación con foto más tarde."
# las palabras de o20 y del narrador: de los pal-*.json que dejó medir-tomas.sh (sin volver a llamar al STT), escalados por el atempo
node -e '
const fs=require("fs");
const esc=(src,dst,k)=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const L=(p.words||p).map(w=>({...w,start:(w.start??w.a)/k,end:(w.end??w.b)/k}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/tmp/pal-"+(process.env.O20||"20-oscar-b")+".json","assets/voice/palabras-o20.json",1.1);
esc("partes/tmp/pal-"+(process.env.NAR||"12-narrador-c")+".json","assets/voice/palabras-nar.json",1.1);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
