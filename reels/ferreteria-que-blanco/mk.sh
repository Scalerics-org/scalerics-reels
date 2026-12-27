#!/bin/bash
# arma assets/tres.js con partes/src/0*.js (editar ahí)
cd "$(dirname "$0")"
cat partes/src/0*.js > assets/tres.js
