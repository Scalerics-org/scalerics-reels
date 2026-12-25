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
# Elegidas por partes/rec/medidas.tsv (25-12; STT una sola vez, sin oído humano) y contando los golpes con partes/golpes.py
v 01-walter-b  w1  1.0  0.98:1.33:0.17 1.62:1.97:0.12 2.22:2.62:0.17   # "Óscar, hace tac, tac, tac." (P1 y Q3)
v 02-oscar-b   o2  1.0                      # "¿Toc, toc?"
v 03-walter-b  w3  1.0  0.36:1.10:0.24 1.40:2.01:0.11 2.30:2.93:0.10   # "No. Tac, tac, tac."
v 04-walter-b  w4  1.0  0.25:0.59:0.17 0.84:1.18:0.15   # "Tac, tac, tac." (fuera de cuadro)
v 05-oscar-a   o5  1.0                      # "¡Ahí!"
v 06-walter-a  w6  1.0  0.38:0.95:0.5       # "No. Ese fui yo."
v 07-oscar-a   o7  1.0                      # "Traelo cuando lo haga."
v 08-walter-b  w8  1.0                      # "¡Ahí está!" (P3 y Q1)
v 09-walter-d  w9  1.0  0.50:0.99:0.16      # "¡Óscar! ¡Escuchá!"
v 10-walter-d  w10 1.08                     # "Con vos se porta bien." (P4 y Q3)
v 12-graciela-b g12 1.05 0.80:1.24:0.22     # "Vos manejá. Yo grabo."
v 13-walter-a  w13 1.0                      # "¡Ese no fui yo!"
v 14-oscar-b   o14 1.0  0.40:1.07:0.45      # "No. Fue el termo."
v 15-maxi-b    m15 1.0                      # "¿Otro termo, jefe?"
v 16-oscar-b   o16 1.1  0.71:0.86:0.05 1.95:2.38:0.26   # "Suena a homocinética. Al elevador."
v 17-walter-c  w17 1.0                      # "¿Qué te debo?"
v 18-oscar-b   o18 1.0                      # "Un mate."
v 19-oscar-b   o19 1.21 1.18:1.50:0.14      # "Comentá RUIDO y te mando cómo funciona para tu taller."
v 11-narrador-b narrador 1.0                # el cartel
# (r1) "Óscar" de otra toma, pegado a lo que ya andaba: 21-b en w1 (el STT la oyó bien; +6 dB, mismo tiempo) y 20-a en w9 (la "s" aspirada se
# oye más; la "r" que quedaba al final de "escuchá" sale con un fundido)
ffmpeg -loglevel error -y -i partes/rec/21-oscarserio-b.wav -i assets/voice/w1.wav -filter_complex "[0]atrim=0:0.5,asetpts=PTS-STARTPTS,volume=6dB,afade=t=out:st=0.46:d=0.04[a];[1]atrim=0.5,asetpts=PTS-STARTPTS,afade=t=in:d=0.01[b];[a][b]concat=n=2:v=0:a=1" -ar 48000 -ac 1 partes/tmp/w1n.wav && mv partes/tmp/w1n.wav assets/voice/w1.wav
ffmpeg -loglevel error -y -i partes/rec/20-oscargrito-a.wav -i assets/voice/w9.wav -filter_complex "[0]atrim=0:0.64,asetpts=PTS-STARTPTS,afade=t=out:st=0.6:d=0.04[a];[1]atrim=0.54:1.215,asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st=0.645:d=0.03[b];[a][b]concat=n=2:v=0:a=1" -ar 48000 -ac 1 partes/tmp/w9n.wav && mv partes/tmp/w9n.wav assets/voice/w9.wav
# colas mudas afuera y cada voz a la misma sonoridad (momentánea máxima -16; las cortas y las de golpes, por pico)
for f in assets/voice/*.wav; do
  ffmpeg -loglevel error -y -i $f -af "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/n.wav
  M=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af "aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | awk '{print $2}' | sort -g | tail -1)
  ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "volume=$(echo "-16 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 $f
  python3 partes/deglitch.py $f $f > /dev/null   # (r1) el silenceremove de acá arriba vuelve a dejar la muestra en cero
done
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b-0.01) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/tmp/pal-19-oscar-b.json","assets/voice/palabras-o19.json",1.21,[[1.18,1.5,0.14]]);
esc("partes/tmp/pal-11-narrador-b.json","assets/voice/palabras-nar.json",1.0);
'
cp partes/tmp/pal-19-oscar-b.json partes/tmp/pal-11-narrador-b.json partes/rec/ 2>/dev/null   # respaldo en git
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
