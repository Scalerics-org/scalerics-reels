#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/tomas/ (elegidas por STT "oyó:" y duración, ver
# partes/rec/medidas.tsv). b1 se usa en P1 y en Q1 (el mismo audio); i3 en P2 y en Q3. El narrador del cartel es la toma
# de reels/contable-consultas (Rasalgethi, "Un agente de IA más tarde.").
cd "$(dirname "$0")/.."
mkdir -p partes/tmp assets/voice
rec() { ffmpeg -loglevel error -y -i partes/tomas/$1.wav -af "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.04,areverse" -ar 48000 -ac 1 partes/tmp/r-$1.wav; }
v() { rec $1; ffmpeg -loglevel error -y -i partes/tmp/r-$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
HUECO="silenceremove=stop_periods=-1:stop_duration=0.15:stop_threshold=-42dB:stop_silence"
# audio de chat (Bruno lo escucha del celular): pasabanda de parlante chico
CEL="highpass=f=380,lowpass=f=3300,acompressor=threshold=-22dB:ratio=3:makeup=2"
v ${B1:-01-bruno-a}     b1                     # Bruno "Toto. No te muevas." (P1 y Q1)
v ${B2:-02-bruno-a}     b2                     # Bruno "Te moviste."
v ${I3:-03-ines-b}      i3                     # Inés "Bruno, ¿contestaste el celular?" (P2 y Q3)
v ${B4:-04-bruno-b}     b4                     # Bruno "¿Con qué mano?"
v ${G5:-05-graciela-a}  g5 "$HUECO=0.2,$CEL"   # Graciela (audio) "Gracias, Bruno. Ya la bañé yo."
v ${G6:-06-graciela-c}  g6 "$HUECO=0.22,atempo=1.06,$CEL"  # Graciela (audio) "Una pregunta: ¿cómo saco el jabón del techo?"
v ${B7:-07-bruno-c}     b7                     # Bruno "No sale."
v ${B9:-09-bruno-a}     b9                     # Bruno "No te moviste."
v ${B10:-10-bruno-d}    b10                    # Bruno "Con ninguna."
v ${I11:-11-ines-b}     i11                    # Inés "A Luna la llamo yo."
v ${G12:-12-graciela-e} g12                    # Graciela (en la puerta) "Casi la baño yo."
v ${B13:-13-bruno-a}    b13                    # Bruno "El techo lo pongo yo."
v ${I14:-14b-ines-e}   i14 "${I14F:-atempo=1.2,silenceremove=stop_periods=-1:stop_duration=0.08:stop_threshold=-35dB:stop_silence=0.04}"   # (r3) sin el atempo extra: se achican los silencios internos   # Inés "Comentá AGENTE y te mando cómo funciona para tu veterinaria."
ffmpeg -loglevel error -y -i ../contable-consultas/assets/voice/narrador.wav -ar 48000 -ac 1 assets/voice/narrador.wav   # reusada
for f in assets/voice/*.wav; do printf "%s %s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f) "$(ffmpeg -hide_banner -nostats -i $f -af astats=metadata=0 -f null - 2>&1 | grep -m1 'Peak level' | sed 's/.*: //')"; done
