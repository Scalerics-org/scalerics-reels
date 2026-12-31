#!/bin/bash
# portada.sh: el fondo limpio (cámara propia, sin burbujas, la lona atrás) y la portada
cd "$(dirname "$0")/.."
LIMPIO=1 VER=cam:100,1.5,5.75,100,2.63,-1.58,46 SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh "$(python3 partes/ts.py r5+0.3)" portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs ferreteria-la-etiqueta
