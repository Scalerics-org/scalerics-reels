#!/bin/bash
# r.sh nombre "beats": arma tres.js, chequea y saca la vista rápida
cd "$(dirname "$0")"; ./mk.sh; cp assets/tres.js /tmp/w/x.mjs; node --check /tmp/w/x.mjs || exit 1; ./pt.sh "$1" "$2"
