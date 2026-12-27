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
# (tope de 52 s) la 13 queda en "¿Quién firmó?" (recorte 2 del plan) y la 23 es la frase corta entera (23-f; el resto va en la tarjeta)
ffmpeg -loglevel error -y -i partes/rec/13-hector-a.wav -af "atrim=0.68,asetpts=PTS-STARTPTS,afade=t=in:d=0.012" -ar 48000 -ac 1 partes/rec/13-hector-as.wav
# Elegidas por partes/rec/medidas.tsv (27-12; STT una sola vez, sin oído humano) y el espectro
v 01-hector-a h1 1.12                      # "Rubén, eso no me llegó." (P1 y Q3)
v 02-ruben-b r2 1.1                      # "Está firmado, Héctor."
v 03-hector-a   h3  1.0                       # "¿Por quién?"
v 04-nico-b n4 1.04                       # "Es un pescado."
v 05-ruso-d     u5  1.0                       # "Un pulpo."
v 06-ruben-d r6 1.14 0.03:0.255:0.0       # "¿Quién firma así?" (P2 y Q3)
v 07-nico-a n7 1.22                      # "Jefe, ¿me firmás las vacaciones?" (P3 y Q5)
v 08-ruben-d    r8  1.0                       # "Dame." (P3, P4 y Q5)
v 09-nico-b n9 1.18                      # "El pescado sos vos, jefe."
v 10-ruso-d u10 1.18                      # "Firmame, jefe." (P4 y Q1)
v 11-ruben-b r11 1.12                      # "¿Y la mercadería?"
v 12-ruso-a u12 1.1                      # "Donde la firmaste."
v 13-hector-as h13 1.0       # "¿Y? ¿Quién firmó?"
v 14-ruben-a    r14 1.0                       # "Un pescado."
v 15-narrador-b narrador 1.24                 # el cartel
v 16-ruben-b r16 1.15                      # "Firma el que recibe."
v 17-ruso-b     u17 1.0                       # "Una foto."
v 18-nico-a n18 1.14 0.75:1.33:0.17       # "Lucía. Dice abajo."
v 19-ruben-e r19 1.14 0.03:0.25:0.0 1.10:1.20:0.05        # "Y el de atrás sos vos."
v 20-hector-b   h20 1.0                       # "Salí bien."
v 21-ruben-a    r21 1.1                       # "¿Treinta días?"
v 22-nico-a     n22 1.088                       # "¿Ahora leés?"
v 23-ruben-f r23 1.12                      # "Comentá FIRMA y te mando cómo funciona para tu distribuidora."
# colas mudas afuera y cada voz a la misma sonoridad (momentánea máxima -16; las cortas y las de golpes, por pico)
for f in assets/voice/*.wav; do
  ffmpeg -loglevel error -y -i $f -af "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/n.wav
  M=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af "aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | awk '{print $2}' | sort -g | tail -1)
  ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "volume=$(echo "-16 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 $f
  python3 partes/entrada.py $f; python3 partes/desclic.py $f; python3 partes/deglitch.py $f $f > /dev/null   # (r1) el silenceremove de acá arriba vuelve a dejar la muestra en cero
done
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b-0.01) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/rec/pal-23-ruben-f.json","assets/voice/palabras-r23.json",1.12);
esc("partes/rec/pal-15-narrador-b.json","assets/voice/palabras-nar.json",1.24);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
