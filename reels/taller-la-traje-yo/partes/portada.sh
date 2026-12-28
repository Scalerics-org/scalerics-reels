#!/bin/bash
# portada.sh: el fondo limpio (cámara propia, sin burbujas, el remito más grande) y la portada
cd "$(dirname "$0")/.."
LIMPIO=1 VER=cam:0,1.72,1.75,0,0.72,-2.6,45 SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh "$(python3 partes/ts.py h3+0.62)" portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs taller-la-traje-yo
