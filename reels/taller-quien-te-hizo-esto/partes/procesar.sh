#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
#   v <toma> <salida> <atempo> [a:b:s ...]: recorta cada silencio interno [a, b] (segundos de la toma) a s segundos
cd "$(dirname "$0")/.."
rm -f assets/voice/*.wav; mkdir -p assets/voice partes/tmp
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
# Elegidas por partes/rec/medidas.tsv (30-12; STT una sola vez, sin oído humano), el tono (f0.py) y los silencios
v 01-walter-b   w1  1.0                       # "Está crudo."
v 02-susana-a   s2  1.0                       # "Está seco."
v 03-fabian-a   f3  1.0                       # "Son iguales."
v 04-fabian-a   f4  1.06 0.689:0.971:0.1      # "Los dos, a punto."
v 05-raul-a     r5  1.0                       # "¿A punto de qué?"
v 06-fabian-a   f6  1.08 0.411:0.846:0.14 1.348:2.056:0.3   # "Uno, más. El otro, menos."
v 07-raul-a     r7  1.0                       # "¿Cómo lo descocino?"
v 08-walter-a   w8  1.0                       # "Ahora está seco."
v 09-susana-b   s9  1.0                       # "Ahora está crudo."
v 10w-walter-b  cw  1.0                       # "Está frío." (a coro: coro.py)
v 10s-susana-b  cs  1.0
v 11-raul-a     r11 1.0 0.282:0.653:0.18      # "¿Y? ¿A punto?"
v 12-fabian-a   f12 1.0                       # "De irse."
v 13-narrador-b narrador 1.1 0.656:0.831:0.06 2.122:2.406:0.12   # el cartel
v 14-walter-b   w14 1.0                       # "A punto." (elige)
v 15-susana-b   s15 1.0                       # "A punto." (elige)
v 16-fabian-b   f16 1.1 0.673:0.854:0.08     # "Raúl, dos a punto."
v 17-raul-a     r17 1.0                       # "Son distintos."
v 18-walter-b   w18 1.0                       # "A punto." (prueba)
v 19-susana-a   s19 1.0 0.147:0.379:0.1       # "A punto." (prueba)
v 28-walter-b   w20 1.0                       # "El tuyo está crudo." (r1)
v 29-susana-a   s21 1.0  0.912:1.035:0.08     # "El tuyo está seco." (r1)
v 22-fabian-a   f22 1.0                       # "Buen provecho." (r1: vuelve)
v 23-fabian-c   f23 1.08                      # "¿Cómo venís, Raúl?"
v 24-raul-b     r24 1.08 0.231:0.438:0.09      # "A punto."
v 25-fabian-a   f25 1.0                       # "¿A punto de qué?"
v 26-raul-b     r26 1.0                       # "De irme."
v 27-raul-a     r27 1.08 1.095:1.393:0.1      # "Comentá JUGOSO y te mando cómo funciona."
# colas mudas afuera y cada voz a la misma sonoridad (momentánea máxima -16; las cortas y las de golpes, por pico)
for f in assets/voice/*.wav; do
  ffmpeg -loglevel error -y -i $f -af "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/n.wav
  M=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af "aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | awk '{print $2}' | sort -g | tail -1)
  ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "volume=$(echo "-16 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 $f
  python3 partes/entrada.py $f; python3 partes/desclic.py $f; python3 partes/deglitch.py $f $f > /dev/null   # (r1) el silenceremove de acá arriba vuelve a dejar la muestra en cero
done
ffmpeg -loglevel error -y -i assets/voice/f12.wav -af "volume='if(lt(t,0.12),2.4,if(lt(t,0.16),2.4-1.4*(t-0.12)/0.04,1))':eval=frame" partes/tmp/f12.wav && mv partes/tmp/f12.wav assets/voice/f12.wav   # (r1) el "De" de "De irse." estaba 18 dB abajo
ffmpeg -loglevel error -y -i assets/voice/s21.wav -af "volume='if(lt(t,0.93),1,if(lt(t,0.97),1+1.24*(t-0.93)/0.04,2.24))':eval=frame,alimiter=limit=0.89:level=false" partes/tmp/s21.wav && mv partes/tmp/s21.wav assets/voice/s21.wav   # (r2) la "co" de "seco", +7 dB
python3 partes/coro.py; rm assets/voice/c[ws].wav   # Walter y Susana a coro, alineados en la "f"
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b-0.01) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/rec/pal-27-raul-a.json","assets/voice/palabras-r27.json",1.08,[[1.095,1.393,0.1]]);
esc("partes/rec/pal-13-narrador-b.json","assets/voice/palabras-nar.json",1.1,[[0.656,0.831,0.06],[2.122,2.406,0.12]]);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
