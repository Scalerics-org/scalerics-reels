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
# Elegidas por partes/rec/medidas.tsv (28-12; STT una sola vez, sin oído humano), la curva de tono (partes/f0.py) y la onda
# 14: la toma f dice "…venga, Maxi": se corta antes de "Maxi" (1,37). 01 y 04 se parten por el silencio: w1c = "La pieza la traje yo.", w4c = "Cerrada se devuelve."
ffmpeg -loglevel error -y -i partes/rec/14-oscar-f.wav -af "atrim=0:1.375,afade=t=out:st=1.325:d=0.05" -ar 48000 -ac 1 partes/rec/14-oscar-fs.wav
ffmpeg -loglevel error -y -i partes/rec/01-walter-a.wav -af "atrim=0:1.45,afade=t=out:st=1.41:d=0.04" -ar 48000 -ac 1 partes/rec/01-walter-as.wav
ffmpeg -loglevel error -y -i partes/rec/04-walter-a.wav -af "atrim=1.13,asetpts=PTS-STARTPTS,afade=t=in:d=0.01" -ar 48000 -ac 1 partes/rec/04-walter-as.wav
v 01-walter-a   w1  1.09  1.41:1.70:0.20      # "La pieza la traje yo. La mitad, en internet." (P1)
v 01-walter-as  w1c 1.09                      # "La pieza la traje yo." (Q4: el mismo audio)
v 02-oscar-b    o2  1.0                       # "¿Y le sirve?" (P1 y Q4)
v 03-walter-b   w3  1.0                       # "Dice que sí."
v 04-walter-a   w4  1.06  0.89:1.15:0.21      # "No la abras. Cerrada se devuelve." (P1)
v 04-walter-as  w4c 1.06                      # "Cerrada se devuelve." (Q3: el mismo audio)
v 05-maxi-b     m5  1.06                      # "Jefe… le sobra un agujero." (P2 y Q2)
v 06-oscar-f    o6  1.10  0.18:0.325:0.05 0.575:0.705:0.03   # "¿Esto de qué auto es?" (P3 y Q6) (r1: 06-f, "qué" con la vocal clara)
v 07-walter-a   w7  1.0   0.72:1.08:0.20      # "Del mío. Acá dice."
v 08-walter-d   w8  1.0                       # "Del anterior." (P3, Q3 y Q6) (r1: 08-d, cae de verdad)
v 09-walter-b   w9  1.0                       # "Pido otra. Llega el jueves."
v 10-oscar-b    o10 1.0                       # "¿Y el auto?"
v 11-walter-a   w11 1.04                      # "Dejalo arriba. A mí no me molesta."
v 12-narrador-a narrador 1.0                  # el cartel
v 13-walter-b   w13 1.0                       # "¿Le sirve?"
v 14-oscar-fs   o14 1.0                       # "Avisale antes de que venga."
v 15-walter-b   w15 1.0                       # "Me lo dijiste vos."
v 16-walter-a   w16 1.0                       # "No abre."
v 17-oscar-e    o17 1.06  0.96:1.135:0.10      # "Comentá PIEZA y te mando cómo funciona." (r1: toma nueva, más corta)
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
esc("partes/rec/pal-17-oscar-e.json","assets/voice/palabras-o17.json",1.06,[[0.96,1.135,0.10]]);
esc("partes/rec/pal-12-narrador-a.json","assets/voice/palabras-nar.json",1.0);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
