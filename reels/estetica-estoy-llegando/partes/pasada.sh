#!/bin/bash
# pasada.sh <nombre>: una pasada propia: cada 0,5 s más un cuadro por lado de cada corte, con HTML (renders/snap/<nombre>-NN/h0.png)
cd "$(dirname "$0")/.."; N=${1:-r1}; mkdir -p renders/tmp
python3 - "$(python3 cortes.py)" > renders/tmp/pas.txt <<'P'
import sys,re
D=float(re.search(r'DUR = ([\d.]+)',open('assets/tiempos3d.js').read()).group(1))
t=[float(x) for x in sys.argv[1].split(',') if float(x)>0]
a=[k*.5+.15 for k in range(int(D*2)) if k*.5+.15<D]; t=sorted(set(round(x,3) for x in t+a))
for i in range(0,len(t),24): print(','.join('%.3f'%x for x in t[i:i+24]))
P
i=0; while read -r L; do D=$N-$(printf %02d $i); ./snap.sh "$L" $D </dev/null >/dev/null 2>&1; ./hojas.sh renders/snap/$D </dev/null >/dev/null; echo "$D $L"; i=$((i+1)); done < renders/tmp/pas.txt
