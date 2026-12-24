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
# Elegidas leyendo partes/rec/medidas.tsv (24-12; STT medido una sola vez, sin oído humano)
v 01-leandro-b  l1  1.07                      # "Mauro, el lunes arranco." (P1 y Q3)
v 02-mauro-c    m2  1.0 0.29:0.43:0.05       # "Hoy es lunes." (P1 y Q3)
v 03-leandro-b  l3  1.0                      # "El otro." (P1 y Q3)
v 04-leandro-d  l4  1.0 1.12:1.22:0.2         # "¿De nueve a doce? ¡Llego!" (r1: la LLE más larga y fuerte, medida por la revisión de sonido)
v 05-leandro-b  l5  1.07                      # "Anoche vine. Decía hasta las doce."
v 06-mauro-a    m6  1.07 1.07:1.61:0.36       # "Del mediodía. ¿Te anoto?"
v 07-leandro-a  l7  1.0 0.40:0.87:0.34       # "No. Ya se me pasó."
v 08-mauro-b    m8  1.0                      # "El otro."
v 09-leandro-a  l9  1.0 0.73:1.10:0.28       # "Este lunes. Y pago."
v 10-leandro-b  l10 1.07 0.75:1.18:0.38       # "Uy. Este lunes."
v 11-mauro-a    m11 1.0 0.74:1.19:0.34       # "¿Leandro? ¿Pagó?"
v 12-mauro-b    m12 1.0 0.47:0.84:0.26       # "Este. Lo elegiste vos."
v 13-leandro-a  l13 1.06                      # "Mauro… el lunes vuelvo."
v 14-mauro-b    m14 1.0                      # "El miércoles."
v 15-mauro-c    m15 1.16 0.55:0.70:0.08 1.51:1.65:0.05 2.21:2.27:0.03   # "Comentá ARRANCO y te mando cómo funciona para tu gimnasio."
# P4c: el mismo audio de la 01 sin "Mauro,"
ffmpeg -loglevel error -y -i assets/voice/l1.wav -af "atrim=0.705,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.012" -ar 48000 -ac 1 assets/voice/l1c.wav
# colas mudas afuera y cada voz a la misma sonoridad (momentánea máxima -16)
for f in assets/voice/*.wav; do case $f in *narrador*) continue;; esac
  ffmpeg -loglevel error -y -i $f -af "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/n.wav
  M=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af "aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | awk '{print $2}' | sort -g | tail -1)
  ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "volume=$(echo "-16 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 $f
done
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b-0.01) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/tmp/pal-15-mauro-c.json","assets/voice/palabras-m15.json",1.16,[[0.55,0.7,0.08],[1.51,1.65,0.05],[2.21,2.27,0.03]]);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
