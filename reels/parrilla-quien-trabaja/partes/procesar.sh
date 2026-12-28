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
# Elegidas por partes/rec/medidas.tsv (28-12; STT una sola vez, sin oído humano), la curva de tono (partes/f0.py) y la onda
v 01-walter-b  w1  1.0  0.269:0.335:0.03   # "¿Quién atiende acá?" (P1 y Q4, el mismo audio)
v 02-fabian-a  f2  1.0                     # "¡Yo!" (P1 y Q4)
v 03-raul-b    r3  1.0                     # "¿Y el otro mozo?"
v 04-fabian-b  f4  1.0                     # "Está en la hoja."
v 05-gaston-a  g5  1.0                     # "Cambié con Lucho." (Q1, limpia; P2, por teléfono: g5t)
v 06-lucho-a   l6t 1.0                     # "Cambié con vos, Raúl." (P3, por teléfono)
v 07-lucho-b   l7  1.06 0.449:0.554:0.06   # "Raúl, ¿me cubrís el sábado?"
v 08-raul-b    r8  1.0                     # "Sí, sí. Dale." (P3b y Q3)
v 09-susana-a  s9  1.03                    # "Decile al dueño que falta un mozo."
v 10-raul-d    r10 1.0                     # "Ya sabe."
v 12-raul-a    r12 1.0                     # "Falta uno el sábado."
v 13-fabian-b  f13 1.0                     # "Hoy es jueves."
v 14-fabian-b  f14 1.0                     # "Con el dedo." (Q3)
v 15-lucho-b   l15 1.0                     # "¡Yo!" (Q4)
v 16-walter-b  w16 1.0                     # "¿Puedo elegir?"
v 17-raul-b    r17 1.0  0.543:0.693:0.07   # "Fabián, ¿me cubrís el martes?"
v 18-fabian-a  f18 1.0  0.418:1.048:0.07   # "Sí, sí. Dale." (Q5)
v 19-raul-a    r19 1.0                     # "Con el dedo." (Q5)
v 20-raul-f    r20 1.04 0.903:1.135:0.11   # "Comentá EQUIPO y te mando cómo funciona." (r1: toma nueva, sin acelerar; "para tu parrilla" queda en la tarjeta)
v 11-narrador-b narrador 1.05              # el cartel
# el altavoz del celular: pasabanda y un poco de compresión
tel() { ffmpeg -loglevel error -y -i $1 -af "highpass=f=420,highpass=f=420,lowpass=f=3100,lowpass=f=3100,acompressor=threshold=-22dB:ratio=3:attack=4:release=80,volume=6dB,alimiter=limit=0.85:level=false" -ar 48000 -ac 1 $2; }
tel assets/voice/g5.wav assets/voice/g5t.wav; tel assets/voice/l6t.wav partes/tmp/l6t.wav; mv partes/tmp/l6t.wav assets/voice/l6t.wav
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
esc("partes/rec/pal-20-raul-f.json","assets/voice/palabras-r20.json",1.04);
esc("partes/rec/pal-11-narrador-b.json","assets/voice/palabras-nar.json",1.05);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
