#!/bin/bash
# arma assets/tres.js con las partes de partes/src/ (editar ahí)
cd "$(dirname "$0")"; cat partes/src/0*.js > assets/tres.js && node --check assets/tres.js
