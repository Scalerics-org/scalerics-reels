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
# (con su "el") + d desde 0,975 (el golpe de la r): sin salto de tono en vocal.
ffmpeg -loglevel error -y -i partes/rec/01-walter-b.wav -i partes/rec/01-walter-d.wav -filter_complex "[0]atrim=0:0.453,asetpts=PTS-STARTPTS,afade=t=out:st=0.43:d=0.02[a];anullsrc=r=48000:cl=mono,atrim=0:0.2[s];[0]atrim=0.809:1.154,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.01[b];[1]atrim=start=0.963,asetpts=PTS-STARTPTS,volume=enable='lt(t,0.05)':volume=0.7[c];[a][s][b]concat=n=3:v=0:a=1[ab];[ab][c]acrossfade=d=0.012:c1=tri:c2=tri" -ar 48000 -ac 1 assets/voice/w1.wav
v ${O2:-02-oscar-a}    o2  1.08                         # Óscar (Charon) "Maxi, ¿llegó?"
v ${M3:-03-maxi-a}     m3  1.0                          # Maxi (Puck) "¿Usted lo pidió?"
v ${O4:-04-oscar-a}    o4  1.0                          # Óscar "Lo pediste vos."
v ${O5:-05-oscar-a}    o5  1.05                         # Óscar "Mañana llega, Walter."
v ${W6:-06-walter-a}   w6  1.0                          # Walter "¿Llegó?" (martes, miércoles y P3)
v ${O7:-07-oscar-a}    o7  1.0                          # Óscar "Mañana." (martes y miércoles)
v ${W8:-08-walter-b}   w8  1.05                         # Walter "El sábado me voy a La Paloma, eh."
v ${O9:-09-oscar-a}    o9  1.0                          # Óscar "Mañana." (jueves, otra toma)
v ${O10:-10-oscar-c}   o10 1.0  0.401:0.729:0.2         # Óscar "Hugo, ¿y el radiador de Walter?" (r1, toma nueva)
v ${H11:-11-hugo-a}    h11 1.0                          # Hugo (Sadachbia) "Te lo dejé el martes."
v ${M12:-12-maxi-a}    m12 1.0  0.661:1.110:0.38        # Maxi "Jefe… está sentado arriba."
v ${O13:-13-oscar-a}   o13 1.0  0.996:1.497:0.32        # Óscar "Recién, Walter. Recién."
v ${NAR:-14-narrador-a} narrador 1.08                   # narrador (Rasalgethi) "Un pedido con aviso más tarde."
v ${O15:-15-oscar-b}   o15 1.05 1.329:1.585:0.18        # Óscar "Radiador para Walter. Pedido."
v ${M16:-16-maxi-b}    m16 1.0                          # Maxi "¿Quién lo pidió?"
# (r1) o17: "Yo." de 17-oscar-b + "Dice acá." de 17-oscar-a (las dos ya medidas; en la b el "Dice" salía tragado)
ffmpeg -loglevel error -y -i partes/rec/17-oscar-b.wav -i partes/rec/17-oscar-a.wav -filter_complex "[0]atrim=0:0.525,asetpts=PTS-STARTPTS,afade=t=out:st=0.5:d=0.025[a];anullsrc=r=48000:cl=mono,atrim=0:0.28[s];[1]atrim=start=2.945,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.01[b];[a][s][b]concat=n=3:v=0:a=1" -ar 48000 -ac 1 assets/voice/o17.wav
v ${H18:-18-hugo-a}    h18 1.0  0.566:0.749:0.12        # Hugo "Óscar, el radiador."
v ${W19:-19-walter-a}  w19 1.0                          # Walter "¡Llegó!"
v ${O20:-20-oscar-a}   o20 1.05 1.378:1.613:0.16        # Óscar "Lo de Sergio viene atrasado. Ya le aviso."
v ${W21:-21-walter-a}  w21 1.0  0.590:0.808:0.14        # Walter "¡Óscar! Vine a las doce."
v ${O22:-22-oscar-b}   o22 1.0                          # Óscar "Y sale a las doce."
v ${W23:-23-walter-a}  w23 1.0                          # Walter "¡A La Paloma!"
v ${M24:-24-maxi-b}    m24 1.0  0.545:0.804:0.16        # Maxi "Jefe, ¿y la caja?"
v ${O25:-25-oscar-a}   o25 1.0  0.633:0.936:0.28        # Óscar "Tirala. Me compré un banquito." (la micro pausa queda)
v ${O26:-26-oscar-b}   o26 1.1  0.871:1.046:0.12        # Óscar a cámara "Comentá LLEGÓ y te mando…"
# las palabras de o26 y del narrador: de los pal-*.json que dejó medir-tomas.sh (sin volver a llamar al STT), escaladas
# por el atempo (los recortes internos de o26 corren las de después: se corrigen restando lo recortado)
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/tmp/pal-"+(process.env.O26||"26-oscar-b")+".json","assets/voice/palabras-o26.json",1.1,[[0.871,1.046,0.12]]);
esc("partes/tmp/pal-"+(process.env.NAR||"14-narrador-a")+".json","assets/voice/palabras-nar.json",1.08);
'
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
