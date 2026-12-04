// ---- los lugares de cada uno (depósito: y = DEP_Y) ----
const RUB1 = { x: SID.x - 0.66, z: SID.z + 0.86 };                 // P1 / Q1: junto al costado de HÉCTOR (+z), escribe con la izquierda
const NIC2 = { x: SID.x - PL.w / 2 - 0.27, z: SID.z + 0.22 };       // P2 / Q2: de espaldas contra el costado de GRACIELA (-x)
const DAR3 = { x: SID.x + PL.w / 2 + 0.33, z: SID.z - 0.66 };       // P3 / Q3: junto al costado de MARTA (+x)
const MAR3 = { x: SID.x + 1.58, z: SID.z - 1.02 };                 // Marta, del lado del muelle
const RUB4 = { x: SID.x - 0.22, z: SID.z + 0.98 }, NIC4 = { x: SID.x - 1.05, z: SID.z + 0.12 }, DAR4 = { x: SID.x + 1.05, z: SID.z + 0.12 };
const NIC4L = { x: SID.x - 0.34, z: SID.z - 0.95 };                // Nico en el costado liso (-z)
const RUBC = { x: SID.x - 0.78, z: SID.z + 1.6 };                  // el cierre
const HEC_I = { x: CX - 1.25, z: -1.55 };                          // Héctor en la vereda (la llamada de P1 / Q1)
const HEC5 = { x: CX - 0.45, z: -1.05 };                           // Q5: parado en la vereda, de espaldas a la calle
const HEC_S = { x: PILA.x, z: PILA.z + 0.04 };                     // P5: sentado en las cajas grises
// ---- los encuadres [px, py, pz, mx, my, mz, fov] ----
const Y = DEP_Y;
const CAM_P1 = (k) => lerpV([SID.x - 1.2, Y + 1.58, SID.z + 3.05, SID.x - 0.32, Y + 1.0, SID.z + 0.3, 48], [SID.x - 0.85, Y + 1.42, SID.z + 2.2, SID.x - 0.3, Y + 1.0, SID.z + 0.45, 44], k);
const CAM_INSET = [HEC_I.x + 0.12, 1.74, HEC_I.z + 1.2, HEC_I.x, 1.62, HEC_I.z, 30];
const CAM_ROT = (k) => [GRA.x + lerp(-0.62, -0.66, k), 2.05, lerp(0.55, 0.45, k), GRA.x - 0.38, 1.5, GRA.z + 0.35, 42];
const CAM_NICO = (k) => [SID.x - lerp(2.5, 2.35, k), Y + 1.45, SID.z + lerp(0.4, 0.35, k), SID.x - 0.62, Y + 1.15, SID.z + 0.02, 44];
const CAM_P3 = (k) => [SID.x + lerp(3.75, 3.45, k), Y + 1.55, SID.z - 0.5, SID.x + 0.6, Y + 1.0, SID.z - 0.55, 56];
const ORB = (a) => [SID.x + 2.75 * Math.cos(a), Y + 1.75, SID.z + 2.75 * Math.sin(a), SID.x, Y + 0.92, SID.z, 50];
const CAM_P4 = [SID.x + 0.1, Y + 1.8, SID.z + 4.3, SID.x, Y + 1.0, SID.z + 0.2, 52];
const CAM_GRUA = [SID.x + 1.8, Y + 4.4, SID.z + 2.45, SID.x - 0.15, Y + 0.5, SID.z - 0.1, 52];
const CAM_P4N = (k) => [SID.x + lerp(0.4, 0.3, k), Y + 1.5, SID.z - lerp(2.95, 2.6, k), SID.x - 0.2, Y + 1.25, SID.z - 0.7, 46];
const CAM_P4R = (k) => [RUB4.x + 0.28, Y + 1.62, RUB4.z + lerp(1.6, 1.45, k), RUB4.x, Y + 1.5, RUB4.z, 40];
const CAM_H = (k) => [HEC_S.x + lerp(0.42, 0.38, k), 1.42, lerp(1.75, 1.6, k), HEC_S.x - 0.05, 1.28, HEC_S.z, 46];
const CAM_H2 = (k) => [HEC_S.x + lerp(0.36, 0.3, k), 1.48, lerp(1.05, 0.72, k), HEC_S.x - 0.02, 1.42, HEC_S.z, 40];
const CAM_RUB5 = (k) => [RUB4.x + 0.55, Y + 1.55, RUB4.z + lerp(1.8, 1.65, k), RUB4.x - 0.05, Y + 1.42, RUB4.z, 42];
const CAM_Q1P = (k) => [SID.x + lerp(1.75, 1.6, k), Y + 1.5, SID.z + lerp(2.4, 2.2, k), SID.x + 0.02, Y + 0.95, SID.z + 0.05, 48];
const CAM_Q4 = (k) => lerpV([SID.x + 3.9, Y + 1.7, SID.z + 3.7, SID.x - 0.4, Y + 0.85, SID.z, 50], [SID.x + 3.1, Y + 3.7, SID.z + 3.3, SID.x - 0.6, Y + 0.55, SID.z - 0.1, 50], k);
const CAM_HEC5 = (k) => [HEC5.x + 0.22, 1.55, FZ + lerp(0.3, 0.45, k), HEC5.x + 0.02, 1.42, HEC5.z, 46];
const CAM_OFI = (k) => [lerp(0.3, 0.26, k), 1.32, lerp(0.68, 0.56, k), RUB.x - 0.54, 1.02, RUB.z + 0.1, 46];
const CAM_C = (k) => [RUBC.x - 0.12, Y + lerp(1.6, 1.55, k), RUBC.z + lerp(2.1, 1.85, k), RUBC.x + 0.05, Y + lerp(1.42, 1.3, k), RUBC.z, 46];
const fase = (t, a, b) => eio(sg(t, a, b));
const PLANOS = [
  ["P1", 0, [[0, ...CAM_P1(0)], [T.esc1, ...CAM_P1(0.15)], [T.esc1f, ...CAM_P1(1)], [T.p2, ...CAM_P1(1.05)]]],
  ["P2", T.p2, null],
  ["P3", T.p3, [[T.p3, ...CAM_P3(0)], [T.orb0, ...CAM_P3(1)]]],
  ["P3o", T.orb0, null],
  ["P4", T.p4, [[T.p4, ...CAM_P4], [T.grua0, ...lerpV(CAM_P4, CAM_GRUA, 0.03)], [T.grua0 + 0.7, ...lerpV(CAM_P4, CAM_GRUA, 0.75)], [T.grua1, ...CAM_GRUA]]],
  ["P4n", T.p4n, [[T.p4n, ...CAM_P4N(0)], [T.p4r, ...CAM_P4N(1)]]],
  ["P4r", T.p4r, [[T.p4r, ...CAM_P4R(0)], [T.p5, ...CAM_P4R(1)]]],
  ["P5", T.p5, null],
  ["P5h", T.p5h, [[T.p5h, ...CAM_H2(0)], [P1, ...CAM_H2(1)]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, ...CAM_P1(0)], [T.q1i, ...CAM_P1(0.35)]]],
  ["Q1i", T.q1i, null],
  ["Q1p", T.q1p, [[T.q1p, ...CAM_Q1P(0)], [T.q2, ...CAM_Q1P(1)]]],
  ["Q2", T.q2, null],
  ["Q2i", T.q2i, null],
  ["Q3", T.q3, [[T.q3, ...CAM_P3(0)], [T.q3i, ...CAM_P3(1)]]],
  ["Q3i", T.q3i, null],
  ["Q4", T.q4, [[T.q4, ...CAM_Q4(0)], [T.q4m, ...CAM_Q4(1)]]],
  ["Q4m", T.q4m, null],
  ["Q5", T.q5, null],
  ["Q5i", T.q5i, null],
  ["C", T.c, [[T.c, ...CAM_C(0)], [DUR, ...CAM_C(1)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
const LUGAR = { P1: "dep", P2: "split", P3: "dep", P3o: "dep", P4: "dep", P4n: "dep", P4r: "dep", P5: "split", P5h: "cal",
  Q1: "dep", Q1i: "dep", Q1p: "dep", Q2: "split", Q2i: "dep", Q3: "dep", Q3i: "ofi", Q4: "dep", Q4m: "ofi", Q5: "split", Q5i: "ofi", C: "dep" };
const SPLIT = { P2: ["rot", "dep"], Q2: ["rot", "dep"], P5: ["cal", "dep"], Q5: ["cal", "ofi"] };
// la órbita de P3: tres tramos de 90° con pausa en cada costado (MARTA → HÉCTOR → GRACIELA → liso)
function anguloOrb(t) { const u = cl((t - T.orb0) / (T.orb1 - T.orb0)) * 3, i = Math.min(2, Math.floor(u)); return (i + eio(u - i)) * Math.PI / 2; }
