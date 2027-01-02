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
# Elegidas por partes/rec/medidas.tsv (02-01; STT una sola vez por toma, sin oído humano), el tono (f0.py) y los silencios (silencios.py)
v 01-fabian-c    f1  1.0                       # "¿Cuánto orégano lleva?" (P1 y Q1: el mismo audio)
v 02-raul-a      r2  1.0                       # "Lo que pida." (P1, P5 y Q1)
v 03-fabian-a    f3  1.0                       # "No pide nada."
v 04-fabian-a    f4  1.0                       # "¿Y el ajo?"
v 05-raul-b      r5  1.0                       # "Ahí te avisa."
v 06-fabian-a    f6  1.0                       # "¿Ajo?"
v 07-walter-b    w7  1.0                       # "Este no es."
v 08-fabian-b    f8  1.0                       # "¿Qué le falta?"
v 09-walter-a    w9  1.0                       # "Raúl."
v 10-fabian-c    f10 1.0                       # "¿No estabas libre?" (P4 y Q4)
v 11-raul-a      r11 1.0                       # "Estaba."
v 12-fabian-a    f12 1.12                      # "¿Y este cuánto te cuesta?" (P5 y Q3)
v 13-raul-b      r13 1.06                      # "El carnicero, Fabián."
v 14-narrador-b  narrador 1.06 1.34:1.48:0.06  # el cartel
v 15-fabian-b    f15 1.05                      # "Pide doce gramos."
v 16-raul-a      r16 1.0                       # "¿Viste que pedía?"
v 26-walter-a    w17 1.2  0.20:0.34:0.08 0.66:0.86:0.05   # (r1) "Este sí es."
v 18-walter-a    w18 1.0                       # "¡Vino Raúl!"
v 19-fabian-a    f19 1.0                       # "Está libre."
v 20-raul-a      r20 1.16                      # "Cuatrocientos diez."
v 21-raul-a      r21 1.0                       # "Pasaba."
v 22-raul-b      r22 1.0                       # "¿Qué te pide?"
v 23-fabian-a    f23 1.0                       # "Que te vayas."
v 24-raul-a      r24 1.0                       # "Tiene razón."
v 25-raul-b      r25 1.04 1.06:1.22:0.1         # "Comentá RECETA y te mando cómo funciona."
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
esc("partes/rec/pal-25-raul-b.json","assets/voice/palabras-r25.json",1.04,[[1.06,1.22,0.1]]);
esc("partes/rec/pal-14-narrador-b.json","assets/voice/palabras-nar.json",1.06,[[1.34,1.48,0.06]]);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
