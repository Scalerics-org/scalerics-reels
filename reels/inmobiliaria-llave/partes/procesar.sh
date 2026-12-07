#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas elegidas de partes/tomas/ (base: inmobiliaria-busqueda)
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
TEL="highpass=f=300,lowpass=f=3400,acompressor=threshold=-24dB:ratio=3:attack=5:release=80"   # Diego por el altavoz del celular de Romina
rec() { ffmpeg -loglevel error -y -i partes/tomas/$1.wav -af "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.06,atrim=start=0.022,asetpts=PTS-STARTPTS,areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.1,areverse" -ar 48000 -ac 1 partes/tmp/r-$1.wav; }
v() { rec $1; ffmpeg -loglevel error -y -i partes/tmp/r-$1.wav -af "highpass=f=75,${3:-anull},afade=t=in:d=0.025,areverse,afade=t=in:d=${FO:-0.03},areverse" -ar 48000 -ac 1 assets/voice/$2.wav; }
v ${A1:-01-ana-a}      a1                    # Ana (Sulafat) "¿Y la llave?" (P1 y Q3)
v ${D1:-02-diego-a}    d1                    # Diego (Achird) "La tiene Romina. Ya viene."
v ${R1:-03-romina-a}   r1 "atempo=1.05"      # Romina (Pulcherrima) "Tengo una que dice «P. C.»."
v ${D2:-04-diego-a}    d2 "$TEL"             # Diego por el altavoz "¡Esa!"
v ${R2:-05-romina-b}   r2                    # "¿Punta Carretas o Paso Carrasco?"
v ${A2:-06-ana-c}      a2                    # Ana "Tenemos otra a las once."
v ${R3:-07-romina-a}   r3                    # "¡Llegué! ¿Y ellos?"
v ${D3:-08-diego-a}    d3                    # "Se fueron."
v ${R4:-09-romina-b}   r4                    # "¿Les mostraste algo?" (P4 y Q4)
v ${D4:-10-diego-a}    d4                    # "La puerta." (el remate)
v ${RA:-11-ramon-c}    ra                    # Ramón (Zubenelgenubi) "¿Para el 4A? Yo tengo copia."
v ${R5:-13-romina-a}   r5 "atempo=1.08"      # "Dice «Punta Carretas». Entero."
v ${D5:-14-diego-b}    d5                    # "Acá."
v ${D6:-15-diego-a}    d6                    # "Todo. El lunes firman."
v ${S1:-16-silvana-c}  s1 "atempo=1.1"      # Silvana (Erinome) "Comentá LLAVES y te mando cómo funciona para tu inmobiliaria."
cp ../inmobiliaria-busqueda/assets/voice/narrador.wav assets/voice/narrador.wav   # "Un sistema más tarde." (Rasalgethi, reusado)
# las pausas internas largas, más cortas (silencedetect a -34 dB): apretar <voz> <objetivo s>
apretar() {
  local f=assets/voice/$1.wav
  read -r fin dur <<< "$(ffmpeg -hide_banner -nostats -i $f -af silencedetect=noise=-34dB:d=0.1 -f null - 2>&1 | grep -o 'silence_end: [0-9.]* | silence_duration: [0-9.]*' | awk -v m=$2 '$5 > m + 0.05 { print $2, $5; exit }')"
  [ -z "$fin" ] && return
  local a=$(python3 -c "print(round($fin - $dur + $2 / 2, 3))") b=$(python3 -c "print(round($fin - $2 / 2, 3))")
  ffmpeg -loglevel error -y -i $f -filter_complex "[0]atrim=0:$a,afade=t=out:st=$(python3 -c "print($a - 0.03)"):d=0.03[x];[0]atrim=start=$b,asetpts=PTS-STARTPTS,afade=t=in:d=0.03[y];[x][y]concat=n=2:v=0:a=1" -ar 48000 -ac 1 partes/tmp/ap.wav && mv partes/tmp/ap.wav $f
}
apretar d1 0.25    # "La tiene Romina." · "Ya viene."
apretar r3 0.25    # "¡Llegué!" · "¿Y ellos?"
apretar r5 0.3     # "Dice Punta Carretas." · "Entero." (la pausita queda)
apretar d6 0.28    # "Todo." · "El lunes firman."
# d1c: "La tiene Romina." sola (Q1): la toma no tiene pausa; corte en el valle de energía (partes/env.py: -36 dB a 0,96 s)
pz() { ffmpeg -hide_banner -nostats -i assets/voice/$1.wav -af silencedetect=noise=-34dB:d=0.12 -f null - 2>&1 | grep -o "silence_$2: [0-9.]*" | sed -n "${3}p" | awk '{print $2}'; }
fin=${D1C:-0.93}; ffmpeg -loglevel error -y -i assets/voice/d1.wav -af "atrim=end=$(python3 -c "print($fin + 0.03)"),afade=t=in:d=0.02,areverse,afade=t=in:d=0.04,areverse" -ar 48000 -ac 1 assets/voice/d1c.wav
# r3c: solo "¿Y ellos?" (recorte 2 de plan.md: Romina llega ya caminando; la parte 2 queda en el 50 %)
ffmpeg -loglevel error -y -i assets/voice/r3.wav -af "atrim=start=${R3C:-0.69},asetpts=PTS-STARTPTS,afade=t=in:d=0.02" -ar 48000 -ac 1 assets/voice/r3c.wav
python3 partes/reparar.py assets/voice/*.wav
for f in assets/voice/*.wav; do printf "%s %s  pausas:%s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f) "$(ffmpeg -hide_banner -nostats -i $f -af silencedetect=noise=-34dB:d=0.1 -f null - 2>&1 | grep -o 'silence_end: [0-9.]* | silence_duration: [0-9.]*' | tr '\n' ';')"; done
