#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
#   v <toma> <salida> <atempo> [a:b:s ...]: recorta cada silencio interno [a, b] (segundos de la toma) a s segundos
# Elegidas leyendo partes/rec/medidas.tsv (STT medido una sola vez; acá no se vuelve a llamar al STT).
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
v() {
  python3 partes/deglitch.py partes/rec/$1.wav partes/tmp/dg.wav > /dev/null   # (r1) interpola la muestra en cero de silenceremove
  local in=partes/tmp/dg.wav out=assets/voice/$2.wav at=$3; shift 3
  local fc="" n=0 prev=0 cat=""
  for c in "$@"; do
    IFS=: read a b s <<< "$c"
    fc+="[0]atrim=$prev:$a,asetpts=PTS-STARTPTS$([ $n -gt 0 ] && echo ",afade=t=in:st=0:d=0.01"),afade=t=out:st=$(printf "%.3f" $(echo "$a-$prev-0.025" | bc)):d=0.025[p$n];anullsrc=r=48000:cl=mono,atrim=0:$s[s$n];"
    cat+="[p$n][s$n]"; prev=$b; n=$((n+1))
  done
  fc+="[0]atrim=$prev,asetpts=PTS-STARTPTS$([ $n -gt 0 ] && echo ",afade=t=in:st=0:d=0.01")[pf];${cat}[pf]concat=n=$((2*n+1)):v=0:a=1,atempo=$at"
  ffmpeg -loglevel error -y -i $in -filter_complex "$fc" -ar 48000 -ac 1 $out
}
# Elegidas por partes/rec/medidas.tsv y partes/onda.py (26-12; STT una sola vez, sin oído humano)
v 01-walter-a   w1  1.0    # "Un entrecot." (P1 y Q1)
v 02-fabian-a   f2  1.0    # "No quedó."
v 03-graciela-a g3  1.0    # "¿Vacío?" (P1 y Q1)
v 04-fabian-a   f4  1.0    # "No quedó."
v 05-leandro-a  l5  1.0    # "¿Flan?"
v 06-fabian-b   f6  1.0    # "No quedó."
v 07-walter-a   w7  1.0    # "¿Qué te queda?" (P4 y Q5)
v 08-fabian-a   f8  1.0    # "Dos horas."
v 09-walter-a   w9  1.0    # "De comer."
v 10-fabian-a   f10 1.0 0.33:0.73:0.26   # "Ah. Un chorizo."
v 11-leandro-a  l11 1.0    # "¿Al pan?"
v 12-fabian-c   f12 0.96   # "No quedó."
v 13-raul-a     r13 1.18   # "Les recomiendo el entrecot." (P5 y Q3)
v 16-fabian-a   f16 1.0    # "¡Quedó!"
v 17-fabian-a   f17 1.0    # "¡Quedó!"
v 18-susana-a   s18 1.0    # "Acá no está."
v 19-raul-a     r19 1.14   # "Les recomiendo la tira."
v 20-fabian-a   f20 1.0 0.46:0.83:0.24   # "Flan. Quedan dos."
v 21-walter-a   w21 1.0 0.38:1.12:0.32   # "No. A vos."
v 22-fabian-a   f22 1.0    # "Ah. Media hora."
v 23-raul-a     r23 1.12 1.05:1.18:0.07   # "Comentá CARTA y te mando cómo funciona para tu parrilla."
v 15-narrador-a narrador 1.15
# el coro: la primera vez que lo dicen (Walter y Leandro repetían la frase), los tres alineados en el golpe de la "q"
for x in "14w-walter-a 0.80 cw" "14g-graciela-c 0.82 cg" "14l-leandro-b 0.73 cl"; do set -- $x
  ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "atrim=0:$2,afade=t=out:st=0$(echo "$2-0.06" | bc):d=0.06" -ar 48000 -ac 1 assets/voice/$3.wav; done
# colas mudas afuera y cada voz a la misma sonoridad (momentánea máxima -16; las cortas y las de golpes, por pico)
for f in assets/voice/*.wav; do
  ffmpeg -loglevel error -y -i $f -af "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/n.wav
  M=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af "aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | awk '{print $2}' | sort -g | tail -1)
  ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "volume=$(echo "-16 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 $f
  python3 partes/deglitch.py $f $f > /dev/null   # (r1) el silenceremove de acá arriba vuelve a dejar la muestra en cero
done
python3 partes/coro.py   # assets/voice/coro.wav: Graciela y Walter parejos, Leandro 2 dB abajo
rm assets/voice/c[wgl].wav
cp -n partes/tmp/pal-23-raul-a.json partes/tmp/pal-15-narrador-a.json partes/rec/ 2>/dev/null   # respaldo en git
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b-0.01) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/rec/pal-23-raul-a.json","assets/voice/palabras-r23.json",1.12,[[1.05,1.18,0.07]]);
esc("partes/rec/pal-15-narrador-a.json","assets/voice/palabras-nar.json",1.15);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
