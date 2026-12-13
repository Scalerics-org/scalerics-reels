#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh).
# tal <toma> <salida> [atempo] [hueco]: velocidad (AT por defecto) y, si se pasa hueco, los silencios internos más largos que
# eso se acortan a ese largo (silenceremove). Escribe assets/voice/corte.json (dónde arranca cada frase de las líneas en
# varios tiempos: silencedetect -38 dB sobre el archivo final) y palabras-<voz>.json (STT).
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
AT=${AT:-1.1}   # Gemini habla lento: todas un 10 % más rápidas
tal() { local h=""; [ -n "$4" ] && h="silenceremove=stop_periods=-1:stop_duration=$4:stop_threshold=-40dB,"; ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${h}atempo=${3:-$AT}" -ar 48000 -ac 1 assets/voice/$2.wav; }
# pega <tomaA> <atempoA> <tomaB> <atempoB> <hueco> <salida>: dos tomas pegadas con un silencio en el medio
pega() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -i partes/rec/$3.wav -filter_complex "[0]atempo=$2,afade=t=out:st=0:d=0.001:curve=nofade,apad=pad_dur=$5[a];[1]atempo=$4[b];[a][b]concat=n=2:v=0:a=1" -ar 48000 -ac 1 assets/voice/$6.wav; }
tal ${G1:-01-graciela-b}  g1                 # Graciela (Gacrux) "Mauro, ¿qué me toca hoy?"
tal ${M2:-02-mauro-a}     m2  $AT 0.28       # Mauro (Sadaltager) "Ya te digo. Busco tu ficha."
tal ${N3:-03-nacho-a}     n3                 # Nacho (Achird) "Mauro, ¿me cambiás la rutina?"
tal ${M4:-04-mauro-c}     m4  1.04 0.3       # Mauro "Acá dice: cambiar en cuatro semanas."
tal ${N5:-05-nacho-g}     n5  1.0            # Nacho "¿Y cuántas van?"
tal ${M6:-06-mauro-a}     m6  1.0            # Mauro "…Treinta y cinco." (el remate: sin acelerar)
pega ${M7A:-07a-mauro-g} 1.12 ${M7B:-07b-mauro-e} 1.05 0.2 m7   # (r1) Mauro "Graciela, la tuya no aparece." + 0,2 s + "Hacé la de Nacho." (dos tomas: la pausa entre frases y el "Hacé" claro)
tal ${G8:-08-graciela-c}  g8  1.0            # Graciela "Esa la sé de memoria." (remate del remate: sin acelerar)
tal ${M9:-09-mauro-c}     m9  1.2               # Mauro "Graciela, ¿qué te toca hoy?"
tal ${G10:-10-graciela-c} g10 $AT 0.25       # Graciela "Piernas. Acá la tengo."
tal ${M11:-11-mauro-a}    m11 1.2 0.2       # Mauro "Nacho. Semana cuatro. Te toca cambio."
pega ${N12A:-12a-nacho-d} 1.0 ${N12B:-12b-nacho-d} 1.0 0.22 n12   # (r1) Nacho "¿Ya?" + 0,22 s + "¿Cuántas van?" (dos tomas, sin acelerar)
tal ${M13:-13-mauro-b}    m13 1.0            # Mauro "Cuatro."
tal ${G14:-14-graciela-b} g14 1.25              # Graciela "Nacho, ¿y eso?"
tal ${N15:-15-nacho-b}    n15 1.0            # Nacho "Rutina nueva."
tal ${G16:-16-graciela-b} g16 1.2              # Graciela "Esa no la sé."
tal ${M17:-17-mauro-a}    m17 1.0            # Mauro "Dale cuatro semanas."
tal ${M18:-18-mauro-d}    m18 1.12 0.12           # (r1) Mauro a cámara "Comentá RUTINA y te mando cómo funciona para tu gimnasio." (retoma, sin acelerar; solo se acortan los silencios internos)
cp assets/voice/narrador-src.wav assets/voice/narrador.wav   # Rasalgethi "Un sistema más tarde." (la toma de reels/dist-pediste, tal cual)
V="g1 m2 n3 m4 n5 m6 m7 g8 m9 g10 m11 n12 m13 g14 n15 g16 m17 m18 narrador"
# cada voz a -16 LUFS integrados, con limitador a -1,5 dBFS
for f in $V; do
  txt=$(ffmpeg -hide_banner -nostats -i assets/voice/$f.wav -af ebur128=peak=true -f null - 2>&1)
  I=$(echo "$txt" | grep -oP 'I:\s+\K-?[\d.]+(?= LUFS)' | tail -1); PK=$(echo "$txt" | grep -oP 'Peak:\s+\K-?[\d.]+(?= dBFS)' | tail -1)
  G=$(python3 -c "print(round(${VOZ_LUFS:--16} - ($I), 2))")
  ffmpeg -loglevel error -y -i assets/voice/$f.wav -af "volume=${G}dB,alimiter=limit=0.84:attack=2:release=60:level=false" -ar 48000 -ac 1 partes/tmp/norm.wav && mv partes/tmp/norm.wav assets/voice/$f.wav
  echo "$f: I $I pico $PK -> ${G} dB"
done
python3 - <<'PY'
import subprocess, re, json
out = {}
for f in ["m2", "m4", "m7", "g10", "m11", "n12"]:
    e = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", f"assets/voice/{f}.wav", "-af", "silencedetect=n=-38dB:d=0.12", "-f", "null", "-"], capture_output=True, text=True).stderr
    out[f] = [round(float(x), 2) for x in re.findall(r"silence_end: ([\d.]+)", e)]
json.dump(out, open("assets/voice/corte.json", "w")); print("corte:", out)
PY
for k in g1:01-graciela m2:02-mauro n3:03-nacho m4:04-mauro n5:05-nacho m6:06-mauro m7:07-mauro g8:08-graciela m9:09-mauro g10:10-graciela m11:11-mauro n12:12-nacho m13:13-mauro g14:14-graciela n15:15-nacho g16:16-graciela m17:17-mauro m18:18-mauro; do f=${k%%:*}; t=${k##*:}
  echo "$f $(ffprobe -v error -show_entries format=duration -of csv=p=0 assets/voice/$f.wav) $(node ../../herramientas/tiempos.mjs assets/voice/$f.wav partes/$t.txt assets/voice/palabras-$f.json 2>&1 | grep -i "oyó")"; done
