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
# Elegidas por partes/rec/medidas.tsv (26-12; STT una sola vez, sin oído humano) y la onda (partes/golpes.py)
v 01-graciela-b g1  1.15 0.95:1.53:0.21      # "Vino una chica. Me lo deja a menos." (P1; la primera frase es g1a, abajo: Q2)
v 02-nico-a     n2  1.18                     # "Jefe, hay otra distribuidora."
v 03-ruben-a    r3  1.05                     # "Bajale el precio."
v 04-graciela-b g4  1.10                     # "Vino un muchacho."
v 05-nati-a     a5  1.18                     # "Jefe, hay otra distribuidora."
ffmpeg -loglevel error -y -ss 1.15 -i partes/rec/06-ruben-b.wav -af afade=t=in:d=0.01 -ar 48000 -ac 1 partes/rec/06-ruben-bc.wav   # sin "Bajale." (plan: es lo que se corta si la parte 1 se alarga)
v 06-ruben-bc   r6  1.0                      # "A ver quién se funde primero."
v 07-nico-a     n7  1.22                     # "¡Jefe! Le saqué Graciela a la otra."
v 08-nati-a     a8  1.21                     # "Jefe… la otra me sacó a Graciela."
ffmpeg -loglevel error -y -ss 0.215 -i partes/rec/09-ruben-d.wav -af afade=t=in:d=0.01 -ar 48000 -ac 1 partes/rec/09-ruben-dc.wav   # (r1) toma nueva: el STT oye "qué otra"; la pausa, a 0,13
v 09-ruben-dc   r9  1.08 0.46:1.21:0.08                      # "¿Qué otra?" (P3 y Q3: el mismo audio)
v 10-nico-a     n10 1.0                      # "La nuestra." (P3 y Q2: el mismo audio)
v 11-ruben-a    r11 1.18 1.24:1.58:0.22      # "Corrimos solos. Y salimos segundos."
v 12-graciela-a g12 1.13 0.72:1.02:0.10      # "Rubén, ¿quién viene el lunes?" (P5 y Q5: el mismo audio)
v 15-nati-a     a15 1.10                     # "Te atiende Nico. Le aviso."
v 16-nati-b     a16 1.22                     # "¡Jefe! Le saqué Walter a la otra."
v 17-ruben-a    r17 1.0 0.54:0.96:0.22      # "Ahora sí. Salimos primeros."
v 18-nati-a     a18 1.0                      # "La de verdad."
v 19-ruben-b    r19 1.05 0.56:1.06:0.28      # "Nico. Al mismo precio."
v 20-graciela-a g20 1.0                      # "Había que probar."
ffmpeg -loglevel error -y -i partes/rec/21-ruben-a.wav -af "atrim=0:2.72,afade=t=out:st=2.68:d=0.04" -ar 48000 -ac 1 partes/rec/21-ruben-ac.wav   # (r1) hasta "cómo funciona"; "para tu distribuidora" va en la tarjeta
v 21-ruben-ac   r21 1.08                     # "Comentá VENDEDORES y te mando cómo funciona"
v 13-narrador   narrador 1.16                # el cartel (la toma de dist-cartera)
# colas mudas afuera y cada voz a la misma sonoridad (momentánea máxima -16; las cortas y las de golpes, por pico)
for f in assets/voice/*.wav; do
  ffmpeg -loglevel error -y -i $f -af "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/n.wav
  M=$(ffmpeg -hide_banner -nostats -i partes/tmp/n.wav -af "aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128" -f null - 2>&1 | grep -o "M: *-[0-9.]*" | awk '{print $2}' | sort -g | tail -1)
  ffmpeg -loglevel error -y -i partes/tmp/n.wav -af "volume=$(echo "-16 - ($M)" | bc)dB,alimiter=limit=0.89:level=false" -ar 48000 -ac 1 $f
  python3 partes/deglitch.py $f $f > /dev/null   # (r1) el silenceremove de acá arriba vuelve a dejar la muestra en cero
done
node -e '
const fs=require("fs");
const esc=(src,dst,k,cortes=[])=>{const p=JSON.parse(fs.readFileSync(src,"utf8"));const f=(s)=>{let d=0;for(const [a,b,n] of cortes) if(s>=b-0.01) d+=(b-a)-n; return (s-d)/k;};const L=(p.words||p).map(w=>({...w,start:f(w.start??w.a),end:f(w.end??w.b)}));fs.writeFileSync(dst,JSON.stringify(L));};
esc("partes/rec/pal-21-ruben-a.json","assets/voice/palabras-r21.json",1.08);
'
# la primera frase de g1, sola (Q2): el MISMO audio
ffmpeg -loglevel error -y -i assets/voice/g1.wav -af "atrim=0:0.91,afade=t=out:st=0.86:d=0.05" -ar 48000 -ac 1 assets/voice/g1a.wav
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
