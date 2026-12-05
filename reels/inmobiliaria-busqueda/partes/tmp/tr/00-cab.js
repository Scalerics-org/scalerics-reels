// Capa 3D de inmobiliaria-busqueda (Three.js r170 local). Base técnica: reels/inmobiliaria-alquileres (la oficina de
// Silvana Propiedades de frente, Silvana, Diego y Agustina, el palier 3B, tarjetas pegadas a la cámara, cámara por planos
// con Catmull-Rom) + el cachorro de reels/vete-racion/assets/perro.js.
// renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lugares:
//   LA OFICINA DE "SILVANA PROPIEDADES" (alrededor del origen), de frente: Silvana sentada mirando a la cámara; en la
//     esquina izquierda de su escritorio, SU MONITOR VERTICAL (mira hacia ella) con el marco lleno de post-its; el taco de
//     post-its; el celular en su soporte a la derecha; el panel de fichas atrás a la derecha con la ficha ALQUILA de
//     Pocitos; la puerta vidriada con la campanita adelante a la izquierda; Diego en su escritorio del fondo
//   EL PALIER 3B (x = 120): Agustina sale con el cachorro con correa; le llega el aviso
//   PARTE 1: "Dos dormitorios en Pocitos. Que acepte perro. ¿Me avisás?" · "Te anoto. Apenas entre algo, te aviso." · el
//            montaje de post-its · "Silvana, te dejo el de Pocitos…" · "¡Divino!" · "¡Silvana! ¡Conseguí!" · "¡Qué bueno!
//            ¿Dónde?" · "Ese. Me avisó otra inmobiliaria." · "Silvana. Se te cayó esto."
//   PARTE 2: la búsqueda cargada · "Coincide con 4 búsquedas" · el aviso con fotos y "Quiero visitarla" · "¡Nos avisaron!" ·
//            "¿El de Pocitos?" · "Ese. Me avisaste vos." · ALQUILADO · "Comentá AVISAME…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, DEFECTO, PIEL, PELO, CARA, BRAZOS, pegarACamara, crearCelular } from "./personajes.js";
import { crearPerro, PERROS } from "./perro.js";
import { T, DUR, P1, P2, ENV, LEN, PAL, LIMPIO, VER as VERM } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"'), document.fonts.load('800 40px "JetBrains Mono"').catch(() => 0)]);

