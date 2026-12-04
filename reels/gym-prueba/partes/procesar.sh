#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
# El audio que se reusa en las dos partes (f4) es UN solo archivo.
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
tal() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -af "${3:-anull}" -ar 48000 -ac 1 assets/voice/$2.wav; }
tal    ${M1:-01-mauro-e}     m1                                                    # Mauro (Sadaltager) "Flor… ¿o Flavia?" (la pausa queda: es el "…")
tal    ${G2:-02-gomero-b}    g2                                                    # gomero (Sadachbia) "Gomería, buenas."
tal    ${M3:-03-mauro-d}     m3                                                    # Mauro "Perdón."
tal    ${F4:-04-flor-a}      f4                                                    # Flor (Leda) "¡Me mató! Me encantó." (P2 y Q1, MISMO archivo)
tal    ${M5:-05-mauro-b}     m5                                                    # Mauro "¿Esa no es Flor?"
tal    ${G6:-06-graciela-b}  g6                                                    # Graciela (Gacrux) "Se anotó enfrente. Le escribieron al otro día."
tal    ${M7:-07-mauro-b}     m7                                                    # Mauro "Pero la clase se la di yo."
tal    ${G8:-08-graciela-b}  g8                                                    # Graciela "Y la botella."
huecos ${NAR:-09-narrador-b} narrador "1.4655:2.0566:0.25" "atempo=${AN:-1.08}"    # Rasalgethi "Dos semanas antes, enfrente."
huecos ${F10:-10-flor-a}     f10 "0.636:1.056:0.28"                                # Flor "Ah, mirá. Se acordaron."
huecos ${V11:-11-vera-b}     v11 "0.454:0.911:0.25"                                # Vera (Despina) "¿Pilar? Soy Vera, del estudio."
tal    ${V12:-12-vera-a}     v12                                                   # Vera "Linda botella."
tal    ${F13:-13-flor-a}     f13                                                   # Flor "Me la regaló el de enfrente."
tal    ${V14:-14-vera-a}     v14 "atempo=${A14:-1.08}"                             # Vera a cámara "Comentá PRUEBA y te mando cómo funciona para tu gimnasio."
tal    ${M15:-15-mauro-a}    m15                                                   # Mauro "Prueba."
# (ronda 1, C3) cada voz a -16 LUFS integrados (todas dentro de ±1,5 LU), con limitador a -1,5 dBFS (los picos de las consonantes)
for f in m1 g2 m3 f4 m5 g6 m7 g8 narrador f10 v11 v12 f13 v14 m15; do
  txt=$(ffmpeg -hide_banner -nostats -i assets/voice/$f.wav -af ebur128=peak=true -f null - 2>&1)
  I=$(echo "$txt" | grep -oP 'I:\s+\K-?[\d.]+(?= LUFS)' | tail -1); PK=$(echo "$txt" | grep -oP 'Peak:\s+\K-?[\d.]+(?= dBFS)' | tail -1)
  G=$(python3 -c "print(round(${VOZ_LUFS:--16} - ($I), 2))")
  ffmpeg -loglevel error -y -i assets/voice/$f.wav -af "volume=${G}dB,alimiter=limit=0.84:attack=2:release=60:level=false" -ar 48000 -ac 1 partes/tmp/norm.wav && mv partes/tmp/norm.wav assets/voice/$f.wav
  echo "$f: I $I pico $PK -> ${G} dB"
done
for k in m1:01-mauro g2:02-gomero m3:03-mauro f4:04-flor m5:05-mauro g6:06-graciela m7:07-mauro g8:08-graciela narrador:09-narrador f10:10-flor v11:11-vera v12:12-vera f13:13-flor v14:14-vera m15:15-mauro; do f=${k%%:*}; t=${k##*:}
  echo "$f $(ffprobe -v error -show_entries format=duration -of csv=p=0 assets/voice/$f.wav) $(node ../../herramientas/tiempos.mjs assets/voice/$f.wav partes/$t.txt assets/voice/palabras-$f.json 2>&1 | grep -i "oyó")"; done
