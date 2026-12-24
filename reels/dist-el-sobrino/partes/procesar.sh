#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh)
#   v <toma> <salida> <atempo> [a:b:s ...]: recorta cada silencio interno [a, b] (segundos de la toma) a s segundos
# Elegidas leyendo partes/rec/medidas.tsv (STT medido una sola vez; acá no se vuelve a llamar al STT).
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
v() {
  local in=partes/rec/$1.wav out=assets/voice/$2.wav at=$3; shift 3
  local fc="" n=0 prev=0 cat=""
  for c in "$@"; do
    IFS=: read a b s <<< "$c"
    fc+="[0]atrim=$prev:$a,asetpts=PTS-STARTPTS$([ $n -gt 0 ] && echo ",afade=t=in:st=0:d=0.01"),afade=t=out:st=$(printf "%.3f" $(echo "$a-$prev-0.025" | bc)):d=0.025[p$n];anullsrc=r=48000:cl=mono,atrim=0:$s[s$n];"
    cat+="[p$n][s$n]"; prev=$b; n=$((n+1))
  done
  fc+="[0]atrim=$prev,asetpts=PTS-STARTPTS$([ $n -gt 0 ] && echo ",afade=t=in:st=0:d=0.01")[pf];${cat}[pf]concat=n=$((2*n+1)):v=0:a=1,atempo=$at"
  ffmpeg -loglevel error -y -i $in -filter_complex "$fc" -ar 48000 -ac 1 $out
}
# Elegidas leyendo partes/rec/medidas.tsv (24-12; STT medido una sola vez, sin oído humano)
v 01-nico-b    n1  1.12 0.455:0.616:0.09                  # Nico "Jefe, la planilla dice: llamar a Rafa."
v 02-ruben-b   r2  1.0                                    # Rubén "¿Eso es un error?"
v 03-nico-e    n3  1.0                                    # (r1) Nico "El siete." (a: sin cola)
v 04-rafa-b    f4  1.1  0.779:0.984:0.12                  # Rafa "¡Tío! ¡Te acordaste!"
v 05-ruben-e    r5  1.12 0.35:1.18:0.3 1.64:1.925:0.05   # (r1) Rubén "Sí. Error siete." (a: cortada en la última sílaba)
v 06-rafa-a    f6  1.0                                    # Rafa "¿Tocaron la celda amarilla?"
ffmpeg -loglevel error -y -i partes/rec/07-ruben-b.wav -af "atrim=start=1.2,asetpts=PTS-STARTPTS" partes/rec/07-ruben-b-corta.wav   # (r1) solo "¿Qué hace?"
v 07-ruben-b-corta r7 1.0                                 # Rubén "¿Qué hace?"
v 08-rafa-a    f8  1.0                                    # Rafa "No me acuerdo."
v 09-rafa-b    f9  1.0                                    # Rafa "Pero no la toquen."
v 10-nico-a    n10 1.08 0.762:1.287:0.42                  # Nico "La reinicié. Error ocho."
v 11-ruben-a   r11 1.0                                    # Rubén "Avanzamos."
v 13-nico-c    n13 1.06 0.482:0.944:0.12                  # Nico "Jefe, ¿facturo lo de Héctor?" (a, b y d: "Héctor" no se oye)
v 14-ruben-b   r14 1.0                                    # Rubén "¿Se puede tocar?"
v 15-nico-a    n15 1.0                                    # Nico "Todo."
v 16-ruben-b   r16 1.0                                    # Rubén "No explotó." (la a: "Bluetooth")
v 17-nico-a    n17 1.0                                    # Nico "¿Y esto qué hace?"
v 18-ruben-a   r18 1.0                                    # Rubén "Lo dice ahí."
v 19-nico-b    n19 1.0                                    # Nico "¿Y a quién llamamos?"
ffmpeg -loglevel error -y -i partes/rec/20-ruben-d.wav -af "volume='if(lt(t,0.5),1,if(lt(t,0.72),(0.72-t)/0.22,if(lt(t,1.38),0,1)))':eval=frame" partes/rec/20-ruben-d-uh.wav   # (r1) el "Uh" más corto
v 20-ruben-d-uh r20 1.06 0.74:1.38:0.4                    # (r1) Rubén "Uh… Rafa."
v 21-rafa-d    f21 1.08 0.549:1.312:0.24                  # Rafa "Tío. ¿Qué error es?" (a y b: "qué hora es")
v 22-ruben-a   r22 1.05 0.714:1.047:0.2                   # Rubén "Ninguno. Feliz cumpleaños."
v 23-rafa-b    f23 1.0                                    # Rafa "¿Quién habla?"
v 24-ruben-c    r24 1.17 0.88:1.187:0.14                  # (r1) Rubén "Comentá Rafa y te mando cómo funciona para tu distribuidora."
# recorte de puntas (umbral -36 dB)
for f in assets/voice/*.wav; do
  ffmpeg -loglevel error -y -i $f -af "silenceremove=start_periods=1:start_threshold=-36dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-38dB:start_silence=0.05,areverse" -ar 48000 -ac 1 partes/tmp/x.wav && mv partes/tmp/x.wav $f
done
# el cartel: "Un sistema más tarde." (Rasalgethi), reusado de reels/ya-lo-cargo
cp ../ya-lo-cargo/assets/voice/narrador.wav partes/narrador-original.wav
ffmpeg -loglevel error -y -i partes/narrador-original.wav -af "silenceremove=start_periods=1:start_threshold=-36dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-38dB:start_silence=0.05,areverse,atempo=1.08" -ar 48000 -ac 1 assets/voice/nar.wav
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
