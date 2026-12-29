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
# Elegidas por partes/rec/medidas.tsv (29-12; STT una sola vez, sin oído humano), la curva de tono (partes/f0.py) y la onda
# 02 se parte por el silencio: o2c = solo "Pronto." (Q3: el mismo audio)
ffmpeg -loglevel error -y -i partes/rec/02-oscar-b.wav -af "atrim=0:0.68,afade=t=out:st=0.62:d=0.06" -ar 48000 -ac 1 partes/rec/02-oscar-bs.wav
# (r1) la "Ya" entraba muy baja: +7 dB hasta el hueco de 0,15 s
ffmpeg -loglevel error -y -i partes/rec/01-walter-b.wav -af "volume='if(lt(t,0.145),2.24,1)':eval=frame" -ar 48000 -ac 1 partes/rec/01-walter-bs.wav
v 01-walter-bs  w1  1.0                       # "¿Ya está el mío?" (P1 y Q3: el mismo audio)
v 02-oscar-b    o2  1.0   0.62:1.17:0.30      # "Pronto. Es el del fondo." (P1 y P5: el mismo audio)
v 02-oscar-bs   o2c 1.0                       # "Pronto." (Q3)
v 03-maxi-b     m3  1.04                      # "Jefe, ¿cuál es la del gris?"
v 04-oscar-b    o4  1.0                       # "La que abra."
v 05-walter-a   w5  1.0   0.60:1.08:0.26      # "Van tres. Ninguno es mío."
v 06-walter-c   w6  1.0                       # "¿Y este de quién es?" (P4 y Q1: el mismo audio)
v 07-oscar-b    o7  1.0                       # "Mío."
v 08-graciela-b g8  1.04  0.64:0.90:0.14      # "Óscar, ¿ya está el mío?"
v 09-narrador-a narrador 1.08 1.62:1.88:0.10  # el cartel
v 10-oscar-b    o10 1.0                       # "Ya lo corro."
v 11-walter-a   w11 1.0                       # "¿Dónde lo dejo?"
v 12-oscar-b    o12 1.0                       # "Donde dice."
v 13-walter-b   w13 1.0                       # "¿Cuál muevo?"
v 14-oscar-a    o14 1.0                       # "El tuyo."
v 15-oscar-b    o15 1.0                       # "¿Ya está el mío?"
v 16-maxi-a     m16 1.0   0.50:0.80:0.28      # "Pronto. Es el del fondo."
v 17-maxi-b     m17 1.0                       # "Siempre te vas último, jefe."
v 18-oscar-a    o18 1.0                       # "Comentá FONDO y te mando cómo funciona."
# colas mudas afuera y cada voz a la misma sonoridad (momentánea máxima -16; las cortas y las de golpes, por pico)
for f in assets/voice/*.wav; do
  ffmpeg -loglevel error -y -i $f -af "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/n.wav
  M=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af "aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | awk '{print $2}' | sort -g | tail -1)
  ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "volume=$(echo "-16 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 $f
  python3 partes/entrada.py $f; python3 partes/desclic.py $f; python3 partes/deglitch.py $f $f > /dev/null   # (r1) el silenceremove de acá arriba vuelve a dejar la muestra en cero
done
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b-0.01) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/rec/pal-18-oscar-a.json","assets/voice/palabras-o18.json",1.0);
esc("partes/rec/pal-09-narrador-a.json","assets/voice/palabras-nar.json",1.08,[[1.62,1.88,0.10]]);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
