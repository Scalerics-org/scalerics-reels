// ================= GLOBOS Y RÓTULOS =================
const GL = {};
GL.w1 = crearGlobo(["¿Ya está", "[el mío?]"], 100);
GL.o2a = crearGlobo(["Pronto."], 116); GL.o2 = crearGlobo(["Es el", "[del fondo.]"], 98);
GL.m3 = crearGlobo(["Jefe, ¿cuál es", "[la del gris?]"], 92);
GL.o4 = crearGlobo(["La que [abra.]"], 112);
GL.w5a = crearGlobo(["Van tres."], 104); GL.w5 = crearGlobo(["Van tres.", "[Ninguno es mío.]"], 92);
GL.w6 = crearGlobo(["¿Y este", "[de quién es?]"], 92);
GL.o7 = crearGlobo(["[Mío.]"], 150);
GL.g8a = crearGlobo(["Óscar,"], 104); GL.g8 = crearGlobo(["¿Ya está", "[el mío?]"], 100);
GL.o10 = crearGlobo(["Ya lo [corro.]"], 112);
GL.w11 = crearGlobo(["¿Dónde", "[lo dejo?]"], 100);
GL.o12 = crearGlobo(["Donde", "[dice.]"], 108);
GL.w13 = crearGlobo(["¿Cuál [muevo?]"], 108);
GL.o14 = crearGlobo(["[El tuyo.]"], 136);
GL.m17 = crearGlobo(["Siempre te vas", "[último,] jefe."], 92);
const ROT_ = {
  walter: crearRotulo([["El de", null, 62], ["Walter", VERDE, 84]], 60), graciela: crearRotulo([["El de", null, 62], ["Graciela", VERDE, 72]], 60),
  plata: crearRotulo([["45 minutos sin facturar:", null, 54], ["$ 1.200", null, 92], ["Una vez por día:", null, 54], ["$ 24.000 al mes", ROJO, 112]], 50),
  cero: crearRotulo([["Autos movidos de más:", null, 62], ["0", VERDE, 160], ["Sacar uno: 1 minuto", null, 62]], 50),
};
const HORA = { w: "11:00", g: "12:30", s: "17:00", d: "18:30", o: "20:00" };
const ET_H = {}, ET_OK = {}; for (const k in HORA) { ET_H[k] = crearRotulo([[HORA[k], null, 64]], 36); ET_OK[k] = crearRotulo([[HORA[k] + " ✓", VERDE, 64]], 36); }
const GUIA = crearGuia();
// ================= CÁMARAS =================
let planoActual = "P1";
const CAM_0 = [0, 2.95, 8.1, 0, 1.78, 3.0, 36];        // el encuadre madre
const CAM_A = [0, 20, 27, 0, 0, -9.6, 21.5];              // la grúa: el pasillo entero desde arriba
const OSC_M = { x: 0.3, z: 2.6 }, CAM_MO = [0.42, 1.95, 6.0, 0.4, 1.5, 2.6, 34];   // el medio del que contesta
const MAX_M = { x: -0.1, z: 1.5 }, CAM_MM = [0.0, 2.05, 5.0, 0.02, 1.4, 1.5, 37];  // Maxi con la lata
const CAM_P3B = [1.93, 1.75, 7.9, 1.93, 1.32, 2.1, 40];   // acompaña al auto
const CAM_P4 = [0.1, 2.75, ZL[3] + 7.2, -0.42, 1.32, ZL[3] + 1.4, 38];
const CAM_Q3M = [0.1, 2.75, ZL[0] + 7.2, -0.42, 1.32, ZL[0] + 1.4, 38];
const CAM_Q3W = CAM_Q3M.map((v, i) => v - (i === 0 || i === 3 ? 0.16 : 0));
const CAM_G = [60 - 0.52, 1.56, 1.8, 60 - 0.52, 1.47, 0, 36];
const OSC_C = { x: 0, z: 2.6 }, CAM_C = [0, 1.95, 5.7, 0, 1.07, 2.6, 40];
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const gruaDe = (t0) => [[0, ...CAM_0], [t0, ...CAM_0], [t0 + 0.8, ...CAM_A], [t0 + 9, ...CAM_A]];
const FA = fijo(0, CAM_A, 1, 0);
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, gruaDe(T.grua)],
  ["P2", T.p2, fijo(T.p2, CAM_MM, T.p2o, 0.05)],
  ["P2o", T.p2o, fijo(T.p2o, CAM_MO, T.p3, 0.04)],
  ["P3", T.p3, FA],
  ["P3b", T.p3b, fijo(T.p3b, CAM_P3B, T.p4, 0.04)],
  ["P4", T.p4, fijo(T.p4, CAM_P4, T.p4o, 0.05)],
  ["P4o", T.p4o, fijo(T.p4o, CAM_MO, T.p4b, 0.08)],
  ["P4b", T.p4b, FA],
  ["P5", T.p5, gruaDe(T.grua2)],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(0, CAM_0, 1, 0)],
  ["Q1t", T.q1t, "tab"],
  ["Q1o", T.q1o, fijo(T.q1o, CAM_MO, T.q1a, 0.04)],
  ["Q1a", T.q1a, FA],
  ["Q2", T.q2, fijo(0, CAM_0, 1, 0)],
  ["Q2t", T.q2t, "tab"],
  ["Q2g", T.q2g, fijo(T.q2g, CAM_G, T.q2a, 0.06)],
  ["Q2a", T.q2a, FA],
  ["Q3", T.q3, fijo(0, CAM_0, 1, 0)],
  ["Q3m", T.q3m, fijo(T.q3m, CAM_Q3M, T.q3k, 0.05)],
  ["Q3k", T.q3k, fijo(T.q3k, CAM_MO, T.q3w, 0.06)],
  ["Q3w", T.q3w, fijo(T.q3w, CAM_Q3W, T.q4, 0.0)],
  ["Q4", T.q4, FA],
  ["Q5", T.q5, fijo(0, CAM_0, 1, 0)],
  ["Q5m", T.q5m, fijo(T.q5m, CAM_MO, T.q5a, 0.06)],
  ["Q5a", T.q5a, FA],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.04)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
