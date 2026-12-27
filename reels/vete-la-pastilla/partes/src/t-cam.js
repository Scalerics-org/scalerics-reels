// =====================================================================================================
// LUGARES
// =====================================================================================================
const CL = { x: KL + 0.2, y: 0, z: 0 };                                // Coco en el living
const GL_ = { x: KL - 0.43, y: -0.46, z: -0.55, giro: 0.42 };             // Gerardo de rodillas al lado
const PILA = V3(KL + 0.22, 0.002, 0.49);                                  // donde queda la pastilla en P1 y en Q2c
const CM = { x: KC, y: MESA.alto, z: -0.64 };                            // Coco sentado en la mesa
const IC = { x: KC - 0.63, z: -1.12, giro: 0.3 }, GC = { x: KC + 0.65, z: -1.12, giro: -0.28 };   // Inés y Gerardo, atrás de la mesa
const PMESA = V3(KC + 0.23, MESA.alto + 0.001, -0.33);                    // donde queda la que cae
const BR = { x: 0.16, z: -0.66, giro: 0.02 }, IR = { x: 0.16, z: -0.66, giro: -0.05 };   // Bruno / Inés en la recepción
const VUELO = 0.26;   // lo que tarda cada bolita en el aire
// =====================================================================================================
// CÁMARA: PLANOS [nombre, desde, claves | null (inserto)]; clave [t, px, py, pz, mx, my, mz, fov]
// =====================================================================================================
const off = (k, d) => k.map((v, i) => v + (d[i] ?? 0));
const KMA = [KL + 0.02, 1.05, 2.34, KL - 0.02, 0.505, 0, 47];              // EL ENCUADRE MADRE: P1 = P2 = P2j = Q2c = Q3b
const KPI = [KL + 0.1, 0.97, 2.0, KL + 0.1, 0.39, 0, 45];           // el push-in: la pastilla adelante, Coco a cámara
const KSI = [SI.x, 1.14, SI.fondo - 3.02, SI.x, 0.40, SI.fondo - 0.5, 44]; // EL CONTRAPLANO: P2s = P2t = P4s = Q3s
const KS1 = [SI.x + 0.16, 1.02, SI.fondo - 2.62, SI.x + 0.16, 0.36, SI.fondo - 0.5, 42], KST = off(KSI, [-0.08, 0, 0, -0.08, 0, 0, 0]);   // la primera, más cerca; la séptima, corrido para que Coco entre entero
const KME = [KL - 0.08, 0.98, 1.02, KL - 0.08, 0.0, 0.44, 41];           // Q3m: el platito
const KSP = [SI.x - 0.03, 1.16, SI.fondo - 2.84, SI.x - 0.03, 0.33, SI.fondo - 0.62, 41];
const KBR = [0.1, 1.56, 1.7, 0.12, 1.25, -0.66, 46];
const KTR = [KC + 0.01, 1.7, 2.62, KC + 0.01, 1.31, -0.7, 47];          // a tres, de frente a la mesa: P4 = Q4
const KBA = [KC - 0.03, 1.46, 1.62, KC - 0.03, 1.33, -0.45, 47];            // la balanza y la panza
const KGE = [KC + 0.52, 1.58, 0.7, KC + 0.6, 1.42, -1.1, 43];          // Gerardo, medio
const KCO = [KC + 0.05, 1.5, 1.08, KC + 0.05, 1.24, -0.5, 43];         // Coco, primer plano en la mesa
const KIG = [KC - 0.45, 1.58, 0.68, KC - 0.56, 1.42, -1.1, 43];          // Inés con la tablet, medio
const KBP = [KC + 0.9, 1.56, -0.12, KC + 1.4, 1.36, -1.95, 46];
const KIN = [KC - 0.09, 1.58, 1.62, KC - 0.09, 1.36, -0.95, 45];
const KFI = [KC + 0.02, 1.62, 1.55, KC + 0.02, 1.12, -0.85, 47];
const quieto = (k, a, b, dz = -0.05) => [[a, ...k], [b, ...off(k, [0, 0, dz, 0, 0, 0, 0])]];
const gesto3 = (t0, baja, tac, fin) => [[t0, ...KMA], [r2(tac - 0.28), ...KMA], [r2(tac + 0.2), ...KPI], [fin, ...off(KPI, [0, 0, -0.05, 0, 0, 0, 0])]];
const PLANOS = [
  ["P1", 0, gesto3(0, T.baja, T.tac1, T.p1g)],
  ["P1g", T.p1g, quieto(KMA, T.p1g, T.p2)],
  ["P2", T.p2, quieto(KMA, T.p2, T.p2s, -0.04)],
  ["P2s", T.p2s, quieto(KS1, T.p2s, T.p2j, -0.04)],
  ["P2j", T.p2j, quieto(KMA, T.p2j, T.p2t, -0.04)],
  ["P2t", T.p2t, quieto(KST, T.p2t, T.p3, -0.04)],
  ["P3", T.p3, quieto(KBR, T.p3, T.p4, -0.06)],
  ["P4", T.p4, quieto(KTR, T.p4, T.p4b)],
  ["P4b", T.p4b, quieto(KBA, T.p4b, T.p4q, -0.05)],
  ["P4q", T.p4q, quieto(KTR, T.p4q, T.p4g)],
  ["P4g", T.p4g, quieto(KGE, T.p4g, T.p4c)],
  ["P4c", T.p4c, quieto(KCO, T.p4c, T.p4i, -0.04)],
  ["P4i", T.p4i, quieto(KTR, T.p4i, T.p4h)],
  ["P4h", T.p4h, quieto(KGE, T.p4h, T.p4s)],
  ["P4s", T.p4s, [[T.p4s, ...KSI], [r2(T.p4s + 0.9), ...KSP], [P1, ...off(KSP, [0, 0, 0.06, 0, 0, 0, 0])]]],
  // ---- parte 2 ----
  ["Q1", P2, quieto(KTR, P2, T.q1t)],
  ["Q1t", T.q1t, null],
  ["Q1m", T.q1m, quieto(KGE, T.q1m, T.q1i)],
  ["Q1i", T.q1i, quieto(KIG, T.q1i, T.q2)],
  ["Q2", T.q2, null],
  ["Q2c", T.q2c, gesto3(T.q2c, T.bajab, T.tac4, T.q2p)],
  ["Q2p", T.q2p, null],
  ["Q3", T.q3, null],
  ["Q3i", T.q3i, quieto(KBR, T.q3i, T.q3b)],
  ["Q3m", T.q3m, quieto(KME, T.q3m, T.q3b, -0.06)],
  ["Q3b", T.q3b, quieto(KMA, T.q3b, T.q3s, -0.06)],
  ["Q3s", T.q3s, quieto(KSI, T.q3s, T.q4, -0.04)],
  ["Q4", T.q4, quieto(KTR, T.q4, T.q5, -0.12)],
  ["Q5", T.q5, quieto(KBP, T.q5, T.q5i)],
  ["Q5i", T.q5i, quieto(KIN, T.q5i, T.q5k)],
  ["Q5k", T.q5k, quieto(KCO, T.q5k, T.c, -0.1)],
  ["C", T.c, quieto(KFI, T.c, DUR, -0.12)],
];
