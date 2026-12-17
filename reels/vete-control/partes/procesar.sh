#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/tomas/ (elegidas por el "oyó:" y la duración de
# partes/rec/medidas.tsv; cada toma se midió UNA vez). i1 e i3 se usan en P1 y en Q4 (el mismo audio); i11 y g12 en P4 y
# en Q1. El narrador del cartel es la toma de reels/contable-papeles (Rasalgethi, "Una automatización más tarde.").
cd "$(dirname "$0")/.."
mkdir -p partes/tmp assets/voice
rec() { ffmpeg -loglevel error -y -i partes/tomas/$1.wav -af "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.04,areverse" -ar 48000 -ac 1 partes/tmp/r-$1.wav; }
v() { rec $1; ffmpeg -loglevel error -y -i partes/tmp/r-$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
HUECO="silenceremove=stop_periods=-1:stop_duration=0.15:stop_threshold=-42dB:stop_silence"
# Inés al teléfono (Q3): se la ve, sin filtro
v ${I1:-01-ines-a}     i1                                      # Inés "¿Coco?" (P1 y Q4)
v ${B2:-02-bruno-a}    b2                                      # Bruno "No vino."
v ${I3:-03-ines-b}     i3                                      # Inés "¿Pancho?" (P1 y Q4)
v ${B4:-04-bruno-b}    b4                                      # Bruno "No vino." (más plano)
v ${I5:-05-ines-a}     i5                                      # Inés "¿Luna?"
v ${B6:-06-bruno-b}    b6                                      # Bruno "Tampoco."
v ${G7:-07-gerardo-b}  g7   "$HUECO=0.2"                       # Gerardo "Doctora, volvió lo del oído."
v ${I8:-08-ines-a}     i8                                      # Inés "¿Y las gotas?"
v ${G9:-09-gerardo-a}  g9   "$HUECO=0.25"                      # Gerardo "Las dejé. Se le veía bien."
v ${I10:-10-ines-a}    i10                                     # Inés "Se le veía." (irónica)
v ${I11:-11-ines-a}    i11  "$HUECO=0.25,atempo=1.08"          # Inés "Gotas hasta el control del jueves. Aunque lo veas bien." (P4 y Q1)
v ${G12:-12-gerardo-b} g12  "$HUECO=0.2"                       # Gerardo "¿Y si se le ve bien, no vengo?" (P4 y Q1)
v ${I13:-13-ines-a}    i13                                     # Inés "Venís."
v ${B15:-15-bruno-d}   b15                                     # Bruno "Ya tenés turno."
v ${G16:-16-gerardo-b} g16  "$HUECO=0.25"                      # Gerardo "Dale, Coco. Hasta el jueves."
v ${I17:-17-ines-a}    i17  "$HUECO=0.25"                      # Inés "Hola. ¿Pancho está peor? Traelo hoy."
v ${B18:-18-bruno-a}   b18                                     # Bruno "Llegó."
v ${B19:-19-bruno-a}   b19                                     # Bruno "Vino el lunes."
v ${I20:-20-ines-b}    i20  "$HUECO=0.25"                      # Inés "Ahora sí. Está bien."
v ${G21:-21-gerardo-a} g21                                     # Gerardo "Se le veía." (orgulloso)
v ${I22:-22-ines-b}    i22  "$HUECO=0.15"                      # Inés "Comentá CONTROL y te mando cómo funciona para tu veterinaria."
ffmpeg -loglevel error -y -i ../contable-papeles/assets/voice/narrador.wav -ar 48000 -ac 1 assets/voice/narrador.wav   # reusada
for f in assets/voice/*.wav; do printf "%s %s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f) "$(ffmpeg -hide_banner -nostats -i $f -af astats=metadata=0 -f null - 2>&1 | grep -m1 'Peak level' | sed 's/.*: //')"; done
# i11c = "Aunque lo veas bien." (la segunda frase de i11, para Q1): desde el silencio del medio (2,32 s)
ffmpeg -loglevel error -y -ss 2.32 -i assets/voice/i11.wav -af "afade=t=in:st=0:d=0.02" -ar 48000 -ac 1 assets/voice/i11c.wav
echo "i11c $(ffprobe -v error -show_entries format=duration -of csv=p=0 assets/voice/i11c.wav)"
