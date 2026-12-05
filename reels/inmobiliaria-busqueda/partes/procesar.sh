#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/tomas/ (recorte a -38 dB al principio, -50 dB al final)
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
TEL="highpass=f=300,lowpass=f=3400,acompressor=threshold=-24dB:ratio=3:attack=5:release=80"   # (r1) sin el -2 dB: don Alberto quedaba 4-6 LU abajo   # don Alberto por el altavoz del celular
# (r3) atrim después del primer silenceremove: cada silenceremove deja una muestra en cero donde termina el silencio que guarda
# (a los 20 ms del principio: el clic; la del final, a 0,1 s, la interpola reparar.py)
rec() { ffmpeg -loglevel error -y -i partes/tomas/$1.wav -af "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.06,atrim=start=0.022,asetpts=PTS-STARTPTS,areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.1,areverse" -ar 48000 -ac 1 partes/tmp/r-$1.wav; }
# (r2) fundido de entrada de 25 ms (el de 8 ms no tapaba la muestra en cero de los 20 ms) (el silenceremove dejaba una muestra en cero a los 20 ms: un clic) y de salida de FO s
v() { rec $1; ffmpeg -loglevel error -y -i partes/tmp/r-$1.wav -af "${3:-anull},afade=t=in:d=0.025,areverse,afade=t=in:d=${FO:-0.03},areverse" -ar 48000 -ac 1 assets/voice/$2.wav; }
v 01-agustina-a  a1 "atempo=1.16"          # Agustina (Laomedeia) "Dos dormitorios en Pocitos. Que acepte perro. ¿Me avisás?"
v 15-silvana-g   s1 "atempo=1.05"          # (r1) "Te anoto. Te aviso." (más corto)
v 03-alberto-a   al1 "atempo=1.2,$TEL"   # don Alberto (Charon) "Silvana, te dejo el de Pocitos. Dos dormitorios, acepta perro."
v 04-silvana-a   s2                       # "¡Divino!"
v 05-agustina-b  a2 "atempo=1.08"          # "¡Silvana! ¡Conseguí!"
v 17-silvana-h   s3                        # (r1) solo "¿Dónde?" (el "¡Qué bueno!" repetía inmobiliaria-disponible)
v ${A3:-07-agustina-c}  a3 "atempo=1.05"       # "Ese. Me avisó otra inmobiliaria."
v 08-diego-b     d1 "atempo=1.06"          # Diego (Achird) "Silvana. Se te cayó esto."
v 16-silvana-g   s4                        # (r1) "Anotada." ("Cargada." repetía inmobiliaria-visitas)
v 10-silvana-c   s5 "atempo=1.1"           # "Cuatro lo buscaban. Ya les llegó."
v 11-agustina-b  a4                       # "¡Nos avisaron!"
v ${S6:-12-silvana-g}  s6                 # "¿El de Pocitos?"
v 13-agustina-b  a5                       # "Ese. Me avisaste vos."
v 14-silvana-b   s7                       # "Comentá: AVISAME. Y te mando cómo funciona para tu inmobiliaria."
# las pausas internas largas, más cortas (silencedetect a -34 dB): apretar <voz> <objetivo s>
apretar() {
  local f=assets/voice/$1.wav
  read -r fin dur <<< "$(ffmpeg -hide_banner -nostats -i $f -af silencedetect=noise=-34dB:d=0.1 -f null - 2>&1 | grep -o 'silence_end: [0-9.]* | silence_duration: [0-9.]*' | awk '$5 > 0.3 { print $2, $5; exit }')"
  [ -z "$fin" ] && return
  local a=$(python3 -c "print(round($fin - $dur + $2 / 2, 3))") b=$(python3 -c "print(round($fin - $2 / 2, 3))")
  ffmpeg -loglevel error -y -i $f -filter_complex "[0]atrim=0:$a,afade=t=out:st=$(python3 -c "print($a - 0.03)"):d=0.03[x];[0]atrim=start=$b,asetpts=PTS-STARTPTS,afade=t=in:d=0.03[y];[x][y]concat=n=2:v=0:a=1" -ar 48000 -ac 1 partes/tmp/ap.wav && mv partes/tmp/ap.wav $f
}
apretar a1 0.2     # "Dos dormitorios en Pocitos." · "Que acepte perro." (0,28 → 0,2; la segunda queda)
apretar s1 0.2     # "Te anoto." · "Apenas…"
apretar a3 0.36    # "Ese." · "Me avisó otra inmobiliaria." (0,56 → 0,36: la pausita de antes de "Ese." es la de comedia)
apretar s5 0.2     # "Cuatro lo buscaban." · "Ya les llegó."
apretar d1 0.3     # "Silvana." · "Se te cayó esto."
# s7: la pausa después de "AVISAME." (la segunda) a 0,10 s y la cola "Y te mando…" ×1,06 (el cierre a ~3,5 s)
f=assets/voice/s7.wav
read -r fin dur <<< "$(ffmpeg -hide_banner -nostats -i $f -af silencedetect=noise=-34dB:d=0.25 -f null - 2>&1 | grep -o 'silence_end: [0-9.]* | silence_duration: [0-9.]*' | awk '$2 > 1.2 { print $2, $5; exit }')"
if [ -n "$fin" ]; then
a=$(python3 -c "print(round($fin - $dur + 0.05, 3))"); b=$(python3 -c "print(round($fin - 0.05, 3))")
ffmpeg -loglevel error -y -i $f -filter_complex "[0]atrim=0:$a,afade=t=out:st=$(python3 -c "print($a - 0.03)"):d=0.03[x];[0]atrim=start=$b,asetpts=PTS-STARTPTS,atempo=1.14,afade=t=in:d=0.03[y];[x][y]concat=n=2:v=0:a=1" -ar 48000 -ac 1 partes/tmp/s7.wav && mv partes/tmp/s7.wav $f
fi
# parte 2: los reusos recortados (Q1 "Que acepte perro. ¿Me avisás?" · Q2 "Silvana, te dejo el de Pocitos.")
corte() { ffmpeg -loglevel error -y -i assets/voice/$1.wav -af "atrim=start=$3:end=$4,asetpts=PTS-STARTPTS,afade=t=in:d=0.02,areverse,afade=t=in:d=0.04,areverse" -ar 48000 -ac 1 assets/voice/$2.wav; }
pz() { ffmpeg -hide_banner -nostats -i assets/voice/$1.wav -af silencedetect=noise=-34dB:d=0.12 -f null - 2>&1 | grep -o "silence_$2: [0-9.]*" | sed -n "${3}p" | awk '{print $2}'; }
corte a1 a1c $(python3 -c "print(max(0, $(pz a1 end 1) - 0.02))") 99
corte al1 al1c 0 $(python3 -c "print($(pz al1 start 1) + 0.03)")
python3 partes/reparar.py assets/voice/*.wav   # (r3) muestras sueltas en cero que traen algunas tomas
# tiempos por palabra de las que usa la escena y la pausa interna (silencedetect) de las de dos tiempos
for k in s7:14-silvana; do
  node ../../herramientas/tiempos.mjs assets/voice/${k%%:*}.wav partes/${k#*:}.txt assets/voice/palabras-${k%%:*}.json 2>&1 | grep -i "oyó" | sed "s/^/${k%%:*} /"
done
for f in assets/voice/*.wav; do printf "%s %s  pausas:%s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f) "$(ffmpeg -hide_banner -nostats -i $f -af silencedetect=noise=-34dB:d=0.1 -f null - 2>&1 | grep -o 'silence_end: [0-9.]* | silence_duration: [0-9.]*' | tr '\n' ';')"; done
