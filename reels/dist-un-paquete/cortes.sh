#!/bin/bash
# cortes.sh [nombre]: la capa 3D cuadro por cuadro alrededor de cada corte (-2, -1, 0, +1, +2, +4 cuadros a 30 fps), en hojas
# de 18 (renders/prev/<nombre>-NN/hoja.png: una fila de 6 por corte). Abre Chrome: usa el candado.
cd "$(dirname "$0")"
N=${1:-cortes}
L0=$(mktemp)
node --input-type=module -e '
import { T, P1, P2, DUR } from "./assets/tiempos3d.js";
const c = [T.p1i, T.p1r, T.p1h, T.p2, T.p3, T.p3b, T.p3c, T.p4, T.p4i, T.p4b, T.p4d, T.p4r, T.p5, T.p5r, T.p5c, P2, T.q1i, T.q2, T.q2i, T.q2n, T.q3m, T.q3, T.q3d, T.q4, T.q4i, T.q5, T.q5m, T.c];
const f = (x) => Math.round(x * 30) / 30;
for (let i = 0; i < c.length; i += 3) console.log(c.slice(i, i + 3).flatMap((t) => [-2, -1, 0, 1, 2, 4].map((d) => (f(t) + d / 30).toFixed(3))).join(","));
' > "$L0"
i=0; while read -r L; do flock /tmp/hyperframes.lock node prev.mjs "$L" renders/prev/$N-$(printf %02d $i) 2>&1 | grep -v '"avisos":\[\]' | grep -v "^renders" | grep -v consola; echo "renders/prev/$N-$(printf %02d $i)/hoja.png"; i=$((i+1)); done < "$L0"; rm -f "$L0"
