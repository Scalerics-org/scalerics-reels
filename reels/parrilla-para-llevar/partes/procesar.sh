#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas recortadas de partes/rec/ (ver NOTAS-constructor.md)
# CS: comprime los silencios internos (deja como mucho 0,12 s); después atempo donde hace falta
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
CS="silenceremove=stop_periods=-1:stop_duration=0.15:stop_threshold=-42dB:stop_silence=0.12"
# la línea de teléfono (Ana): pasabanda 300-3400 Hz y un poco de presencia
TEL="highpass=f=300,highpass=f=300,lowpass=f=3400,lowpass=f=3400,equalizer=f=1800:t=q:w=1.2:g=4,volume=2.5dB"
v() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
# f01: de "Dos de asado y un chorizo. ¿A nombre de quién?" queda solo "¿A nombre de quién?" (el pedido ya está escrito en la servilleta)
ffmpeg -loglevel error -y -i partes/rec/${F01A:-01a-fabian-a}.wav -af "atrim=start=${F01A_DESDE:-1.58},asetpts=PTS-STARTPTS,afade=t=in:d=0.02" -ar 48000 -ac 1 partes/tmp/f01a.wav
ffmpeg -loglevel error -y -i partes/tmp/f01a.wav -af "$CS,atempo=1.08" -ar 48000 -ac 1 assets/voice/f01a.wav
v ${F01B:-01b-fabian-a}  f01b "$CS"                 # Fabián (Achird) "Martínez."
v ${F03:-03-fabian-a}    f03  "$CS,atempo=1.06"     # "¿También Martínez?"
# (r2) el empalme de r09
ffmpeg -loglevel error -y -i partes/rec/09-raul-c.wav -i partes/rec/09-raul-f.wav -filter_complex "[0]atrim=0:0.755,afade=t=out:st=0.74:d=0.015[x];[1]atrim=start=0.72,asetpts=PTS-STARTPTS,afade=t=in:d=0.012[y];[x][y]concat=n=2:v=0:a=1" -ar 48000 -ac 1 partes/rec/09-raul-m.wav
v ${R04:-04-raul-b}      r04  "silenceremove=stop_periods=-1:stop_duration=0.2:stop_threshold=-46dB:stop_silence=0.16"   # (r1) sin atempo: el "el" se perdía     # Raúl (Iapetus) "Preguntale el segundo apellido."
v ${R05:-05-raul-b}      r05  "adeclip,$CS"   # (r1) la toma viene clipeada de Gemini                 # "Descolgalo."
v ${F06:-06-fabian-a}    f06  "adeclip,$CS"                 # "¿Martínez?"
v ${P07:-07-perez-b}     p07  "$CS,atempo=1.18"      # Pérez (Enceladus) "Yo soy Pérez. Pero ya me da igual."
v ${A08A:-08a-ana-a}     a08a "$CS,atempo=1.1,$TEL"   # Ana (Aoede, por teléfono) "¡Por fin!"
v ${A08B:-08b-ana-a}     a08b "$CS,atempo=1.18,$TEL"   # "Soy Martínez. ¿Y mi pedido?" (P4 y Q6)
v ${R09:-09-raul-m}      r09  "$CS"   # (r2) empalme: "Se lo llevó" de la toma c (0-0,755) + "Pérez" de la f (desde 0,72); ver NOTAS                 # "Se lo llevó Pérez."
v ${NA:-10-narrador-a}   narrador "$CS,atempo=1.16"  # Rasalgethi "Unos pedidos online más tarde."
v ${F11:-11-fabian-b}    f11  "$CS,atempo=1.08"     # "Tres Martínez."
v ${R12:-12-raul-a}      r12  "$CS,atempo=1.05"     # "¿Segundo apellido?"
v ${F13:-13-fabian-a}    f13  "$CS,atempo=1.04"   # (r1) con 1,12 se comía "hora"     # "Nombre, hora y pagado."
v ${R14:-14-raul-b}      r14  "$CS,atempo=1.08"     # "Una menos cuarto: cuatro de asado."
v ${P15:-15-perez-a}     p15  "adeclip,$CS"                 # "Pérez."
v ${F16:-16-fabian-b}    f16  "adeclip,$CS,atempo=1.08"     # "Carlos Pérez, la una."
v ${P17:-17-perez-b}     p17  "$CS,atempo=1.05"     # "¿La mía, mía?"
v ${F18:-18-fabian-a}    f18  "$CS,atempo=1.05"     # "Con nombre y apellido." (afuera si no entra)
v ${R19:-19-raul-b}      r19  "$CS"                 # "Mirá el celular."
v ${R20:-20-raul-b}      r20  "$CS,atempo=1.05"     # "Comentá llevar y te mando cómo funciona para tu parrilla."
node ../../herramientas/tiempos.mjs assets/voice/narrador.wav partes/10-narrador.txt assets/voice/palabras-nar.json 2>&1 | grep -i "oyó"
node ../../herramientas/tiempos.mjs assets/voice/r20.wav partes/20-raul.txt assets/voice/palabras-r20.json 2>&1 | grep -i "oyó"
node ../../herramientas/tiempos.mjs assets/voice/f01a.wav partes/tmp/f01a.txt assets/voice/palabras-f01a.json 2>&1 | grep -i "oyó"
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
