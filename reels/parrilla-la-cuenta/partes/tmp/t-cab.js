// Capa 3D de parrilla-la-cuenta (Three.js r170 local). Set: la parrilla de Raúl de reels/parrilla-abren-el-24; utilidades, globos y
// tarjetas de reels/taller-la-de-diez. renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni
// azar sin semilla. Lo nuevo: la mesa 8 (seis lugares), la PROVOLETERA con los cinco tenedores, el ticket largo, la calculadora, el
// billete bajo el vaso, el cartelito con el código, y las pantallas: la cuenta en el celular del comensal y "Falta marcar" en el del mozo.
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearCelular, crearVapor } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER as VERM } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"')]);
