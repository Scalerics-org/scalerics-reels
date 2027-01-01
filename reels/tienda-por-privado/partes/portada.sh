#!/bin/bash
# portada.sh: el fondo limpio (pose propia PORT de 07-render.js, sin burbujas ni chips) y la portada
cd "$(dirname "$0")/.."
LIMPIO=1 VER=${CAM:-cam:-0.17,1.5,4.75,-0.17,0.74,0.6,45} SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh 0.6 portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs tienda-por-privado
