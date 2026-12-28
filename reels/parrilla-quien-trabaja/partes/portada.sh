#!/bin/bash
# portada.sh: el fondo limpio (cámara propia, sin burbujas ni capa plana) y la portada (pide el mp4 final)
cd "$(dirname "$0")/.."
LIMPIO=1 VER=cam:0.0,2.75,4.35,0.02,0.62,0.42,46 SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh 0.8 portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs parrilla-quien-trabaja
