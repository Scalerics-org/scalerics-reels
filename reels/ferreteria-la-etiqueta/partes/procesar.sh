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
# Elegidas por partes/rec/medidas.tsv (31-12; STT una sola vez, sin oído humano), el tono (f0.py) y los silencios (golpes.py)
v 01-susana-a   s1  1.0                       # "Acá dice otro precio." (P1 y Q4: el MISMO audio)
v 02-gustavo-b  g2  1.0                       # "Vale lo que dice la etiqueta." (P1 y Q4: el MISMO audio)
v 03-susana-c   s3  1.0                       # "¿Cuál?"
v 04-gustavo-c  g4  1.0                       # "La de arriba."
v 05-susana-b   s5  1.0                       # "Ahora es esta."
v 06-rulo-d     r6  1.0                       # "Seguí, que llevo dos."
v 07-susana-a   s7  1.0 0.28:0.62:0.14        # "Uh. Subió."
v 08-gustavo-b  g8  1.05                      # "Nuevos pesos."
v 09-nahuel-c   n9  1.0                       # "¿Nuevos?"
v 10-gustavo-b  g10 1.0                       # "Viejos."
v 11-susana-a   s11 1.0                       # "Me llevo este."
v 12-rulo-b     r12 1.0                       # "A ver el taladro."
v 13-narrador-a narrador 1.2                  # el cartel
v 14-nahuel-a   n14 1.0                       # "¿Cambio las mil doscientas?"
v 15-gustavo-a  g15 1.0                       # "Treinta y ocho."
v 16-susana-a   s16 1.0                       # "Acá dice lo mismo."
v 17-susana-a   s17 1.0                       # "¿Y abajo?"
v 18-gustavo-a  g18 1.0                       # "Madera."
v 19-rulo-a     r19 1.0                       # "¿No baja más?"
v 20-gustavo-b  g20 1.0                       # "¿No tenés más chico?"
v 21-gustavo-a  g21 1.15 1.66:2.05:0.08       # "Comentá ETIQUETA y te mando cómo funciona."
# colas mudas afuera y cada voz a la misma sonoridad (momentánea máxima -16; las cortas y las de golpes, por pico)
for f in assets/voice/*.wav; do
  ffmpeg -loglevel error -y -i $f -af "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/n.wav
  M=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af "aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | awk '{print $2}' | sort -g | tail -1)
  ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "volume=$(echo "-16 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 $f
  python3 partes/entrada.py $f; python3 partes/desclic.py $f; python3 partes/deglitch.py $f $f > /dev/null   # (r1) el silenceremove de acá arriba vuelve a dejar la muestra en cero
done
# (r1) la "S" de "Subió" quedó baja en la toma: +9 dB solo en ese tramo
ffmpeg -loglevel error -y -i assets/voice/s7.wav -af "asetnsamples=n=48:p=0,volume='1+2.0*clip((t-0.42)/0.03,0,1)*clip((0.655-t)/0.02,0,1)':eval=frame" -ar 48000 -ac 1 partes/tmp/n.wav && mv partes/tmp/n.wav assets/voice/s7.wav
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b-0.01) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/tmp/pal-21-gustavo-a.json","assets/voice/palabras-g21.json",1.15,[[1.66,2.05,0.08]]);
esc("partes/tmp/pal-13-narrador-a.json","assets/voice/palabras-nar.json",1.2);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
