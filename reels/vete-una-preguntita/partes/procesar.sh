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
# Elegidas por partes/rec/medidas.tsv (31-12; STT una sola vez, sin oído humano), la curva de tono (partes/f0.py) y la onda (golpes.py)
v 01-gerardo-a  g1  1.06                      # "Doctora, una preguntita." (P1 y Q1: el mismo audio)
v 02-ines-b     i2  1.0                       # "¿Una?" (P1 y Q3)
v 03-gerardo-d  g3  1.0                       # "Por ahora."
v 04-walter-a   w4  1.0                       # "Doctora, una preguntita." (P2 y P4)
v 05-ines-b     i5  1.0                       # "Grandecita."
v 06-walter-b   w6  1.05                      # "Come bien."
v 07-ines-b     i7  1.05  0.74:1.76:0.34      # "Walter. Es una vaca."
v 08-walter-b   w8  1.0                       # "Es de mi cuñado."
v 09-graciela-b gr9 0.96                      # "Yo tenía turno."
v 10-narrador-b narrador 1.10                 # el cartel
v 11-bruno-f    b11 1.27  0.76:1.43:0.13 1.86:2.43:0.0                      # "Para eso, hay turno." (toma nueva r1)
v 12-graciela-a gr12 1.0                      # "¿Ya?"
v 13-gerardo-a  g13 1.08                      # "En diez minutos entran tres."
v 14-ines-d     i14 1.02  1.04:1.32:0.18      # "Esa la quiero ver. Traelo mañana."
v 15-graciela-a gr15 1.04 0.62:1.08:0.2       # "Walter, es una vaca."
v 16-walter-b   w16 1.0                       # "Tiene turno."
v 17-ines-b     i17 1.0                       # "Que pase." (gen.mjs la pone lejos: pasabajos)
v 18-bruno-b    b18 1.0                       # "No pasa."
v 19-ines-b     i19 1.06                      # "Comentá PREGUNTITA y te mando cómo funciona."
# (r1) "¿Ya?": solo los primeros 0,36 s (la toma sigue con una segunda sílaba)
ffmpeg -loglevel error -y -i assets/voice/gr12.wav -af "atrim=0:0.36,afade=t=out:st=0.335:d=0.025" partes/tmp/ya.wav && mv partes/tmp/ya.wav assets/voice/gr12.wav
# colas mudas afuera y cada voz a la misma sonoridad (momentánea máxima -16; las cortas y las de golpes, por pico)
for f in assets/voice/*.wav; do
  ffmpeg -loglevel error -y -i $f -af "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/n.wav
  M=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af "aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | awk '{print $2}' | sort -g | tail -1)
  ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "volume=$(echo "-16 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 $f
  python3 partes/entrada.py $f; python3 partes/desclic.py $f; python3 partes/deglitch.py $f $f > /dev/null   # (r1) el silenceremove de acá arriba vuelve a dejar la muestra en cero
done
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
