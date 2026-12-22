#!/bin/bash
# arma assets/tres.js con las partes de partes/tmp/ (editar ahí)
cd "$(dirname "$0")"
cat partes/tmp/t-head.js partes/tmp/t-mundo.js partes/tmp/t-elenco.js partes/tmp/t-pantallas.js partes/tmp/t-escena.js partes/tmp/t-poses.js partes/tmp/t-render.js > assets/tres.js
