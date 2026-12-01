#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
# Los audios que se reusan en las dos partes (n1, m2, n5) son UN solo archivo.
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
# huecos <toma> <salida> "a:b:s a:b:s" [filtro]: acorta cada silencio interno [a, b] a s segundos
huecos() {
  local in=partes/rec/$1.wav out=assets/voice/$2.wav fc="" n=0 prev=0 lab=""
  for h in $3; do IFS=: read a b s <<< "$h"
    fc+="[0]atrim=$prev:$a,asetpts=PTS-STARTPTS,afade=t=out:st=$(printf "%.3f" $(echo "$a-$prev-0.02" | bc)):d=0.02[p$n];anullsrc=r=48000:cl=mono,atrim=0:$s[s$n];"; lab+="[p$n][s$n]"; prev=$b; n=$((n+1)); done
  fc+="[0]atrim=$prev,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.02[pf];${lab}[pf]concat=n=$((2*n+1)):v=0:a=1,${4:-anull}"
  ffmpeg -loglevel error -y -i $in -filter_complex "$fc" -ar 48000 -ac 1 $out
}
tal() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
tal    ${N1:-01-nacho-b}    n1 "atempo=${A1:-1.06}"                                 # Nacho (Achird) "Mauro, vengo a darme de baja." (P1 y Q5)
huecos ${M2:-02-mauro-c}    m2 "0.66:1.11:0.2 1.58:1.9:0.17" "atempo=${A2:-1.06}"   # Mauro (Sadaltager) "¿Baja? ¿Vos? ¡Si venís siempre!" (P1 y Q5)
tal    ${N3:-03-nacho-a}    n3                                                      # Nacho "No vengo desde marzo."
tal    ${M4:-04-mauro-d}    m4                                                      # Mauro "¿Y seguiste pagando?"
tal    ${N5:-05-nacho-e}    n5 "atempo=${A5:-1.0}"                                  # Nacho "Iba a arrancar el lunes." (P3 y Q2), plano
tal    ${N6:-06-nacho-b}    n6 "atempo=${A6:-1.04}"                                 # Nacho "Mirá. La banana no faltó nunca."
tal    ${NAR:-07-narrador-d} narrador "atempo=${AN:-1.12}"                          # Rasalgethi "Un aviso a tiempo más tarde."
huecos ${N8:-08-nacho-b}    n8 "0.36:1.04:0.28"                                     # Nacho "Dale. El martes."
tal    ${N9:-09-nacho-g}    n9 "atempo=${A9:-1.0}"                                  # Nacho "De la tarde. Me paso a la de las siete." (ronda 1: toma g, "PAso")
tal    ${M10:-10-mauro-c}   m10 "atempo=${A10:-1.12}"                               # Mauro a cámara "Comentá SOCIOS y te mando cómo funciona para tu gimnasio."
# (ronda 1, C3) cada voz a -16 LUFS integrados (todas dentro de ±1,5 LU), con limitador a -1,5 dBFS (los picos de las consonantes)
for f in n1 m2 n3 m4 n5 n6 narrador n8 n9 m10; do
  txt=$(ffmpeg -hide_banner -nostats -i assets/voice/$f.wav -af ebur128=peak=true -f null - 2>&1)
  I=$(echo "$txt" | grep -oP 'I:\s+\K-?[\d.]+(?= LUFS)' | tail -1); PK=$(echo "$txt" | grep -oP 'Peak:\s+\K-?[\d.]+(?= dBFS)' | tail -1)
  G=$(python3 -c "print(round(${VOZ_LUFS:--16} - ($I), 2))")
  ffmpeg -loglevel error -y -i assets/voice/$f.wav -af "volume=${G}dB,alimiter=limit=0.84:attack=2:release=60:level=false" -ar 48000 -ac 1 partes/tmp/norm.wav && mv partes/tmp/norm.wav assets/voice/$f.wav
  echo "$f: I $I pico $PK -> ${G} dB"
done
for k in n1:01-nacho m2:02-mauro n3:03-nacho m4:04-mauro n5:05-nacho n6:06-nacho narrador:07-narrador n8:08-nacho n9:09-nacho m10:10-mauro; do f=${k%%:*}; t=${k##*:}
  echo "$f $(ffprobe -v error -show_entries format=duration -of csv=p=0 assets/voice/$f.wav) $(node ../../herramientas/tiempos.mjs assets/voice/$f.wav partes/$t.txt assets/voice/palabras-$f.json 2>&1 | grep -i "oyó")"; done
