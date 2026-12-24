// =====================================================================================================
// LUGARES
// =====================================================================================================
const CO = { x: -0.02, y: MOS.alto, z: 0.05 };                 // Coco, sentado en el mostrador
const GE = { x: -0.55, z: -0.3, giro: 0.4 };                 // Gerardo, en la punta izquierda
const BR = { x: 0.53, z: -0.68, giro: -0.2 };                  // Bruno, del otro lado
const IN = { x: 0.52, z: -0.62, giro: -0.42 };                  // Inés frente a Coco (P2i, Q5i) y en "¿Y Mora?"
const GR = { x: 0.7, z: 2.55, giro: Math.PI + 0.12 };          // Graciela en la puerta
const PEDP = V3(0.34, MOS.alto + 0.055, 0.19), PEDI = 0.92;    // el pedacito, apoyado inclinado: PEDI es cuánto se acuesta
const TAR = V3(0.0, MOS.alto + 0.005, 0.19);                    // la tarjeta nueva, acostada
const giroA = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
// =====================================================================================================
// CÁMARA: PLANOS [nombre, desde, claves | null (inserto)]; clave [t, px, py, pz, mx, my, mz, fov]
// =====================================================================================================
const CK = (globalThis.__CK || {});
const off = (k, d) => k.map((v, i) => v + (d[i] ?? 0));
const K0 = [0.06, 1.62, 2.8, -0.02, 1.27, -0.1, 47], K0b = [0.02, 1.6, 2.62, -0.02, 1.29, -0.1, 47];   // el cuadro 0 (y Q1)
const KBR = [0.32, 1.55, 1.15, 0.54, 1.47, -0.68, 44];           // Bruno "¿Quién?"
const KCO = [0.02, 1.5, 1.52, 0.0, 1.42, 0.05, 40];              // Coco en primer plano (P1k y Q2k)
const KPE = [PEDP.x, PEDP.y + 0.6 * Math.sin(PEDI), PEDP.z + 0.6 * Math.cos(PEDI), PEDP.x, PEDP.y, PEDP.z, 38];
const KGE = [-0.2, 1.52, 2.1, -0.25, 1.32, -0.15, 46];
const KIN = [0.02, 1.58, 2.42, 0.13, 1.29, -0.3, 45], KINP = [0.1, 1.57, 1.98, 0.24, 1.33, -0.3, 45];   // KINP: el push-in de "mañana."           // Inés y Coco (P2i y Q5i: idénticos)
const KMO = [0.15, 1.6, 1.55, 0.6, 1.46, -0.62, 46], KBA = [0.15, 1.6, 1.55, 2.6, 1.0, 1.6, 50];   // el paneo de Inés al banco
const KPL = [-0.45, 1.42, 1.62, 2.7, 0.88, 1.62, 46];
const KB3 = [0.38, 1.52, 1.52, 0.54, 1.41, -0.68, 46];
const KTA = [TAR.x, 1.83, 1.12, TAR.x - 0.01, 1.19, 0.02, 47];
const K3P = [0.05, 1.56, 2.95, 0.07, 1.27, -0.5, 47];
const KNA = [0.16, 1.27, 1.55, 0.27, 1.2, 0.1, 42];
const KGR = [0.3, 1.62, 0.25, 0.68, 1.3, 2.55, 48];
const KMA = [0.03, 1.62, 3.0, 0.03, 1.2, -0.4, 50];
const KSN = [0.03, 1.55, 2.5, 0.0, 1.25, -0.05, 48];
const KFI = [0.2, 1.62, 2.5, 0.2, 1.1, -0.2, 46];
const paneo = (t0, tp, tf) => [[t0, ...KMO], [r2(tp - 0.05), ...off(KMO, [0, 0, -0.05, 0, 0, 0, 0])], [r2(tp + 0.1), 0.15, 1.6, 1.53, 1.9, 1.3, 0.3, 48], [r2(tp + 0.27), ...KBA], [tf, ...off(KBA, [0.08, 0, 0, 0, 0, 0, -1])]];
const conMañana = (a, m, b) => [[a, ...KIN], [r2(m - 0.02), ...off(KIN, [0, 0, -0.06, 0, 0, 0, 0])], [r2(m + 0.22), ...KINP], [b, ...off(KINP, [0, 0, -0.04, 0, 0, 0, 0])]];
const PLANOS = [
  ["P1", 0, [[0, ...K0], [T.p1q, ...K0b]]],
  ["P1q", T.p1q, [[T.p1q, ...KBR], [T.p1k, ...off(KBR, [0, 0, -0.04, 0, 0, 0, 0])]]],
  ["P1k", T.p1k, [[T.p1k, ...KCO], [T.p2n, ...off(KCO, [0, 0, -0.1, 0, 0, 0, 0])]]],
  ["P2n", T.p2n, [[T.p2n, ...KPE], [T.p2g, ...off(KPE, [0, -0.06, -0.04, 0, 0, 0, 0])]]],
  ["P2g", T.p2g, [[T.p2g, ...KGE], [T.p2i, ...off(KGE, [0.02, 0, -0.08, 0, 0, 0, 0])]]],
  ["P2i", T.p2i, conMañana(T.p2i, T.i8 + 1.24, T.p2r)],
  ["P2r", T.p2r, [[T.p2r, ...K0b], [T.p3, ...off(K0b, [0, 0, -0.08, 0, 0, 0, 0])]]],
  ["P3", T.p3, paneo(T.p3, T.pan, T.p3b)],
  ["P3b", T.p3b, [[T.p3b, ...KB3], [T.p3c, ...off(KB3, [0, 0, -0.06, 0, 0, 0, 0])]]],
  ["P3c", T.p3c, [[T.p3c, ...KPL], [T.p4, ...off(KPL, [0.6, -0.02, 0, 0, 0.02, 0, 0])]]],
  ["P4", T.p4, [[T.p4, ...KB3], [T.p4s, ...off(KB3, [0, 0, -0.06, 0, 0, 0, 0])]]],
  ["P4s", T.p4s, [[T.p4s, ...KTA], [T.p4t, ...off(KTA, [0, -0.05, -0.08, 0, 0, 0, 0])]]],
  ["P4t", T.p4t, [[T.p4t, ...K3P], [T.p4c, ...off(K3P, [0, 0, -0.04, 0, 0, 0, 0])]]],
  ["P4c", T.p4c, [[T.p4c, ...KCO], [r2(T.g12 - 0.12), ...off(KCO, [0, 0, -0.05, 0, 0, 0, 0])], [r2(T.g12 + 0.2), -0.1, 1.52, 2.4, -0.2, 1.32, -0.05, 45], [P1, -0.1, 1.52, 2.32, -0.2, 1.32, -0.05, 45]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, ...K0], [r2(P2 + T.p1q), ...K0b]]],
  ["Q1i", T.q1i, null],
  ["Q2", T.q2, [[T.q2, ...KNA], [T.nariz, ...off(KNA, [0.06, 0.0, -0.22, 0.05, -0.02, 0, 0])], [T.q2p, ...off(KNA, [0.06, 0.0, -0.24, 0.05, -0.02, 0, 0])]]],
  ["Q2p", T.q2p, null],
  ["Q2b", T.q2b, [[T.q2b, ...KBR], [T.q2k, ...off(KBR, [0, 0, -0.04, 0, 0, 0, 0])]]],
  ["Q2k", T.q2k, [[T.q2k, ...KCO], [T.q3, ...off(KCO, [0, 0, -0.1, 0, 0, 0, 0])]]],
  ["Q3", T.q3, paneo(T.q3, T.panb, T.q3t)],
  ["Q3t", T.q3t, null],
  ["Q4", T.q4, null],
  ["Q4g", T.q4g, [[T.q4g, ...KGR], [T.q4m, ...off(KGR, [0.02, 0, 0.1, 0, 0, 0, 0])]]],
  ["Q4m", T.q4m, [[T.q4m, ...KMA], [T.q5, ...off(KMA, [0, 0, -0.1, 0, 0, 0, 0])]]],
  ["Q5", T.q5, [[T.q5, ...KSN], [T.q5i, ...off(KSN, [0, 0, -0.1, 0, 0, 0, 0])]]],
  ["Q5i", T.q5i, conMañana(T.q5i, T.i20 + 1.12, T.q5k)],
  ["Q5k", T.q5k, [[T.q5k, ...KCO], [T.c, ...off(KCO, [0, 0, -0.08, 0, 0, 0, 0])]]],
  ["C", T.c, [[T.c, ...KFI], [DUR, ...off(KFI, [0, 0, -0.12, 0, 0, 0, 0])]]],
];
