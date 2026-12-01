#!/bin/bash
# arma assets/tres.js desde las partes (OJO: pisa lo editado a mano en assets/tres.js; después del primer armado se edita
# assets/tres.js directo y esto NO se vuelve a correr)
cd "$(dirname "$0")"
cat 00-cab.js 01-base.js 02-mundo.js 03-personajes.js 03b-cinta.js 03c-accesorios.js 04-tarjetas.js 05-pantallas.js 06-cam.js 07-render.js > ../../../assets/tres.js
wc -l ../../../assets/tres.js
