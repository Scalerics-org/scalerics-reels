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
# (r1) w1: "Óscar, ¿llegó" de 01-walter-b (pausa de "Óscar," a 0,2) + "el radiador?" de 01-walter-d (la que dice "radiador"
# claro; STT de d: "Óscar soy un radiador", de b: "llegó el rallador"). (r2) Empalme en la /r/ de "radiador": b hasta 1,142
v ${G1:-01-graciela-b}  g1  1.08 1.713:2.025:0.2      # Graciela (Gacrux) "Mauro, ¿me congelás enero? Me voy a la playa." (P1 y Q1)
v ${M2:-02-mauro-a}     m2  1.0  0.482:0.703:0.15     # Mauro (Sadaltager) "Hecho. Quedás congelada."
v ${N3:-03-nacho-a}     n3  1.0  0.354:0.534:0.12     # Nacho (Achird) "¿Y a mí? Enero y febrero."
v ${S4:-04-sole-b}      s4  1.05                      # Sole (Aoede) "Yo congelo hasta que vuelva."
v ${G5:-05-graciela-d}  g5  1.05 0.657:1.241:0.15     # Graciela "Mauro, me cobraste enero."
v ${M6:-06-mauro-a}     m6  1.05 0.853:1.140:0.18     # Mauro "Imposible. Estás en el freezer."
v ${M7:-07-mauro-a}     m7  1.0                       # Mauro "…Se descongelaron."
v ${M8:-08-mauro-a}     m8  1.0                       # Mauro "¿Y Sole?"
v ${G9:-09-graciela-a}  g9  1.08 1.481:1.791:0.18     # Graciela "Se quedó en Valizas. Vende tortas fritas."
v ${NAR:-10-narrador-b} narrador 1.15 0.529:0.672:0.1 2.226:2.425:0.08   # narrador (Rasalgethi) "Un sistema de socios más tarde."
v ${M11:-11-mauro-c}    m11 1.0  0.832:0.963:0.12     # Mauro "Pausala vos. Dos toques."
v ${G12:-12-graciela-a} g12 1.0                       # Graciela "Listo. Congelada hasta febrero."
v ${S13:-13-sole-d}     s13 1.0  0.710:1.285:0.3 1.509:1.907:0.28   # Sole "¿Hasta cuándo? Y… febrero."
v ${S14:-14-sole-b}     s14 1.0  0.905:1.166:0.15     # Sole "Ah, cierto. Voy."
v ${G15:-15-graciela-a} g15 1.05                      # Graciela "Mauro, ¿me cobraste enero?"
v ${M16:-16-mauro-b}    m16 1.0  0.824:0.998:0.3      # Mauro "Enero, no. Febrero, sí." (la pausa de 0,3 antes de "Febrero, sí.")
v ${S17:-17-sole-a}     s17 1.0  0.673:0.974:0.15     # Sole "¡Volví! Traje tortas fritas."
v ${M18:-18-mauro-b}    m18 1.05 0.944:1.075:0.1      # Mauro a cámara "Comentá PAUSA y te mando…"
# las palabras de m18 y del narrador: de los pal-*.json que dejó medir-tomas.sh (sin volver a llamar al STT), escaladas
# por el atempo y corridas por los recortes internos
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/tmp/pal-"+(process.env.M18||"18-mauro-b")+".json","assets/voice/palabras-m18.json",1.05,[[0.944,1.075,0.1]]);
esc("partes/tmp/pal-"+(process.env.NAR||"10-narrador-b")+".json","assets/voice/palabras-nar.json",1.15,[[0.529,0.672,0.1],[2.226,2.425,0.08]]);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
