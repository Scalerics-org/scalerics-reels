#!/bin/bash
# portada.sh: el fondo limpio (P1 con las dos mitades arriba, sin título ni burbujas) y la portada (pide el mp4 final). VER=portada: ver 08-render.js
cd "$(dirname "$0")/.."
LIMPIO=1 VER=portada SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh "0.6" portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs estetica-estoy-llegando
