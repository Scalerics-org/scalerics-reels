// Capa 3D de gym-baja (Three.js r170 local). Base técnica: reels/corralon-presupuesto (globos pegados a la cámara en
// píxeles de pantalla, avatares por render target, poses por claves, bocas por envolvente, PLANOS, insertos a pantalla,
// globos por etapas con CORTE) y el estudio de reels/gym-cupo (Mauro, la paleta, la franja diagonal crema, las toallas de
// tela). renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Dos lugares:
//   - LA RECEPCIÓN de "Estudio Mauro" (origen): el mostrador crema en primer término (la cámara del lado de adentro), los
//     dos del lado de los socios y, atrás, la pared de lockers numerados 6-20 (el 12 con candado, en el centro). Del otro
//     lado (detrás de la cámara), la pared del cartel ESTUDIO MAURO: se ve en la parte 2 (Mauro con el mate, el QR).
//   - EL LIVING de Nacho (x = 40): pared crema, sofá navy, lámpara.
//   PARTE 1: "Mauro, vengo a darme de baja." / "¿Baja? ¿Vos? ¡Si venís siempre!" / "No vengo desde marzo." · marzo, abril,
//            mayo, junio: el 12 cerrado y la cuota que se paga sola · "¿Y seguiste pagando?" / pausa / "Iba a arrancar el
//            lunes." · la planilla BAJAS · JUNIO · el locker 12: "Mirá. La banana no faltó nunca."
//   PARTE 2: el aviso "Nacho · 10 días sin venir" con el mensaje listo · el sillón: "Iba a arrancar el lunes." / "Dale. El
//            martes." · el QR: "Asistencia registrada" · la banana amarilla · el panel "Dejaron de venir" · el cuadro 0
//            otra vez: "De la tarde. Me paso a la de las siete." · "Comentá SOCIOS…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, CARA, BRAZOS, MARCA, PIEL, PELO, poseEn, pegarACamara, crearTablet, crearMate, crearTermo, crearMochila, crearCelular } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"')]);

