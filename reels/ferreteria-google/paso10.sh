#!/bin/bash
# paso10.sh: re-codificación del paso 10. El audio sale de assets/audio/mezcla.wav (no del AAC del render, que sube picos
# y hacía caer loudnorm en modo dinámico) con una ganancia lineal a -14 LUFS. Falla si el true peak pasa -2,0 dBTP (margen para la recompresión de Instagram).
# Correr después de: flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/ferreteria-google.mp4
cd "$(dirname "$0")"
IN=renders/ferreteria-google.mp4; WAV=assets/audio/mezcla.wav; OUT=renders/ferreteria-google-final.mp4
I=$(ffmpeg -hide_banner -nostats -i $WAV -af ebur128 -f null - 2>&1 | grep -A2 "Integrated loudness" | grep -o -- '-\?[0-9.]* LUFS' | head -1 | cut -d' ' -f1)
G=$(python3 -c "print(round(-14-($I),2))"); echo "mezcla I=$I LUFS · ganancia $G dB"
ffmpeg -y -hide_banner -nostats -loglevel error -i $IN -i $WAV -map 0:v -map 1:a -c:v libx264 -preset slow -crf 16 -tune animation -profile:v high -pix_fmt yuv420p -g 60 -maxrate 14M -bufsize 28M -movflags +faststart -af "volume=${G}dB" -ar 48000 -c:a aac -b:a 192k -shortest $OUT
R=$(ffmpeg -hide_banner -nostats -i $OUT -af ebur128=peak=true -f null - 2>&1 | sed -n '/Summary/,$p')
echo "$R" | grep -E "I:|Peak:"
TP=$(echo "$R" | grep "Peak:" | tail -1 | grep -o -- '-\?[0-9.]*' | head -1)
python3 -c "import sys; sys.exit(0 if $TP <= -2.0 else 1)" || { echo "TRUE PEAK $TP > -2,0"; exit 1; }
