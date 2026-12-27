// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
GL.w1 = crearGlobo(["¿Cuánto me sale", "[la correa?]"], 78);
GL.o2 = crearGlobo(["Y… [más o menos…]"], 84);
GL.w3 = crearGlobo(["¿Está escrito [ahí?]"], 84);
GL.o4 = crearGlobo(["[Doce mil.]"], 124);
GL.m5 = crearGlobo(["Yo leo [quince.]"], 100);
GL.w6 = crearGlobo(["Leés mejor vos,", "[Óscar.]"], 88);
GL.m7 = crearGlobo(["¿Y la bomba", "[de agua?]"], 100);
GL.o8 = crearGlobo(["Esa [no la vi.]"], 104);
GL.o9 = crearGlobo(["Son [$ 18.300.]"], 104);
GL.w10 = crearGlobo(["¿No eran [doce?]"], 100);
GL.o11 = crearGlobo(["Te dije", "[más o menos.]"], 100);
G2("w12", ["Sí.", "Yo entendí [menos.]"], 86, [1]); GL.w12a = crearGlobo(["Sí."], 116);
GL.o13 = crearGlobo(["[Cien] pesos."], 104);
GL.m14 = crearGlobo(["¿Más o menos?"], 90);
GL.o15 = crearGlobo(["[Justos.]"], 124);
GL.o18 = crearGlobo(["Y… [$ 18.300.]"], 108); GL.o18a = crearGlobo(["Y…"], 120);
G2("o19", ["No.", "[Acá.]"], 110, [1]);
GL.o20 = crearGlobo(["Esa [sí] la vi."], 104);
GL.w21 = crearGlobo(["¿Más o menos?"], 90);
GL.w17 = crearGlobo(["Eso [entendí.]"], 104);
GL.m22 = crearGlobo(["Jefe,", "¿y mi [aumento?]"], 88);
GL.m23 = crearGlobo(["Yo no leo [nada.]"], 98);
const ROT_ = {
  p4a: crearRotulo([["Cobró lo que dijo:", null, 74], ["$ 12.000", null, 150]], 50),
  p4b: crearRotulo([["Cobró $ 12.000", null, 56], ["Repuestos: $ 11.900", null, 56], ["4 horas de trabajo:", null, 56], ["$ 100", ROJO, 142]], 50),
  q4: crearRotulo([["4 horas de trabajo:", null, 64], ["$ 6.400", VERDE, 152]], 50),
};
// ================= CÁMARAS =================
let planoActual = "P1";
const CAM_0 = [-0.02, 1.12, 1.25, -0.02, 1.62, -2.6, 46.5];                 // el encuadre madre (P1, P1m, Q1, Q5): baja, apenas contrapicada
const CAM_1W = [-0.03, 1.12, 0.62, -0.03, 1.64, -2.6, 48];           // más cerca (P1w, P1x, Q1w)
const CAM_1T = [0.7, 1.5, -1.9, 0.75, 3.62, -3.0, 62];             // el techo vacío, desde abajo
const CAM_1C = [0.4, 3.45, -0.45, 0.02, 1.56, -2.75, 54];            // desde el techo: las tres caras
const CAM_2M = [0.25, 1.4, -0.45, 0.0, 1.63, -2.9, 46], CAM_2O = [0.35, 1.3, -0.3, 0.5, 1.58, -2.6, 46];
const CAM_3 = [0.0, 1.3, 0.2, 0.0, 1.5, -2.6, 46], CAM_3O = [-0.72, 1.4, -0.6, 0.3, 1.64, -2.6, 46], CAM_3W = [0.72, 1.4, -0.6, -0.29, 1.6, -2.6, 46];
const CAM_4 = [0.0, 1.35, 0.55, 0.0, 1.13, -2.6, 46], CAM_Q1O = [-0.5, 1.45, -0.35, 0.44, 1.4, -2.6, 46], CAM_A = [0.02, 1.42, -0.02, 0.02, 1.44, -2.9, 48];
const CAM_4W = [0.72, 1.42, -0.35, -0.16, 1.36, -2.6, 46];
const CAM_C = [0.0, 1.45, -0.4, 0.0, 1.12, -2.6, 45], OSC_C = { x: 0.0, z: -2.6 };
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_0, T.p1w, 0.04)],
  ["P1w", T.p1w, fijo(T.p1w, CAM_1W, T.p1t, 0.03)],
  ["P1t", T.p1t, fijo(T.p1t, CAM_1T, T.p1c, 0.05)],
  ["P1c", T.p1c, fijo(T.p1c, CAM_1C, T.p1m, 0.05)],
  ["P1m", T.p1m, fijo(T.p1m, CAM_0, T.p1x, 0.05)],
  ["P1x", T.p1x, fijo(T.p1x, CAM_1W, T.p2, 0.03)],
  ["P2", T.p2, "hoja"],
  ["P2m", T.p2m, fijo(T.p2m, CAM_2M, T.p2o, 0.05)],
  ["P2o", T.p2o, fijo(T.p2o, CAM_2O, T.p3, 0.05)],
  ["P3", T.p3, fijo(T.p3, CAM_3, T.p3o, 0.04)],
  ["P3o", T.p3o, fijo(T.p3o, CAM_3O, T.p3w, 0.05)],
  ["P3w", T.p3w, fijo(T.p3w, CAM_3W, T.p4, 0.07)],
  ["P4", T.p4, fijo(T.p4, CAM_4, P1, 0.05)],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(T.q1, CAM_0, T.q1t, 0.03)],
  ["Q1t", T.q1t, "tablet"],
  ["Q1o", T.q1o, fijo(T.q1o, CAM_Q1O, T.q1w, 0.05)],
  ["Q1w", T.q1w, fijo(T.q1w, CAM_1W, T.q2, 0.03)],
  ["Q2", T.q2, "cel"],
  ["Q3", T.q3, fijo(T.q3, CAM_2M, T.q3o, 0.05)],
  ["Q3o", T.q3o, fijo(T.q3o, CAM_A, T.q4, 0.0)],
  ["Q4", T.q4, fijo(T.q4, CAM_3, T.q4w, 0.04)],
  ["Q4w", T.q4w, fijo(T.q4w, CAM_4W, T.q5, 0.05)],
  ["Q5", T.q5, fijo(T.q5, CAM_0, T.c, 0.05)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.05)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
