#!/bin/bash
# portada.sh: el fondo limpio (cámara propia, sin burbujas ni capa plana) y la portada (pide el mp4 final)
cd "$(dirname "$0")/.."
LIMPIO=1 VER=cam:180.0,1.72,5.55,180.0,1.02,-0.7,42 SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh 1.85 portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs ferreteria-la-medida
