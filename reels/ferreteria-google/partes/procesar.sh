#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
# "Mandame la ubicación." (g13) y "Ya no. Mandame la ubicación." (g18) son tomas distintas (la segunda lleva el "Ya no.").
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
# corta <entrada> <salida> <a> <b> <silencio> [filtro]: corta el silencio interno [a, b] y deja <silencio> s
corta() { ffmpeg -loglevel error -y -i $1 -filter_complex "[0]atrim=0:$3,afade=t=out:st=$(printf "%.3f" $(echo "$3-0.03" | bc)):d=0.03,asetpts=PTS-STARTPTS[a];[0]atrim=$4,afade=t=in:st=0:d=0.02,asetpts=PTS-STARTPTS[b];anullsrc=r=48000:cl=mono,atrim=0:$5[s];[a][s][b]concat=n=3:v=0:a=1,${6:-anull}" -ar 48000 -ac 1 $2; }
hueco() { corta partes/rec/$1.wav assets/voice/$2.wav $3 $4 $5 "$6"; }
tal() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
hueco ${M1:-01-monica-c}    m1  1.65 2.01 0.15 "atempo=1.05"          # Mónica (Laomedeia) "Gustavo, ¿y la arena? Tengo a Pepe abrazado a la pala." (pausa 0,41 → 0,22)
tal   ${G2:-02-gustavo-a}   g2                            # Gustavo (Alnilam) "Salió a las ocho."
hueco ${C3:-03-cacho-c}     c3  0.74 1.31 0.22 "atempo=1.1"    # Cacho (Schedar) "Gustavo. Acá dice: después del eucalipto." (pausa 0,61 → 0,32)
tal   ${G4:-04-gustavo-a}   g4                            # Gustavo por el altavoz "Sí. Después del eucalipto."
tal   ${C5:-05-cacho-b}     c5                            # Cacho "Son todos eucaliptos."
tal   ${M6:-06-monica-f}    m6                            # Mónica "Gustavo, llegó la arena."
tal   ${G7:-07-gustavo-b}   g7                            # Gustavo "¿Viste?"
tal   ${M8:-08-monica-b}    m8                            # Mónica "Al de al lado."
tal   ${T9:-09-tito-a}      t9                            # Tito (Enceladus) "¡Gracias, Gustavo!"
hueco ${NAR:-10-narrador-c} narrador 1.47 1.81 0.16       # Rasalgethi "Un sistema de reparto más tarde."
tal   ${G11:-11-gustavo-a}  g11                           # Gustavo "¿Dirección?"
tal   ${M12:-12-monica-a}   m12                           # Mónica "Después del eucalipto."
tal   ${G13:-13-gustavo-c}  g13                           # Gustavo "Mandame la ubicación."
tal   ${M14:-14-monica-b}   m14                           # Mónica "Pepe: diez y cuarenta."
tal   ${P15:-15-pepe-a}     p15                           # Pepe (Algieba) "Suelto la pala."
hueco ${C16:-16b-cacho-g}   c16 0.97 1.39 0.25           # Cacho "Era este… eucalipto." (r2: toma g, sin pistas el STT oye "era este eucalipto"; r1 toma a: el STT oye "era este eucalipto"; pausa 0,89 → 0,28; "eucalipto" ~0,9 s)
hueco ${T17:-17-tito-b}     t17 0.76 1.11 0.2 "atempo=1.05" # Tito "Gustavo, ¿no se te pierde otra arena?" (pausa 0,39 → 0,2)
hueco ${G18:-18-gustavo-b}  g18 0.56 0.99 0.3             # Gustavo "Ya no. Mandame la ubicación." (pausa 0,47 → 0,3)
tal   ${G19:-19-gustavo-b}  g19 "atempo=1.1,apad=pad_dur=0.17"       # Gustavo a cámara "Comentá REPARTO y te mando cómo funciona para tu corralón."
node ../../herramientas/tiempos.mjs assets/voice/g19.wav partes/19-gustavo.txt assets/voice/palabras-g19.json 2>&1 | grep -i "oyó"
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
