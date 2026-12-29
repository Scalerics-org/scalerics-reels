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
# Elegidas por partes/rec/medidas.tsv (29-12; STT una sola vez, sin oído humano), la curva de tono (partes/f0.py) y la onda
v 01-walter-a    w1  1.0                       # "No me hables, que la pierdo."
v 02-gustavo-a   g2  1.0                       # "¿Qué cosa?"
v 03-walter-a    w3  1.0                       # "La medida."
v 04-susana-a    s4  1.12                      # "¡Walter! ¿Cómo andás?" (P2 y Q3: el mismo audio)
v 05-walter-b    w5  1.0                       # "¡Susana!"
v 06-walter-f    w6  1.0                       # "Era esto." (P2 y Q3: el mismo audio; la única que el STT oye entera junto con la e)
v 07-susana-b    s7  1.0                       # "Para mí era menos."
v 08-walter-b    w8  1.0                       # "Sobra esto."
v 09-walter-b    w9  1.0                       # "Falta esto."
v 10-gustavo-a   g10 1.10                      # "Alargar, no alargo."
v 11-gustavo-c   g11 1.14                      # "Levante la mano el que sigue."
ffmpeg -loglevel error -y -i partes/rec/12-narrador-b.wav -af "atrim=0:2.9,afade=t=out:st=2.74:d=0.16" partes/rec/12-narrador-b2.wav   # (r2) sin la cola muda de "tarde"
v 12-narrador-b2 narrador 1.14  2.06:2.24:0.03    # el cartel (r2: la toma b, menos acelerada)
v 13-walter-a    w13 1.10                       # "Ochenta y dos."
v 14-gustavo-b   g14 1.06                       # "Esta no se mueve."
v 15-walter-a    w15 1.10                       # "Hablame, nomás."
v 16-gustavo-a   g16 1.05                       # "¿Qué medida es?"
v 17-walter-b    w17 1.0                       # "Es un abrazo."
v 18-gustavo-a   g18 1.0                       # "¿De cuánto?"
v 19-gustavo-a   g19 1.12                      # "Comentá MEDIDA y te mando cómo funciona."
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
esc("partes/rec/pal-19-gustavo-a.json","assets/voice/palabras-g19.json",1.12);
esc("partes/rec/pal-12-narrador-b.json","assets/voice/palabras-nar.json",1.14,[[2.06,2.24,0.03]]);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
