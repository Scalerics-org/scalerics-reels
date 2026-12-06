#!/bin/bash
# cortes.sh [nombre]: la capa 3D cuadro por cuadro alrededor de cada corte (-2, -1, 0, +1, +2, +4 cuadros a 30 fps), en
# hojas de 18 (renders/prev/<nombre>-NN/hoja.png: una fila de 6 por corte). Abre Chrome: usa el candado.
cd "$(dirname "$0")"
N=${1:-cortes}
node --input-type=module -e '
import { T, P1, P2, DUR } from "./assets/tiempos3d.js";
const c = [T.p1s, T.p1c, T.p2, T.p2b, T.p2c, T.p3, T.p3i, T.p4, T.p4i, T.p4c, T.rot - 0.05, T.p5, T.p5m, T.techo, T.p5b, P1, P2, T.q1d, T.q1i, T.q2b, T.q3, T.q3b, T.q3t, T.q4, T.q4b, T.q5, T.q5b, T.q5m, T.q5c, T.c];
const f = (x) => Math.round(x * 30) / 30;
for (let i = 0; i < c.length; i += 3) console.log(c.slice(i, i + 3).flatMap((t) => [-2, -1, 0, 1, 2, 4].map((d) => (f(t) + d / 30).toFixed(3))).join(","));
' > /tmp/claude-0/cortes-$$.txt
i=0; while read -r L; do flock /tmp/hyperframes.lock node prev.mjs "$L" renders/prev/$N-$(printf %02d $i) 2>&1 | grep -v '"avisos":\[\]' | grep -v "^renders"; echo "renders/prev/$N-$(printf %02d $i)/hoja.png ($L)"; i=$((i+1)); done < /tmp/claude-0/cortes-$$.txt
