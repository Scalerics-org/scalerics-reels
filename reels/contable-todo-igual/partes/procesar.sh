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
# Elegidas por partes/rec/medidas.tsv (26-12; STT una sola vez, sin oído humano) y la onda (partes/golpes.py)
# m3 = "Adri, una pavada:" de la 14-a + "Nadia faltó una semana." de la 03-b (el corte cae en la pausa de los dos puntos): así P2 y Q3 arrancan con el MISMO audio
ffmpeg -loglevel error -y -i partes/rec/14-marcelo-a.wav -i partes/rec/03-marcelo-b.wav -filter_complex "[0]atrim=0:1.46,asetpts=PTS-STARTPTS,afade=t=out:st=1.42:d=0.04[a];anullsrc=r=48000:cl=mono,atrim=0:0.12[z];[1]atrim=1.8,asetpts=PTS-STARTPTS,afade=t=in:d=0.02,volume=${M3DB:-0}dB[b];[a][z][b]concat=n=3:v=0:a=1" -ar 48000 -ac 1 partes/rec/03-marcelo-ab.wav
v 01-adriana-a  a1  1.15                     # "Marcelo, ¿alguna novedad para los sueldos?"
v 02-marcelo-h  m2  1.0                      # (r1) "Todo igual." con la "do" entera (P1 y Q1: el mismo audio)
v 03-marcelo-ab m3  1.14                     # audio: "Adri, una pavada: Nadia faltó una semana."
v 04-marcelo-a  m4  1.08 0.32:0.62:0.12 2.16:3.02:0.02     # audio: "Ah, y Brian hizo horas extra." (sin "Ocho.": primer recorte del plan)
v 05-marcelo-b  m5  1.0                      # "Adri, me sobra uno."
v 06-adriana-a  a6  1.0                      # "¿Rodrigo?"
v 07-marcelo-a  m7  1.0                      # "Se fue en setiembre."
v 08-adriana-a  a8  1.14  0.88:1.04:0.09      # "¡Me dijiste «todo igual»!"
v 09-marcelo-a  m9  1.05                      # "Y sí. El mes pasado también me sobró."
v 11-marcelo-d  m11 1.06                     # "Ah, no."
v 12-adriana-a  a12 1.15                     # "Lucas, la baja de Rodrigo."
v 13-lucas-a    l13 1.0                      # "Voy."
v 14-marcelo-a  m14 1.14                     # audio: "Adri, una pavada: ¿les guardo bizcochos?"
v 15-marcelo-b  m15 1.0                      # "No sobró ninguno."
v 16-rodrigo-b  r16 1.0                      # "Marce, ¿hay lugar?"
v 17-marcelo-b  m17 1.0                      # "Adri. Tengo una novedad."
v 18-adriana-a  a18 1.09                     # "Comentá SUELDOS y te mando cómo funciona para tu estudio."
v 10-narrador-b narrador 1.0                 # el cartel
# el ALTAVOZ DEL CELULAR (audios de WhatsApp de Marcelo), el de contable-honorarios
for k in m3 m4 m14; do ffmpeg -loglevel error -y -i assets/voice/$k.wav -af "highpass=f=200,lowpass=f=5000,acompressor=threshold=-24dB:ratio=3:attack=4:release=80:makeup=2" -ar 48000 -ac 1 partes/tmp/alt.wav; cp partes/tmp/alt.wav assets/voice/$k.wav; done
# colas mudas afuera y cada voz a la misma sonoridad (momentánea máxima -16; las cortas y las de golpes, por pico)
for f in assets/voice/*.wav; do
  ffmpeg -loglevel error -y -i $f -af "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/n.wav
  M=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af "aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | awk '{print $2}' | sort -g | tail -1)
  ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "volume=$(echo "-16 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 $f
  python3 partes/deglitch.py $f $f > /dev/null   # (r1) el silenceremove de acá arriba vuelve a dejar la muestra en cero
done
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b-0.01) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/rec/pal-18-adriana-a.json","assets/voice/palabras-a18.json",1.09);
esc("partes/rec/pal-10-narrador-b.json","assets/voice/palabras-nar.json",1.0);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
