#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
# Los audios que se repiten (s1 x3, g4 x3, r5 x2, g7 x2) son UN solo archivo. El narrador del cartel es la toma de
# reels/parrilla-no-vuelve/assets/voice/narrador.wav (Rasalgethi, "Una tarjeta de puntos más tarde.", 2,05 s): no se genera.
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
corta() { ffmpeg -loglevel error -y -i $1 -filter_complex "[0]atrim=0:$3,afade=t=out:st=$(printf "%.3f" $(echo "$3-0.03" | bc)):d=0.03,asetpts=PTS-STARTPTS[a];[0]atrim=$4,afade=t=in:st=0:d=0.02,asetpts=PTS-STARTPTS[b];anullsrc=r=48000:cl=mono,atrim=0:$5[s];[a][s][b]concat=n=3:v=0:a=1,${6:-anull}" -ar 48000 -ac 1 $2; }
hueco() { corta partes/rec/$1.wav assets/voice/$2.wav $3 $4 $5 "$6"; }
tal() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
tal   ${S1:-01-susana-c}    s1 "atempo=1.04"      # Susana (Vindemiatrix) "Gustavo, ¿me hacés precio de gremio?" (cuadro 0, P5 y Q1: MISMO archivo)
tal   ${G2:-02-gustavo-c}   g2                    # Gustavo (Alnilam) "¿Sos del gremio?"
tal   ${S3:-03-susana-c}    s3                    # Susana "Cambié un cuerito."
tal   ${G4:-04-gustavo-a}   g4  # (r3: se rehace desde partes/tomas con 40 ms más de arranque, ver NOTAS)  # Gustavo "Diez por ciento." (P1, P2 y P5: MISMO archivo)
tal   ${R5:-05-rulo-a}      r5 "atempo=1.07"      # Rulo (Achird) "¿Y a mí, que vengo todas las semanas?" (P2 y Q2: MISMO archivo)
tal   ${S6:-06-susana-c}    s6                    # Susana "Colega."
tal   ${G7:-07-gustavo-b}   g7                    # Gustavo "¡Rulo! ¿Qué te hicimos?" (P4 y Q4: MISMO archivo)
tal   ${R8:-08-rulo-b}      r8                    # Rulo "Nada."
tal   ${G9:-09-gustavo-c}   g9                    # Gustavo "¿Y entonces?"
tal   ${R10:-10-rulo-c}     r10                   # Rulo "Eso. Nada." (pausa interna 0,43-1,04)
tal   ${G12:-12-gustavo-c}  g12                   # Gustavo "Mejor. Sumás puntos."
tal   ${G13:-13-gustavo-a}  g13                   # Gustavo "A vos se te nota."
tal   ${S14:-14-susana-b}   s14                   # Susana "Dos puntos."
tal   ${R15:-15-rulo-a}     r15                   # Rulo "Colega."
tal   ${R16:-16-rulo-a}     r16                   # Rulo "¡Uh, la cinta!"
tal   ${R17:-17-rulo-c}     r17                   # Rulo "Me escribieron."
tal   ${G18:-18-gustavo-a}  g18 "apad=pad_dur=0.06"   # Gustavo a cámara "Comentá GREMIO y te mando cómo funciona para tu ferretería."
cp ../parrilla-no-vuelve/assets/voice/narrador.wav assets/voice/narrador.wav
node ../../herramientas/tiempos.mjs assets/voice/g18.wav partes/18-gustavo.txt assets/voice/palabras-g18.json 2>&1 | grep -i "oyó"
for k in s1:01-susana r5:05-rulo g7:07-gustavo r10:10-rulo g12:12-gustavo; do f=${k%%:*}; t=${k##*:}; echo "$f $(node ../../herramientas/tiempos.mjs assets/voice/$f.wav partes/$t.txt partes/tmp/pal-$f.json 2>&1 | grep -i "oyó")"; done
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
