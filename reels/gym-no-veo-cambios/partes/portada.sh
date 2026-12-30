#!/bin/bash
# portada.sh: el fondo limpio (cámara propia, sin burbujas, el muro atrás) y la portada
cd "$(dirname "$0")/.."
LIMPIO=1 VER=cam:0,2.75,3.15,0,0.62,-3.0,46 SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh "$(python3 partes/ts.py p1+2.62)" portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs gym-no-veo-cambios
