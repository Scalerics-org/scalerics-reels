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
# Elegidas por partes/rec/medidas.tsv (01-01; STT una sola vez, sin oído humano), el tono (f0.py) y los silencios
v 01-ruben-b    r1  1.0                       # "¿Y mis cajones?" (P1 y P2)
v 02-hector-a   h2  1.0                       # "¿Qué cajones?"
v 03-hector-a   h3  1.1                       # "Vení, sentate."
v 04-graciela-b g4  1.06 0.955:1.261:0.22      # "Ni uno, Rubén. Ojo con la mesa."
v 05-walter-a   w5  1.0 0.721:1.001:0.17      # "¿Viste la barra? Es reciclada."
v 06-ruben-b    r6  1.1 0.040:0.245:0.0      # "Ya la conocía."
v 07-nico-a     n7  1.1 0.482:0.672:0.07 1.865:2.589:0.28   # "Jefe, conseguí cajones. Usados."
v 08-ruben-b    r8  1.0                       # "¿A cuánto?"
v 09-nico-b     n9  1.0                       # "¡Y ya vienen con tu nombre!"
v 10-narrador-b narrador 1.14                 # el cartel
v 11-ruso-d     u11 1.16 0.360:0.460:0.03     # "Tenés doce cajones." (r1: toma nueva; el STT oyó "tenés 12 cajones")
v 12-hector-b   h12 1.0                       # "Yo cuento once."
v 13-ruso-a     u13 1.0                       # "Parate, Héctor."
v 14-walter-a   w14 1.0 0.800:1.266:0.30      # "¿Veinte? ¿Dónde?"
v 15-walter-a   w15 1.0                       # "¿Te llevás la barra?"
v 16-ruso-a     u16 1.0                       # "Es retornable."
v 17-hector-b   h17 1.0 0.507:0.783:0.14      # "Rubén, ¿y mi cajón?"
v 18-ruben-c    r18 1.0 0.040:0.190:0.0       # "¿Qué cajón?" (r1: toma nueva; el STT oyó "qué cajón")
v 19-ruben-b    r19 1.16 0.660:0.960:0.09      # "Vení, sentate."
v 20-ruben-a    r20 1.1                      # "Comentá CAJONES y te mando cómo funciona."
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
esc("partes/rec/pal-20-ruben-a.json","assets/voice/palabras-r20.json",1.1);
esc("partes/rec/pal-10-narrador-b.json","assets/voice/palabras-nar.json",1.14);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
