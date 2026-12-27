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
# Elegidas por partes/rec/medidas.tsv (27-12; STT una sola vez, sin oído humano) y la onda (partes/golpes.py)
# "Justos." sin la primera "s" (hueco mudo 0,36-0,46): se le pone la "s" final de la misma toma. "vos," sin ", Óscar" y "¿y la bomba" sin "Jefe," (recortes 2 y 3 del plan)
ffmpeg -loglevel error -y -i partes/rec/15-oscar-b.wav -filter_complex "[0]asplit[a][b];[b]atrim=0.69:0.79,asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st=0.07:d=0.03,volume=-3dB,adelay=355|355[s];[a][s]amix=inputs=2:normalize=0:duration=first" -ar 48000 -ac 1 partes/rec/15-oscar-bs.wav
ffmpeg -loglevel error -y -i partes/rec/06-walter-b.wav -af "atrim=0:0.99,afade=t=out:st=0.96:d=0.03,apad=pad_dur=0.06" -ar 48000 -ac 1 partes/rec/06-walter-bs.wav
ffmpeg -loglevel error -y -i partes/rec/07-maxi-a.wav -af "atrim=0.65,asetpts=PTS-STARTPTS,afade=t=in:d=0.02" -ar 48000 -ac 1 partes/rec/07-maxi-as.wav
v 01-walter-a   w1  1.09                      # "¿Cuánto me sale la correa?" (P1 y Q1)
v 02-oscar-b    o2  1.07                      # "Y… más o menos…" (P1 y Q5)
v 03-walter-b   w3  1.05                      # "¿Está escrito ahí?" (P1 y Q1)
v 04-oscar-a    o4  1.0                      # "Doce mil."
v 05-maxi-c     m5  1.18 0.43:0.95:0.06 1.50:2.10:0.07   # "Yo leo quince."
v 06-walter-bs  w6  1.0                      # "Leés mejor vos."
v 07-maxi-as    m7  1.0      # "¿y la bomba de agua?" (P2 y Q3)
v 08-oscar-a    o8  1.0                      # "Esa no la vi."
v 09-oscar-b    o9  1.17                     # "Son dieciocho mil trescientos." (P3 y Q4)
v 10-walter-b   w10 1.05                      # "¿No eran doce?"
v 11-oscar-b    o11 1.10                      # "Te dije más o menos."
v 12-walter-c   w12 1.09 0.42:1.14:0.24      # "Sí. Yo entendí menos."
v 13-oscar-a    o13 1.06                      # "Cien pesos."
v 14-maxi-a     m14 1.0                      # "¿Más o menos?"
v 15-oscar-bs   o15 1.05                      # "Justos." (P4 y Q4)
v 16-narrador-a narrador 1.0                 # el cartel
v 17-walter-b   w17 1.0                      # "Eso entendí."
v 18-oscar-b    o18 1.16 0.92:1.08:0.05                     # "Y… dieciocho mil trescientos."
v 19-oscar-a    o19 1.0  0.35:1.08:0.26      # "No. Acá."
v 20-oscar-b    o20 1.05                      # "Esa sí la vi."
v 21-walter-b   w21 1.0                      # "¿Más o menos?"
v 22-maxi-d     m22 1.06  0.48:0.78:0.14      # "Jefe, ¿y mi aumento?"
v 23-maxi-a     m23 1.0                      # "Yo no leo nada."
v 24-oscar-a    o24 1.22 1.19:1.41:0.10      # "Comentá PRECIO y te mando cómo funciona para tu taller."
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
esc("partes/rec/pal-24-oscar-a.json","assets/voice/palabras-o24.json",1.22,[[1.19,1.41,0.10]]);
esc("partes/rec/pal-16-narrador-a.json","assets/voice/palabras-nar.json",1.0);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
