#!/bin/bash
# full.sh <carpeta de snapshots> <n1> <n2> ...: mosaico grande (4 por fila, 480 px) de los cuadros pedidos (índice)
D=$1; shift; A=(); F=($(ls $D/frame-*.png | sort -V)); for n in "$@"; do A+=(-i ${F[$n]}); done
n=$#; c=$(( n<4?n:4 )); ffmpeg -loglevel error -y "${A[@]}" -filter_complex "$(for ((i=0;i<n;i++)); do printf "[$i]scale=480:-1[a$i];"; done)$(for ((i=0;i<n;i++)); do printf "[a$i]"; done)$([ $n -gt 1 ] && echo "xstack=inputs=$n:fill=black:layout=$(for ((i=0;i<n;i++)); do printf "%s$((i%c*480))_$((i/c*854))" "$([ $i -gt 0 ] && echo '|')"; done)" || echo null)" -frames:v 1 $D/full.png; echo $D/full.png
