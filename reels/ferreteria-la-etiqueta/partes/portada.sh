#!/bin/bash
# portada.sh: el fondo limpio (cámara propia, sin burbujas, Susana despegando la de 540) y la portada
cd "$(dirname "$0")/.."
LIMPIO=1 VER=cam:0.1,1.75,3.35,-0.105,0.93,-0.1,42 SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh "$(python3 partes/ts.py p1+0.9)" portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs ferreteria-la-etiqueta
