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
v 01-ruben-c    r1  1.0                       # "¿Y la carga?" (P1 y Q3: el mismo audio)
v 02-ruso-d     u2  1.0                       # "Ahí." (P1 y Q3)
v 03-ruben-a    r3  1.0                       # "¿Sola?"
v 04-nico-a     n4  1.0                       # "Se la prometí a Graciela."
v 05-ruben-b    r5  1.0                       # "A Graciela no se le dice que no."
v 06-ruso-a     u6  1.0                       # "Perdón."
v 07-graciela-d g7  1.0                       # "¿Viene adelante?" (P3 y Q4)
v 08-ruso-a     u8  1.0                       # "Atrás se mareaba."
v 09-graciela-b g9  1.04  2.255:2.31:0.03     # "Rubén, ¡qué servicio! Mañana te pido otra."
v 10-nico-b     n10 1.04  0.85:1.05:0.05      # "A Graciela no se le dice que no." (P4 y Q1b)
v 11-narrador-a narrador 1.07                 # el cartel
v 12-graciela-a g12 1.0   0.98:1.22:0.06      # "Una de aceitunas."
v 13-ruben-d    r13 1.0                       # "Se le dice cuánto falta."
v 14-graciela-a g14 1.05  0.99:1.34:0.07      # "¡La harina! Me olvidaba."
v 15-ruso-a     u15 1.0                       # "Atrás no hay lugar."
v 16-nico-b     n16 1.0                       # "Ruso, ¿me llevás?"
v 17-ruso-a     u17 1.0                       # "Te faltan diez mil."
v 18-ruben-a    r18 1.03  0.95:1.09:0.06      # "Comentá MÍNIMO y te mando cómo funciona."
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
esc("partes/rec/pal-18-ruben-a.json","assets/voice/palabras-r18.json",1.03,[[0.95,1.09,0.06]]);
esc("partes/rec/pal-11-narrador-a.json","assets/voice/palabras-nar.json",1.07);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
