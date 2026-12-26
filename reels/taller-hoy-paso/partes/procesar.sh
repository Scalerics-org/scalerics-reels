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
# Elegidas por partes/rec/medidas.tsv (26-12; STT una sola vez, sin oído humano) y la onda (partes/golpes.py)
# (r1) una "s" suave (de 08-d, "meses") en el hueco mudo de "Ó(s)car" de g4 y g14; y "Es prolijo." de la toma a (la b viene truncada)
ese() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -i partes/rec/08-graciela-d.wav -filter_complex "[1]atrim=0.775:$4,asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st=$5:d=0.03,volume=-6dB,adelay=$3|$3[s];[0][s]amix=inputs=2:normalize=0:duration=first" -ar 48000 -ac 1 partes/rec/$2.wav; }
ese 04-graciela-d 04-graciela-ds 178 0.885 0.08 ; ese 14-graciela-a 14-graciela-as 118 0.89 0.085
ffmpeg -loglevel error -y -i partes/rec/09-walter-b.wav -i partes/rec/09-walter-a.wav -filter_complex "[0]atrim=0:1.08,asetpts=PTS-STARTPTS,afade=t=out:st=1.05:d=0.03[a];anullsrc=r=48000:cl=mono,atrim=0:0.2[z];[1]atrim=1.2,asetpts=PTS-STARTPTS,afade=t=in:d=0.01,volume=${W9DB:-2}dB[b];[a][z][b]concat=n=3:v=0:a=1" -ar 48000 -ac 1 partes/rec/09-walter-ba.wav
v 01-oscar-b    o1  1.0  0.53:0.95:0.24      # "¡Walter! ¡Tu auto está pronto!"
v 02-walter-a   w2  1.0                      # "¡Hoy paso!" (P1, P2, P3 y Q1: el mismo audio)
v 03-maxi-a     m3  1.0                      # "Y pasó." (P1 y Q3)
v 04-graciela-ds g4 1.05 0.63:0.95:0.14      # "Óscar, ¿me lo mirás?"
v 05-oscar-a    o5  1.0                      # "Cuando pase Walter."
v 06-graciela-c g6  1.0                      # "Walter, ¿y el auto?"
v 07-walter-a   w7  1.0                      # "En el taller. Hace dos meses."
v 08-graciela-c g8  1.0                      # "¿¡Dos meses, Óscar!?"
v 09-walter-ba  w9  1.0                      # "No lo apures. Es prolijo." (P5 y Q5)
v 11-maxi-a     m11 1.0                      # "¿Y si no viene?"
v 12-oscar-d    o12 1.08 0.37:0.81:0.06      # "Le escribe."
v 13-walter-a   w13 1.0                      # "Cinco y media, ¿no?"
v 14-graciela-as g14 1.05 0.50:1.20:0.18      # "Óscar, ¿y el mío?"
#v 15-oscar-a    o15 1.0                      # "Mañana está, Graciela."
v 16-graciela-b g16 1.0                      # "¡Mañana paso!"
v 17-oscar-a    o17 0.92                      # "¿A qué hora?" (los dos a la vez)
v 18-maxi-b     m18 0.92
v 19-oscar-a    o19 1.14 1.17:1.44:0.10      # "Comentá RETIRO y te mando cómo funciona para tu taller."
v 10-narrador-a narrador 1.0                 # el cartel
# colas mudas afuera y cada voz a la misma sonoridad (momentánea máxima -16; las cortas y las de golpes, por pico)
for f in assets/voice/*.wav; do
  ffmpeg -loglevel error -y -i $f -af "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/n.wav
  M=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af "aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | awk '{print $2}' | sort -g | tail -1)
  ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "volume=$(echo "-16 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 $f
  python3 partes/deglitch.py $f $f > /dev/null   # (r1) el silenceremove de acá arriba vuelve a dejar la muestra en cero
done
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b-0.01) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/rec/pal-19-oscar-a.json","assets/voice/palabras-o19.json",1.14,[[1.17,1.44,0.10]]);
esc("partes/rec/pal-10-narrador-a.json","assets/voice/palabras-nar.json",1.0);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
