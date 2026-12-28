#!/bin/bash
# portada.sh: el fondo limpio (cámara propia, sin burbujas ni capa plana) y la portada (pide el mp4 final)
cd "$(dirname "$0")/.."
LIMPIO=1 VER=cam:180.02,1.62,4.3,180.02,1.0,-0.6,50 SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh 2.0 portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs dist-una-caja
