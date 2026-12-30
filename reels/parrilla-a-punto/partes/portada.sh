#!/bin/bash
# portada.sh: el fondo limpio (cámara propia, sin burbujas, los dos cortes adelante) y la portada
cd "$(dirname "$0")/.."
LIMPIO=1 VER=cam:0,1.85,4.15,0,0.50,0.9,45 SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh "$(python3 partes/ts.py p1+0.3)" portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs parrilla-a-punto
