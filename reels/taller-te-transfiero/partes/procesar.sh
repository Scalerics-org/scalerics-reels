#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
#   v <toma> <salida> <atempo> [a:b:s ...]: recorta cada silencio interno [a, b] (segundos de la toma) a s segundos
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
v() {
  local in=partes/rec/$1.wav out=assets/voice/$2.wav at=$3; shift 3
  local fc="" n=0 prev=0 cat=""
  for c in "$@"; do
    IFS=: read a b s <<< "$c"
    fc+="[0]atrim=$prev:$a,asetpts=PTS-STARTPTS,afade=t=out:st=$(printf "%.3f" $(echo "$a-$prev-0.025" | bc)):d=0.025[p$n];anullsrc=r=48000:cl=mono,atrim=0:$s[s$n];"
    cat+="[p$n][s$n]"; prev=$b; n=$((n+1))
  done
  fc+="[0]atrim=$prev,asetpts=PTS-STARTPTS$([ $n -gt 0 ] && echo ",afade=t=in:st=0:d=0.02")[pf];${cat}[pf]concat=n=$((2*n+1)):v=0:a=1,atempo=$at"
  ffmpeg -loglevel error -y -i $in -filter_complex "$fc" -ar 48000 -ac 1 $out
}
v ${W1:-01-walter-a}    w1  1.0                                     # Walter (Umbriel) "¿Cuánto es, Óscar?" (se reusa en Q1)
v ${O2:-02-oscar-c}     o2  1.12                                    # Óscar (Charon) "Dieciocho mil cuatrocientos."
v ${W3:-03-walter-a}    w3  1.0                                     # Walter "Te transfiero."
v ${O4:-04-oscar-c}     o4  1.05 0.493:0.697:0.28                    # Óscar "Nada. Andá con cuidado." (Q1: solo "Andá con cuidado.", o4b)
v ${G5:-05-graciela-e}  g5  1.0                                     # Graciela (Gacrux) "Te transfiero a la noche."
v ${D6:-06-daniel-c}    d6  1.0  0.044:0.198:0.0                    # Daniel (Schedar) "Te transfiero mañana."
v ${M7:-07-maxi-b}      m7  1.15 0.623:0.962:0.12                                    # Maxi (Puck) "Jefe, ¿transfirieron?" (se reusa en Q3)
v ${O8:-08-oscar-b}     o8  1.0                                     # Óscar "Está cargando."
v ${H9:-09-hugo-e}      h9  1.0  0.51:0.719:0.15                   # Hugo (Sadachbia) "Óscar, son sesenta y cuatro mil." (se reusa en Q4)
v ${O10:-10-oscar-b}    o10 1.0                                     # Óscar "Te transfiero." (EL remate; se reusa en Q4)
v ${H11:-11-hugo-a}     h11 1.0                                     # Hugo "Sos el quinto hoy."
v ${O13:-13-oscar-f}    o13 1.0                                     # Óscar "Te llegó al celular."
# d14 · Daniel "Uh, cierto. Ahí va." (r3): 14-daniel-b. v() no sirve para recortar la cabeza de una toma (afade con st negativo:
# ffmpeg fallaba y quedaba el wav viejo, 14-daniel-c, que suena "Por cierto"). Cabeza fuera en 0,14 s (la voz arranca en ~0,17),
# el silencio interno 1,177-1,53 a 0,12 s, ×1,08. STT sin sesgo: "un cierto / es cierto / y cierto ahí va", nunca "Por".
ffmpeg -loglevel error -y -i partes/rec/${D14:-14-daniel-b}.wav -filter_complex "[0]atrim=0.14:1.177,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.015,afade=t=out:st=1.012:d=0.025[p0];anullsrc=r=48000:cl=mono,atrim=0:0.12[s0];[0]atrim=1.53,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.02[pf];[p0][s0][pf]concat=n=3:v=0:a=1,atempo=1.08" -ar 48000 -ac 1 assets/voice/d14.wav
v ${O15:-15-oscar-b}    o15 1.05 0.542:1.024:0.28                   # Óscar "Ya cargó. Todos."
v ${H16:-16-hugo-a}     h16 1.05 0.428:0.684:0.2                   # Hugo "¿Ya? Sos el primero."
v ${O17:-17-oscar-c}    o17 1.1 0.392:0.556:0.1                    # Óscar a cámara "Comentá COBRO y te mando cómo funciona para tu taller."
# (r1) w1 sin la cola de vocal después de "Óscar" (el STT oía "Óscaro"): corte en 0,84 s con fundido
ffmpeg -loglevel error -y -i assets/voice/w1.wav -af "atrim=0:0.84,afade=t=out:st=0.81:d=0.03" -ar 48000 -ac 1 partes/tmp/w1c.wav && mv partes/tmp/w1c.wav assets/voice/w1.wav
# (r1) el narrador nuevo: "Un link de pago más tarde." (Rasalgethi, 12-narrador-e, sin el silencio inicial, ×1,1)
ffmpeg -loglevel error -y -i partes/rec/12-narrador-e.wav -af "atrim=start=0.2,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.02,atempo=1.15" -ar 48000 -ac 1 assets/voice/narrador.wav
# o4b: "Andá con cuidado." (la segunda mitad de o4, para Q1)
ffmpeg -loglevel error -y -i partes/rec/${O4:-04-oscar-c}.wav -af "atrim=start=0.68,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.02" -ar 48000 -ac 1 assets/voice/o4b.wav
node ../../herramientas/tiempos.mjs assets/voice/o17.wav partes/17-oscar.txt assets/voice/palabras-o17.json 2>&1 | grep -i "oyó"
node ../../herramientas/tiempos.mjs assets/voice/narrador.wav partes/12-narrador.txt assets/voice/palabras-nar.json 2>&1 | grep -i "oyó"
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
