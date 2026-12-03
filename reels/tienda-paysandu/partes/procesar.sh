#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas elegidas de partes/tomas/ (completar al elegir las tomas)
cd "$(dirname "$0")/.."
mkdir -p partes/tmp assets/voice
CEL="highpass=f=260,lowpass=f=4200,acompressor=threshold=-24dB:ratio=2.5:attack=4:release=80:makeup=1.5"   # audio de chat (pasabanda leve)
rec() { ffmpeg -loglevel error -y -i partes/tomas/$1.wav -af "silenceremove=start_periods=1:start_threshold=-38dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-38dB:start_silence=0.04,areverse" -ar 48000 -ac 1 partes/tmp/r-$1.wav; }
v() { rec $1; ffmpeg -loglevel error -y -i partes/tmp/r-$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
# hueco <toma> <salida> <a> <b> <silencio> [filtro]: corta el silencio interno [a, b] y deja <silencio> s
hueco() { rec $1; ffmpeg -loglevel error -y -i partes/tmp/r-$1.wav -filter_complex "[0]atrim=0:$3,afade=t=out:st=$(printf "%.3f" $(echo "$3-0.03" | bc)):d=0.03,asetpts=PTS-STARTPTS[a];[0]atrim=$4,afade=t=in:st=0:d=0.02,asetpts=PTS-STARTPTS[b];anullsrc=r=48000:cl=mono,atrim=0:$5[s];[a][s][b]concat=n=3:v=0:a=1,${6:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
hueco 01-paola-b pa1 0.6 1.0 0.24 "atempo=1.08"     # Paola (Aoede) "Graciela. Paysandú mil doscientos treinta y cuatro."
v 02-paola-b   pa2 "atempo=1.04"            # Paola "¿Y esta transferencia de quién es?" (se reusa igual en Q2)
v 03-mica-a    mi1                          # Mica (Zephyr) "De alguien que compró."
v 04-graciela-c g1 "$CEL,atempo=1.12"       # Graciela (Gacrux, audio) "Pao, ¿cuándo llega el regalo de mi nieta?" (se reusa en Q4)
v 05-paola-a   pa3                          # Paola "Ya llegó, Graciela."
v 06-graciela-c g2 "$CEL,atempo=1.1"       # Graciela (audio) "¿Seguro? No tocaron el timbre."
v 07-paola-a   pa4                          # Paola, seca "Tocaron. En Paysandú."
# (r1) g3 = 08-graciela-a ("¡Paola! ¡Es la calle!", la más clara): tres tramos de partes/rec con 0,1 s entre medio
ffmpeg -loglevel error -y -i partes/rec/08-graciela-a.wav -filter_complex "[0]atrim=0:1.43,asetpts=PTS-STARTPTS,afade=t=out:st=1.40:d=0.03[a];[0]atrim=1.66:2.16,asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st=0.47:d=0.03[b];[0]atrim=2.33,asetpts=PTS-STARTPTS,afade=t=in:d=0.02[c];anullsrc=r=48000:cl=mono,atrim=0:0.1[s1];anullsrc=r=48000:cl=mono,atrim=0:0.08[s2];[a][s1][b][s2][c]concat=n=5:v=0:a=1,$CEL,atempo=1.2" -ar 48000 -ac 1 assets/voice/g3.wav                   # Graciela (audio) "¡Paola! ¡Es la calle!"
v 09-mica-a    mi2 "atempo=1.16"            # Mica "¿Y Colonia mil cuatrocientos cincuenta?" (se reusa en Q5)
# (r1) pa5 = 10-paola-b (la "sh" de "llevala" más marcada): el hueco 1,29-1,73 de partes/rec queda en 0,2 s
ffmpeg -loglevel error -y -i partes/rec/10-paola-b.wav -filter_complex "[0]atrim=0:1.3,asetpts=PTS-STARTPTS,afade=t=out:st=1.27:d=0.03[a];[0]atrim=1.71,asetpts=PTS-STARTPTS,afade=t=in:d=0.02[b];anullsrc=r=48000:cl=mono,atrim=0:0.2[s];[a][s][b]concat=n=3:v=0:a=1,atempo=1.12" -ar 48000 -ac 1 assets/voice/pa5.wav            # Paola "Esa llevala vos. Caminando."
hueco 12-graciela-a g4 2.16 2.5 0.18 "atempo=1.07"   # Graciela en el sillón "Departamento: Montevideo. Que quede clarito."
hueco 13-mica-a mi3 0.74 1.4 0.22                     # Mica "De Graciela. Entró paga."
hueco 14-graciela-c g5 0.74 1.18 0.18                          # Graciela "¡El timbre! ¡El de casa!"
hueco 15-paola-c pa6 0.84 1.47 0.24 "atempo=1.06"            # Paola "Montevideo. Sale con el resto."
v 16-mica-a    mi4                          # Mica "Y yo que me puse championes."
v 17-paola-a   pa7 "atempo=1.1"            # Paola a cámara "Comentá ENVÍOS y te mando cómo funciona para tu tienda."
ffmpeg -loglevel error -y -i ../hacen-envios/assets/voice/narrador.wav -af "atempo=1.17" -ar 48000 -ac 1 assets/voice/narrador.wav   # Rasalgethi "Una tienda online más tarde."
for k in pa7:17-paola mi2:09-mica pa1:01-paola; do a=${k%%:*}; b=${k##*:}; node ../../herramientas/tiempos.mjs assets/voice/$a.wav partes/$b.txt assets/voice/palabras-$a.json 2>&1 | grep -i "oyó" | sed "s/^/$a /"; done
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
