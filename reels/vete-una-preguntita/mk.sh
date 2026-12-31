#!/bin/bash
# arma assets/tres.js con las partes de partes/src/ (editar ahí)
cd "$(dirname "$0")"; (cd partes/src; cat t-cab.js t-tarj.js t-mundo.js t-obj.js t-pers.js t-ui.js t-cam.js t-poses.js t-render.js) > assets/tres.js && node --check --input-type=module < assets/tres.js
