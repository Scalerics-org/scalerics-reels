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
# Elegidas por partes/rec/medidas.tsv (28-12; STT una sola vez, sin oído humano), duración y espectro (golpes.py, f0.py)
v 01-mauro-a m1 1.06 1.42:1.86:0.36 2.53:3.01:0.40        # "Ocho… nueve… la cuota… diez." (P1)
v 01-mauro-a m1c 1.06 1.42:3.01:0.50                       # el MISMO audio sin "la cuota" (Q4)
v 02-leandro-a l2 1.0                                     # "¿Diez qué?" (P1 y Q4)
v 03-mauro-a m3 1.12 0.52:0.96:0.20                       # "Once. Doce."
v 04-leandro-b l4 1.10 0.52:0.90:0.26                     # "Mauro… ¿no eran diez?"
v 05-mauro-c m5 1.06                                      # "Diez días que venció la cuota."
v 06-leandro-a l6 1.0                                     # "¿Y por qué no me dijiste?"
v 07-mauro-b m7 1.10 0.65:1.16:0.46                       # "Te dije. Entre la nueve y la diez."
v 08-graciela-a g8 1.12 0.75:0.96:0.10                    # "Mauro, ¿yo estoy al día?" (P4 y Q5)
v 09-mauro-b m9 1.05                                      # "Por las dudas, hacé diez."
v 10-leandro-b l10 1.06                                   # "Vence el diez. Listo, pagada."
v 11-graciela-a g11 1.10 1.20:1.66:0.26                   # "Qué amable. Ni parece que debo."
v 12-mauro-a m12 1.04 0.38:1.10:0.24                      # "Diez. Descansá." (r1: la b venía cortada por Gemini)
# 13 y 14 ("¿Nada más?" / "Nada más.") quedaron afuera: primer recorte del plan para entrar en 51,5 s
v 15-mauro-b m15 1.04 0.95:1.42:0.50                      # "Con la cuota, sí. Con las sentadillas, no."
v 16-graciela-a g16 1.08 0.68:1.71:0.34 2.18:2.70:0.24    # "Nueve… diez. Listo."
v 18-mauro-c m17 1.08 1.45:1.71:0.10                      # (r1) "Comentá SENTADILLA y te mando cómo funciona." (la 17-a venía cortada; "para tu gimnasio" va en la tarjeta)
v nar-orig narrador 1.08                                  # el cartel (veterinaria-vacunas)
# colas mudas afuera y cada voz a la misma sonoridad (momentánea máxima -16; las cortas y las de golpes, por pico)
for f in assets/voice/*.wav; do
  ffmpeg -loglevel error -y -i $f -af "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/n.wav
  M=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af "aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | awk '{print $2}' | sort -g | tail -1)
  ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "volume=$(echo "-16 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 $f
  D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); ffmpeg -loglevel error -y -i $f -af "afade=t=out:st=$(printf %.3f $(echo "$D-0.035" | bc)):d=0.035" -ar 48000 -ac 1 partes/tmp/fo.wav && mv partes/tmp/fo.wav $f   # (r1) ninguna termina de golpe
  python3 partes/entrada.py $f; python3 partes/desclic.py $f; python3 partes/deglitch.py $f $f > /dev/null   # (r1) el silenceremove de acá arriba vuelve a dejar la muestra en cero
done
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
