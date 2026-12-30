#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
#   v <toma> <salida> <atempo> [a:b:s ...]: recorta cada silencio interno [a, b] (segundos de la toma) a s segundos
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
v 01-hector-a   h1  1.0                       # "Rubén, ¿me pasás la factura?" (P1, P3 apagada y Q1)
v 02-ruben-b    r2  1.0                       # "¿Otra vez?"
v 03-hector-b   h3  1.12 0.81:0.89:0.03       # "Es que sin factura no te puedo pagar."
v 04-ruben-b    r4  1.0 0.60:1.27:0.30        # "Nico. Más grande."
v 05-ruben-b    r5  1.0                       # "¿No la ves?"
v 06-hector-a   h6  1.0 0.80:1.22:0.40        # "No veo nada. Se nubló."
v 07-hector-b   h7  1.0                       # "Ahora sí."
v 08-hector-a   h8  1.0                       # "¿Me la pasás por mail?"
v 09-ruben-b    r9  1.0 0.62:1.45:0.30        # "Nico. Más chica."
v 10-nico-b     n10 1.0                       # "¿Más grande?"
v 11-narrador-a narrador 1.12                 # el cartel
v 12-hector-a   h12 1.0                       # "¡Mirá qué chiquita!"
v 13-hector-b   h13 1.06                      # "Rubén, la factura no la vi."
v 14-ruben-b    r14 1.04                      # "La abriste tres veces."
v 15-hector-b   h15 1.0                       # "Es que quedó linda."
v 16-hector-a   h16 1.0                       # "Igual, pago los viernes."
v 17-ruben-a    r17 1.06                      # "Es viernes."
v 18-ruben-a    r18 1.0                       # "Héctor, ¿me pasás la factura?"
v 19-ruben-a    r19 1.0                       # "Se nubló."
v 20-ruben-a    r20 1.14 1.64:1.80:0.06       # "Comentá FACTURA y te mando cómo funciona."
# colas mudas afuera y cada voz a la misma sonoridad (momentánea máxima -16; las cortas y las de golpes, por pico)
for f in assets/voice/*.wav; do
  ffmpeg -loglevel error -y -i $f -af "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/n.wav
  M=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af "aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | awk '{print $2}' | sort -g | tail -1)
  ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "volume=$(echo "-16 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 $f
  python3 partes/entrada.py $f; python3 partes/desclic.py $f; python3 partes/deglitch.py $f $f > /dev/null   # (r1) el silenceremove de acá arriba vuelve a dejar la muestra en cero
done
# "apagado": lo que llega desde atrás de la lona (pasabajos); la primera frase, más filtrada
ap() { ffmpeg -loglevel error -y -i assets/voice/$1.wav -af "highpass=f=170,lowpass=f=$3,lowpass=f=$3,equalizer=f=900:t=q:w=1:g=4,volume=$4dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 assets/voice/$2.wav; }
ap h1 h1m 1500 2; ap h6 h6m 2600 1; ap r19 r19m 2800 0
# (r1) la "c" de "veces" era la sibilante más alta del reel
ffmpeg -loglevel error -y -i assets/voice/r14.wav -af "treble=g=-3.5:f=5000" -ar 48000 -ac 1 partes/tmp/n.wav && mv partes/tmp/n.wav assets/voice/r14.wav
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b-0.01) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/tmp/pal-20-ruben-a.json","assets/voice/palabras-r20.json",1.14,[[1.64,1.80,0.06]]);
esc("partes/tmp/pal-11-narrador-a.json","assets/voice/palabras-nar.json",1.12);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
