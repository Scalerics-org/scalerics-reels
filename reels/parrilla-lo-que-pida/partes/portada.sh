#!/bin/bash
# portada.sh: el fondo limpio (P1 en plena sacudida, cámara propia, sin capa plana ni burbujas) y la portada
cd "$(dirname "$0")/.."
LIMPIO=1 VER=cam:${CAM:--0.1,1.68,4.5,-0.1,0.84,-0.1,41.5} SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh "${1:-3.62}" portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs parrilla-lo-que-pida
