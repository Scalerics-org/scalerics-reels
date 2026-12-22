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
v ${M1:-01-monica-b}   m1  1.0                          # Mónica "Gustavo, me falta una."
v ${G2:-02-gustavo-a}  g2  1.0                          # Gustavo "¿Una caja?" (la b: "una casa")
v ${M3:-03-monica-a}   m3  1.0                          # "Una baldosa."
v ${G4:-04-gustavo-a}  g4  1.0                          # "Es la misma."
v ${M5:-05b-monica-c}  m5  1.0  0.575:0.935:0.07       # "Es… prima." (r1: retoma con la s marcada, -17 dB sobre 3,5 kHz; la a no tiene s)
# (r2) 0,10 s menos en el medio de la "s", con fundido cruzado de 20 ms
ffmpeg -loglevel error -y -i assets/voice/m5.wav -filter_complex "[0]atrim=0:0.385,asetpts=PTS-STARTPTS[a];[0]atrim=0.465,asetpts=PTS-STARTPTS[b];[a][b]acrossfade=d=0.02:c1=tri:c2=tri" -ar 48000 -ac 1 partes/tmp/m5.wav && mv partes/tmp/m5.wav assets/voice/m5.wav
v ${G6:-06-gustavo-b}  g6  1.0                          # "De esa partida no queda." (la a sin "De")
v ${P7:-07-pepe-a}     p7  1.0                          # "¿Y si me paro acá?"
v ${T8:-08-tito-b}     t8  1.0  1.473:1.880:0.32        # "Quedó divino el piso. ¿Y Pepe?" (P4 y Q4)
v ${M9:-09-monica-b}   m9  1.0                          # "No lo muevas."
v ${P11:-11-pepe-b}    p11 1.0                          # "Cuatro por cuatro."
v ${M12:-12-monica-a}  m12 1.0  1.084:1.505:0.24        # "¿Trece cajas? A mí me daban doce."
v ${P13:-13-pepe-a}    p13 1.0                          # "Te faltan los cortes."
v ${G14:-14-gustavo-b} g14 1.0  0.530:1.004:0.36        # "Trece. Todas hermanas."
v ${M15:-15-monica-b}  m15 1.0                          # "Gustavo, me sobraron tres."
v ${G16:-16-gustavo-a} g16 1.0                          # "¿Tres cajas?"
v ${M17:-17-monica-b}  m17 1.0                          # "Tres baldosas."
v ${G18:-18-gustavo-a} g18 1.0                          # "Guardalas de repuesto."
v ${P19:-19-pepe-b}    p19 1.0                          # "Sentado."
v ${M20:-20-monica-b}  m20 1.0                          # "Ahora voy por la cocina."
v ${G21:-21-gustavo-b} g21 1.05 0.531:0.731:0.12        # "Comentá CAJAS y te mando…"
# el narrador del cartel: la toma de reels/tienda-paysandu (Rasalgethi)
ffmpeg -loglevel error -y -i ../tienda-paysandu/assets/voice/narrador.wav -af atempo=1.05 -ar 48000 -ac 1 assets/voice/narrador.wav
# las palabras de g21: de los pal-*.json que dejó medir-tomas.sh (sin volver a llamar al STT), escaladas
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/tmp/pal-"+(process.env.G21||"21-gustavo-b")+".json","assets/voice/palabras-g21.json",1.05,[[0.531,0.731,0.12]]);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
