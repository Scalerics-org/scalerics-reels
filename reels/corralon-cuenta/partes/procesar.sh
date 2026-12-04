#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
# Los audios que se reusan en las dos partes (p7, p9, g10) son UN solo archivo.
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
# corta <entrada> <salida> <a> <b> <silencio> [filtro]: corta el silencio interno [a, b] y deja <silencio> s
corta() { ffmpeg -loglevel error -y -i $1 -filter_complex "[0]atrim=0:$3,afade=t=out:st=$(printf "%.3f" $(echo "$3-0.03" | bc)):d=0.03,asetpts=PTS-STARTPTS[a];[0]atrim=$4,afade=t=in:st=0:d=0.02,asetpts=PTS-STARTPTS[b];anullsrc=r=48000:cl=mono,atrim=0:$5[s];[a][s][b]concat=n=3:v=0:a=1,${6:-anull}" -ar 48000 -ac 1 $2; }
hueco() { corta partes/rec/$1.wav assets/voice/$2.wav $3 $4 $5 "$6"; }
tal() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
tal   ${M1:-01-monica-c}    m1 "atempo=1.05"                 # Mónica (Laomedeia) "Gustavo, ¿quién es Pepe?"
tal   ${G2:-02-gustavo-e}   g2                               # Gustavo (Alnilam) "Tu peón." (la e se oye "tu" + "peón": silencedetect)
tal   ${M3:-03-monica-a}    m3 "atempo=1.05"                 # Mónica "Yo no tengo ningún Pepe."
tal   ${G4:-04-gustavo-c}   g4                               # Gustavo "Firmó acá."
tal   ${M5:-05-monica-g}    m5                               # (r2) retoma lineas-r3.tsv: el STT sin contexto la oye "eso es un resorte" · Mónica "Eso es un resorte."
tal   ${G6:-06-gustavo-a}   g6 "atrim=start=0.22,asetpts=PTS-STARTPTS,afade=t=in:d=0.02"   # (r1) sin los 0,26 s de aire del arranque · Gustavo "Te lo descuento." (la única que el STT oye entera)
tal   ${P7:-07-pepe-c}      p7 "atempo=1.06"                 # Pepe (Algieba) "Buenas. Cuarenta portland, a cuenta de lo de Mónica." (P5 y Q1, MISMO archivo)
tal   ${M8:-08-monica-b}    m8                               # Mónica "¿Y vos quién sos?"
tal   ${P9:-09-pepe-a}      p9                               # Pepe "Pepe." (P5 y Q1, MISMO archivo)
tal   ${G10:-10-gustavo-j}  g10                              # Gustavo "Firmá acá." (P6 y Q1, MISMO archivo; retoma r2 lineas-r2.tsv, toma j: "firma acá")
tal   ${NAR:-11-narrador-c} narrador                         # Rasalgethi "Una cuenta clara más tarde."
tal   ${G12:-12-gustavo-c}  g12                              # Gustavo "¿Nombre?"
tal   ${M13:-13-monica-c}   m13                              # Mónica "¡Ah! Ese es Pepe."
tal   ${T14:-14-tito-c}     t14 "atempo=1.14"                # Tito (Enceladus) "Doce hierros del ocho. A cuenta de lo de Mónica."
tal   ${G15:-15-gustavo-b}  g15                              # Gustavo "No figurás."
hueco ${T16:-16-tito-b}     t16 0.52 0.90 0.28               # Tito "Bueno. Pago yo." (pausa 0,42 → 0,28)
tal   ${G17:-17-gustavo-c}  g17                              # Gustavo "¿Algo para descontar?"
tal   ${M18:-18-monica-b}   m18                              # Mónica "Nada. Ya conozco a Pepe."
tal   ${G19:-19-gustavo-a}  g19 "atempo=1.12,apad=pad_dur=0.06"                # Gustavo a cámara "Comentá CUENTA y te mando cómo funciona para tu corralón."
node ../../herramientas/tiempos.mjs assets/voice/g19.wav partes/19-gustavo.txt assets/voice/palabras-g19.json 2>&1 | grep -i "oyó"
for k in m1:01-monica m3:03-monica p7:07-pepe m13:13-monica t14:14-tito t16:16-tito m18:18-monica narrador:11-narrador; do f=${k%%:*}; t=${k##*:}; echo "$f $(node ../../herramientas/tiempos.mjs assets/voice/$f.wav partes/$t.txt partes/tmp/pal-$f.json 2>&1 | grep -i "oyó")"; done
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
