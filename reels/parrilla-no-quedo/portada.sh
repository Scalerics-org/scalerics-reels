#!/bin/bash
# portada.sh: fondo limpio + portada.png (pide el mp4 final)
cd "$(dirname "$0")"; LIMPIO=1 VER=cam:0.36,1.72,1.95,0.76,1.16,-0.2,56 SINAUDIO=1 node gen.mjs >/dev/null; ./snap.sh $(python3 partes/ts.py p4f+0.8) portada; cp renders/snap/portada/frame-00*.png portada-src/fondo-limpio.png; SINAUDIO=1 node gen.mjs >/dev/null
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs parrilla-no-quedo | tail -1
