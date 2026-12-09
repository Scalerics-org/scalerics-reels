#!/bin/bash
# paso10.sh: re-codificación del paso 10 (crf 16, hasta 14 Mbps). (r3) El audio NO sale del AAC del render (el sobrepico del
# AAC hacía caer loudnorm en modo "dynamic", que subía los huecos sin voz): sale de assets/audio/mezcla.wav con UNA ganancia
# lineal (volume=) calculada para -14 LUFS, sin loudnorm. Falla si el true peak del resultado pasa -1,5 dBTP.
# Correr después de: flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/dist-precio-viejo.mp4
set -e
cd "$(dirname "$0")"
IN=renders/dist-precio-viejo.mp4; WAV=assets/audio/mezcla.wav; OUT=renders/dist-precio-viejo-final.mp4
mide() { ffmpeg -hide_banner -nostats -i "$1" -vn -af ebur128=peak=true -f null - 2>&1 | python3 -c '
import re,sys; t=sys.stdin.read()
i=re.findall(r"I:\s+(-?[\d.]+) LUFS",t)[-1]; p=re.findall(r"Peak:\s+(-?[\d.]+) dBFS",t)[-1]; print(i,p)'; }
read I0 P0 <<< "$(mide $WAV)"
G=$(python3 -c "print(round(-14 - ($I0), 2))")
echo "mezcla.wav: I $I0 LUFS · TP $P0 dBTP → volume=${G}dB"
ffmpeg -y -hide_banner -loglevel error -i $IN -i $WAV -map 0:v:0 -map 1:a:0 -c:v libx264 -preset slow -crf 16 -tune animation -profile:v high -pix_fmt yuv420p -g 60 -maxrate 14M -bufsize 28M -movflags +faststart -af "volume=${G}dB" -ar 48000 -c:a aac -b:a 192k -shortest $OUT
read I1 P1 <<< "$(mide $OUT)"
echo "final: I $I1 LUFS · TP $P1 dBTP"
python3 -c "import sys; sys.exit(0 if $P1 <= -1.5 else 1)" || { echo "ERROR: true peak $P1 > -1,5 dBTP"; exit 1; }
python3 -c "import sys; sys.exit(0 if abs($I1 + 14) <= 0.3 else 1)" || { echo "ERROR: integrado $I1 lejos de -14"; exit 1; }
echo ok
