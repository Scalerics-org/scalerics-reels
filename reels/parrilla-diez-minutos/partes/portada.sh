#!/bin/bash
# portada.sh: el fondo limpio (cámara propia, sin burbujas, los seis en la vereda) y la portada
cd "$(dirname "$0")/.."
LIMPIO=1 VER=cam:60.12,3.6,9.3,60.12,0.32,1.0,32 SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh "$(python3 partes/ts.py p3+0.4)" portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs parrilla-diez-minutos
