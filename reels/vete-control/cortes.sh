#!/bin/bash
# cortes.sh [nombre] (vete-control, ronda 1: los cortes de este reel): la capa 3D cuadro por cuadro alrededor de cada corte
# (-2, -1, 0, +1, +2, +4 cuadros a 30 fps), en hojas de 18 (renders/prev/<nombre>-NN/hoja.png: una fila de 6 por corte). Abre Chrome: usa el candado.
cd "$(dirname "$0")"
N=${1:-cortes}
L0=$(mktemp)
node --input-type=module -e '
import { T, P1, P2, DUR } from "./assets/tiempos3d.js";
const c = [T.p1b, T.p1c, T.p1d, T.p1e, T.p1f, T.p1g, T.p2, T.p2c, T.p2d, T.p2e, T.p2f, T.p4, T.p4b, T.p4c, T.p4d, T.p4e, P1, P2, T.q1c, T.q1i, T.q2, T.q2i, T.q2b, T.q3, T.q3b, T.q4, T.q4b, T.q4f, T.q4g, T.q4c, T.q4d, T.c];
const f = (x) => Math.round(x * 30) / 30;
for (let i = 0; i < c.length; i += 3) console.log(c.slice(i, i + 3).flatMap((t) => [-2, -1, 0, 1, 2, 4].map((d) => (f(t) + d / 30).toFixed(3))).join(","));
' > "$L0"
i=0; while read -r L; do flock /tmp/hyperframes.lock node prev.mjs "$L" renders/prev/$N-$(printf %02d $i) 2>&1 | grep -v '"avisos":\[\]' | grep -v "^renders"; echo "renders/prev/$N-$(printf %02d $i)/hoja.png ($L)"; i=$((i+1)); done < "$L0"; rm -f "$L0"
