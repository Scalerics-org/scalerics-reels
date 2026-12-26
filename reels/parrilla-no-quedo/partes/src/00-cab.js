// Capa 3D de parrilla-no-quedo (Three.js r170 local). Se arma con ./mk.sh desde partes/src/. renderAt(t) es una función pura del tiempo
// del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla. Base: la parrilla de Raúl de reels/parrilla-la-cuenta, con paredes
// navy y mantel crema a cuadros verdes. Lo nuevo: la mesa 5 (tres lugares), LA CARTA IMPRESA que se va tachando, la birome, la libreta,
// el reloj en la columna y la carta en el celular (el renglón que desaparece).
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearCelular, crearReloj } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER as VERM } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"')]);
