#!/bin/bash
# pasada2.sh <nombre>: pasada completa cada 0,5 s + un cuadro antes/después de cada corte (con la capa HTML), en hojas de 24
cd "$(dirname "$0")"; ./pasada-snap.sh $1 0.5 0.0
python3 cortes.py | tr ',' '\n' | paste -sd, | python3 -c "
import sys; x=sys.stdin.read().strip().split(',')
for i in range(0,len(x),24): print(','.join(x[i:i+24]))" > renders/tmp-cortes.txt
i=0; while read -r L; do ./snap.sh "$L" $1-c$i < /dev/null >/dev/null 2>&1; ./hojas.sh renders/snap/$1-c$i </dev/null >/dev/null; echo "$1-c$i $L"; i=$((i+1)); done < renders/tmp-cortes.txt
