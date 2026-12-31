#!/bin/bash
# portada.sh: el fondo limpio (el encuadre madre, un poco más abierto y más arriba, sin plano HTML ni burbujas) y la portada
cd "$(dirname "$0")/.."
LIMPIO=1 VER=cam:0,1.75,5.9,0,0.98,0.5,38.5 SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh "2.35" portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs taller-salgo-manana
