#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
#   v <toma> <salida> <atempo> [a:b:s ...]: recorta cada silencio interno [a, b] (segundos de la toma) a s segundos
# Elegidas leyendo partes/rec/medidas.tsv (STT medido una sola vez; acá no se vuelve a llamar al STT).
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
v() {
  local in=partes/rec/$1.wav out=assets/voice/$2.wav at=$3; shift 3
  local fc="" n=0 prev=0 cat=""
  for c in "$@"; do
    IFS=: read a b s <<< "$c"
    fc+="[0]atrim=$prev:$a,asetpts=PTS-STARTPTS$([ $n -gt 0 ] && echo ",afade=t=in:st=0:d=0.01"),afade=t=out:st=$(printf "%.3f" $(echo "$a-$prev-0.025" | bc)):d=0.025[p$n];anullsrc=r=48000:cl=mono,atrim=0:$s[s$n];"
    cat+="[p$n][s$n]"; prev=$b; n=$((n+1))
  done
  fc+="[0]atrim=$prev,asetpts=PTS-STARTPTS$([ $n -gt 0 ] && echo ",afade=t=in:st=0:d=0.01")[pf];${cat}[pf]concat=n=$((2*n+1)):v=0:a=1,atempo=$at"
  ffmpeg -loglevel error -y -i $in -filter_complex "$fc" -ar 48000 -ac 1 $out
}
# Elegidas leyendo partes/rec/medidas.tsv (22-12; STT medido una sola vez, sin oído humano)
v ${W1:-01-walter-b}   w1  1.0  0.457:1.060:0.30       # Walter "Óscar. Este rayón no estaba." (la a no dice "no estaba"; P1 y Q4)
v ${O2:-02-oscar-a}    o2  1.05                         # Óscar (Charon) "Ese rayón ya estaba, Walter." (STT "razón" en las dos)
v ${W3:-03-walter-b}   w3  1.0                          # Walter "¿Y quién lo dice?" (P1 y P2)
v ${W4:-04-walter-b}   w4  1.05                         # Walter "¡Y lo dejé con medio tanque!"
v ${O5:-05-oscar-b}    o5  1.0                          # Óscar "Entró en reserva."
v ${W6:-06-walter-b}   w6  1.05                         # Walter "Y en la guantera dejé unos lentes."
v ${O7:-07-oscar-a}    o7  1.03                         # Óscar "Está bien, Walter. Lo pago yo."
v ${W8:-08-walter-b}   w8  1.0                          # Walter "¿Y los lentes?"
v ${M9:-09-maxi-a}     m9  1.0                          # Maxi (Puck) "Walter… los tenés puestos." (la pausa de "Walter…" queda: 0,34)
v ${W10:-10-walter-a}  w10 1.0                          # Walter "Ah."
v ${M11:-11-maxi-a}    m11 1.0                          # Maxi "Jefe… ese no estaba." (la b: "que se notaba")
v ${NAR:-12-narrador-b} narrador 1.0                    # narrador (Rasalgethi) "Una recepción con fotos más tarde."
v ${O13:-13-oscar-b}   o13 1.05 0.919:1.213:0.15        # Óscar "Antes de entrarlo, le damos la vuelta."
v ${O14:-14-oscar-b}   o14 1.0  1.014:1.359:0.2         # Óscar "Rayón atrás. Foto." (la a no dice "Foto")
v ${M15:-15-maxi-a}    m15 1.0  0.672:0.979:0.2         # Maxi "Reserva. Foto."
v ${W16:-16-walter-a}  w16 1.0                          # Walter "Confirmo."
v ${O17:-17-oscar-b}   o17 1.0                          # Óscar "Estaba. Lo confirmaste vos."
v ${W18:-18-walter-b}  w18 1.0                          # Walter "…Qué buena foto."
v ${M19:-19-maxi-b}    m19 1.0                          # Maxi "Walter. Foto de salida."
v ${W20:-20-walter-b}  w20 1.0                          # Walter "Con el botón, mejor." (la a no dice "mejor")
v ${O21:-21-oscar-a}   o21 1.08 0.911:1.065:0.1         # Óscar a cámara "Comentá RAYÓN y te mando…" (la b: "razón")
# las palabras de o21 y del narrador: de los pal-*.json que dejó medir-tomas.sh (sin volver a llamar al STT), escaladas
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/tmp/pal-"+(process.env.O21||"21-oscar-a")+".json","assets/voice/palabras-o21.json",1.08,[[0.911,1.065,0.1]]);
esc("partes/tmp/pal-"+(process.env.NAR||"12-narrador-b")+".json","assets/voice/palabras-nar.json",1.0);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
