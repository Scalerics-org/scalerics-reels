// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
// con la franja del nombre: para las voces que suenan sobre un inserto (sin sonido se sabe quién habla)
function globoN(nombre, l, px, minW = 0) { const L = [].concat(l), med = document.createElement("canvas").getContext("2d"); med.font = F(800, px); const w = Math.max(...L.map((s) => med.measureText(s.replace(/[[\]{}]/g, "")).width)) + px * 0.5, W = Math.max(minW, Math.round(w + px * 1.1)), FR = 74, H = Math.round(FR + px * (0.55 + 1.24 * L.length)); return crearTarjeta(W, H, (x) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, W, FR); x.fillStyle = "#5ce611"; x.font = F(900, 50); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(nombre, W / 2, FR / 2 + 3); const M_ = L.filter(Boolean); M_.forEach((s, i) => textoSel(x, s, W / 2, FR + (H - FR) / 2 + (i - (M_.length - 1) / 2) * px * 1.24, px)); }); }
GL.w1a = crearGlobo(["La pieza", "la traje [yo.]"], 80); GL.w1 = crearGlobo(["La mitad,", "[en internet.]"], 92);
GL.o2 = crearGlobo(["¿Y [le sirve?]"], 104);
GL.w3 = crearGlobo(["Dice que [sí.]"], 104);
GL.w4a = crearGlobo(["No [la abras.]"], 100); GL.w4 = crearGlobo(["Cerrada", "[se devuelve.]"], 92);
GL.m5i = globoN("Maxi", "Jefe…", 104); GL.m5 = crearGlobo(["le sobra", "[un agujero.]"], 100); GL.m5b = globoN("Maxi", ["Jefe… le sobra", "[un agujero.]"], 70, 900); GL.m5c = globoN("Maxi", ["Jefe…", ""], 70, 900);
GL.o6 = crearGlobo(["¿Esto de qué", "[auto es?]"], 96);
GL.w7 = crearGlobo(["Del [mío.]"], 108); GL.w7i = globoN("Walter", "Acá [dice.]", 96);
GL.w8 = crearGlobo(["Del", "[anterior.]"], 116);
GL.w9a = crearGlobo(["Pido [otra.]"], 104); GL.w9 = crearGlobo(["Llega", "[el jueves.]"], 96);
GL.o10 = globoN("Óscar", "¿Y el [auto?]", 100);
GL.w11a = crearGlobo(["Dejalo [arriba.]"], 92); GL.w11 = crearGlobo(["A mí", "[no me molesta.]"], 88);
GL.w13 = crearGlobo(["¿Le [sirve?]"], 112);
GL.o14 = crearGlobo(["Avisale", "[antes de que venga.]"], 72);
GL.w4c = crearGlobo(["Cerrada", "[se devuelve.]"], 92);
GL.w1c = crearGlobo(["La pieza", "la traje [yo.]"], 92);
GL.w15 = crearGlobo(["Me lo dijiste", "[vos.]"], 96);
GL.w16 = crearGlobo(["No [abre.]"], 108);
const ROT_ = { p4: crearRotulo([["Elevador trabado: 3 días", null, 62], ["Sin facturar:", null, 62], ["$ 38.400", null, 160]], 50, { fondo: ROJO_F }) };
const GUIA = crearGuia();
// ================= CÁMARAS =================
let planoActual = "P1";
const CAM_0 = [0.02, 1.12, 1.0, 0.02, 1.7, -2.6, 50.5];                  // el encuadre madre (P1, Q4)
const CAM_1 = [0.0, 1.2, 0.35, 0.02, 1.42, -2.6, 46], CAM_1W = [0.3, 1.38, -0.4, -0.24, 1.46, -2.6, 46];
const CAM_4W = [0.3, 1.36, -0.3, -0.24, 1.38, -2.6, 46];
const CAM_2M = [0.22, 1.48, -0.3, 0.06, 1.54, -2.7, 47];
const CAM_3 = [0.02, 1.15, 0.95, 0.02, 1.58, -2.6, 50], CAM_3W = [0.28, 1.5, -0.32, -0.02, 1.52, -2.6, 46];
const CAM_4 = [0.0, 1.22, 0.45, 0.02, 1.3, -2.6, 46], CAM_4U = [0.5, 2.05, -0.35, 0.18, 2.1, -6.0, 38];
const CAM_K = [KX + 0.06, 1.62, 1.72, KX, 1.38, -0.6, 46], CAM_KW = [KX + 0.1, 1.62, 1.5, KX, 1.42, -0.6, 45];
const CAM_6 = [0.05, 0.86, 0.1, 0.13, 1.42, -3.0, 48], CAM_6O = [0.0, 1.22, 0.15, -0.02, 1.38, -2.8, 46], CAM_6W = [-0.42, 1.45, -0.32, -0.11, 1.44, -2.6, 46];
const CAM_C = [-0.3, 1.45, -0.4, 0.0, 1.12, -2.6, 45], OSC_C = { x: 0.0, z: -2.6 };
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_0, T.p1o, 0.05)],
  ["P1o", T.p1o, fijo(T.p1o, CAM_1, T.p1w, 0.03)],
  ["P1w", T.p1w, fijo(T.p1w, CAM_1W, T.p1c, 0.05)],
  ["P1c", T.p1c, fijo(T.p1c, CAM_1, T.p2, 0.06)],
  ["P2", T.p2, "freno"],
  ["P2i", T.p2i, "freno"],
  ["P2m", T.p2m, fijo(T.p2m, CAM_2M, T.p3, 0.05)],
  ["P3", T.p3, fijo(T.p3, CAM_3, T.p3i, 0.05)],
  ["P3i", T.p3i, "cel"],
  ["P3w", T.p3w, fijo(T.p3w, CAM_3W, T.p4, 0.1)],
  ["P4", T.p4, [[T.p4, ...CAM_4], [T.alza, ...push(CAM_4, 0.03)], [T.alza + 0.42, ...CAM_4U], [T.w11 - 0.34, ...push(CAM_4U, 0.03)], [T.w11 - 0.02, ...push(CAM_4, 0.02)], [P1, ...push(CAM_4, 0.05)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(T.q1, CAM_K, T.q1i, 0.04)],
  ["Q1i", T.q1i, "cel"],
  ["Q1f", T.q1f, "cel"],
  ["Q1g", T.q1g, fijo(T.q1g, CAM_K, T.q2, 0.05)],
  ["Q2", T.q2, "tab"],
  ["Q2o", T.q2o, fijo(T.q2o, CAM_1, T.q2t, 0.05)],
  ["Q2t", T.q2t, "tab"],
  ["Q3", T.q3, "cel"],
  ["Q3w", T.q3w, fijo(T.q3w, CAM_KW, T.q3f, 0.07)],
  ["Q3f", T.q3f, "cel"],
  ["Q4", T.q4, fijo(T.q4, CAM_0, T.q4w, 0.04)],
  ["Q4w", T.q4w, fijo(T.q4w, CAM_4W, T.q4i, 0.02)],
  ["Q4i", T.q4i, "freno"],
  ["Q5", T.q5, "tab"],
  ["Q6", T.q6, fijo(T.q6, CAM_6, T.q6o, 0.05)],
  ["Q6o", T.q6o, fijo(T.q6o, CAM_6O, T.q6k, 0.04)],
  ["Q6k", T.q6k, "llave"],
  ["Q6w", T.q6w, fijo(T.q6w, CAM_6W, T.c, 0.09)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.05)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
