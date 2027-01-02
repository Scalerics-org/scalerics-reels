#!/bin/bash
# portada.sh [t]: el fondo limpio (P1, la oreja en el bol, cámara propia, sin capa plana ni burbujas) y la portada
cd "$(dirname "$0")/.."; mkdir -p portada-src
LIMPIO=1 VER=cam:${CAM:-40.0,1.98,2.95,40.0,0.86,-0.1,40} SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh "${1:-2.8}" portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs parrilla-lo-que-pida
