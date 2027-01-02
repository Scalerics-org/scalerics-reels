#!/bin/bash
# portada.sh: el fondo limpio (P3, cámara propia, sin capa plana, burbujas ni Mauro) y la portada
cd "$(dirname "$0")/.."
LIMPIO=1 VER=cam:${CAM:-0.24,3.7,6.7,0.24,0.72,-0.4,37} SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh "${1:-9.5}" portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs gym-no-hay-nadie
