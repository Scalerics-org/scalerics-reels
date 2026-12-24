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
v 01-walter-b   w1  1.08                     # "El aceite, Óscar. Nada más."
v 02-walter-a   w2  1.0                      # "Ya que estás… la luz de atrás." (P1 y Q1, el mismo audio)
v 03-oscar-a    o3  1.0                      # "Una pavada."
v 04-walter-a   w4  1.1                      # "Ya que estás… el limpiaparabrisas."
v 04-walter-b   w5p 1.0                      # "Ya que estás…" (la 05 no se entendía en ninguna de las cuatro: es el arranque de la 04-b)
ffmpeg -loglevel error -y -i assets/voice/w5p.wav -af "atrim=0:0.82,afade=t=out:st=0.76:d=0.06" -ar 48000 -ac 1 assets/voice/w5.wav; rm assets/voice/w5p.wav
v 06-walter-c   w6  1.0                      # "…el asiento."
v 07-walter-a   w7  1.0                      # "Ya que estás… la ventanilla." (se tapa en la mezcla)
v 08-maxi-b     m8  1.0                      # "¿Qué dice?" (P2d y Q3d)
v 09-oscar-f    o9  1.0                      # "Ya que estás." (arreglo final: línea nueva)
v 10-walter-b   w10 1.0                      # "¿Cuánto es?"
v 11-oscar-b    o11 1.11 1.2496:1.66:0.2     # "El aceite, Walter. Lo otro, pavadas."
v 12-maxi-a     m12 1.0                      # "Jefe… el aceite no lo hicimos."
v 13-walter-c   w13 1.0  0.27:0.70:0.3       # "Ah. ¿Entonces no te debo nada?"
v 14-narrador-d narrador 1.0                 # "Una orden más tarde." (r1: toma nueva, sin "al día")
v 15-oscar-b    o15 1.0                      # "Sumala, Maxi."
v 16-walter-b   w16 1.0                      # "Dale."
v 17-walter-a   w17 1.0                      # "¡Dale!"
v 18-oscar-c    o18p 1.0                     # "Dale." (la toma dice "Que dale": se corta el "Que", que termina en el valle de 0,17 s)
ffmpeg -loglevel error -y -i assets/voice/o18p.wav -af "atrim=0.17,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.012" -ar 48000 -ac 1 assets/voice/o18.wav; rm assets/voice/o18p.wav
v 19-maxi-b     m19 1.0                      # "Jefe… el aceite lo hicimos primero."
v 20-walter-b   w20 1.0                      # "Quedó bárbaro, Óscar. ¡Nos vemos!"
v 21-oscar-b    o21 1.05 0.69:1.37:0.3 1.60:1.68:0.02 1.85:1.95:0.02       # "Walter… ya que estás."
v 22-oscar-d    o22 1.0                      # "Pagame."
v 23-walter-d   w23p 1.0  0.60:1.26:0.1                    # "Y sí. Ya que estoy." (la toma lo dice dos veces: queda la primera)
ffmpeg -loglevel error -y -i assets/voice/w23p.wav -af "atrim=0.02:1.88,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.01,afade=t=out:st=1.78:d=0.08" -ar 48000 -ac 1 assets/voice/w23.wav; rm assets/voice/w23p.wav
v 24-oscar-b    o24 1.08 0.4965:0.72:0.12 1.2732:1.50:0.14   # "Comentá SUMA y te mando cómo funciona para tu taller."
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b-0.01) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/tmp/pal-24-oscar-b.json","assets/voice/palabras-o24.json",1.08,[[0.4965,0.72,0.12],[1.2732,1.5,0.14]]);
esc("partes/tmp/pal-14-narrador-d.json","assets/voice/palabras-nar.json",1.0);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
