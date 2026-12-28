#!/bin/bash
# portada.sh: el fondo limpio (cámara propia, sin burbujas ni capa plana) y la portada (pide el mp4 final)
cd "$(dirname "$0")/.."
LIMPIO=1 VER=cam:0.03,1.2,0.62,0.03,0.78,-2.6,47 SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh 2.0 portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs taller-la-traje-yo
