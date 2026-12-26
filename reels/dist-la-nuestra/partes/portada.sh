#!/bin/bash
# portada.sh: el fondo limpio (cámara propia, sin burbujas) y la portada
cd "$(dirname "$0")/.."
LIMPIO=1 VER=cam:60,1.95,3.0,60,0.86,-1.4,42 SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh "$(python3 partes/ts.py a8+0.6)" portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs dist-la-nuestra
