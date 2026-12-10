#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
#   v <toma> <salida> <atempo> [a:b:s ...]: recorta cada silencio interno [a, b] (segundos de la toma) a s segundos
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
v() {
  local in=partes/rec/$1.wav out=assets/voice/$2.wav at=$3; shift 3
  local fc="" n=0 prev=0 cat=""
  for c in "$@"; do
    IFS=: read a b s <<< "$c"
    fc+="[0]atrim=$prev:$a,asetpts=PTS-STARTPTS,afade=t=out:st=$(printf "%.3f" $(echo "$a-$prev-0.025" | bc)):d=0.025[p$n];anullsrc=r=48000:cl=mono,atrim=0:$s[s$n];"
    cat+="[p$n][s$n]"; prev=$b; n=$((n+1))
  done
  fc+="[0]atrim=$prev,asetpts=PTS-STARTPTS$([ $n -gt 0 ] && echo ",afade=t=in:st=0:d=0.02")[pf];${cat}[pf]concat=n=$((2*n+1)):v=0:a=1,atempo=$at"
  ffmpeg -loglevel error -y -i $in -filter_complex "$fc" -ar 48000 -ac 1 $out
}
v ${W1:-01-walter-a}    w1  1.0                                     # Walter (Umbriel) "¿Cuánto es, Óscar?" (se reusa en Q1)
v ${O2:-02-oscar-c}     o2  1.06                                    # Óscar (Charon) "Dieciocho mil cuatrocientos."
v ${W3:-03-walter-a}    w3  1.0                                     # Walter "Te transfiero."
v ${O4:-04-oscar-c}     o4  1.0  0.493:0.697:0.3                    # Óscar "Nada. Andá con cuidado." (Q1: solo "Andá con cuidado.", o4b)
v ${G5:-05-graciela-b}  g5  1.0                                     # Graciela (Gacrux) "Te transfiero a la noche."
v ${D6:-06-daniel-c}    d6  1.0  0.044:0.198:0.0                    # Daniel (Schedar) "Te transfiero mañana."
v ${M7:-07-maxi-a}      m7  1.0                                     # Maxi (Puck) "Jefe, ¿transfirieron?" (se reusa en Q3)
v ${O8:-08-oscar-b}     o8  1.0                                     # Óscar "Está cargando."
v ${H9:-09-hugo-b}      h9  1.04 0.531:0.709:0.12                   # Hugo (Sadachbia) "Óscar, son sesenta y cuatro mil." (se reusa en Q4)
v ${O10:-10-oscar-b}    o10 1.0                                     # Óscar "Te transfiero." (EL remate; se reusa en Q4)
v ${H11:-11-hugo-a}     h11 1.0                                     # Hugo "Sos el quinto hoy."
v ${O13:-13-oscar-a}    o13 1.0                                     # Óscar "Te llegó al celular."
v ${D14:-14-daniel-c}   d14 1.0  0.823:1.078:0.18                   # Daniel "Uh, cierto. Ahí va."
v ${O15:-15-oscar-b}    o15 1.0  0.542:1.024:0.32                   # Óscar "Ya cargó. Todos."
v ${H16:-16-hugo-a}     h16 1.0  0.428:0.684:0.22                   # Hugo "¿Ya? Sos el primero."
v ${O17:-17-oscar-c}    o17 1.05 0.392:0.556:0.1                    # Óscar a cámara "Comentá COBRO y te mando cómo funciona para tu taller."
# o4b: "Andá con cuidado." (la segunda mitad de o4, para Q1)
ffmpeg -loglevel error -y -i partes/rec/${O4:-04-oscar-c}.wav -af "atrim=start=0.68,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.02" -ar 48000 -ac 1 assets/voice/o4b.wav
node ../../herramientas/tiempos.mjs assets/voice/o17.wav partes/17-oscar.txt assets/voice/palabras-o17.json 2>&1 | grep -i "oyó"
node ../../herramientas/tiempos.mjs assets/voice/narrador.wav partes/tmp/nar.txt assets/voice/palabras-nar.json 2>&1 | grep -i "oyó"
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
