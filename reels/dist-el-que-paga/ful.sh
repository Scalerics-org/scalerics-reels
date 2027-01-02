#!/bin/bash
# ful.sh nombre plano+dt ...: la capa 3D a 720 px por cuadro, 3 por fila (para mirar de cerca)
cd "$(dirname "$0")"; N=$1; shift
export FULL=1; ./pk.sh $N "$@" >/dev/null; n=$#; ffmpeg -loglevel error -y -pattern_type glob -i "renders/prev/$N/t-*.png" -vf "scale=640:-1,tile=3x$(( (n+2)/3 ))" -frames:v 1 renders/prev/$N/g.png; echo renders/prev/$N/g.png
