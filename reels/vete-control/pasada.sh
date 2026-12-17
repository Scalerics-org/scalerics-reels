#!/bin/bash
# pasada.sh <nombre> [paso=0.5] [desde=0.25] [hasta=DUR]: la capa 3D (con globos y rótulos, sin la capa HTML) cada <paso> s,
# en hojas de 18 cuadros (renders/prev/<nombre>-NN/hoja.png). Abre Chrome: usa el candado.
cd "$(dirname "$0")"
N=${1:-pasada}; PASO=${2:-0.5}; A=${3:-0.25}; B=${4:-$(grep -o 'DUR = [0-9.]*' assets/tiempos3d.js | grep -o '[0-9.]*$')}
python3 - "$PASO" "$A" "$B" <<'PY' > /tmp/claude-0/pasada-$$.txt
import sys
p,a,b=map(float,sys.argv[1:4]); ts=[]; t=a
while t<b-0.01: ts.append(round(t,2)); t+=p
for i in range(0,len(ts),18): print(",".join(str(x) for x in ts[i:i+18]))
PY
i=0; while read -r L; do flock /tmp/hyperframes.lock node prev.mjs "$L" renders/prev/$N-$(printf %02d $i) 2>&1 | grep -v '"avisos":\[\]' | grep -v "^renders"; echo "renders/prev/$N-$(printf %02d $i)/hoja.png  ($L)"; i=$((i+1)); done < /tmp/claude-0/pasada-$$.txt
