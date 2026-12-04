// Capa 3D de gym-prueba (Three.js r170 local). Base técnica: reels/gym-baja (globos pegados a la cámara en píxeles de
// pantalla, poses por claves, bocas por envolvente, PLANOS, insertos a pantalla, globos por etapas con CORTE) y la pantalla
// partida de reels/dist-armado (dos cámaras con viewport + scissor y la capa pegada a la cámara encima).
// renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lugares:
//   - LA RECEPCIÓN de "Estudio Mauro" (origen, la de gym-baja): el mostrador crema, la pared de lockers, la pared del cartel.
//   - LA CALLE (x = 60): la puerta de vidrio de Estudio Mauro (z = 0, mira a +z), la vereda, la calle angosta de noche con el
//     farol, el árbol y la bici, y enfrente (z = 8,5, mira a -z) la vidriera iluminada de VERA · FUNCIONAL con la sala, la
//     clase con kettlebells y, al fondo, la recepción de Vera (mostrador navy con frente crema, la tablet en su atril).
//   - LA OFICINA de Flor (x = 40): pared crema, escritorio crema, monitor, taza, la botella de Mauro.
//   PARTE 1: "Flor… ¿o Flavia?" / "Gomería, buenas." / "Perdón." · el flashback del martes 13 (la botella, la aureola) · la
//            planilla CLASE DE PRUEBA · ENERO · la vereda: "¿Esa no es Flor?" … "Y la botella."
//   PARTE 2: la tablet de Vera · el mensaje del otro día (pantalla partida) · "¿Pilar? Soy Vera, del estudio." · el panel
//            (pantalla partida) · el contraplano por la vidriera: "Linda botella." / "Me la regaló el de enfrente." · cierre
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, CARA, BRAZOS, MARCA, PIEL, PELO, poseEn, pegarACamara, crearTablet, crearMate, crearTermo, crearCelular } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"')]);

