// Capa 3D de taller-ya-que-estas (Three.js r170 local). Infraestructura y taller "Mecánica Óscar" de reels/taller-la-de-diez.
// renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lo nuevo: el auto de costado con todo escrito en su marco (AW, AP, camA), el piloto con dos estados, los limpiaparabrisas con pivote, el
// respaldo que se vence y la caída de Walter, el vidrio cerrado, el bidón ACEITE con precinto (cerrado / abierto) y el carrito que lo lleva;
// las pantallas de la orden 1.691 y el chat con [Confirmar].
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearTablet, crearReloj, crearCelular } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER as VERM } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"')]);
