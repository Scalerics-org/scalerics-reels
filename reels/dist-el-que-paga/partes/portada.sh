#!/bin/bash
# portada.sh: el fondo limpio (el encuadre madre, más cerca y más arriba, sin el cartel de la puerta, sin plano HTML ni burbujas) y la portada
cd "$(dirname "$0")/.."
LIMPIO=1 VER=cam:100,1.75,3.2,100,0.92,-1.1,46 SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh "4.95" portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs dist-el-que-paga
