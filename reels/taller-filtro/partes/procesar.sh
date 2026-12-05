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
v ${W1:-01-walter-c}    w1  1.05                                      # Walter (Umbriel) "Son veinte minutos, ¿no?" (se reusa en Q1)
v ${O2:-02-oscar-c}     o2  1.12 0.593:1.272:0.22 1.792:2.067:0.08     # Óscar (Charon) "Veinte. Maxi, alcanzame un filtro." (se reusa en Q1)
v ${M3:-03-maxi-a}      m3  1.08 0.622:0.956:0.4 1.058:1.168:0.05     # Maxi (Puck) "Jefe… está vacía."
v ${O4:-04-oscar-c}     o4  1.1  0.89:1.05:0.45                         # Óscar "Imposible. De esos siempre hay."
v ${O5:-05-oscar-b}     o5  1.05 0.554:1.033:0.28                      # Óscar "Maxi. La moto."
v ${W6:-06-walter-f}    w6  1.08 0.481:0.952:0.16                      # Walter "Óscar, ¿ya van los veinte?"
v ${W7:-07-walter-a}    w7  1.1                                        # Walter "¡Qué surtido tenés, Óscar!" (se reusa en Q4)
v ${O8:-08-oscar-c}     o8  1.0                                        # Óscar "De cajas." (EL remate: sin acelerar)
v ${O9:-09-oscar-b}     o9  1.05 0.597:0.843:0.4                      # Óscar "Dejala. Que se vea que hay."
v ${M10:-10-maxi-c}     m10 1.08 0.519:0.931:0.26                      # Maxi "Jefe… está llena."
v ${O11:-11-oscar-a}    o11 1.05                                       # Óscar "De esos siempre hay."
v ${M12:-12-maxi-a}     m12 1.05                                       # Maxi "Jefe, quedan tres."
v ${O13:-13-oscar-a}    o13 1.0                                        # Óscar "Ya está pedido."
v ${W14:-14-walter-f}   w14 1.06 0.423:0.797:0.18                      # Walter "¿Ya? ¡Veinte minutos!"
v ${O15:-15-oscar-a}    o15 1.0                                        # Óscar "Veinte."
v ${O16:-16-oscar-a}    o16 1.0                                        # Óscar "Y con algo adentro."
v ${O17:-17-oscar-a}    o17 1.0                                        # Óscar "Ahora se ve lo que hay."
v ${O18:-18-oscar-c}    o18 1.17 0.836:0.941:0.06 1.115:1.346:0.12     # Óscar a cámara "Comentá REPUESTO y te mando cómo funciona para tu taller."
node ../../herramientas/tiempos.mjs assets/voice/o18.wav partes/18-oscar.txt assets/voice/palabras-o18.json 2>&1 | grep -i "oyó"
for k in w1:01-walter o2:02-oscar m3:03-maxi o4:04-oscar o5:05-oscar w6:06-walter w7:07-walter o9:09-oscar m10:10-maxi o11:11-oscar w14:14-walter; do f=${k%%:*}; t=${k##*:}; echo "$f $(node ../../herramientas/tiempos.mjs assets/voice/$f.wav partes/$t.txt partes/tmp/pal-$f.json 2>&1 | grep -i "oyó")"; done
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
