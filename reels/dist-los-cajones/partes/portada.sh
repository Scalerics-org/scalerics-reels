#!/bin/bash
# portada.sh: el fondo limpio (cámara propia, sin burbujas) y la portada
cd "$(dirname "$0")/.."
LIMPIO=1 VER=cam:98.3,2.1,5.25,98.3,0.27,-0.7,46 SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh "$(python3 partes/ts.py r1+1.3)" portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs dist-los-cajones
