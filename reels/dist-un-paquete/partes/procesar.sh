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
CH=${CH:-0.96}   # Chela: medio semitono más grave (asetrate) para sumarle años; el tempo se compensa con atempo
v ${C1:-01-chela-a}   c1  1.2  0.65:0.915:0.1            # Chela "Querido, ¿me vendés un paquete de fideos?" (b y Sulafat agregan "un paquete claro")
v ${R2:-02-ruben-b}   r2  1.15                             # Rubén "Vendemos por mayor, señora."
v ${C3:-03-chela-a}   c3  1.16 0.80:1.05:0.16            # Chela "Soy mayor. Tengo setenta y cuatro."
v ${R4:-04-ruben-a}   r4  1.13 0.74:0.905:0.1                             # Rubén "Por fardo. Vienen veinte."
v ${C5:-05-chela-a}   c5  1.0                              # Chela "¿Y medio paquete?"
v ${N6:-06-nico-c}    n6  1.09                             # Nico "Jefe, este quería por mayor." (a y b: "y te quería")
v ${R7:-07-ruben-b}   r7  1.14 0.90:1.36:0.1            # Rubén "¡Por fin! ¿Qué le dijiste?"
v ${N8:-08-nico-b}    n8  1.06 0.45:0.925:0.3            # Nico "Nada. Estábamos con la señora." (la a no dice "Nada")
v ${C9:-09-chela-a}   c9  1.0                              # Chela "¿Y mi paquete?"
v ${C10:-10-chela-a}  c10 1.12 0.70:1.045:0.16           # Chela "Ah, no. Yo quería moñitas."
ffmpeg -loglevel error -y -i partes/rec/12-nico-b.wav -af "atrim=0:2.955,afade=t=out:st=2.92:d=0.03" partes/rec/12-nico-b-corta.wav   # (r1) sin ", cuatro cantinas": corte en el silencio de 2,95
v ${N12:-12-nico-b-corta} n12 1.12 1.09:1.49:0.14   # Nico "Sergio, soy Nico. Fideos, arroz y aceite, cuatro cantinas."
v ${S13:-13-sergio-b} s13 1.05 0.505:0.79:0.14            # Sergio "Eso. Por mayor."
v ${R14:-14-ruben-c}  r14 1.0                              # Rubén "Que lo diga otra vez."
v ${H15:-15-hector-a} h15 1.13 0.585:1.055:0.18          # Héctor "Rubén, ¿me la mandaste vos?" (la b: "me la mandas todos")
v ${R16:-16-ruben-c}  r16 1.0                              # Rubén "De nada." (a, b: "dida"; d: "de verdad")
v ${R17:-17-ruben-b}  r17 1.14                             # Rubén "Comentá mayor y te mando cómo funciona para tu distribuidora."
# recorte de puntas (umbral -36 dB) + Chela más grave
for k in c1 r2 c3 r4 c5 n6 r7 n8 c9 c10 n12 s13 r14 h15 r16 r17; do
  g=""; case $k in c*) g="asetrate=$(echo "48000*$CH/1" | bc | cut -d. -f1),aresample=48000,atempo=$(echo "scale=5;1/$CH" | bc),";; esac
  ffmpeg -loglevel error -y -i assets/voice/$k.wav -af "${g}silenceremove=start_periods=1:start_threshold=-36dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-38dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/x.wav && mv partes/tmp/x.wav assets/voice/$k.wav
done
# el cartel: "Un agente de IA más tarde." (Rasalgethi), reusado de reels/abren-hoy-completo
cp ../abren-hoy-completo/assets/voice/narrador.wav partes/narrador-original.wav
ffmpeg -loglevel error -y -i partes/narrador-original.wav -af "silenceremove=start_periods=1:start_threshold=-36dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-38dB:start_silence=0.05,areverse,atempo=1.3" -ar 48000 -ac 1 assets/voice/nar.wav
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
