#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
#   v <toma> <salida> <atempo> [a:b:s ...]: recorta cada silencio interno [a, b] (segundos de la toma) a s segundos
# Elegidas leyendo partes/rec/medidas.tsv (STT medido una sola vez; acá no se vuelve a llamar al STT).
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
v() {
  python3 partes/deglitch.py partes/rec/$1.wav partes/tmp/dg.wav > /dev/null   # (r1) interpola la muestra en cero de silenceremove
  local in=partes/tmp/dg.wav out=assets/voice/$2.wav at=$3; shift 3
  local fc="" n=0 prev=${INI:-0} cat=""
  for c in "$@"; do
    IFS=: read a b s <<< "$c"
    fc+="[0]atrim=$prev:$a,asetpts=PTS-STARTPTS$([ $n -gt 0 ] && echo ",afade=t=in:st=0:d=0.01"),afade=t=out:st=$(printf "%.3f" $(echo "$a-$prev-0.025" | bc)):d=0.025[p$n];anullsrc=r=48000:cl=mono,atrim=0:$s[s$n];"
    cat+="[p$n][s$n]"; prev=$b; n=$((n+1))
  done
  fc+="[0]atrim=$prev,asetpts=PTS-STARTPTS$([ $n -gt 0 ] && echo ",afade=t=in:st=0:d=0.01")[pf];${cat}[pf]concat=n=$((2*n+1)):v=0:a=1,atempo=$at"
  ffmpeg -loglevel error -y -i $in -filter_complex "$fc" -ar 48000 -ac 1 $out
}
# Elegidas leyendo partes/rec/medidas.tsv (25-12; STT medido una sola vez, sin oído humano)
v 01-melchor-a   me1  1.05 0.47:0.665:0.12        # "Buenas. ¿Llega para Reyes?" (P1 y Q1)
v 02-paola-a     pa2  1.0                        # "¿A qué departamento?"
v 03-melchor-b   me3  1.0                        # "A los diecinueve."
INI=0.10 v 04-paola-d pa4 1.0                 # "Te averiguo." (P1 y P2; r1: toma nueva, la E de "Te" es la más clara en el espectro)
v 05-mica-b      mi5  1.05                       # "Pao, ¿llega a Salto?"
v 06-paola-a     pa6  1.05 0.685:0.96:0.18       # "¡Averigüé! A Rivera llega el siete."
v 07-melchor-a   me7  1.06                       # "Reyes es el seis."
v 08-paola-b     pa8  1.04 1.29:1.585:0.2        # "¿Y no lo pueden correr, como los feriados?"
v 09-baltasar-b  ba9  1.0                        # "Ese no se corre."
v 10-melchor-a   me10 1.05 0.70:0.945:0.14 1.74:2.03:0.22   # "Rivera, el martes. ¡Llega!"
v 11-melchor-d   me11 1.12 0.875:1.055:0.06      # "Artigas no llega."
v 12-baltasar-a  ba12 1.05                       # "Ese lo pasamos a buscar."
v 13-mica-b      mi13 1.05                       # "¿Hoy nadie pregunta?"
v 14-paola-d     pa14 1.0                        # "Ya lo leyeron."
v 15-melchor-a   me15 1.06                       # "Venimos a retirar." (r1: la b venía truncada)
v 16-paola-b     pa16 1.04                       # "¿A nombre de quién?"
v 17-melchor-a   me17 1.0                        # "Melchor."
INI=0.39 v 18-paola-a pa18 1.04                # "¿Y el otro a qué departamento va?" (r1: se oye la "a")
v 19-melchor-b   me19 1.0 0.75:1.43:0.16         # "Ese es mío."
v 20-paola-b     pa20 1.1                       # "Comentá REYES y te mando cómo funciona para tu tienda."
# colas mudas afuera y cada voz a la misma sonoridad (momentánea máxima -16)
for f in assets/voice/*.wav; do case $f in *narrador*) continue;; esac
  python3 partes/cola.py $f partes/tmp/n.wav   # (r1) recorta la cola muda sin silenceremove (dejaba una muestra en cero 45 ms antes del final)
  M=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af "aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | awk '{print $2}' | sort -g | tail -1)
  ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "volume=$(echo "-16 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 $f
done
python3 partes/clics.py arregla
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b-0.01) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/tmp/pal-20-paola-b.json","assets/voice/palabras-pa20.json",1.1,[]);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
