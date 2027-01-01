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
# Elegidas leyendo partes/rec/medidas.tsv (01-01; STT medido una sola vez, sin oído humano)
v 01-graciela-a  g1  1.0                        # "¿Cuánto sale?" (P1 y Q1)
v 02-paola-b     pa2 1.06                       # "Te lo digo por privado." (P1 y P2)
v 03-paola-d     pa3 1.14 0.43:0.83:0.07 1.87:2.30:0.07   # susurro de verdad: "Mil quinientos noventa." (P1c y P3)
v 04-graciela-a  g4  1.12 0.64:1.125:0.2        # "Gracias. Lo pienso."
v 05-walter-a    w5  1.0                        # "¿Cuánto sale?" (P2 y Q2)
v 06-graciela-a  g6  1.08                       # "No te puedo decir."
v 07-mica-a      mi7 1.0                        # "Pao, ¿cuánto sale?"
v 08-paola-b     pa8 1.12                       # "Trabajás acá, Mica."
v 09-mica-a      mi9 1.08                       # "Y nunca me lo dijiste."
v 10-graciela-c  g10 1.15                       # "¡Ah, lo dice!"
v 11-walter-a    w11 1.08                       # "Mil quinientos noventa."
v 12-walter-b    w12 1.0                        # "¿Se puede decir?"
v 13-paola-a     pa13 1.18                       # "Está en la página, Walter."
v 14-mica-m      mi14 1.13 0.483:0.752:0.09                      # "Pao, ¿y estos nueve?"
v 15-paola-a     pa15 1.0                       # "Vieron el precio."
v 16-graciela-a  g16 1.14 1.10:1.33:0.14         # "Me la regalo yo. Hoy cumplo años."
v 17-paola-b     pa17 1.1                      # "¡Felicidades! ¿Cuántos?"
v 18-graciela-a  g18 0.9                        # "Te lo digo por privado." (remate)
v 19-paola-b     pa19 1.0                       # "¡No te creo!" (detrás de la cortina)
v 20-paola-a     pa20 1.07 0.47:0.71:0.12 1.26:1.46:0.1        # "Comentá PRIVADO, y eso sí te lo mando por privado."
# (r1) el "Mil" del susurro, 5 dB arriba: el STT no lo oía en la toma
ffmpeg -loglevel error -y -i assets/voice/pa3.wav -af "volume='1+0.78*(1-clip((t-0.33)/0.05,0,1))':eval=frame,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 partes/tmp/mil.wav && cp partes/tmp/mil.wav assets/voice/pa3.wav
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
esc("partes/tmp/pal-20-paola-a.json","assets/voice/palabras-pa20.json",1.07,[[0.47,0.71,0.12],[1.26,1.46,0.1]]);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
