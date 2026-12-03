#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas recortadas de partes/rec/ (ver voces.md)
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
v() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
v ${S1:-01-susana-c}  s1 "adelay=60,silenceremove=stop_periods=-1:stop_duration=0.2:stop_threshold=-52dB:stop_silence=0.16,atempo=1.15"   # Susana (Sulafat) "Dos entrañas, jugosas. Y una provoleta." (P1 y Q1)
v ${F1:-02-fabian-c}  f1                 # Fabián (Achird) "¡Ya sale!" (P1 y Q1)
v ${S2:-03b-susana-c} s2                 # "¿Y lo nuestro?" (P3, paciente)
v ${F2:-04-fabian-c}  f2                 # "Ya sale." (P3, al vuelo)
v ${S3:-03b-susana-b} s3                 # "¿Y lo nuestro?" (P4, seca)
v ${F3:-05-fabian-a}  f3 "silenceremove=stop_periods=-1:stop_duration=0.15:stop_threshold=-40dB:stop_silence=0.15,atempo=1.18"    # "Raúl, ¿y la de la nueve?"
v ${R1:-06-raul-a}    r1                 # Raúl (Iapetus) "¿Qué nueve?"
v ${F4:-07-fabian-c}  f4 "volume=-2.5dB,areverse,afade=t=in:d=0.25,areverse"   # "Ya sale…"
v ${S4:-08-susana-c}  s4 "atempo=1.08,adelay=70,apad=pad_dur=0"               # "Ya salimos nosotros."
v ${R2:-09-raul-a}    r2                 # "Ya salió."
v ${NA:-10-narrador-c} narrador "atempo=1.12"   # Rasalgethi "Un sistema de comandas más tarde."
v ${R3:-11-raul-b}    r3                 # "Nueve. Jugosas."
v ${F5:-12-fabian-c}  f5 "atempo=1.05"   # "Queda una. ¿Te la marco?"
v ${S5:-13-susana-a}  s5                 # "¿Ya?"
v ${F6:-14-fabian-b}  f6                 # "Ya salió."
v ${R4:-15-raul-c}    r4                 # "Costumbre."
v ${R5:-16b-raul-c}   r5 "silenceremove=stop_periods=-1:stop_duration=0.12:stop_threshold=-40dB:stop_silence=0.08,atempo=1.15"   # (r1) toma nueva en minúscula: el STT neutro oye "comanda"
node ../../herramientas/tiempos.mjs assets/voice/narrador.wav partes/10-narrador.txt assets/voice/palabras-nar.json 2>&1 | grep -i "oyó"
node ../../herramientas/tiempos.mjs assets/voice/r5.wav partes/16b-raul.txt assets/voice/palabras-r5.json 2>&1 | grep -i "oyó"
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
