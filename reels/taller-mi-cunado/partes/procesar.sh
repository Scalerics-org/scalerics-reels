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
# Elegidas por partes/rec/medidas.tsv (01-01; STT una sola vez, sin oído humano), el tono (f0.py) y los silencios (silencios.py)
# 01, 06, 07, 15 y 17 se eligieron juntas (misma curva: sube en "dice que" y cae al final); 03 con 18
v 01-walter-a    w1  1.0                       # "Mi cuñado dice que es la batería." (P1 y Q1: el mismo audio)
v 02-oscar-d     o2  1.14                      # "¿Es mecánico?" (P1 y Q6). r1: toma nueva la ese no se oye en ninguna de las cuatro: suena "¿E' mecánico?" (la e, 0,02-0,08 s), habla normal de acá
v 03-walter-a    w3  1.0                       # "Tiene auto."
v 04-oscar-a     o4  1.0                       # "¿La medimos?"
v 05-walter-d    w5  1.0                       # "Ya la miró él."
v 06-walter-a    w6  1.08                      # "Mi cuñado dice que es el alternador."
v 07-walter-b    w7  1.0                       # "Mi cuñado dice que es el burro."
v 08-maxi-a      m8  1.0 0.64:1.00:0.26        # "Jefe… ¿y esa luz?"
v 09-oscar-a     o9  1.0                       # "¿Y esto?"
v 10-walter-a    w10 1.0                       # "Me lo puso mi cuñado."
v 11-walter-a    w11 1.0                       # "Dice que no gasta nada."
v 12-narrador-a  narrador 1.1                  # el cartel
v 13-oscar-b     o13 1.0 0.62:1.24:0.24        # "Anotado. Ahora miramos."
v 14-maxi-c      m14 1.14 0.64:0.78:0.08 1.44:1.82:0.28   # "El auto, apagado. El parlante, no." (r1: texto nuevo)
v 15-walter-b    w15 1.0                       # "Mi cuñado dice que era el parlante."
v 16-oscar-b     o16 1.0 0.56:0.86:0.24        # "Sabe, tu cuñado."
v 17-cunado-a    c17 1.0                       # "Mi cuñado dice que es la batería." (el cuñado)
v 18-cunado-a    c18 1.0                       # "Tiene auto." (el cuñado)
v 19-oscar-a     o19 1.0                       # "Comentá CUÑADO y te mando cómo funciona."
# (r1) eses muy fuertes en estas cinco: se baja 7 dB la banda de 5 kHz para arriba solo donde la ese manda
for k in m8 w11 w15 o16 c17; do python3 partes/eses.py assets/voice/$k.wav; done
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
esc("partes/tmp/pal-19-oscar-a.json","assets/voice/palabras-o19.json",1.0);
esc("partes/tmp/pal-12-narrador-a.json","assets/voice/palabras-nar.json",1.1);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
