#!/bin/bash
# r.sh nombre "beats": arma tres.js, chequea y saca la vista rápida
cd "$(dirname "$0")"; ./mk.sh; X=$(mktemp --suffix=.mjs); cp assets/tres.js $X; node --check $X || exit 1; rm $X; ./pt.sh "$1" "$2"
