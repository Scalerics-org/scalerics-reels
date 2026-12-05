// Capa 3D de taller-filtro (Three.js r170 local). Infraestructura y taller "Mecánica Óscar" de reels/taller-garantia
// (tarjetas pegadas a la cámara, globos en dos tiempos con CORTE, camPantalla). renderAt(t) es una función pura del tiempo
// del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lo nuevo: el hatchback de Walter ARRIBA del elevador con el cárter y el hilo de aceite al balde, la estantería de
// repuestos con 46 cajas crema (atlas de etiquetas), la caja "FILTRO DE ACEITE" que se abre (vacía / llena y reservada),
// el filtro de aceite (viejo y nuevo), el casco y la moto de Maxi, el reloj de pared, el sedán del turno de las 9:30, la
// silla de plástico, el tacho, la bolsita de nylon; pantallas: la orden del turno, el stock con el pedido armado, los
// turnos de mañana con sus repuestos, el panel de repuestos.
//   PARTE 1: "Son veinte minutos, ¿no?" / "Veinte. Maxi, alcanzame un filtro." · "Jefe… está vacía." / "Imposible. De esos
//            siempre hay." · el aceite ya está afuera · la moto, el reloj, "Óscar, ¿ya van los veinte?", la bocina ·
//            $ 690 · "¡Qué surtido tenés, Óscar!" / "De cajas." · "Dejala. Que se vea que hay."
//   PARTE 2: la caja llena y reservada ("Jefe… está llena." / "De esos siempre hay.") · el stock 4 → 3 y el pedido ("Jefe,
//            quedan tres." / "Ya está pedido.") · los turnos de mañana · "¿Ya? ¡Veinte minutos!" / "Veinte." / "¡Qué
//            surtido tenés, Óscar!" / "Y con algo adentro." · "Ahora se ve lo que hay." · "Comentá REPUESTO…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearCelular, crearTablet, crearReloj } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER as VERM } from "./tiempos3d.js";
