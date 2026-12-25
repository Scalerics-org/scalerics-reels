#!/bin/bash
# mod.sh "vistas" nombre: los modelos nuevos en cuadro fijo (partes/tmp/modelo.js)
cd "$(dirname "$0")"; { cat partes/src/01-base.js | sed '/tiempos3d.js/d'; cat partes/tmp/mono.js partes/src/02-modelos.js partes/tmp/modelo.js; } > assets/modelo.js; node --check assets/modelo.js || exit 1
PAG=modelo.html ./pv.sh "$1" $2
