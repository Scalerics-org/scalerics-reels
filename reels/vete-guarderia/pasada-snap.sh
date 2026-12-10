#!/bin/bash
# pasada-snap.sh <nombre> [paso=0.5] [desde=0.25] [hasta=DUR]: snapshots de hyperframes (con la capa HTML) cada <paso> s, en
# tandas de 24 (renders/snap/<nombre>-NN/h0.png). Usa snap.sh (candado de Chrome) y hojas.sh.
cd "$(dirname "$0")"
N=${1:-pasada}; PASO=${2:-0.5}; A=${3:-0.25}; B=${4:-$(grep -o 'DUR = [0-9.]*' assets/tiempos3d.js | grep -o '[0-9.]*$')}
python3 - "$PASO" "$A" "$B" <<'PY' > /tmp/claude-0/psnap-$$.txt
import sys
p,a,b=map(float,sys.argv[1:4]); ts=[]; t=a
while t<b-0.01: ts.append(round(t,2)); t+=p
for i in range(0,len(ts),24): print(",".join("%.2f" % x for x in ts[i:i+24]))
PY
i=0; while read -r L; do D=$N-$(printf %02d $i); ./snap.sh "$L" $D < /dev/null > /dev/null 2>&1; ./hojas.sh renders/snap/$D < /dev/null > /dev/null 2>&1; echo "renders/snap/$D/h0.png  ($L)"; i=$((i+1)); done < /tmp/claude-0/psnap-$$.txt
