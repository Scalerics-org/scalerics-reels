// Capa 3D de ferreteria-cosito (Three.js r170 local). Infraestructura de reels/taller-la-de-diez (tarjetas pegadas a la cámara,
// globos en dos tiempos con CORTE, camPantalla). La arma ./mk.sh con partes/tmp/t-*.js: editar las partes, nunca tres.js.
// renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Dos lugares: "Materiales Gustavo" (la pared de 144 gavetas crema, el mostrador navy, el exhibidor con el aro inflable) y el
// consultorio de la dentista (x = 40). Lo nuevo: la gaveta 115, el flotador de cisterna de bronce, el aro, la libreta, el buscador.
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearTablet, crearCelular, crearMate, crearTermo } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER as VERM } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"')]);
