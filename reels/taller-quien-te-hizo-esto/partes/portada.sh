#!/bin/bash
# portada.sh: el fondo limpio (el encuadre madre, un poco más abierto y más arriba, sin plano HTML ni burbujas) y la portada
cd "$(dirname "$0")/.."
LIMPIO=1 VER=cam:0,1.5,4.5,0,1.47,0,36.5 SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh "0.45" portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs taller-quien-te-hizo-esto
