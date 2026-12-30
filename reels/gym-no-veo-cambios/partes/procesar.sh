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
    fc+="[0]atrim=$prev:$a,asetpts=PTS-STARTPTS$([ $n -gt 0 ] && echo ",afade=t=in:st=0:d=0.01"),afade=t=out:st=$(printf "%.3f" $(echo "$a-$prev-0.025" | bc)):d=0.025[p$n];anullsrc=r=48000:cl=mono,atrim=0:$(python3 -c "print(max(0.002,$s))")[s$n];"
    cat+="[p$n][s$n]"; prev=$b; n=$((n+1))
  done
  fc+="[0]atrim=$prev,asetpts=PTS-STARTPTS$([ $n -gt 0 ] && echo ",afade=t=in:st=0:d=0.01")[pf];${cat}[pf]concat=n=$((2*n+1)):v=0:a=1,atempo=$at"
  ffmpeg -loglevel error -y -i $in -filter_complex "$fc" -ar 48000 -ac 1 $out
}
# Elegidas por partes/rec/medidas.tsv (30-12; STT una sola vez, sin oído humano), el tono (f0.py) y los silencios (golpes.py)
# n1: la misma toma con las dos frases invertidas (r1): "No veo cambios. Mauro, vengo hace cuatro meses." · n1c: "No veo cambios." sola (Q4, el MISMO audio)
ffmpeg -loglevel error -y -i partes/rec/01-nacho-b.wav -filter_complex "[0]atrim=2.27,asetpts=PTS-STARTPTS,afade=t=in:d=0.01,atempo=1.10[b];[b]asplit[b1][b2];[0]atrim=0:2.06,asetpts=PTS-STARTPTS,afade=t=out:st=2.03:d=0.03,atempo=1.10[a];anullsrc=r=48000:cl=mono,atrim=0:0.10[s];[b1][s][a]concat=n=3:v=0:a=1[o]" -map "[o]" -ar 48000 -ac 1 assets/voice/n1.wav -map "[b2]" -ar 48000 -ac 1 assets/voice/n1c.wav
v 02-mauro-a  m2  1.06                             # "¿Cuántas veces viniste?"
v 03-nacho-b  n3  1.0                              # "Cuatro meses."
v 04-mauro-a  m4  1.0                              # "¿Veces?"
v 05-nacho-b  n5  1.11                             # "¿No las anotás vos?"
v 06-mauro-d  m6  1.05                             # "¿No las anotás vos?" (toma nueva, elegida junto con la 05: misma curva y duración)
v 07-mauro-a  m7  1.08                             # "¿Y con cuánto empezaste?" (P3 y Q4: el MISMO audio)
v 08-nacho-a  n8  1.08                             # "¿Con cuánto empecé?"
v 09-mauro-d  m9  1.0                              # "Con menos."
v 10-nacho-b  n10 1.06                             # "¿No hay una más liviana?"
v 11-nacho-b  n11 1.09                             # "Capaz que no es para mí."
v 12-mauro-b  m12 1.06                             # "¿Vos levantás esto?"
v nar-orig    narrador 1.0                         # "Un historial más tarde." (taller-garantia, ya procesada)
v 13-nacho-a  n13 1.12 0.77:1.23:0.20              # "¿Veinte? ¿Eso se anota?"
v 14-mauro-b  m14 1.04 0.50:0.92:0.18              # "Eso, sobre todo."
v 15-nacho-a  n15 1.0                              # "Con veinte."
v 16-mauro-d  m16 1.0                              # "¿Y esa?" (toma nueva)
v 17-nacho-a  n17 1.0                              # "…Cuarenta."
v 18-nacho-b  n18 1.13                             # "¿Y vos cuántas veces viniste?"
v 19-mauro-a  m19 1.0                              # "Todos los días."
v 20-nacho-b  n20 1.0                              # "¿A entrenar?"
v 21-mauro-b  m21 1.10                             # "¿Levantar la persiana cuenta?"
v 22-mauro-b  m22 1.08                             # "Comentá PROGRESO y te mando cómo funciona."
# colas mudas afuera y cada voz a la misma sonoridad (momentánea máxima -16; las cortas y las de golpes, por pico)
for f in assets/voice/*.wav; do
  ffmpeg -loglevel error -y -i $f -af "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/n.wav
  M=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af "aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | awk '{print $2}' | sort -g | tail -1)
  ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "volume=$(echo "-16 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 $f
  D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); ffmpeg -loglevel error -y -i $f -af "afade=t=out:st=$(printf %.3f $(echo "$D-0.035" | bc)):d=0.035" -ar 48000 -ac 1 partes/tmp/fo.wav && mv partes/tmp/fo.wav $f   # (r1) ninguna termina de golpe
  python3 partes/entrada.py $f; python3 partes/desclic.py $f; python3 partes/deglitch.py $f $f > /dev/null   # (r1) el silenceremove de acá arriba vuelve a dejar la muestra en cero
done
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
