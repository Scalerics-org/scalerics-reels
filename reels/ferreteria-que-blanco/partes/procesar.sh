#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
#   v <toma> <salida> <atempo> [a:b:s ...]: recorta cada silencio interno [a, b] (segundos de la toma) a s segundos
# Elegidas leyendo partes/rec/medidas.tsv (STT medido una sola vez; acá no se vuelve a llamar al STT).
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
v() {
  local in=partes/rec/$1.wav out=assets/voice/$2.wav at=$3; shift 3
  local fc="" n=0 prev=0 cat=""
  for c in "$@"; do
    IFS=: read a b s <<< "$c"
    fc+="[0]atrim=$prev:$a,asetpts=PTS-STARTPTS$([ $n -gt 0 ] && echo ",afade=t=in:st=0:d=0.01"),afade=t=out:st=$(printf "%.3f" $(echo "$a-$prev-0.025" | bc)):d=0.025[p$n];anullsrc=r=48000:cl=mono,atrim=0:$s[s$n];"
    cat+="[p$n][s$n]"; prev=$b; n=$((n+1))
  done
  fc+="[0]atrim=$prev,asetpts=PTS-STARTPTS$([ $n -gt 0 ] && echo ",afade=t=in:st=0:d=0.01")[pf];${cat}[pf]concat=n=$((2*n+1)):v=0:a=1,atempo=$at"
  ffmpeg -loglevel error -y -i $in -filter_complex "$fc" -ar 48000 -ac 1 $out
}
# c <toma> <salida> <atempo> <desde> <hasta>: un tramo de la toma
c() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "atrim=$4:$5,asetpts=PTS-STARTPTS,afade=t=out:st=$(printf %.3f $(echo "$5-$4-0.03"|bc)):d=0.03,atempo=$3" -ar 48000 -ac 1 assets/voice/$2.wav; }
# Elegidas por STT (una vez cada toma), duración y curva de tono (partes/f0.py); sin oído humano
v 01-susana-c    s1  1.12     # "Gustavo, dame más del blanco." (P1 y Q2)
c 01-susana-c    s1c 1.12 0.69 1.96  # "[Gustavo,] dame más del blanco." (Q2, la misma toma)
v 02-gustavo-c   g2  1.05   # "¿Qué blanco?" (P1 y Q2; r1: la "b" se oye; antes, la d sonaba "manco")
v 03-susana-a    s3  1.08     # "El del living." (P1 y Q2)
v 04-gustavo-b   g4  1.12 1.16:1.38:0.1 # "¿Tiza, leche o novia?"
v 05-susana-c    s5  1.0      # "Blanco pared." (P1 y Q2)
v 06-susana-a    s6  1.0      # "Rosado."
v 07-gustavo-a   g7  1.0      # "Blanco." (dos veces)
v 08-susana-b    s8  1.0      # "Celeste."
c 09-graciela-c  c9  1.03 0.82 2.28  # "[Gustavo,] quiero la pared de Susana." (P3 y Q4)
v 10-susana-a    s10 1.0      # "¿Y ese?"
v 11-gustavo-b   g11 1.0      # "Pistacho."
v 12-graciela-a  c12 1.05     # "¿Qué blancos son?"
v 13-gustavo-a   g13 1.0      # "Blanco pared."
v 14-narrador-b  narrador 1.18 # "Un archivo de colores más tarde."
v 15-gustavo-b   g15 1.0      # "¿Para dónde es?"
v 16-susana-b    s16 1.0      # "Para el living."
c 17-gustavo-a   g17 1.0 0.0 1.0     # "Blanco tiza. [Cuatro litros, en setiembre.]"
v 18-susana-c    s18 1.18      # "¿Dónde era?"
v 19-gustavo-b   g19 1.0      # "Ahí."
v 20-susana-b    s20 1.0      # "¿Dónde?"
v 21-graciela-b  c21 1.0      # "¿Qué blanco es?"
v 22-gustavo-b   g22 1.0      # "El del living."
v 23-graciela-b  c23 1.15      # "¿Sirve para el dormitorio?"
v 24-gustavo-b   g24 1.0      # "Le cambio el nombre."
v 25-gustavo-b   g25 1.1     # "Comentá COLOR y te mando cómo funciona para tu ferretería."
node -e '
const fs=require("fs");
const esc=(src,dst,k)=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));fs.writeFileSync(dst,JSON.stringify((p.words||p).map(w=>({...w,start:w.start/k,end:w.end/k}))));};
esc("partes/tmp/pal-25-gustavo-b.json","assets/voice/palabras-g25.json",1.1);
esc("partes/tmp/pal-14-narrador-b.json","assets/voice/palabras-nar.json",1.18);
'
# todas a la misma momentánea máxima (-15 LUFS), sin la muestra suelta de silenceremove y con un fundido de entrada de 7 ms
for f in assets/voice/*.wav; do
  python3 partes/desclic.py $f > /dev/null; python3 partes/entrada.py $f
  M=$(ffmpeg -hide_banner -nostats -i $f -af "apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | grep -o "\-[0-9.]*" | sort -n | tail -1)
  ffmpeg -loglevel error -y -i $f -af "volume=$(echo "-15 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 assets/voice/x.tmp.wav && mv assets/voice/x.tmp.wav $f
done
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done

python3 partes/plosiva.py assets/voice/g11.wav   # (r2) la "P" de "Pistacho."
