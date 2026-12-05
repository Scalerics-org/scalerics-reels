
// ================= CÁMARA =================
// PLANOS: [nombre, desde, claves | null]; cada clave [t, px, py, pz, mx, my, mz, fov]. Entre planos, corte; dentro de un
// plano, Catmull-Rom continua. Los null se arman en renderAt.
const AG1 = { x: 0.36, z: 1.9, giro: -1.1 };    // octubre: Agustina adelante a la derecha del cuadro
const AG2 = { x: -0.3, z: 1.95, giro: 1.15 };   // jueves: entra por la puerta y queda adelante a la izquierda
const DGP = { x: 1.62, z: -2.22 };              // Diego en el panel (pega la ficha / el ALQUILADO)
const DGA = { x: -0.62, z: 0.6 };               // Diego agachado detrás del escritorio de Silvana (P6)
const CAM_A = (k) => [lerp(0.14, 0.12, k), 1.4, lerp(3.75, 3.58, k), 0.02, 1.12, 0.6, 50];          // el cuadro 0: los dos y el monitor
const CAM_B = (k) => [0.66, 1.52, lerp(2.95, 2.88, k), -0.12, 1.2, 0.3, 42];                       // contraplano: por encima del hombro de Agustina
const CAM_C = (k) => [lerp(0.62, 0.66, k), 1.4, lerp(2.7, 2.62, k), 0.62, 1.3, -1.0, 46];          // Silvana y, atrás, Diego que pega la ficha
const CAM_D = (k) => [0.32, 1.55, lerp(-0.75, -0.62, k), -0.62, 1.12, 4.2, 52];                    // la puerta, desde atrás de Silvana
const CAM_SC = (k) => [0.06, 1.33, lerp(2.15, 2.05, k), 0.02, 1.27, 0.3, 40];                      // Silvana de cerca
const CAM_E = (k) => [lerp(0.16, 0.18, k), 1.42, lerp(3.95, 3.85, k), 0.3, 1.25, 0.0, 47];         // las dos con la ficha al fondo
const CAM_F = (k) => [0.36, 1.48, lerp(0.15, 0.25, k), -0.3, 1.43, 1.95, 40];                      // Agustina, desde al lado de Silvana
const CAM_G = (k) => [-0.2, 1.33, lerp(1.95, 1.88, k), 0.18, 1.33, -0.6, 40];                      // Silvana de cerca con la ficha atrás
const CAM_H = (k) => [-0.72, 1.4, lerp(3.25, 3.15, k), -0.18, 1.12, 0.5, 48];                      // Diego asoma (desde la izquierda)
const CAM_I = (k) => [lerp(0.2, 0.18, k), 1.36, lerp(3.05, 2.98, k), -0.18, 1.18, 1.0, 46];        // el cachorro ladra; Silvana con los ojos cerrados
const CAM_J = (k) => [0.12, 1.34, lerp(2.5, 2.42, k), -0.12, 1.2, 0.5, 44];                        // Silvana con el monitor girado
const CAM_PAL = (k) => [PX + 0.1, 1.3, lerp(3.3, 3.15, k), PX + 0.05, 1.0, 0.6, 46];
const CAM_PAL2 = (k) => [PX + 0.2, 1.1, lerp(2.5, 2.4, k), PX + 0.1, 0.8, 0.6, 46];
const CAM_Z = (k) => [0.1, 1.32, lerp(2.4, 2.32, k), 0.14, 1.08, 0.3, 48];
const dos = (a, b, f) => [[a, ...f(0)], [b, ...f(1)]];
const PLANOS = [
  ["P1", 0, dos(0, T.p1b, CAM_A)],
  ["P1b", T.p1b, dos(T.p1b, T.p1i, CAM_B)],
  ["P1i", T.p1i, null],     // el post-it que se pega en el monitor
  ["P2", T.p2, null],       // el montaje: el monitor de frente
  ["P3", T.p3, null],       // el celular: don Alberto
  ["P3b", T.p3b, dos(T.p3b, T.p4, CAM_C)],
  ["P4", T.p4, dos(T.p4, T.p4b, CAM_D)],
  ["P4b", T.p4b, dos(T.p4b, T.p5, CAM_SC)],
  ["P5", T.p5, dos(T.p5, T.p5i, CAM_E)],
  ["P5i", T.p5i, null],     // push-in a la ficha
  ["P5b", T.p5b, dos(T.p5b, T.p5c, CAM_F)],
  ["P5c", T.p5c, dos(T.p5c, T.p6, CAM_G)],
  ["P6", T.p6, dos(T.p6, T.p6i, CAM_H)],
  ["P6i", T.p6i, null],     // el post-it con pelusa
  ["P6b", T.p6b, dos(T.p6b, P1, CAM_I)],
  // ---- parte 2 ----
  ["Q1", P2, dos(P2, T.q1i, CAM_A)],
  ["Q1i", T.q1i, null],     // el monitor: la búsqueda
  ["Q1b", T.q1b, dos(T.q1b, T.q2, CAM_B)],
  ["Q2", T.q2, null],       // el celular: don Alberto
  ["Q2i", T.q2i, null],     // el monitor: las coincidencias
  ["Q2b", T.q2b, dos(T.q2b, T.q3, CAM_J)],
  ["Q3", T.q3, dos(T.q3, T.q3i, CAM_PAL)],
  ["Q3i", T.q3i, null],     // el celular de Agustina
  ["Q3b", T.q3b, dos(T.q3b, T.q4, CAM_PAL2)],
  ["Q4", T.q4, dos(T.q4, T.q4b, CAM_D)],
  ["Q4b", T.q4b, dos(T.q4b, T.q4c, CAM_SC)],
  ["Q4c", T.q4c, dos(T.q4c, T.q5, CAM_E)],
  ["Q5", T.q5, null],       // la ficha: ALQUILADO
  ["Z", T.z, dos(T.z, DUR, CAM_Z)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.3) console.error(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); if (d > 3.05) console.warn(`plano largo: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
