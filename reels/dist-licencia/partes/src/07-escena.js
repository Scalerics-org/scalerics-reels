// ================= GLOBOS Y RÓTULOS =================
const GL = {}; const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
GL.r2 = crearGlobo(["¿Quién cierra", "[en enero?]"], 98);
GL.u3 = crearGlobo(["[Todos,] jefe."], 100);
GL.r4 = crearGlobo(["Héctor no cierra", "[nunca.]"], 92);
GL.r6 = crearGlobo(["¿Cuándo?"], 128);
GL.r8 = crearGlobo(["¿A mí?"], 138);
GL.r11 = crearGlobo(["Los fideos pasearon", "[más que yo.]"], 82);
G2("h13", ["Por fin.", "[Alguien que anota.]"], 82, [1]);
GL.r14 = crearGlobo(["¿No parás?"], 100);
GL.u15 = crearGlobo(["Están de", "[licencia.]"], 96);
G2("r16", ["Pará.", "[Hay un cartel.]"], 96, [1]);
GL.h19 = crearGlobo(["¿Ya?"], 160);
GL.u20 = crearGlobo(["Dijiste", "[el dieciocho.]"], 92);
GL.n21 = crearGlobo(["¿Se tomó [licencia?]"], 80);
GL.u22 = crearGlobo(["[Media hora.]"], 92);
const ROSA = "#f29a8c";
const ROT_ = {
  plata2: crearRotulo([["$ 216.000", null, 118], ["de vuelta al depósito", ROSA, 66]], 56),
  plata: crearRotulo([["9 de 14, cerrados", ROSA, 66], ["$ 216.000", null, 156], ["de vuelta al depósito", ROSA, 74]], 56),
  q1: crearRotulo([["Le llega solo", null, 60], ["a cada comercio", VERDE, 72]], 56),
  q2: crearRotulo([["Ya saltea", null, 62], ["a los cerrados", VERDE, 84]], 56),
  q4: crearRotulo([["$ 216.000", VERDE, 108], ["que no salieron a pasear", null, 60]], 52),
};
const GUIAS = [];
// ================= CÁMARAS =================
let planoActual = "P1";
const CAM_P1 = [CX + 0.05, 1.62, 5.3, CX, 1.78, 0, 47];
const CAM_1R = [CX - 0.62, 1.5, 2.2, CX + 0.58, 1.48, 0.85, 42];
const camP2 = (X) => [X, 2.0, 4.05, X, 2.02, 0, 41];
const CAM_P2A = camP2(CX + LOC.sus), CAM_P2B = camP2(CX + LOC.wal);
const CAM_3A = [HX - 0.05, 1.5, 4.9, HX, 1.5, 0, 40];
const CAM_P3 = [HX + 0.05, 1.5, 4.3, HX, 1.5, 0, 41];
const insHoja = (n) => { const y = n === 3 ? HOJA_Y - HH * 3 - HG / 2 - 0.02 : HOJA_Y - HH * (n > 3 ? n - 0.5 : n + 0.5) - (n > 3 ? HG : 0) + (n > 3 ? 0.2 : 0.02); return [HX, y + 0.02, n === 3 ? 3.55 : 3.4, HX, y, 0, 24.6]; };   // el doblez n al medio, el anterior arriba
const CAM_POV = [HX - 0.02, 1.5, 0.05, HX + 0.05, 1.4, 1.8, 46];
const CAM_3M = [HX - 0.0, 1.4, 3.95, HX, 1.28, 0.8, 43];
const CAM_P4 = [MX + 0.1, 1.55, 5.3, MX, 1.75, 0, 48];
const CAM_4R = [MX - 0.2, 1.5, 3.55, MX + 0.03, 1.3, 1.1, 42];
const CAM_Q1 = [HX + 0.35, 1.5, 3.7, HX, 1.62, 0.2, 44];
const CAM_1H = [HX - 0.35, 1.5, 2.45, HX, 1.55, 0.5, 42];
const CAM_Q2 = [BX + 1.8, 1.72, 2.45, BX - 0.52, 1.5, -0.15, 54];
const CAM_3AA = [BX + 1.35, 1.64, 1.95, BX - 0.9, 1.45, 0.0, 52];
const CAM_Q4 = [HX - 0.06, 1.35, -5.0, HX - 0.12, 1.42, 0.6, 46];
const CAM_4H = [HX + 0.35, 1.5, 1.35, HX - 0.16, 1.58, -0.75, 45];
const CAM_4U = [HX - 0.05, 1.5, -2.0, HX + 0.2, 1.36, 1.3, 45];
const CAM_Q5 = [OX, 1.78, 4.5, OX, 1.6, 0, 46];
const CAM_5B = [OX + 0.03, 1.82, 3.9, OX + 0.03, 1.68, 0, 45];
const CAM_C = [OX + 0.05, 1.5, -0.25, OX + 0.07, 1.08, -2.4, 55];
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  ["P1", 0, fijo(0, CAM_P1, T.p1r, 0.015)],
  ["P1r", T.p1r, fijo(T.p1r, CAM_1R, T.p1d, 0.05)],
  ["P1d", T.p1d, fijo(T.p1d, push(CAM_P1, 0.05), T.p2a, 0.05)],
  ["P2a", T.p2a, fijo(T.p2a, CAM_P2A, T.p2b, 0.05)],
  ["P2b", T.p2b, fijo(T.p2b, CAM_P2B, T.p3a, 0.05)],
  ["P3a", T.p3a, fijo(T.p3a, CAM_3A, T.p3d, 0.03)],
  ["P3d", T.p3d, fijo(T.p3d, CAM_P3, T.p3i1, 0.05)],
  ["P3i1", T.p3i1, fijo(T.p3i1, insHoja(1), T.p3r1, 0.05)],
  ["P3r1", T.p3r1, fijo(T.p3r1, CAM_POV, T.p3i2, 0.03)],
  ["P3i2", T.p3i2, fijo(T.p3i2, insHoja(2), T.p3r2, 0.05)],
  ["P3r2", T.p3r2, fijo(T.p3r2, CAM_POV, T.p3i3, 0.1)],
  ["P3i3", T.p3i3, fijo(T.p3i3, insHoja(3), T.p3r3, 0.09)],
  ["P3r3", T.p3r3, fijo(T.p3r3, push(CAM_POV, 0.06), T.p3i4, 0.03)],
  ["P3i4", T.p3i4, fijo(T.p3i4, insHoja(4), T.p3m, 0.05)],
  ["P3m", T.p3m, fijo(T.p3m, CAM_3M, T.p4, 0.06)],
  ["P4", T.p4, fijo(T.p4, CAM_P4, T.p4r, 0.06)],
  ["P4r", T.p4r, fijo(T.p4r, CAM_4R, P1, 0.05)],
  ["Q1", T.q1, fijo(T.q1, CAM_Q1, T.q1c, 0.06)],
  ["Q1c", T.q1c, fijo(T.q1c, CAM_1H, T.q1h, 0.0)],
  ["Q1h", T.q1h, fijo(T.q1h, CAM_1H, T.q2, 0.06)],
  ["Q2", T.q2, fijo(T.q2, CAM_Q2, T.q2i, 0.04)],
  ["Q2i", T.q2i, fijo(T.q2i, CAM_Q2, T.q3a, 0.0)],
  ["Q3a", T.q3a, fijo(T.q3a, CAM_3AA, T.q3d, 0.05)],
  ["Q3d", T.q3d, fijo(T.q3d, CAM_P3, T.q3i1, 0.05)],
  ["Q3i1", T.q3i1, fijo(T.q3i1, insHoja(1), T.q3r1, 0.05)],
  ["Q3r1", T.q3r1, fijo(T.q3r1, CAM_POV, T.q3i2, 0.03)],
  ["Q3i2", T.q3i2, fijo(T.q3i2, insHoja(2), T.q3r2, 0.05)],
  ["Q3r2", T.q3r2, fijo(T.q3r2, CAM_POV, T.q4, 0.14)],
  ["Q4", T.q4, fijo(T.q4, CAM_Q4, T.q4h, 0.05)],
  ["Q4h", T.q4h, fijo(T.q4h, CAM_4H, T.q4u, 0.06)],
  ["Q4u", T.q4u, fijo(T.q4u, CAM_4U, T.q4p, 0.04)],
  ["Q4p", T.q4p, fijo(T.q4p, CAM_1H, T.q5, 0.0)],
  ["Q5", T.q5, fijo(T.q5, CAM_Q5, T.q5b, 0.05)],
  ["Q5b", T.q5b, fijo(T.q5b, CAM_5B, T.c, 0.06)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.03)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
