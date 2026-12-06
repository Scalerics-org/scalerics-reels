const lerpV = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
// ---- los lugares de cada uno ----
const Y = DEP_Y;
const NIC1 = { x: 5.12, z: -5.36 }, NIC2 = { x: 5.68, z: -5.36 };   // Nico en el muelle: P1 junto al pedido de Graciela, P2 junto al de Héctor
const NICO_OF = { x: 1.42, z: 1.08 };                               // Nico en la oficina (P4n, Q4n)
const HEC_I = { x: CX - 1.25, z: -1.55 };                           // Héctor en la vereda del súper
// ---- los encuadres [px, py, pz, mx, my, mz, fov] ----
const CAM_ROT = (k) => [GRA.x + lerp(-0.32, -0.36, k), 1.98, lerp(-0.3, -0.42, k), GRA.x - 0.05, 1.62, GRA.z, 38];
const CAM_HEC = (k) => [HEC_I.x + lerp(0.34, 0.28, k), 1.74, HEC_I.z + lerp(2.4, 2.15, k), HEC_I.x - 0.04, 1.74, HEC_I.z, 38];
const CAM_N1 = (k) => [lerp(4.98, 4.86, k), Y + 1.4, lerp(-3.25, -4.1, k), lerp(4.86, 4.72, k), Y + 1.05, -5.7, 40];   // P1 abajo: Nico y el pedido de Graciela (push-in al sticker)
const CAM_N2 = (k) => [lerp(5.86, 6.0, k), Y + 1.4, lerp(-3.25, -4.0, k), lerp(5.95, 6.08, k), Y + 1.0, -5.7, 40];
const CAM_NQ = (k) => [lerp(5.35, 5.4, k), Y + 1.45, lerp(-3.4, -3.75, k), 5.4, Y + 1.15, -5.6, 40];      // Q1 / Q2 abajo: Nico con el celular
const CAM_P3 = (k) => [lerp(0.34, 0.3, k), 1.45, lerp(1.15, 0.85, k), 0.04, 1.22, RUB.z + 0.05, 44];
const CAM_P4W = (k) => lerpV([0.16, 1.32, 3.55, 0.16, 1.18, 0.35, 54], [0.16, 1.36, 3.15, 0.16, 1.22, 0.35, 52], k);
const CAM_NOF = (k) => [NICO_OF.x - lerp(0.38, 0.32, k), 1.58, NICO_OF.z + lerp(1.75, 1.55, k), NICO_OF.x - 0.02, 1.5, NICO_OF.z, 36];
const CAM_R5 = (k) => [lerp(0.4, 0.36, k), 1.5, lerp(2.4, 2.2, k), 0.22, 1.36, RUBP.z, 40];                 // P5 abajo: Rubén entre las pilas
const CAM_Q2B = (k) => [lerp(0.42, 0.36, k), 1.42, lerp(0.75, 0.6, k), RUB.x - 0.05, 1.42, RUB.z + 0.05, 40];
const CAM_OFI = (k) => [lerp(0.34, 0.24, k), 1.4, lerp(0.85, 0.45, k), RUB.x - 0.45, 1.45, RUB.z + 0.1, 46];
const CAM_C = (k) => [lerp(0.34, 0.3, k), 1.5, lerp(2.4, 2.2, k), 0.28, 1.36, RUBP.z, 46];
const GRUA = [[4.45, Y + 5.0, -3.35, 4.45, Y + 0.6, -8.4, 52], [5.2, Y + 3.0, -3.45, 5.6, Y + 0.9, -7.2, 48], [6.18, Y + 1.5, -4.05, 6.3, Y + 0.95, -5.9, 42]];
const PLANOS = [
  ["P1", 0, null],
  ["P2", T.p2, null],
  ["P3", T.p3, [[T.p3, ...CAM_P3(0)], [T.p4, ...CAM_P3(1)]]],
  ["P4", T.p4, [[T.p4, ...CAM_P4W(0)], [T.p4g, ...CAM_P4W(1)]]],
  ["P4g", T.p4g, [[T.p4g, ...GRUA[0]], [T.rotHec - 0.15, ...GRUA[1]], [T.p4n - 0.25, ...GRUA[2]], [T.p4n, ...GRUA[2]]]],
  ["P4n", T.p4n, [[T.p4n, ...CAM_NOF(0)], [T.p5, ...CAM_NOF(1)]]],
  ["P5", T.p5, null],
  // ---- parte 2 ----
  ["Q1", P2, null],
  ["Q1n", T.q1n, null],
  ["Q1r", T.q1r, null],
  ["Q2", T.q2, null],
  ["Q2r", T.q2r, null],
  ["Q2b", T.q2b, [[T.q2b, ...CAM_Q2B(0)], [T.q2c, ...CAM_Q2B(1)]]],
  ["Q2c", T.q2c, null],
  ["Q4", T.q4, [[T.q4, ...CAM_P4W(0)], [T.q4m, ...CAM_P4W(1)]]],
  ["Q4m", T.q4m, null],
  ["Q4n", T.q4n, [[T.q4n, ...CAM_NOF(0)], [T.q5, ...CAM_NOF(1)]]],
  ["Q5", T.q5, null],
  ["C", T.c, [[T.c, ...CAM_C(0)], [DUR, ...CAM_C(1)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
const LUGAR = { P1: "dep", P2: "dep", P3: "ofi", P4: "ofi", P4g: "dep", P4n: "ofi", P5: "ofi", Q1: "dep", Q1n: "dep", Q1r: "ofi", Q2: "dep", Q2r: "ofi", Q2b: "ofi", Q2c: "ofi", Q4: "ofi", Q4m: "ofi", Q4n: "ofi", Q5: "ofi", C: "ofi" };
const SPLIT = { P1: ["rot", "dep"], P2: ["cal", "dep"], P5: ["cal", "ofi"], Q1: ["rot", "dep"], Q2: ["cal", "dep"], Q5: ["cal", "ofi"] };
const CON_PODIO = new Set(["P4", "P5", "Q4", "Q4n", "P4n", "C"]);
