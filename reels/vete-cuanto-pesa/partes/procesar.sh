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
# Elegidas por partes/rec/medidas.tsv (29-12; STT una sola vez, sin oído humano), la curva de tono (partes/f0.py) y la onda (golpes.py)
v 01-ines-b     i1  1.14                      # "¿Y vos cuánto pesás?" (P1, P4, Q1 y Q4: el mismo audio)
v 02-gerardo-b  g2  1.0                       # "Ochenta." (P1 y Q1)
v 03-ines-b     i3  1.0   0.62:1.19:0.26      # "¿Quince? ¿Coco?"
v 04-gerardo-a  g4  1.0                       # "Es el pelo."
v 05-gerardo-a  g5  1.0                       # "Ochenta y nueve." (P1 y Q1)
v 06-ines-b     i6  1.05                      # "Bajaste nueve kilos, Coco."
v 07-gerardo-a  g7  1.0                       # "La pipeta de Coco." (P2 y Q2)
v 08-bruno-a    b8  1.0                       # "¿Cuánto pesaba?"
v 09-gerardo-c  g9  1.0   0.44:1.33:0.40 1.73:2.60:0.12   # "¿Yo? Ah… Quince."
v 10-bruno-a    b10 1.0                       # "Setenta."
v 11-narrador-a narrador 1.08                 # el cartel
v 12-ines-c     i12 1.0                       # "No te cree."
v 13-gerardo-a  g13 1.06                      # "¿Lo mío también queda?"
v 14-ines-b     i14 1.0                       # "Solo Coco."
v 15-bruno-c    b15 1.0   0.78:1.34:0.26      # "Seis kilos. Esta."
v 16-walter-a   w16 1.0   0.50:0.71:0.10      # "Solo, no sube."
v 17-walter-a   w17 1.0                       # "Ochenta."
v 18-gerardo-a  g18 1.0                       # "Sumale nueve."
v 19-ines-b     i19 1.08                      # "Comentá BALANZA y te mando cómo funciona."
# colas mudas afuera y cada voz a la misma sonoridad (momentánea máxima -16; las cortas y las de golpes, por pico)
for f in assets/voice/*.wav; do
  ffmpeg -loglevel error -y -i $f -af "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/n.wav
  M=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af "aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | awk '{print $2}' | sort -g | tail -1)
  ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "volume=$(echo "-16 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 $f
  python3 partes/entrada.py $f; python3 partes/desclic.py $f; python3 partes/deglitch.py $f $f > /dev/null   # (r1) el silenceremove de acá arriba vuelve a dejar la muestra en cero
done
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
