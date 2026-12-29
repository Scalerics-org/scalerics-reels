#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
#   v <toma> <salida> <atempo> [a:b:s ...]: recorta cada silencio interno [a, b] (segundos de la toma) a s segundos
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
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
# Elegidas por partes/rec/medidas.tsv (29-12; STT una sola vez, sin oído humano), el tono (f0.py) y los silencios
v 01-dario-b    d1  1.0                       # "¿Cuál va primero, jefe?" (P1 y Q2)
v 02-ruben-a    r2  1.0                       # "El urgente."
v 03-dario-b    d3  1.0                       # "¿Cuál de los once?"
v 04-nico-b     n4  1.0 0.485:1.327:0.30      # "Este. Es urgente urgente."
v 05-ruben-b    r5  1.18                      # "¿Y los otros?"
v 06-nico-b     n6  1.0                       # "Urgentes normales."
v 07-ruben-b    r7  1.06                      # "¿Y cuál no es urgente?"
v 25-dario-b    d8  1.06 0.899:1.401:0.30       # "Ese de allá. Dijo: cuando puedas." (r1: toma nueva entera; el STT oyó "ese día ya dijo cuando puedas")
v 09-hector-b   h9  1.0                       # "Rubén, ¿pudiste?" (P4 y Q3)
v 10-hector-a   h10 1.08                      # "Tranquilo. Pudo otro."
v 11-nico-b     n11 1.0                       # "¿Le pongo urgente?"
v 12-narrador-b narrador 1.28                 # el cartel
v 13-graciela-a g13 1.0                       # "¿Y el botón de urgente?"
v 14-hector-a   h14 1.14                      # "¿Y cuando puedas?"
v 15-graciela-b g15 1.06 0.069:0.196:0.0      # "Para el viernes."
v 16-ruben-d    r16 1.0                       # "El de hoy."
v 17-ruben-a    r17 1.0                       # "Date vuelta."
v 18-hector-a   h18 1.0                       # "Pudiste."
v 19-nico-b     n19 1.0                       # "Jefe, es urgente."
v 20-ruben-d    r20 1.04                      # "¿Para qué día?"
v 21-nico-e     n21 1.08 0.581:0.877:0.10      # "Para ayer." (r1: más pausada)
v 22-ruben-b    r22 1.0 0.484:0.704:0.10      # "Ayer está completo."
v 23-ruben-b    r23 1.08 1.198:1.386:0.08     # "Comentá URGENTE y te mando cómo funciona."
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
esc("partes/rec/pal-23-ruben-b.json","assets/voice/palabras-r23.json",1.08,[[1.198,1.386,0.08]]);
esc("partes/rec/pal-12-narrador-b.json","assets/voice/palabras-nar.json",1.28);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
