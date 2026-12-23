// Capa 3D de taller-el-repuesto (Three.js r170 local). Infraestructura y taller "Mecánica Óscar" de reels/taller-quien-autorizo
// (tarjetas pegadas a la cámara, globos en dos tiempos con CORTE, camPantalla, el auto, el elevador, el banco, la
// estantería). renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lo nuevo: el hatchback de Walter en el piso con el capó abierto y el hueco del radiador (mangueras sueltas, "ESPERA
// RADIADOR" en el parabrisas), la CAJA DEL RADIADOR (chata y ancha; arriba la etiqueta y el remito), el banquito nuevo, la
// sombrilla con rayas de marca, la heladerita, los lentes de sol, la mochila, el mate y el termo, el lector de código, el
// mostrador de Hugo Repuestos, la oficina de Walter, y las pantallas: el chat con el audio sin respuesta, la orden 1.652
// con el pedido al proveedor, "Recibido ✓ · Avisado", el chat "Llegó tu radiador" y el panel "Esperando repuesto".
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearCelular, crearTablet, crearMate, crearTermo, crearMochila } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER as VERM } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"')]);
