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
  fc+="[0]atrim=$prev,asetpts=PTS-STARTPTS$([ $n -gt 0 ] && echo ",afade=t=in:st=0:d=0.01")[pf];${cat}[pf]concat=n=$((2*n+1)):v=0:a=1,atempo=$at${PI:+,rubberband=pitch=$PI:pitchq=quality:transients=smooth}"
  ffmpeg -loglevel error -y -i $in -filter_complex "$fc" -ar 48000 -ac 1 $out
}
# Elegidas por partes/rec/medidas.tsv y partes/f0.py (25-12; STT una sola vez, sin oído humano). PI = tono (rubberband): María José más aguda, María
# Noel y María del Carmen más graves, para que las tres Marías no se confundan
MJ=1.06 MN=1.0 MC=0.96   # (r1) MN de 0,9 a 1,0: quedaba a 2 semitonos de María del Carmen
v 01-lorena-b l1 1.0                          # "¿María?"
PI=$MJ v 02-mariajose-b j2 1.0                # "¡Yo!" x 3
PI=$MN v 03-marianoel-e n3 1.0
PI=$MC v 04-mariacarmen-b c4 1.0
v 05-lorena-b l5 1.0                          # "¿Qué María?"
PI=$MJ v 06-mariajose-b j6 1.12               # "María José."
PI=$MN v 07-marianoel-f n7 1.0                # "María Noel."
PI=$MC v 08-mariacarmen-a c8 1.12             # "María del Carmen."
v 09-lorena-b l9 1.0                          # "Acá dice María.": "Acá dice" de la b y "María." de la a (r1: el STT oía "Manía")
ffmpeg -loglevel error -y -i partes/rec/09-lorena-b.wav -i partes/rec/09-lorena-a.wav -filter_complex "[0]atrim=0:0.68,asetpts=PTS-STARTPTS,afade=t=out:st=0.655:d=0.025[a];[1]atrim=1.2,asetpts=PTS-STARTPTS,afade=t=in:d=0.012,atempo=1.15[b];[a][b]concat=n=2:v=0:a=1" -ar 48000 -ac 1 assets/voice/l9.wav
PI=$MN v 10-marianoel-e n10 1.12 1.03:1.26:0.14 1.86:2.07:0.12   # "Llamé el lunes. Me dijiste: ya te tengo."
PI=$MJ v 11-mariajose-b j11 1.18              # "A mí también."
v 12-lorena-a l12 1.0 0.38:0.71:0.4           # "Claro. María ya estaba."
PI=$MC v 13-mariacarmen-b c13 1.08 0.75:1.45:0.5   # "Divina. Pero yo venía a depilarme."
PI=$MJ v 14-mariajose-a j14 1.05              # "La mascarilla era mía."
v 15-mario-b m15 1.04 0.44:0.88:0.24 1.98:2.47:0.5   # "Perdón. Yo tenía a las tres. Mario."
v 16-lorena-c l16 1.0                         # "Era una o."
PI=1.06 v 18-marianoel-h n18 1.1 1.83:2.35:0.26   # (r1) "A las tres, ocupado. A las cuatro, entonces."
v 19-lorena-b l19 1.0                         # "¿Mario?"
v 20-mario-c m20 1.0 0.38:0.78:0.2            # "Con o."
v 21-lorena-a l21 1.06 0.43:0.82:0.26 1.8:2.04:0.16   # "Con o. Limpieza facial, una hora."
v 22-lorena-b l22 1.0                         # "¿María Noel?"
v 23-lorena-b l23 1.0                         # "¿María José?"
v 24-lorena-a l24 1.0                         # "¿Y la depilación?"
PI=$MC v 25-mariacarmen-a c25 1.06 0.72:1.62:0.24   # "También. La mascarilla la agregué yo." (r1: en la a, "-gué" marca el acento)
v 26-lorena-b l26 1.07                        # "Comentá MARÍA y te mando cómo funciona para tu centro."
# colas mudas afuera y cada voz a la misma sonoridad (momentánea máxima -16; las cortas y las de golpes, por pico)
for f in $(ls assets/voice/*.wav | grep -v narrador); do
  ffmpeg -loglevel error -y -i $f -af "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/n.wav
  M=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af "aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | awk '{print $2}' | sort -g | tail -1)
  ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "afade=t=in:d=0.008,volume=$(echo "-16 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 $f
  python3 partes/deglitch.py $f $f > /dev/null   # (r1) el silenceremove de acá arriba vuelve a dejar la muestra en cero
done
cp ../estetica-turnos/assets/voice/narrador.wav partes/tmp/nar.wav && python3 partes/deglitch.py partes/tmp/nar.wav assets/voice/narrador.wav > /dev/null
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b-0.01) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/tmp/pal-26-lorena-b.json","assets/voice/palabras-l26.json",1.07);
'
cp partes/tmp/pal-26-lorena-b.json partes/rec/ 2>/dev/null
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
