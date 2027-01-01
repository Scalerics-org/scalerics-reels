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
v 01-walter-a    w1  1.0                       # "¿Cuánto falta?" (P1 y Q1)
v 02-fabian-a    f2  1.0                       # "Diez minutos." (P1 y P2)
v 03-graciela-a  g3  1.0                       # "¿Cuánto falta?"
v 04-walter-b    w4  1.0                       # "¿Los mismos diez?"
v 05-fabian-a    f5  1.0                       # "Estos son nuevos."
v 06-fabian-c    f6  1.08 0.505:0.857:0.1      # "Raúl, ¿cuánto les digo?"
v 07-raul-a      r7  1.06                       # "Diez minutos."
v 08-sabri-a     sa8 1.0                       # "¿Pizza para Walter?"
v 09-walter-a    w9  1.0                       # "¡Acá!" (P6 y Q4)
v 10-fabian-a    f10 1.0                       # "¡Mesa para dos!" (P7 y Q4)
v 11-fabian-b    f11 1.0                       # "¿Cuánto demoró la pizza?"
v 12-walter-b    w12 1.0                       # "Diez minutos." (remate)
v 13-narrador-a  narrador 1.16                 # el cartel
v 14-fabian-b    f14 1.0                       # "Anotate acá."
v 15-walter-d    w15 1.0                       # "¿Tres minutos?"
v 16-fabian-a    f16 1.0                       # "Tres mesas."
v 17-raul-b      r17 1.0                       # "Se fueron todos."
v 18-fabian-a    f18 1.08                       # "Están todos."
v 19-walter-b    w19 1.1                      # "¡Somos nosotros!"
v 20-raul-a      r20 1.1 0.784:1.056:0.1      # "Walter, ¿cuánto falta?"
v 21-walter-a    w21 1.0                       # "Diez minutos." (sobremesa; la música de la 02)
v 22-raul-a      r22 1.0                       # "¿Los mismos diez?" (la de la 04)
# (r1) las dos tomas nuevas (e, f) el STT las oyó "huevos": sigue la d, con las eses de "Estos son" fundidas y a 1,12
ffmpeg -loglevel error -y -i partes/rec/23-walter-d.wav -filter_complex "[0]atrim=0:0.2,afade=t=out:st=0.18:d=0.02[a];anullsrc=r=48000:cl=mono,atrim=0:0.055[z];[0]atrim=0.305:0.592,asetpts=PTS-STARTPTS[b];[0]atrim=0.728,asetpts=PTS-STARTPTS[c];[b][c]acrossfade=d=0.025:c1=tri:c2=tri[bc];[a][z][bc]concat=n=3:v=0:a=1,atempo=1.12" -ar 48000 -ac 1 assets/voice/w23.wav   # "Estos son nuevos." (remate final)
v 24-raul-b      r24 1.04 1.038:1.329:0.12     # "Comentá ESPERA y te mando cómo funciona."
# colas mudas afuera y cada voz a la misma sonoridad (momentánea máxima -16; las cortas y las de golpes, por pico)
for f in assets/voice/*.wav; do
  ffmpeg -loglevel error -y -i $f -af "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/n.wav
  M=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af "aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | awk '{print $2}' | sort -g | tail -1)
  ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "volume=$(echo "-16 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 $f
  python3 partes/entrada.py $f; python3 partes/desclic.py $f; python3 partes/deglitch.py $f $f > /dev/null   # (r1) el silenceremove de acá arriba vuelve a dejar la muestra en cero
done
ffmpeg -loglevel error -y -ss 0.115 -i assets/voice/w19.wav -af afade=t=in:d=0.008 partes/tmp/w19.wav && mv partes/tmp/w19.wav assets/voice/w19.wav   # (r1) el principio mudo
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b-0.01) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/rec/pal-24-raul-b.json","assets/voice/palabras-r24.json",1.04,[[1.038,1.329,0.12]]);
esc("partes/rec/pal-13-narrador-a.json","assets/voice/palabras-nar.json",1.16,[]);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
