// =====================================================================================================
// LUGARES
// =====================================================================================================
const PE = { x: 0.03, z: -0.02, y: PLAT };                       // el que se pesa
const IN = { x: 0.72, z: -0.38, giro: -0.5 };                    // Inés al lado de la balanza
const OT = { x: -0.86, z: -0.95, giro: 0.5 };                     // el que mira, atrás de la columna (Gerardo en P4 y Q4)
const BQ = { x: -1.56, z: -0.86, giro: 0.6 };                     // Bruno en Q4g
const WQ = { x: -0.02, z: -0.16 }, SQ = { x: 0.36, z: 0.12, giro: -0.12 };   // Walter y Simón arriba de la balanza
const GM = { x: KB - 0.6, z: -0.42, giro: 0.85 }, BM = { x: KB + 0.6, z: -0.42, giro: -0.85 };   // el mostrador
const CAJZ = 0.93, CAJX = [-0.385, 0, 0.385];
// =====================================================================================================
// CÁMARA: PLANOS [nombre, desde, claves | null (inserto)]; clave [t, px, py, pz, mx, my, mz, fov]
// =====================================================================================================
const off = (k, d) => k.map((v, i) => v + (d[i] ?? 0));
const KMA = [0.085, 1.5, 4.62, 0.075, 1.4, 0, 40];                  // EL ENCUADRE MADRE: P1 = P4 = Q1 = Q4 (y Q4f)
const KIN = [0.5, 1.6, 1.62, 0.66, 1.42, -0.42, 40];              // Inés, medio
const KCO = [0.24, 1.24, 1.8, 0.16, 1.01, 0.3, 32];                 // Coco, contraplano
const KGE = [0.14, 1.5, 2.0, 0.09, 1.47, 0.1, 40];                // Gerardo y Coco, primer plano
const KIC = [0.72, 1.58, 1.75, 0.75, 1.36, -0.36, 40];            // Inés a cámara
const KIT = [0.4, 1.56, 3.4, 0.38, 1.44, -0.2, 40];              // Inés le muestra la tablet
const KQB = [0.3, 1.56, 3.55, 0.29, 1.44, -0.2, 40];               // en confianza
const KMO = [KB, 1.78, 4.1, KB, 1.33, 0, 40];                     // EL MOSTRADOR: P2 = Q2
const KMG = [KB - 0.3, 1.6, 1.35, KB - 0.55, 1.44, -0.42, 40];    // Gerardo en el mostrador
const KMC = [KB + 0.1, 1.7, 3.15, KB + 0.09, 1.16, 0.6, 40];     // la mano empuja la caja
const KPI = [KB, 1.85, 4.25, KB + 0.01, 1.655, 0.86, 40];          // la pila
const KOT = [-0.72, 1.56, 1.85, -1.03, 1.4, -0.95, 40];           // Gerardo y Bruno
const KC = [-0.15, 1.5, 3.72, -0.16, 1.04, 0, 40];                    // cierre
const quieto = (k, a, b, dz = -0.05) => [[a, ...k], [b, ...off(k, [0, 0, dz, 0, 0, 0, 0])]];
const PLANOS = [
  ["P1", 0, quieto(KMA, 0, T.p1i, -0.12)],
  ["P1i", T.p1i, quieto(KIN, T.p1i, T.p1k)],
  ["P1k", T.p1k, quieto(KCO, T.p1k, T.p1g, -0.08)],
  ["P1g", T.p1g, quieto(KGE, T.p1g, T.p1f, -0.12)],
  ["P1f", T.p1f, quieto(KMA, T.p1f, T.p2, -0.08)],
  ["P2", T.p2, quieto(KMO, T.p2, T.p2g, -0.1)],
  ["P2g", T.p2g, quieto(KMG, T.p2g, T.p2c, -0.08)],
  ["P2c", T.p2c, quieto(KMC, T.p2c, T.p3)],
  ["P3", T.p3, quieto(KPI, T.p3, T.p4, -0.18)],
  ["P4", T.p4, quieto(KMA, T.p4, T.p4i, -0.01)],
  ["P4i", T.p4i, quieto(KIC, T.p4i, P1, -0.05)],
  // ---- parte 2 ----
  ["Q1", P2, quieto(KMA, P2, T.q1t, -0.06)],
  ["Q1t", T.q1t, null],
  ["Q1m", T.q1m, quieto(KIT, T.q1m, T.q1g)],
  ["Q1g", T.q1g, quieto(KGE, T.q1g, T.q1u, -0.1)],
  ["Q1u", T.q1u, null],
  ["Q1b", T.q1b, quieto(KQB, T.q1b, T.q2, -0.12)],
  ["Q2", T.q2, quieto(KMO, T.q2, T.q2f)],
  ["Q2f", T.q2f, null],
  ["Q2c", T.q2c, quieto(KMO, T.q2c, T.q3, -0.12)],
  ["Q3", T.q3, null],
  ["Q4", T.q4, quieto(KMA, T.q4, T.q4g, -0.03)],
  ["Q4g", T.q4g, quieto(KOT, T.q4g, T.q4f, -0.05)],
  ["Q4f", T.q4f, quieto(KMA, T.q4f, T.c, -0.05)],
  ["C", T.c, quieto(KC, T.c, DUR, -0.14)],
];
