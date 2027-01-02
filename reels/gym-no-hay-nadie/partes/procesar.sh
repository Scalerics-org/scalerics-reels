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
# Elegidas por partes/rec/medidas.tsv (02-01; STT una sola vez, sin oído humano), el tono (f0.py) y los silencios (silencios.py)
v 01-graciela-a  g1  1.0                       # "¿Te falta mucho?" (P1, Q2 y Q4: el mismo audio)
v 02-leandro-a   l2  1.0                       # "La última." AFIRMA: cae de 134 a 75 Hz (P1 y Q2b)
v 03-nacho-d     n3  1.0                       # "¿La última?" PREGUNTA: sube a 317 Hz (r1: seis tomas y todas caen en la última sílaba; se recorta la caída más abajo)
v 04-sole-a      s4  1.0 0.05:0.25:0.00        # "Yo."
v 05-nacho-b     n5  1.14                      # "Mauro, ¿a qué hora no hay nadie?" (P2 y Q1)
v 06-mauro-b     m6  0.94                      # "A las tres." (tres veces)
v 07-mauro-a     m7  1.0                       # "No le digas a nadie." (P2 y P4)
v 08-nacho-a     n8  1.0                       # "¿A vos también te dijo?"
v 09-sole-a      s9  1.0                       # "Que no le dijera a nadie."
v 10-mauro-b     m10 1.0                       # "Ayer no había nadie."
v 11-walter-a    w11 1.0                       # "Mauro, ¿a qué hora no hay nadie?"
v 12-mauro-a     m12 1.0                       # "Ahora."
v 13-mauro-b     m13 1.0                       # "Yo no digo más nada."
v 14-nacho-b     n14 1.0                       # "A las nueve somos nueve."
v 15-mauro-a     m15 1.0                       # "Dice que pases."
v 16-mauro-b     m16 1.0                       # "Nadie."
v 17-mauro-b     m17 1.0                       # "La última." (sin aire)
v 18-nacho-b     n18 1.0                       # "¿Y la primera?"
v 19-mauro-d     m19 1.0                       # (r1: toma nueva, grave, 131-155 Hz, con la "s") "Es la misma."
v 20-mauro-b     m20 1.0                       # "Comentá HORARIO y te mando cómo funciona."
v 21-narrador-b  narrador 1.08                 # el cartel
# colas mudas afuera y cada voz a la misma sonoridad (momentánea máxima -16; las cortas y las de golpes, por pico)
for f in assets/voice/*.wav; do
  ffmpeg -loglevel error -y -i $f -af "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/n.wav
  M=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af "aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | awk '{print $2}' | sort -g | tail -1)
  ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "volume=$(echo "-16 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 $f
  python3 partes/entrada.py $f; python3 partes/desclic.py $f; python3 partes/deglitch.py $f $f > /dev/null   # (r1) el silenceremove de acá arriba vuelve a dejar la muestra en cero
done
# (r1) n3: la cola de "ma" que se desploma, afuera · m10: salida suave · m7: un resto de 10 ms antes de la N
af() { ffmpeg -loglevel error -y -i assets/voice/$1.wav -af "$2" -ar 48000 -ac 1 partes/tmp/af.wav && mv partes/tmp/af.wav assets/voice/$1.wav; }
af n3 "atrim=0:0.66,afade=t=out:st=0.585:d=0.075"
af m10 "afade=t=out:st=$(python3 -c "import wave;w=wave.open('assets/voice/m10.wav');print(round(w.getnframes()/48000-0.09,3))"):d=0.09"
af m7 "volume=0:enable='lt(t,0.05)',afade=t=in:st=0.05:d=0.012"
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b-0.01) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/tmp/pal-20-mauro-b.json","assets/voice/palabras-m20.json",1.0);
esc("partes/tmp/pal-21-narrador-b.json","assets/voice/palabras-nar.json",1.08);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
