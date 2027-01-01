// Capa 3D de parrilla-diez-minutos (Three.js r170 local). Se arma con ./mk.sh desde partes/src/. renderAt(t) es una función pura del
// tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla. Base: reels/parrilla-a-punto (salón, Raúl, mesa) +
// la calle de reels/gym-el-lunes-arranco (02b). Lo nuevo: el frente de Parrilla Raúl de noche, el caballete del código, el banco, el pocillo.
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearCelular, crearReloj } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER as VERM } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"'))]);
