// Capa 3D de taller-la-de-diez (Three.js r170 local). Infraestructura y taller "Mecánica Óscar" de reels/taller-el-repuesto
// (tarjetas pegadas a la cámara, globos en dos tiempos con CORTE, camPantalla, el auto, el elevador, el banco, la estantería).
// renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lo nuevo: la LLAVE COMBINADA con su número, el PANEL DE SILUETAS (la "10" vacía o llena), las chapitas con código, el cajón, las
// siete llaves en el motor de Walter, el casco de Maxi, la llave nueva con el precio, la mano abierta de Óscar y las pantallas:
// la ficha "Llave de 10 · La tiene: Maxi", "Falta devolver: 1" al cerrar la orden, y "Herramientas afuera".
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearTablet, crearReloj } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER as VERM } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"')]);
