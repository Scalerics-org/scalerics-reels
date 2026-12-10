// ================= CÁMARA =================
let planoActual = "P1";
const CAM_A = [2.3, 1.3, 2.0, 2.5, 1.4, -2.0, 46], CAM_A2 = [2.35, 1.3, 1.7, 2.5, 1.4, -2.0, 45];
const CAM_SALE = [2.9, 1.25, 0.2, 1.0, 1.0, -6.0, 52];
const CAM_PIZ = [4.6, 1.42, -1.05, 4.75, 1.28, -4.87, 50];
const CAM_GRA = [1.6, 1.22, -3.3, 1.45, 1.18, -6.6, 40];
const CAM_DAN = [1.8, 1.22, -3.3, 1.65, 1.18, -6.6, 40];
const CAM_M = [5.0, 1.3, -1.55, 5.45, 1.2, -4.6, 44];
const CAM_O = [2.6, 1.38, 0.45, 3.15, 1.2, -2.0, 38], CAM_O2 = [2.6, 1.5, 0.45, 3.15, 1.38, -2.0, 38];
const CAM_O1 = [2.65, 1.45, 0.55, 3.15, 1.3, -2.0, 40];   // (r1) contraplano de Óscar en "Dieciocho mil cuatrocientos."
const CAM_ENTRA = [3.6, 1.25, 0.6, 1.6, 0.95, -5.0, 50];
const CAM_H = [2.6, 1.5, 0.5, 2.2, 1.42, -1.9, 38];
const CAM_PIZ_PAN = [2.5, 1.35, 1.6, 4.6, 1.3, -4.87, 36];
const CAM_Q3 = [3.12, 1.15, 0.1, 3.2, 1.0, -2.0, 38];
const CAM_C = [2.85, 1.38, 0.5, 3.25, 1.16, -2.0, 38];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_A], [T.p1o, ...CAM_A2]]],
  ["P1o", T.p1o, [[T.p1o, ...CAM_O1], [T.p1b, ...push(CAM_O1, 0.05)]]],
  ["P1b", T.p1b, [[T.p1b, ...CAM_A2], [T.p1k, ...push(CAM_A2, 0.05)]]],
  ["P1k", T.p1k, "llave"],                                   // inserto: el tironcito (manos de inserto, la llave rígida)
  ["P1r", T.p1r, [[T.p1r, ...CAM_A2], [T.p2a, ...push(CAM_A2, 0.06)]]],
  ["P2a", T.p2a, [[T.p2a, ...CAM_SALE], [T.p2b, ...L(CAM_SALE, [2.8, 1.25, -0.3, 1.0, 1.0, -6.5, 50], 1)]]],
  ["P2b", T.p2b, "piz"],
  ["P2c", T.p2c, [[T.p2c, ...CAM_GRA], [T.p2d, ...push(CAM_GRA, 0.05)]]],
  ["P2d", T.p2d, "piz"],
  ["P2e", T.p2e, [[T.p2e, ...CAM_DAN], [T.p2f, ...push(CAM_DAN, 0.05)]]],
  ["P2f", T.p2f, "piz"],
  ["P3", T.p3, [[T.p3, ...CAM_M], [T.p3i, ...push(CAM_M, 0.05)]]],
  ["P3i", T.p3i, "celO"],                                    // inserto: la app del banco, el dedo que tira
  ["P3o", T.p3o, [[T.p3o, ...CAM_O], [T.p4, ...push(CAM_O, 0.08)]]],
  ["P4", T.p4, [[T.p4, ...CAM_ENTRA], [T.p4h, ...L(CAM_ENTRA, [3.4, 1.35, 0.3, 1.9, 1.15, -4.0, 48], 1)]]],
  ["P4h", T.p4h, [[T.p4h, ...CAM_A], [T.mira, ...CAM_A2], [T.mira + 0.38, ...CAM_PIZ_PAN], [T.p4o, ...CAM_PIZ_PAN]]],
  ["P4o", T.p4o, [[T.p4o, ...CAM_O2], [T.p4l, ...push(CAM_O2, 0.1)]]],
  ["P4l", T.p4l, [[T.p4l, ...CAM_H], [T.p4i, ...push(CAM_H, 0.05)]]],
  ["P4i", T.p4i, "libreta"],
  ["P4u", T.p4u, [[T.p4u, ...CAM_H], [P1, ...push(CAM_H, 0.1)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_A], [T.q1t, ...CAM_A2]]],
  ["Q1t", T.q1t, "tablet"],
  ["Q1b", T.q1b, [[T.q1b, ...CAM_A], [T.q1w, ...CAM_A2]]],
  ["Q1w", T.q1w, "celW"],
  ["Q1p", T.q1p, "tablet"],
  ["Q1k", T.q1k, "llave"],
  ["Q1r", T.q1r, [[T.q1r, ...CAM_A2], [T.q2d, ...push(CAM_A2, 0.06)]]],
  ["Q2d", T.q2d, "celD"],
  ["Q3", T.q3, [[T.q3, ...CAM_M], [T.q3t, ...push(CAM_M, 0.05)]]],
  ["Q3t", T.q3t, "tabletO"],
  ["Q3b", T.q3b, "piz"],
  ["Q4", T.q4, [[T.q4, ...CAM_A], [T.q4t, ...CAM_A2]]],
  ["Q4t", T.q4t, "celO"],                                    // inserto: Óscar toca "Confirmar"
  ["Q4n", T.q4n, "celH"],
  ["Q4h", T.q4h, [[T.q4h, ...CAM_H], [T.q4l, ...push(CAM_H, 0.08)]]],
  ["Q4l", T.q4l, "libreta"],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.1)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
