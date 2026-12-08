
// ================= CÁMARA =================
// PLANOS: [nombre, desde, claves | null]; cada clave [t, px, py, pz, mx, my, mz, fov]. Entre planos, corte; dentro de un
// plano, Catmull-Rom continua. Los null (insertos) se arman en renderAt.
// posiciones de la gente (en el mundo)
const PD = { x: PTX + 0.22, z: 0.3 };              // Diego en la plataforma del portal
const PANA = { x: PTX - 0.78, z: 1.38 }, PMAR = { x: PTX - 1.38, z: 1.06 };
const PRO = { x: CAX - 0.02, z: 1.0 };             // Romina en la vereda de Carrasco
const PRP = { x: PTX + 1.08, z: 1.12 };            // Romina al llegar al portal
const PRA = { x: PTX - 0.15, z: -0.75 };           // Ramón en el hall
const C_P1 = (k) => [lerp(-0.42, -0.3, k) + PTX, 1.5, lerp(4.5, 4.15, k), lerp(-0.28, -0.12, k) + PTX, 1.2, 0.6, 46];
const C_P1b = (k) => [PTX - 0.18, 1.62, lerp(3.6, 3.35, k), PTX + 0.02, 1.48, 0.4, 42];   // push-in a Diego en "La tiene Romina."
const C_P2 = (k) => [CAX + lerp(0.42, 0.38, k), 1.52, lerp(3.0, 2.85, k), CAX + 0.0, 1.32, 1.0, 38];
const C_P3 = (k) => [PTX - 0.6, 1.58, lerp(5.3, 5.15, k), PTX - 0.38, 1.2, 0.6, 48];
const C_P4 = (k) => [PTX + lerp(0.25, 0.3, k), 1.32, lerp(4.3, 4.2, k), PTX + 0.55, 1.0, 0.6, 46];
const C_P4r = (k) => [PTX + 0.32, 1.48, lerp(2.75, 2.65, k), PRP.x - 0.05, 1.42, PRP.z, 34];
const C_P4d = (k) => [PTX + lerp(0.08, 0.1, k), 1.22, lerp(1.62, 1.52, k), PD.x + 0.02, 1.13, 0.45, 30];
const C_P4g = (k) => [PTX + 0.5, 1.36, lerp(3.75, 3.65, k), PTX + 0.55, 1.0, 0.6, 44];
const C_P5 = (k) => [PTX + 0.45, PLAT + 1.45, lerp(-3.0, -2.9, k), PTX - 0.05, PLAT + 1.05, 0.9, 48];
const C_P5b = (k) => [PTX - 0.1, PLAT + 1.5, lerp(1.25, 1.15, k), PRA.x - 0.02, PLAT + 1.28, PRA.z, 40];
const C_P5c = (k) => [PTX + 0.1, 1.5, lerp(3.45, 3.38, k), PTX + 0.0, 1.28, 0.2, 48];
const C_Q1 = (k) => [DG.x + lerp(0.3, 0.28, k), 1.36, lerp(0.95, 0.85, k), DG.x - 0.02, 1.05, DG.z, 40];
const C_Q2 = (k) => [TAB.x + lerp(0.25, 0.22, k), 1.5, lerp(0.05, -0.05, k), TAB.x + 0.18, 1.3, OFI.z0, 50];
const C_Q4 = (k) => [lerp(0.3, 0.35, k), 1.45, lerp(3.75, 3.65, k), 1.4, 1.1, 0.6, 46];
const C_Q4d = (k) => [2.0, 1.55, lerp(2.45, 2.38, k), 1.25, 1.45, 1.35, 36];
const C_Z = (k) => [0.1, 1.32, lerp(2.4, 2.32, k), 0.14, 1.08, 0.3, 48];
const dos = (a, b, f) => [[a, ...f(0)], [b, ...f(1)]];
const PLANOS = [
  ["P1", 0, dos(0, T.p2, (k) => (k ? C_P1(1) : C_P1(0)))],
  ["P2", T.p2, dos(T.p2, T.p2i, C_P2)],
  ["P2i", T.p2i, null],     // la etiqueta "P. C."
  ["P2b", T.p2b, dos(T.p2b, T.p3, C_P2)],
  ["P3", T.p3, dos(T.p3, T.p4, C_P3)],
  ["P4", T.p4, dos(T.p4, T.p4r, C_P4)],
  ["P4r", T.p4r, dos(T.p4r, T.p4d, C_P4r)],
  ["P4d", T.p4d, dos(T.p4d, T.p4g, C_P4d)],
  ["P4g", T.p4g, dos(T.p4g, T.p5, C_P4g)],
  ["P5", T.p5, dos(T.p5, T.p5b, C_P5)],
  ["P5b", T.p5b, dos(T.p5b, T.p5c, C_P5b)],
  ["P5c", T.p5c, dos(T.p5c, P1, C_P5c)],
  // ---- parte 2 ----
  ["Q1", P2, dos(P2, T.q1i, C_Q1)],
  ["Q1i", T.q1i, null],     // el celular de Diego: la agenda
  ["Q1b", T.q1b, dos(T.q1b, T.q1bi, C_P2)],
  ["Q1bi", T.q1bi, null],   // el celular de Romina: el aviso
  ["Q1be", T.q1be, null],   // la etiqueta nueva (el mismo encuadre que "P. C.")
  ["Q1bf", T.q1bf, dos(T.q1bf, T.q2, C_P2)],
  ["Q2", T.q2, dos(T.q2, T.q2i, C_Q2)],
  ["Q2i", T.q2i, null],     // la tablet
  ["Q2s", T.q2s, dos(T.q2s, T.q2si, C_Q2)],
  ["Q2si", T.q2si, null],   // la tablet
  ["Q3", T.q3, null],       // el mismo encuadre del cuadro 0 + push-in a la llave en "Acá."
  ["Q4", T.q4, dos(T.q4, T.q4d, C_Q4)],
  ["Q4d", T.q4d, dos(T.q4d, T.q4i, C_Q4d)],
  ["Q4i", T.q4i, null],     // el monitor de Silvana
  ["Z", T.z, dos(T.z, DUR, C_Z)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.3) console.error(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); if (d > 3.05) console.warn(`plano largo: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
