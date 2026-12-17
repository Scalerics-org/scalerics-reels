#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
# NO vuelve a correr el STT: los tiempos por palabra salen de partes/tmp/pal-<toma>.json (medidos una sola vez).
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
# corta <entrada> <salida> <a> <b> <silencio> [filtro]: corta el silencio interno [a, b] y deja <silencio> s
corta() { ffmpeg -loglevel error -y -i $1 -filter_complex "[0]atrim=0:$3,afade=t=out:st=$(printf "%.3f" $(echo "$3-0.03" | bc)):d=0.03,asetpts=PTS-STARTPTS[a];[0]atrim=$4,afade=t=in:st=0:d=0.02,asetpts=PTS-STARTPTS[b];anullsrc=r=48000:cl=mono,atrim=0:$5[s];[a][s][b]concat=n=3:v=0:a=1,${6:-anull}" -ar 48000 -ac 1 $2; }
hueco() { corta partes/rec/$1.wav assets/voice/$2.wav $3 $4 $5 "$6"; }
tal() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
tal   ${R1:-01-rulo-a}       r1                 # Rulo (Achird) "Acá dice que Gustavo abre a las diez."
tal   ${S2:-02-susana-d}     s2                 # Susana (Vindemiatrix) "Ese es el horario del padre." (a-c leían el tono: "del padre claro")
hueco ${V3:-03-senora-c}     v3 1.02 1.36 0.28  # la señora (Gacrux, por el altavoz en la mezcla) "No, m'hijo. Hace años que me piden tornillos." (pausa 0,37 → 0,28)
tal   ${R4:-04-rulo-f}       r4                 # Rulo "Gustavo, ¿tenés teflón?" (la única que el STT oye "tenés teflón")
tal   ${G5:-05-gustavo-b}    g5                 # Gustavo (Alnilam) "Linda bolsa." (seco)
tal   ${R6:-06-rulo-a}       r6                 # Rulo "Abrías a las diez."
tal   ${G7:-07-gustavo-a}    g7 "atempo=1.06"   # (atempo 1,06) Gustavo "Hace once años que abro a las siete y media."
tal   ${R8:-08-rulo-a}       r8                 # Rulo "Avisale a la señora."
tal   ${G9:-09-gustavo-d}    g9                 # Gustavo "¿Qué señora?" (la única que el STT oye "qué señora")
tal   ${NAR:-10-narrador-b}  narrador "atempo=1.08"   # (atempo 1,08) Rasalgethi "Una página web más tarde."
hueco ${G11:-11-gustavo-e}   g11 0.33 0.75 0.2  # Gustavo "Chau, horario de papá." (pausa 0,44 → 0,2)
tal   ${G12:-12-gustavo-b}   g12                # Gustavo "Y el teléfono, el mío."
tal   ${T13:-13b-tito-c}     t13                # Tito (Enceladus) "Rulo, ¿quién abre tan temprano?" (r1: línea nueva; la vieja 13-tito-a el STT la oía "hasta ahora")
tal   ${R14:-14-rulo-b}      r14                # Rulo "Gustavo. Abierto."
tal   ${G15:-15-gustavo-b}   g15                # Gustavo (por el chat) "Te lo separo."
tal   ${G16:-16-gustavo-c}   g16                # Gustavo "Linda bolsa." (orgulloso, otra toma)
tal   ${R17:-17-rulo-a}      r17                # Rulo "Y con teflón."
tal   ${R18:-18-rulo-a}      r18                # Rulo "¿Y la señora?"
tal   ${G19:-19-gustavo-a}   g19                # Gustavo "Duerme hasta las diez."
hueco ${G20:-20-gustavo-a}   g20 0.82 0.96 0.04 "atempo=1.15,apad=pad_dur=0.04"   # Gustavo a cámara "Comentá web y te mando cómo funciona para tu ferretería."
cp partes/tmp/pal-${G20:-20-gustavo-a}.json assets/voice/palabras-g20.json
cp partes/tmp/pal-${NAR:-10-narrador-b}.json assets/voice/palabras-nar.json
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
