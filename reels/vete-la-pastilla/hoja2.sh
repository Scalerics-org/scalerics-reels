#!/bin/bash
# hoja2.sh salida carpeta1 carpeta2...: junta hojas en una (apiladas)
o=$1; shift; a=(); for f in "$@"; do a+=(-i "$f"); done; n=$#
[ $n = 1 ] && cp "$1" "$o" || ffmpeg -loglevel error -y "${a[@]}" -filter_complex "vstack=inputs=$n" "$o"
