#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/tomas/ (recorte a -38 dB al principio, -50 dB al final)
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
TEL="highpass=f=300,lowpass=f=3400,acompressor=threshold=-24dB:ratio=3:attack=5:release=80"   # (r1) sin el -2 dB: don Alberto quedaba 4-6 LU abajo   # don Alberto por el altavoz del celular
# (r3) atrim después del primer silenceremove: cada silenceremove deja una muestra en cero donde termina el silencio que guarda
# (a los 20 ms del principio: el clic; la del final, a 0,1 s, la interpola reparar.py)
rec() { ffmpeg -loglevel error -y -i partes/tomas/$1.wav -af "silenceremove=start_periods=1:start_threshold=-38dB:start_silence=0.02,atrim=start=0.022,asetpts=PTS-STARTPTS,areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.1,areverse" -ar 48000 -ac 1 partes/tmp/r-$1.wav; }
# (r2) fundido de entrada de 25 ms (el de 8 ms no tapaba la muestra en cero de los 20 ms) (el silenceremove dejaba una muestra en cero a los 20 ms: un clic) y de salida de FO s
v() { rec $1; ffmpeg -loglevel error -y -i partes/tmp/r-$1.wav -af "${3:-anull},afade=t=in:d=0.025,areverse,afade=t=in:d=${FO:-0.03},areverse" -ar 48000 -ac 1 assets/voice/$2.wav; }
v 01-alberto-b   al1 "atempo=1.15,$TEL"   # don Alberto (Charon) "Silvana, ¿me depositaste?"
v 02-silvana-a   s1                       # Silvana (Erinome) "Ya le confirmo."
v 03-silvana-a   s2  "atempo=1.1"         # "Diego, ¿Agustina pagó?" (el STT oye "Diego Agustín apagó": los mismos sonidos)
v 04-diego-d     d1  "atempo=1.12"        # Diego (Achird) "Hay tres de treinta mil. Sin nombre."
v 05-silvana-b   s3  "atempo=1.05"        # "¿Y cuál es la de ella?"
v 06-diego-a     d2                       # "Una."
v 22-silvana-a   s4                       # (r1) toma nueva "Ella paga siempre. Le deposito." (la 07 se oía "para siempre")
v 08-diego-c     d3                       # "Listo, le deposité."
v 09-alberto-c   al2 "atempo=1.12,$TEL"   # "Silvana, me entraron dos."
FO=0.08 v 10-silvana-b   s5  "atempo=1.08"        # "Devuélvame una. Con su nombre."
v 11-alberto-b   al3 "$TEL"               # "¡Cómo no!"
v 12-diego-c     d4                       # "Entró una. Sin nombre."
v 13-narrador-a  narrador "atempo=1.2"    # Rasalgethi "Un sistema de alquileres más tarde."
v 14-agustina-a  a1  "atempo=1.06"        # Agustina (Laomedeia) "Listo. Pagado."
v 15-diego-a     d5                       # "Tres de treinta mil."
v 16-silvana-b   s6  "atempo=1.04"        # "¿Y cuál es la de Agustina?"
v 17-diego-d     d6                       # "Esta."
v 18-alberto-a   al4 "atempo=1.12,$TEL"   # "Silvana, me depositaste." (toma nueva: afirma)
v 19-silvana-b   s7                       # "¿Dos veces?"
v 24-diego-c     d7                       # (r2) "Ni los llamé." (Q3, día 9: el tramo sin voz)
v 20-alberto-b   al5 "atempo=1.08,$TEL"   # "Una. Con nombre y todo."
v 23-silvana-b   s8                       # (r1) toma nueva "Comentá: ALQUILER. Y te mando…", sin atempo (antes: 21-a ×1,05 "comentálquiler") · (la b con atempo el STT oía "y Claire"; la a: "comment alquiler…", 3,41 s) "Comentá ALQUILER y te mando cómo funciona para tu inmobiliaria."
# las pausas internas largas, más cortas (silencedetect a -34 dB): apretar <voz> <objetivo s>
apretar() {
  local f=assets/voice/$1.wav
  read -r fin dur <<< "$(ffmpeg -hide_banner -nostats -i $f -af silencedetect=noise=-34dB:d=0.1 -f null - 2>&1 | grep -o 'silence_end: [0-9.]* | silence_duration: [0-9.]*' | awk '$5 > 0.3 { print $2, $5; exit }')"
  [ -z "$fin" ] && return
  local a=$(python3 -c "print(round($fin - $dur + $2 / 2, 3))") b=$(python3 -c "print(round($fin - $2 / 2, 3))")
  ffmpeg -loglevel error -y -i $f -filter_complex "[0]atrim=0:$a,afade=t=out:st=$(python3 -c "print($a - 0.03)"):d=0.03[x];[0]atrim=start=$b,asetpts=PTS-STARTPTS,afade=t=in:d=0.03[y];[x][y]concat=n=2:v=0:a=1" -ar 48000 -ac 1 partes/tmp/ap.wav && mv partes/tmp/ap.wav $f
}
apretar d1 0.32    # "Hay tres de treinta mil." (0,57 → 0,32) "Sin nombre."
apretar al5 0.28   # "Una." (0,40 → 0,28) "Con nombre y todo."
apretar a1 0.22    # "Listo." (0,37 → 0,22) "Pagado."
# (r2) s8: la pausa larga después de "ALQUILER." de 0,31 a 0,10 s y la cola "Y te mando…" ×1,08 (el cierre a ~3 s)
f=assets/voice/s8.wav
read -r fin dur <<< "$(ffmpeg -hide_banner -nostats -i $f -af silencedetect=noise=-34dB:d=0.25 -f null - 2>&1 | grep -o 'silence_end: [0-9.]* | silence_duration: [0-9.]*' | awk '{ print $2, $5; exit }')"
a=$(python3 -c "print(round($fin - $dur + 0.05, 3))"); b=$(python3 -c "print(round($fin - 0.05, 3))")
ffmpeg -loglevel error -y -i $f -filter_complex "[0]atrim=0:$a,afade=t=out:st=$(python3 -c "print($a - 0.03)"):d=0.03[x];[0]atrim=start=$b,asetpts=PTS-STARTPTS,atempo=1.08,afade=t=in:d=0.03[y];[x][y]concat=n=2:v=0:a=1" -ar 48000 -ac 1 partes/tmp/s8.wav && mv partes/tmp/s8.wav $f
python3 partes/reparar.py assets/voice/*.wav   # (r3) muestras sueltas en cero que traen algunas tomas
# tiempos por palabra de las que usa la escena y la pausa interna (silencedetect) de las de dos tiempos
for k in s8:23-silvana; do
  node ../../herramientas/tiempos.mjs assets/voice/${k%%:*}.wav partes/${k#*:}.txt assets/voice/palabras-${k%%:*}.json 2>&1 | grep -i "oyó" | sed "s/^/${k%%:*} /"
done
for f in assets/voice/*.wav; do printf "%s %s  pausas:%s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f) "$(ffmpeg -hide_banner -nostats -i $f -af silencedetect=noise=-34dB:d=0.1 -f null - 2>&1 | grep -o 'silence_end: [0-9.]* | silence_duration: [0-9.]*' | tr '\n' ';')"; done
