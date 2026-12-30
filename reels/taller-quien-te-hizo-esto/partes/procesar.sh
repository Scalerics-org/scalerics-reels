#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
#   v <toma> <salida> <atempo> [a:b:s ...]: recorta cada silencio interno [a, b] (segundos de la toma) a s segundos
cd "$(dirname "$0")/.."
rm -f assets/voice/*.wav; mkdir -p assets/voice partes/tmp
v() {
  python3 partes/deglitch.py partes/rec/$1.wav partes/tmp/dg.wav > /dev/null   # (r1) interpola la muestra en cero de silenceremove
  local in=partes/tmp/dg.wav out=assets/voice/$2.wav at=$3; shift 3
  local fc="" n=0 prev=0 cat=""
  for c in "$@"; do
    IFS=: read a b s <<< "$c"
    fc+="[0]atrim=$prev:$a,asetpts=PTS-STARTPTS$([ $n -gt 0 ] && echo ",afade=t=in:st=0:d=0.01"),afade=t=out:st=$(printf "%.3f" $(echo "$a-$prev-0.025" | bc)):d=0.025[p$n];anullsrc=r=48000:cl=mono,atrim=0:$(python3 -c "print(max(0.002,$s))")[s$n];"
    cat+="[p$n][s$n]"; prev=$b; n=$((n+1))
  done
  fc+="[0]atrim=$prev,asetpts=PTS-STARTPTS$([ $n -gt 0 ] && echo ",afade=t=in:st=0:d=0.01")[pf];${cat}[pf]concat=n=$((2*n+1)):v=0:a=1,atempo=$at"
  ffmpeg -loglevel error -y -i $in -filter_complex "$fc" -ar 48000 -ac 1 $out
}
# Elegidas por partes/rec/medidas.tsv (30-12; STT una sola vez, sin oído humano), el tono (f0.py) y los silencios
v 01-oscar-b    o1  1.0                       # "Qué desastre. ¿Quién te hizo esto?"
v 02-walter-a   w2  1.0                       # "Vos." (P1 y Q5: el mismo audio)
v 03-oscar-b    o3  1.0                       # "Aguantó, ¿eh?"
v 04-walter-a   w4  1.0                       # "Desde marzo."
v 05-oscar-b    o5  1.0  0.841:1.251:0.26     # "Es provisorio. El lunes venís y lo hacemos bien." (P2, P5 y Q1: el mismo audio)
v 06-walter-a   w6  1.0                       # "El lunes estoy." (P2, P5 y Q1)
v 07-maxi-a     m7  1.0                       # "¿Y eso dónde está anotado?" (P3 y Q1)
v 08-oscar-b    o8  1.0                       # "Acá." (P3 y Q1)
v 09-graciela-a g9  1.04 0.655:0.91:0.12      # "Óscar, se me soltó el moñito."
v 10-narrador-a narrador 1.1                  # el cartel
v 11-walter-a   w11 1.0  0.42:1.017:0.26      # "Uh. El moñito."
v 12-graciela-a g12 1.07                      # "Óscar, me escribió el paragolpes."
v 13-oscar-a    o13 1.0                       # "Qué prolijo. ¿Quién te hizo esto?"
v 14-oscar-b    o14 1.0                       # "Se nota."
v 15-walter-b   w15 1.0                       # "¿Y el moñito?"
v 16-oscar-b    o16 1.04                      # "Comentá PENDIENTES y te mando cómo funciona."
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
esc("partes/rec/pal-16-oscar-b.json","assets/voice/palabras-o16.json",1.04);
esc("partes/rec/pal-10-narrador-a.json","assets/voice/palabras-nar.json",1.1);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
