#!/bin/bash
# arma assets/tres.js con las partes de partes/tmp/ (editar ahí)
cd "$(dirname "$0")/partes/tmp"
cat t-cab.js t-head.js t-mundo.js t-mano.js t-luces.js t-pers.js t-tarj.js t-ui.js t-pant.js t-cam.js t-escena.js t-render.js > ../../assets/tres.js
