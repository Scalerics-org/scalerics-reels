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
# Elegidas por partes/rec/medidas.tsv (25-12; STT una sola vez, sin oído humano)
v 01-ruso-b  u1  1.1   # "Cerrado por licencia."
v 02-ruben-b r2  1.06   # "¿Quién cierra en enero?"
v 03-ruso-a  u3  1.06   # "Todos, jefe."
v 04-ruben-a r4  1.12   # "Héctor no cierra nunca."
v 05-ruso-c  u5  1.12 0.58:1.01:0.26   # "Rubén: te avisé." (r1)
v 06-ruben-a r6  1.0                         # "¿Cuándo?"
ffmpeg -loglevel error -y -i partes/rec/07-ruso-b.wav -af "atrim=0.2:2.42,asetpts=PTS-STARTPTS" -ar 48000 -ac 1 partes/rec/07-ruso-bx.wav   # la toma repetía "en diciembre" al final: afuera
v 07-ruso-bx u7  1.1  0.89:1.40:0.22   # "En diciembre. Dos veces."
v 08-ruben-a r8  1.0                         # "¿A mí?"
v 09-ruso-a  u9  1.0                         # "Sí, a vos."
v 10-ruso-a  u10 1.1   # "Saludos al Ruso."
v 11-ruben-a r11 1.13   # "Los fideos pasearon más que yo."
v 13-hector-c h13 1.12 0.70:0.99:0.20   # "Por fin. Alguien que anota." (r1)
v 14-ruben-a r14 1.0                         # "¿No parás?"
v 15-ruso-b  u15 1.08   # "Están de licencia."
v 16-ruben-d r16 1.0  0.60:0.76:0.14   # "Pará. Hay un cartel." (r1)
v 17-ruso-c  u17 1.04 0.43:0.79:0.27   # "Rubén: gracias por preguntar."
v 18-ruso-a  u18 1.08 0.57:0.87:0.22   # "¿Y vos, cuándo cerrás?"
v 19-hector-a h19 1.0   # "¿Ya?" (r1)
v 20-ruso-a  u20 1.05   # "Dijiste el dieciocho."
v 21-nico-a  n21 1.08   # "¿Se tomó licencia?"
v 22-ruso-a  u22 1.0                         # "Media hora."
v 23-ruben-e r23 1.22 1.10:1.37:0.08   # "Comentá ENERO y te mando cómo funciona para tu distribuidora." (r1)
v 12-narrador-b narrador 1.12                # el cartel
# colas mudas afuera y cada voz a la misma sonoridad (momentánea máxima -16; las cortas y las de golpes, por pico)
for f in assets/voice/*.wav; do
  ffmpeg -loglevel error -y -i $f -af "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/n.wav
  M=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af "aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | awk '{print $2}' | sort -g | tail -1)
  ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "volume=$(echo "-16 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 $f
  python3 partes/deglitch.py $f $f > /dev/null   # (r1) el silenceremove de acá arriba vuelve a dejar la muestra en cero
done
cp -n partes/tmp/pal-23-ruben-*.json partes/tmp/pal-12-narrador-b.json partes/rec/ 2>/dev/null   # respaldo en git
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b-0.01) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/rec/pal-23-ruben-e.json","assets/voice/palabras-r23.json",1.22,[[1.10,1.37,0.08]]);
esc("partes/rec/pal-12-narrador-b.json","assets/voice/palabras-nar.json",1.12);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
