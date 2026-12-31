// =====================================================================================================
// LUGARES
// =====================================================================================================
const GE = { x: 0.3, z: -0.54, giro: -0.1 };                    // Gerardo del lado del cliente
const WM = { x: 2.25, z: -0.78, giro: -1.0 };                    // Walter en P2, atrás de Simón
const SM = { x: 0.2, z: -0.37, giro: 0.0 };                    // Simón parado contra el mostrador
const IM = { x: 0.66, z: 0.62, giro: Math.PI + 0.25 };              // Inés detrás del mostrador
const GRE = { x: 2.66, z: 0.0, giro: -1.5 }, GRQ = { x: 2.19, z: -0.8, giro: -0.55 };                  // Graciela, esperando
const BM = { x: 2.2, z: -0.72, giro: -1.35 };                    // Bruno en Q1
const WV = { x: 0.7, z: -0.95, giro: 0.24 };                     // Walter en P4 y Q5
const GR5 = { x: 2.2, z: -0.35, giro: -0.62 };                   // Graciela en P5: la cámara la toma con la puerta y la vaca atrás
const VA = { x: PUE.cx, z: -2.98 }, VQ0 = -4.75, VQ1 = -3.69;                  // la vaca: asomada / con los hombros contra el marco
const BQ = { x: 2.4, z: -1.66, giro: -0.35 };                   // Bruno en Q5b
const IC = { x: 1.04, z: 0.6, giro: 0.1 };                     // Inés a cámara
// =====================================================================================================
// CÁMARA: PLANOS [nombre, desde, claves | null (inserto) | "partida"]; clave [t, px, py, pz, mx, my, mz, fov]
// =====================================================================================================
const off = (k, d) => k.map((v, i) => v + (d[i] ?? 0));
const KM = [-2.62, 2.42, -0.07, 0.6, 1.2, -0.07, 50];              // CAM_M: P1 = P2 = Q1
const KV = [1.38, 1.72, 2.95, 1.4, 1.38, -1.2, 49.5];                 // CAM_V: P4 = Q5
const KI = [1.2, 1.58, -1.75, 0.54, 1.5, 0.6, 40];               // Inés, contraplano
const KG = [1.3, 1.62, 1.55, 1.9, 1.27, -0.45, 53];                // Graciela, primer plano (P5)
const KGQ = [0.85, 1.55, 0.03, 2.6, 1.34, 0.03, 45];              // Graciela, medio (Q1g)
const KB = [1.82, 1.95, 1.75, 1.95, 1.3, -1.7, 48];                   // Bruno, el marco y la vaca
const KC = [1.56, 1.56, 3.8, 1.31, 1.14, 0, 44];                   // cierre
const KS1 = [CX, 1.5, 2.35, CX, 1.48, 0, 37], KS2 = [KL, 1.45, 2.35, KL, 1.27, 0, 30];   // las dos mitades de la videollamada (1080 x 960)
const quieto = (k, a, b, dz = -0.05) => { const v = V3(k[3] - k[0], k[4] - k[1], k[5] - k[2]).normalize().multiplyScalar(-dz); return [[a, ...k], [b, ...off(k, [v.x, v.y, v.z, 0, 0, 0, 0])]]; };
const PLANOS = [
  ["P1", 0, quieto(KM, 0, T.p2, -0.1)],
  ["P2", T.p2, quieto(KM, T.p2, T.p3, -0.1)],
  ["P3", T.p3, null],
  ["P4", T.p4, quieto(KV, T.p4, T.p4i, -0.32)],
  ["P4i", T.p4i, quieto(KI, T.p4i, T.p4w, -0.08)],
  ["P4w", T.p4w, quieto(off(KV, [0, -0.02, -0.32]), T.p4w, T.p5, -0.08)],
  ["P5", T.p5, quieto(KG, T.p5, P1, -0.06)],
  // ---- parte 2 ----
  ["Q1", P2, quieto(KM, P2, T.q1g, -0.1)],
  ["Q1g", T.q1g, quieto(KGQ, T.q1g, T.q2, -0.06)],
  ["Q2", T.q2, null],
  ["Q3", T.q3, "partida"],
  ["Q3t", T.q3t, null],
  ["Q3b", T.q3b, "partida"],
  ["Q4", T.q4, null],
  ["Q5", T.q5, quieto(KV, T.q5, T.q5b, -0.2)],
  ["Q5b", T.q5b, quieto(KB, T.q5b, T.c, -0.06)],
  ["C", T.c, quieto(KC, T.c, DUR, -0.12)],
];
