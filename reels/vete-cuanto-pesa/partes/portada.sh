#!/bin/bash
# portada.sh: el fondo limpio (cámara propia, sin Inés, burbujas ni capa plana) y la portada (pide el mp4 final)
cd "$(dirname "$0")/.."
LIMPIO=1 VER=cam:-0.13,1.45,3.35,-0.13,0.92,0,40 SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh 2.0 portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs vete-cuanto-pesa
