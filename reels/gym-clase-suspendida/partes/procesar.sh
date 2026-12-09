#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
# Los audios que se reusan en las dos partes (r1, m2, g5) son UN solo archivo. Escribe assets/voice/corte.json (dónde arranca
# cada frase de las líneas en varios tiempos: silencedetect -38 dB sobre el archivo final).
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
# huecos <toma> <salida> "a:b:s a:b:s" [filtro]: acorta cada silencio interno [a, b] a s segundos
huecos() {
  local in=partes/rec/$1.wav out=assets/voice/$2.wav fc="" n=0 prev=0 lab=""
  for h in $3; do IFS=: read a b s <<< "$h"
    fc+="[0]atrim=$prev:$a,asetpts=PTS-STARTPTS,afade=t=out:st=$(printf "%.3f" $(echo "$a-$prev-0.02" | bc)):d=0.02[p$n];anullsrc=r=48000:cl=mono,atrim=0:$s[s$n];"; lab+="[p$n][s$n]"; prev=$b; n=$((n+1)); done
  fc+="[0]atrim=$prev,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.02[pf];${lab}[pf]concat=n=$((2*n+1)):v=0:a=1,${4:-anull}"
  ffmpeg -loglevel error -y -i $in -filter_complex "$fc" -ar 48000 -ac 1 $out
}
AT=${AT:-1.1}   # (corte de duración) todas las líneas un 10 % más rápidas: Gemini habla lento
tal() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "atempo=${4:-$AT},${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
WA="highpass=f=300,lowpass=f=3400,acompressor=threshold=-20dB:ratio=3:attack=3:release=80,volume=-2dB"   # audio de WhatsApp
MIC="highpass=f=120,aecho=0.85:0.5:22:0.1"                                                                 # micrófono de vincha
huecos ${R1:-01-romi-b}      r1 "0.642:1.205:0.3 2.555:3.155:0.28" "atempo=${AR:-1.12},$WA"   # Romi (Achernar) "Mauro… me quedé sin voz. La de las siete no la doy."
tal    ${M2:-02-mauro-e}     m2                                                    # Mauro (Sadaltager) "Tranquila, Romi. Yo aviso."
tal    ${G3:-03-graciela-a}  g3                                                    # Graciela (Gacrux) "Mauro, ¿y la clase?"
huecos ${M4:-04-mauro-d}     m4 "0.988:1.391:0.45" "atempo=1.04"   # (r1 S1) retoma con "¡La suspendí!" marcado y hueco 0,32 antes de "¿No vieron…"
#                                                   # Mauro "¡La suspendí! ¿No vieron el grupo?"
tal    ${G5:-05-graciela-a}  g5                                                    # Graciela "¿Cuál de los cuatro?" (P3 y Q4)
tal    ${N6:-06-nacho-a}     n6                                                    # Nacho (Achird) "¿No estaba suspendida?"
tal    ${M7:-07-mauro-a}     m7 "$MIC"                                             # Mauro por el micrófono "La de las siete."
tal    ${NAR:-08-narrador-b} narrador anull ${AN:-1.18}                         # Rasalgethi "Unos avisos automáticos más tarde." (la toma de vete-castracion)
huecos ${G9:-09-graciela-c}  g9 "0.583:0.996:0.28" "atempo=$AT"                                  # Graciela "Bueno. Vuelvo a la cama."
tal    ${G10:-10-graciela-b} g10                                                   # Graciela "Mauro, ¿y el grupo?"
tal    ${M11:-11-mauro-b}    m11 "$MIC"                                            # Mauro (mic) "Quedó para los memes."
tal    ${M12:-12-mauro-d}    m12 "$MIC"                                            # Mauro (mic) "Los cuatro."
tal    ${M13:-13-mauro-c}    m13 anull 1.16                                                  # Mauro a cámara "Comentá PIJAMA y te mando cómo funciona para tu gimnasio."
# cada voz a -16 LUFS integrados, con limitador a -1,5 dBFS (los picos de las consonantes)
for f in r1 m2 g3 m4 g5 n6 m7 narrador g9 g10 m11 m12 m13; do
  txt=$(ffmpeg -hide_banner -nostats -i assets/voice/$f.wav -af ebur128=peak=true -f null - 2>&1)
  I=$(echo "$txt" | grep -oP 'I:\s+\K-?[\d.]+(?= LUFS)' | tail -1); PK=$(echo "$txt" | grep -oP 'Peak:\s+\K-?[\d.]+(?= dBFS)' | tail -1)
  G=$(python3 -c "print(round(${VOZ_LUFS:--16} - ($I), 2))")
  ffmpeg -loglevel error -y -i assets/voice/$f.wav -af "volume=${G}dB,alimiter=limit=0.84:attack=2:release=60:level=false" -ar 48000 -ac 1 partes/tmp/norm.wav && mv partes/tmp/norm.wav assets/voice/$f.wav
  echo "$f: I $I pico $PK -> ${G} dB"
done
# CORTE: el final de cada silencio interno ≥ 0,15 s (dónde arranca la frase siguiente)
python3 - <<'PY'
import subprocess, re, json
out = {}
for f in ["r1", "m2", "m4", "g9", "g10", "g3"]:
    e = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", f"assets/voice/{f}.wav", "-af", "silencedetect=n=-38dB:d=0.15", "-f", "null", "-"], capture_output=True, text=True).stderr
    out[f] = [round(float(x), 2) for x in re.findall(r"silence_end: ([\d.]+)", e)]
json.dump(out, open("assets/voice/corte.json", "w")); print("corte:", out)
PY
for k in r1:01-romi m2:02-mauro g3:03-graciela m4:04-mauro g5:05-graciela n6:06-nacho m7:07-mauro narrador:08-narrador g9:09-graciela g10:10-graciela m11:11-mauro m12:12-mauro m13:13-mauro; do f=${k%%:*}; t=${k##*:}
  echo "$f $(ffprobe -v error -show_entries format=duration -of csv=p=0 assets/voice/$f.wav) $(node ../../herramientas/tiempos.mjs assets/voice/$f.wav partes/$t.txt assets/voice/palabras-$f.json 2>&1 | grep -i "oyó")"; done
