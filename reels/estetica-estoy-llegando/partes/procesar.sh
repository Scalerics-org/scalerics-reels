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
  fc+="[0]atrim=$prev,asetpts=PTS-STARTPTS$([ $n -gt 0 ] && echo ",afade=t=in:st=0:d=0.01")[pf];${cat}[pf]concat=n=$((2*n+1)):v=0:a=1,atempo=$at${PI:+,rubberband=pitch=$PI:pitchq=quality:transients=smooth}"
  ffmpeg -loglevel error -y -i $in -filter_complex "$fc" -ar 48000 -ac 1 $out
}
# Elegidas por partes/rec/medidas.tsv y partes/f0.py (31-12; STT una sola vez, sin oído humano). PI = tono (rubberband): María Noel y María
# del Carmen un poco más graves, para que no se confundan con Carolina
MN=0.95 MC=0.92
v 01-carolina-a c1 1.0                        # "Lore, estoy llegando."
v 02-lorena-b l2 1.0                          # "Dale, te espero."
v 03-carolina-b c3 1.0                        # "Estoy en la esquina." (P2 y Q5)
v 04-lorena-a l4 1.0                          # "¿Qué esquina?" (P2 y Q5)
v 05-carolina-b c5 1.0                        # "La de casa."
v 06-carolina-b c6 1.12                        # "¿Viste? Estaba llegando." (P3 y Q3)
v 07-carolina-b c7 1.08 1.146:1.493:0.14       # "Qué lleno, Lore. ¿Venís atrasada?"
PI=$MN v 08-marianoel-b n8 1.0                # "Estoy llegando."
v 09-mario-b m9 1.0                           # "Estoy llegando."
PI=$MC v 10-mariacarmen-b k10 1.0             # "Estoy en la esquina."
v 12-carolina-a c12 1.0                       # "¿Cómo sabe?"
v 13-carolina-b c13 1.0 0.744:1.374:0.34      # "Llego tarde. Pero llego."
v 14-lorena-a l14 1.12                        # "Tenemos veinticinco minutos."
v 15-lorena-b l15 1.14                        # "Quince y veinticinco. En punto."
v 16-carolina-a c16 1.0                       # "¿Y la gente?"
v 17-lorena-b l17 1.0                         # "Llegando."
PI=$MN v 18-marianoel-b n18 1.0               # "Ni me senté."
v 19-carolina-b c19 1.0                       # "La tuya."
v 20-lorena-a l20 1.0                         # "Estoy llegando."
v 21-lorena-a l21 1.0                         # "Comentá LLEGANDO y te mando cómo funciona."
v 11-narrador-b narrador 1.0                  # "Un aviso a tiempo más tarde."
# colas mudas afuera y cada voz a la misma sonoridad (momentánea máxima -16; las cortas y las de golpes, por pico)
for f in $(ls assets/voice/*.wav); do
  ffmpeg -loglevel error -y -i $f -af "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/n.wav
  M=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af "aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | awk '{print $2}' | sort -g | tail -1)
  ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "afade=t=in:d=0.008,volume=$(echo "-16 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 $f
  python3 partes/deglitch.py $f $f > /dev/null   # (r1) el silenceremove de acá arriba vuelve a dejar la muestra en cero
done
python3 partes/muestra.py assets/voice/*.wav
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b-0.01) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/tmp/pal-21-lorena-a.json","assets/voice/palabras-l21.json",1);
'
cp partes/tmp/pal-21-lorena-a.json partes/rec/ 2>/dev/null
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
