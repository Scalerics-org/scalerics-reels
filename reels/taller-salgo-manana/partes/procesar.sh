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
# Elegidas por partes/rec/medidas.tsv (31-12; STT una sola vez, sin oído humano), el tono (f0.py) y los silencios
# la 16 son dos tomas: "Ya está." de la d y "La mirada es gratis." de la a (en ninguna se oían bien las dos frases)
ffmpeg -loglevel error -y -i partes/rec/16-oscar-d.wav -i partes/rec/16-oscar-a.wav -filter_complex "[0]atrim=0:0.52,asetpts=PTS-STARTPTS,afade=t=out:st=0.49:d=0.03,volume=4.5dB[a];anullsrc=r=48000:cl=mono,atrim=0:0.40[s];[1]atrim=start=1.0,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.02[b];[a][s][b]concat=n=3:v=0:a=1" -ar 48000 -ac 1 partes/rec/16-oscar-x.wav
v 01-walter-b    w1  1.03 1.385:1.693:0.16     # "Mañana salgo para Rocha. ¿Le pegás una mirada?" (P1 y Q4: el mismo audio)
v 02-oscar-a     o2  1.0                       # "¿Una mirada?"
v 03-maxi-a      m3  1.0                       # "Jefe, ¿y la de auxilio?"
v 04-walter-b    w4  1.0                       # "Abajo de todo."
v 05-maxi-b      m5  1.05                      # "La de auxilio, perfecta."
v 06-maxi-a      m6  1.0                       # "La correa, no." (P4 y Q2: el mismo audio)
v 07-oscar-a     o7  1.03 0.857:1.299:0.2      # "Así no salís. Llega el lunes."
v 08-walter-b    w8  1.0                       # "Sí, llegamos bárbaro."
v 09-graciela-c  g9  1.0                       # "Se está bien acá." (P5b y Q4: el mismo audio)
v 10-narrador-b  narrador 1.1                  # el cartel
v 11-walter-a    w11 1.0                       # "¿Viajamos en enero?"
v 12-graciela-a  g12 1.0                       # "Yo ya estoy pronta."
v 13-oscar-a     o13 1.0                       # "¿Y la de auxilio?"
v 14-maxi-b      m14 1.0                       # "Abajo de nada."
v 15-oscar-b     o15 1.05                      # "Llega mañana."
v 16-oscar-x     o16 1.0                       # "Ya está. La mirada es gratis."
v 17-oscar-b     o17 1.0                       # "Comentá VIAJE y te mando cómo funciona."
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
esc("partes/tmp/pal-17-oscar-b.json","assets/voice/palabras-o17.json",1.0);
esc("partes/tmp/pal-10-narrador-b.json","assets/voice/palabras-nar.json",1.1);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
