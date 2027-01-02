#!/bin/bash
# portada.sh: el fondo limpio (el encuadre madre, un poco más abierto y más arriba, sin plano HTML ni burbujas) y la portada
cd "$(dirname "$0")/.."
LIMPIO=1 VER=cam:0,1.72,6.3,0,0.82,0.5,40.5 SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh "1.2" portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs ferreteria-no-lo-use
