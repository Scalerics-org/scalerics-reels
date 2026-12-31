#!/bin/bash
# portada.sh: el fondo limpio (P4, cámara propia, sin burbujas ni chip) y la portada (pide el mp4 final)
cd "$(dirname "$0")/.."
LIMPIO=1 VER=cam:${CAM:-1.24,1.6,2.75,1.24,0.98,-1.6,43} SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh "$(python3 partes/ts.py ent+1.05)" portada >/dev/null; cp renders/snap/portada/frame-*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
[ -n "$SOLOFONDO" ] && exit; cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs vete-una-preguntita
