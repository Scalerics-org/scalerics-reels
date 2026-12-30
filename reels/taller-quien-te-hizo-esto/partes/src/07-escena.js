// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
GL.o1a = crearGlobo(["Qué desastre."], 84); GL.o1b = crearGlobo(["¿[Quién] te hizo esto?"], 74);
GL.w2 = crearGlobo(["[Vos.]"], 128);
GL.o3 = crearGlobo(["Aguantó, [¿eh?]"], 96);
GL.o5a = crearGlobo(["Es provisorio."], 88); GL.o5b = crearGlobo(["[El lunes] venís", "y lo hacemos bien."], 78);
GL.w6 = crearGlobo(["El lunes [estoy.]"], 88);
GL.m7 = crearGlobo(["¿Y eso dónde", "[está anotado?]"], 84);
GL.o8 = crearGlobo(["[Acá.]"], 128);
G2("g9", ["Óscar, se me", "soltó [el moñito.]"], 82, [1]); GL.g9a = crearGlobo(["Óscar, se me"], 82);
GL.w11a = crearGlobo(["Uh."], 110); GL.w11 = crearGlobo(["Uh.", "[El moñito.]"], 96);
GL.g12 = crearGlobo(["Óscar, me escribió", "[el paragolpes.]"], 78);
GL.o13a = crearGlobo(["Qué prolijo."], 88); GL.o13b = crearGlobo(["¿[Quién] te hizo esto?"], 74);
GL.o14 = crearGlobo(["[Se nota.]"], 116);
GL.w15 = crearGlobo(["¿Y [el moñito?]"], 96);
const ROT_ = {
  plata: crearRotulo([["12 arreglos «para después»", null, 58], ["$ 61.400", ROJO, 150], ["sin cobrar", ROJO, 84]], 50),
  escape: crearRotulo([["Escape", null, 50]], 50), alambre: crearRotulo([["Alambre", null, 50]], 50),
  cobrado: crearRotulo([["$ 2.600", VERDE, 150], ["Cobrado ✓", null, 84]], 60),
};
const GUIAS = [crearGuia(), crearGuia()];
// ================= CÁMARAS =================
let planoActual = "P1";
const CAM_0 = [0, 1.5, 4.35, 0, 1.98, 0, 33];                 // EL ENCUADRE MADRE (P1, P2o, P5, Q1, Q5): idéntico
const CAM_1B = [-0.12, 1.5, 3.7, -0.2, 1.9, 0, 30.5];             // Óscar más cerca, el moñito arriba en cuadro
const CAM_MO = [0.02, 2.36, 1.5, 0, 2.47, -0.17, 33];           // el inserto del moñito
const CAM_MS = [0.05, 2.34, 1.7, 0, 2.5, -0.17, 45];           // el inserto con los dos moñitos o los dos soportes
const CAM_3 = [-0.5, 1.5, 3.5, -0.62, 1.52, 0.9, 41];
const CAM_3M = [-0.45, 1.5, 3.5, -0.5, 1.5, 0.9, 44];
const CAM_3O = [-0.95, 1.5, 3.3, -0.95, 1.46, 0.9, 38];
const CAM_1T = [-0.75, 1.5, 3.8, -0.76, 1.42, 0.9, 40];
const CAM_G = [5.7, 1.3, 2.75, 5.3, 1.12, -1.2, 45];
const CAM_GM = [5.2, 0.66, 1.35, 4.97, 0.6, -0.8, 40];
const CAM_K = [KX + 0.12, 1.5, 2.5, KX + 0.06, 1.46, 0, 43];
const CAM_4 = [5.3, 1.5, 3.9, 5.42, 1.32, 0.5, 42];
const CAM_5W = [0.12, 1.5, 3.7, 0.2, 1.9, 0, 30.5];
const CAM_L = [0.3, 1.5, 3.0, 0.39, 1.42, 0.3, 40], WAL_L = { x: 0.62, z: 0.2 };
const CAM_C = [0, 1.16, 3.7, 0, 1.36, 0.9, 44], OSC_C = { x: 0, z: 0.9 };
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_0, 1, 0.0)],
  ["P1b", T.p1b, fijo(T.p1b, CAM_1B, T.p2)],
  ["P2", T.p2, fijo(T.p2, CAM_MO, T.p2o, 0.04)],
  ["P2o", T.p2o, fijo(0, CAM_0, 1, 0.0)],
  ["P3", T.p3, fijo(T.p3, CAM_3, T.p3o)],
  ["P3o", T.p3o, fijo(T.p3o, CAM_3O, T.p4)],
  ["P4", T.p4, fijo(T.p4, CAM_G, T.p4b, 0.03)],
  ["P4b", T.p4b, fijo(T.p4b, CAM_GM, T.p5, 0.1)],
  ["P5", T.p5, fijo(0, CAM_0, 1, 0.0)],
  ["P5m", T.p5m, fijo(T.p5m, CAM_MS, P1, 0.06)],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(0, CAM_0, 1, 0.0)],
  ["Q1m", T.q1m, fijo(T.q1m, CAM_3M, T.q1o)],
  ["Q1o", T.q1o, fijo(T.q1o, CAM_1T, T.q1t, 0.04)],
  ["Q1t", T.q1t, "tablet"],
  ["Q2", T.q2, "cel"],
  ["Q2w", T.q2w, fijo(T.q2w, CAM_K, T.q2r, 0.06)],
  ["Q2r", T.q2r, "cel"],
  ["Q3", T.q3, fijo(T.q3, CAM_MO, T.q3s, 0.03)],
  ["Q3s", T.q3s, fijo(T.q3s, CAM_MS, T.q4, 0.05)],
  ["Q4", T.q4, fijo(T.q4, CAM_4, T.q4t)],
  ["Q4t", T.q4t, "tablet"],
  ["Q5", T.q5, fijo(0, CAM_0, 1, 0.0)],
  ["Q5o", T.q5o, fijo(T.q5o, CAM_1B, T.q5w)],
  ["Q5w", T.q5w, fijo(T.q5w, CAM_5W, T.q5l)],
  ["Q5l", T.q5l, fijo(T.q5l, CAM_L, T.c, 0.05)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.04)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
