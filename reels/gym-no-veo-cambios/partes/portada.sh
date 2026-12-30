#!/bin/bash
# portada.sh: el fondo limpio (cámara propia, sin marco, burbujas ni logo) y la portada
cd "$(dirname "$0")/.."
LIMPIO=1 VER=cam:-0.21,0.56,5.0,-0.21,0.56,0,44 SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh "$(python3 partes/ts.py p1+0.0)" portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs gym-no-veo-cambios
