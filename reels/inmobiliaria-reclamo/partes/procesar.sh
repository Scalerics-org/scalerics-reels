#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas elegidas de partes/tomas/ (base: inmobiliaria-llave)
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
TEL="highpass=f=300,lowpass=f=3400,acompressor=threshold=-24dB:ratio=3:attack=5:release=80"   # don Alberto por el altavoz del celular de Silvana
rec() { ffmpeg -loglevel error -y -i partes/tomas/$1.wav -af "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.06,atrim=start=0.022,asetpts=PTS-STARTPTS,areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.1,areverse" -ar 48000 -ac 1 partes/tmp/r-$1.wav; }
v() { rec $1; ffmpeg -loglevel error -y -i partes/tmp/r-$1.wav -af "highpass=f=75,${3:-anull},afade=t=in:d=0.025,areverse,afade=t=in:d=${FO:-0.03},areverse" -ar 48000 -ac 1 assets/voice/$2.wav; }
v ${A1:-01-agustina-c}   a1 "atempo=1.06" # Agustina (Laomedeia) "Silvana, ¿vino el sanitario?" (P1 y P3)
v ${S2:-02-silvana-c}    s2 "atempo=1.08" # Silvana (Erinome) "Diego, ¿vino el sanitario?" (P2 y Q2)
v ${D3:-03-diego-b}      d3          # Diego (Achird) "Mandó presupuesto. Lo tengo acá."
v ${S4:-04-silvana-c}    s4 "atempo=1.06" # Silvana "Agustina, ¿sigue goteando?" (P4 y Q5)
v ${A5:-05-agustina-b}   a5          # Agustina "No. Ahora llueve." (pausa interna 0,38 s)
v ${AL6:-06-alberto-b}   al6 "$TEL"  # don Alberto (Charon) por el altavoz "Silvana. Me llamó el de abajo. ¿Qué gotera?"
v ${A7:-07-agustina-c}   a7          # "Listo. Ciento veintiocho."
v ${D8:-08-diego-a}      d8          # "Viene el jueves. A las diez."
v ${AL10:-10-alberto-c}  al10        # don Alberto "Seis mil ochocientos. Aprobado."
v ${A11:-11-agustina-c}  a11         # "¡Vino el sanitario!"
v ${A12:-12-agustina-b}  a12         # "No. Guardé el paraguas."
v ${S13:-13-silvana-a}   s13 "atempo=1.07" # "Comentá RECLAMOS y te mando cómo funciona para tu inmobiliaria."
cp /home/user/scalerics-reels/reels/inmobiliaria-busqueda/assets/voice/narrador.wav assets/voice/narrador.wav   # "Un sistema más tarde." (Rasalgethi, reusado)
# las pausas internas largas, más cortas (silencedetect a -34 dB): apretar <voz> <objetivo s>
apretar() {
  local f=assets/voice/$1.wav
  read -r fin dur <<< "$(ffmpeg -hide_banner -nostats -i $f -af silencedetect=noise=-34dB:d=0.1 -f null - 2>&1 | grep -o 'silence_end: [0-9.]* | silence_duration: [0-9.]*' | awk -v m=$2 '$5 > m + 0.05 { print $2, $5; exit }')"
  [ -z "$fin" ] && return
  local a=$(python3 -c "print(round($fin - $dur + $2 / 2, 3))") b=$(python3 -c "print(round($fin - $2 / 2, 3))")
  ffmpeg -loglevel error -y -i $f -filter_complex "[0]atrim=0:$a,afade=t=out:st=$(python3 -c "print($a - 0.03)"):d=0.03[x];[0]atrim=start=$b,asetpts=PTS-STARTPTS,afade=t=in:d=0.03[y];[x][y]concat=n=2:v=0:a=1" -ar 48000 -ac 1 partes/tmp/ap.wav && mv partes/tmp/ap.wav $f
}
apretar al6 0.3     # "Silvana." · "Me llamó el de abajo."
apretar al6 0.5     # · (aire) "¿Qué gotera?"
apretar d8 0.3      # "Viene el jueves." · "A las diez."
apretar al10 0.32   # "Seis mil ochocientos." · "Aprobado."
python3 partes/reparar.py assets/voice/*.wav
for f in assets/voice/*.wav; do printf "%s %s  pausas:%s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f) "$(ffmpeg -hide_banner -nostats -i $f -af silencedetect=noise=-34dB:d=0.1 -f null - 2>&1 | grep -o 'silence_end: [0-9.]* | silence_duration: [0-9.]*' | tr '\n' ';')"; done
# (constructor) el MISMO "Agustina, ¿sigue goteando?" en Q5 se oye por el celular de Agustina: copia con filtro de altavoz
ffmpeg -loglevel error -y -i assets/voice/s4.wav -af "$TEL" -ar 48000 -ac 1 assets/voice/s4t.wav
# (r2) "No." · "Ahora llueve.": la pausita de la toma (0,38 s a -34 dB, ~0,27 s oída) se abre 0,14 s en su medio
read -r fin dur <<< "$(ffmpeg -hide_banner -nostats -i assets/voice/a5.wav -af silencedetect=noise=-34dB:d=0.1 -f null - 2>&1 | grep -o 'silence_end: [0-9.]* | silence_duration: [0-9.]*' | awk '{ print $2, $5; exit }')"
m=$(python3 -c "print(round($fin - $dur / 2, 3))")
ffmpeg -loglevel error -y -i assets/voice/a5.wav -filter_complex "[0]atrim=0:$m[x];aevalsrc=0:d=0.14:s=48000[z];[0]atrim=start=$m,asetpts=PTS-STARTPTS[y];[x][z][y]concat=n=3:v=0:a=1" -ar 48000 -ac 1 partes/tmp/a5.wav && mv partes/tmp/a5.wav assets/voice/a5.wav
# (r3) aire después de "RECLAMOS": la pausa entre "reclamos" y "y te mando" llevada a 0,24 s (se agrega silencio en su medio)
read -r fin dur <<< "$(ffmpeg -hide_banner -nostats -i assets/voice/s13.wav -af silencedetect=noise=-34dB:d=0.05 -f null - 2>&1 | grep -o 'silence_end: [0-9.]* | silence_duration: [0-9.]*' | awk '$2 > 0.8 && $2 < 1.6 { print $2, $5; exit }')"
if [ -n "$fin" ]; then
  m=$(python3 -c "print(round($fin - $dur / 2, 3))"); extra=$(python3 -c "print(round(max(0.0, 0.24 - $dur), 3))")
  ffmpeg -loglevel error -y -i assets/voice/s13.wav -filter_complex "[0]atrim=0:$m[x];aevalsrc=0:d=$extra:s=48000[z];[0]atrim=start=$m,asetpts=PTS-STARTPTS[y];[x][z][y]concat=n=3:v=0:a=1" -ar 48000 -ac 1 partes/tmp/s13.wav && mv partes/tmp/s13.wav assets/voice/s13.wav
  echo "s13: pausa en $m (era $dur s, +$extra s)"
fi
