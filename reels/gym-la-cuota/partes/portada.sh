#!/bin/bash
# portada.sh: el fondo limpio (cámara propia, sin burbujas, el remito más grande) y la portada
cd "$(dirname "$0")/.."
LIMPIO=1 VER=cam:0.01,1.4,4.45,0.01,1.0,0,44 SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh "$(python3 partes/ts.py l2+0.3)" portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs gym-la-cuota
