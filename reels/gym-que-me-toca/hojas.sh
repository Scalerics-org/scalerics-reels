#!/bin/bash
# hojas.sh <carpeta de snapshots> [cols filas]: hojas con el número de cuadro, h0.png, h12.png, ...
cd "$1" || exit 1
C=${2:-6}; F=${3:-2}; N=$((C*F))
ls frame-*.png | sort -V > lista.txt
n=$(wc -l < lista.txt)
for ((s=0; s<n; s+=N)); do
  sed -n "$((s+1)),$((s+N))p" lista.txt | awk -v d="$PWD" '{print "file \x27" d "/" $0 "\x27"}' > c.txt
  ffmpeg -loglevel error -y -f concat -safe 0 -i c.txt -vf "scale=300:-1,drawtext=text='%{eif\:n+$s\:d}':x=6:y=6:fontsize=26:fontcolor=red,tile=${C}x${F}" -frames:v 1 h$s.png
done
rm -f c.txt lista.txt; ls h*.png | tr '\n' ' '
