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
# se eligieron juntas 01, 12 y 14; 02 con 15; 03 con 16; 04, 13 y 17 (misma caída al final)
v 01-ruso-d      u1  1.0                       # "¿Está el que paga?" (P1 y P2)
v 02-hector-b    h2  1.0                       # "No está." (P1, P2, P3 y Q4: el mismo audio)
v 03-ruso-d      u3  1.0                       # "¿Y vos quién sos?" (P1 y Q4)
v 04-hector-b    h4  1.0                       # "El que recibe."
v 05-hector-a    h5  0.95                      # "Hoy no."
v 06-ruben-a     r6  1.08 0.48:0.62:0.06       # "Héctor."
v 07-ruben-a     r7  1.0                       # "Decile que vine."
v 08-hector-a    h8  1.0                       # "Se va a alegrar."
v 09-narrador-a  narrador 1.0                  # el cartel
v 10-ruso-b      u10 1.0                       # "¿El celular del que paga?"
v 11-hector-b    h11 1.0                       # "Me lo dejó."
v 12-ruso-b      u12 1.0                       # "¿Está el que recibe?"
v 13-hector-b    h13 1.0                       # "El que paga."
v 14-proveedor-b p14 1.0                       # "¿Está el que paga?"
v 15-ruben-b     r15 1.0                       # "No está."
v 16-proveedor-b p16 1.0                       # "¿Y vos quién sos?"
v 17-ruben-b     r17 0.95                      # "El que cobra."
v 18-ruben-c     r18 1.07                      # "Comentá PAGADO y te mando cómo funciona." (r1: toma nueva: la "tá" es lo más fuerte y agudo de la palabra)
# (r1) el Ruso en el mismo registro en las dos frases espejo: u1 baja 2 semitonos y u12 sube 1, sin cambiar la duración
for q in "u1 0.890899" "u12 1.059463"; do set -- $q; ffmpeg -loglevel error -y -i assets/voice/$1.wav -af "rubberband=pitch=$2:pitchq=quality:transients=crisp:formant=preserved:window=short" -ar 48000 -ac 1 partes/tmp/rb.wav && cp partes/tmp/rb.wav assets/voice/$1.wav; done
# colas mudas afuera y cada voz a la misma sonoridad (momentánea máxima -16; las cortas y las de golpes, por pico)
for f in assets/voice/*.wav; do
  ffmpeg -loglevel error -y -i $f -af "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/n.wav
  M=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af "aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | awk '{print $2}' | sort -g | tail -1)
  ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "volume=$(echo "-16 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 $f
  python3 partes/entrada.py $f; python3 partes/desclic.py $f; python3 partes/deglitch.py $f $f > /dev/null   # (r1) el silenceremove de acá arriba vuelve a dejar la muestra en cero
done
python3 partes/golpe.py assets/voice/u1.wav 5 5 0 0.06; python3 partes/golpe.py assets/voice/r17.wav 6 1.5 0.15 0.32   # (r1) golpes de la toma
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b-0.01) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/tmp/pal-18-ruben-c.json","assets/voice/palabras-r18.json",1.07);
esc("partes/tmp/pal-09-narrador-a.json","assets/voice/palabras-nar.json",1.0);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
