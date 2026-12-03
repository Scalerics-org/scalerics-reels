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
v ${W1:-01-walter-e}    w1  1.2  1.914:2.252:0.14                      # Walter (Umbriel) "Óscar, esto me lo cambiaste vos. Hace dos meses." (se reusa en Q1)
v ${O2:-02-oscar-b}     o2  1.2  0.555:1.068:0.11                    # Óscar (Charon) "Maxi, ¿a este le cambiamos el alternador?"
v ${M3:-03-maxi-b}      m3  1.2  0.682:1.242:0.18 1.782:1.941:0.05   # Maxi (Puck) "¿Al blanco? Jefe, son todos blancos."
v ${O4:-04-oscar-c}     o4  1.1  0.895:1.430:0.22                    # Óscar "Alternador. W." (leyendo)
v ${W5:-05-walter-b}    w5  1.1                                      # Walter "¡Ese soy yo!"
v ${O6:-06-oscar-c}     o6  1.1  0.938:1.290:0.18                    # Óscar "O Washington. O Wilson."
v ${O7:-07-oscar-a}     o7  1.0                                      # Óscar "Cambiáselo, Maxi."
v ${W8:-08-walter-b}    w8  1.05                                     # Walter "¿Y este cuánto tiene de garantía?" (se reusa en Q5)
v ${O9:-09-oscar-a}     o9  1.0                                      # Óscar "La que vos digas, Walter." (EL remate: sin acelerar)
v ${W10:-10-walter-a}   w10 1.14                                     # Walter "¡Dos años! Anotalo, eh."
v ${NAR:-11b-narrador-e} narrador ${NAR_AT:-1.06}                     # Rasalgethi "Un historial más tarde." (la de "por matrícula" pasaba de 2,5 s)
v ${M12:-12-maxi-b}     m12 1.2  1.119:1.638:0.18 2.653:2.814:0.05   # Maxi "Blancos hay nueve. Con esta matrícula, uno."
v ${O13:-13-oscar-c}    o13 1.18 0.788:1.110:0.16                    # Óscar "Fui yo, sí. Hace catorce meses."
v ${W14:-14-walter-a}   w14 1.2  0.823:1.107:0.1                     # Walter "¡Catorce! ¡Cómo pasa el tiempo!"
v ${O15:-15-oscar-c}    o15 1.0  0.73:0.73:0.11                      # Óscar "La que dice ahí, Walter."
v ${W16:-16-walter-c}   w16 1.06                                     # Walter "¿Dos años no?"
v ${O17:-17-oscar-c}    o17 1.06 0.760:1.454:0.24                    # Óscar "Seis meses. Anotado."
v ${O18:-18-oscar-c}    o18 1.2                                      # Óscar a cámara "Comentá HISTORIAL y te mando cómo funciona para tu taller."
node ../../herramientas/tiempos.mjs assets/voice/o18.wav partes/18-oscar.txt assets/voice/palabras-o18.json 2>&1 | grep -i "oyó"
for k in w1:01-walter m3:03-maxi o4:04-oscar o6:06-oscar m12:12-maxi o13:13-oscar w14:14-walter o17:17-oscar; do f=${k%%:*}; t=${k##*:}; echo "$f $(node ../../herramientas/tiempos.mjs assets/voice/$f.wav partes/$t.txt partes/tmp/pal-$f.json 2>&1 | grep -i "oyó")"; done
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
