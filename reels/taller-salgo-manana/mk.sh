#!/bin/bash
# arma assets/tres.js con las partes de partes/src/ (editar ahí)
cd "$(dirname "$0")"; export LC_ALL=C; cat partes/src/0*.js > assets/tres.js && node --check assets/tres.js
