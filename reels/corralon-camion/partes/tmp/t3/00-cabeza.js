// Capa 3D de corralon-camion (Three.js r170 local). Base técnica: reels/corralon-cuenta (el galpón "Materiales Gustavo",
// globos pegados a la cámara en píxeles de pantalla, avatares por render target, poses por claves, bocas por envolvente,
// PLANOS con Catmull-Rom, insertos a pantalla, globos en dos tiempos con CORTE). renderAt(t) es una función pura del tiempo
// del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lugares:
//   - EL GALPÓN (origen): el mostrador de Materiales Gustavo (P2 de mañana; Q1 lunes de tarde; Q5 y el cierre de mañana).
//   - LA OBRA (x = XO): el terreno de Mónica (la lona vacía, el balde de Pepe) y, del otro lado de la medianera, la obra de
//     Tito con la montaña de arena (P1, P4, P5, Q2m, Q4).
//   - EL CAMINO VIEJO (x = XK): balasto, alambrado y dos filas de eucaliptos; el camión volcador con la cabina hueca (la cámara
//     está adentro, sale por el parabrisas en la grúa) (P3, P3h, P3g, P3c, Q3, Q3c).
//   PARTE 1: "Gustavo, ¿y la arena? Tengo a Pepe abrazado a la pala." / "Salió a las ocho." / la cabina: "Acá dice: después
//            del eucalipto." / "Sí. Después del eucalipto." / la grúa: la fila de eucaliptos / "Son todos eucaliptos." /
//            10:30: "Llegó la arena." / "¿Viste?" / "Al de al lado." / la obra de Tito: "¡Gracias, Gustavo!"
//   PARTE 2: "¿Dirección?" / "Después del eucalipto." / "Mandame la ubicación." (el pin cae en la tablet) / "Tu pedido salió ·
//            Llega 10:40" / "Pepe: diez y cuarenta." / "Suelto la pala." / el pin en UN eucalipto: "Era este eucalipto." / la
//            descarga, la firma y la foto / "Entregado" / Tito: "¿No se te pierde otra arena?" / "Ya no. Mandame la ubicación."
//            / el panel "9 de 9 a la primera" / "Comentá REPARTO…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
