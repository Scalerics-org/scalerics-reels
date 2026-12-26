// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
G2("o1", ["¡Walter!", "¡Tu auto", "[está pronto!]"], 84, [1, 2]); GL.o1a = crearGlobo(["¡Walter!"], 92); GL.o1 = crearGlobo(["¡Tu auto [está pronto!]"], 68);
GL.w2 = crearGlobo(["[¡Hoy paso!]"], 124);
GL.msj = crearGlobo(["Mensaje del taller"], 64);
GL.m3 = crearGlobo(["Y [pasó.]"], 130);
GL.g4 = crearGlobo(["Óscar,", "[¿me lo mirás?]"], 84);
GL.o5 = crearGlobo(["Cuando", "[pase Walter.]"], 88);
GL.g6 = crearGlobo(["Walter,", "[¿y el auto?]"], 92);
G2("w7", ["En el taller.", "[Hace dos meses.]"], 82, [1]);
GL.g8 = crearGlobo(["¿¡Dos meses,", "[Óscar!?]"], 108);
G2("w9", ["No lo apures.", "[Es prolijo.]"], 92, [1]);
GL.m11 = crearGlobo(["¿Y si [no viene?]"], 92);
GL.o12 = crearGlobo(["Le [escribe.]"], 112);
GL.w13 = crearGlobo(["Cinco y media,", "¿no?"], 92);
GL.g14 = crearGlobo(["Óscar,", "[¿y el mío?]"], 96);
GL.g16 = crearGlobo(["[¡Mañana paso!]"], 108);
GL.o17 = crearGlobo(["[¿A qué hora?]"], 116);
const ROT_ = {
  plata: crearRotulo([["9 semanas, 9 autos", null, 62], ["que no entraron:", null, 62], ["$ 58.500", ROJO, 128]], 50),
  cobrar: crearRotulo([["El arreglo de Walter:", null, 58], ["sin cobrar", ROJO, 96]], 50),
  q2: crearRotulo([["Al que no vino,", null, 66], ["le vuelve a escribir solo", VERDE, 66]], 60),
  q4: crearRotulo([["Lugar libre:", null, 76], ["entra el que sigue", VERDE, 84]], 60),
};
// ================= CÁMARAS =================
let planoActual = "P1";
const CAM_0 = [1.6, 1.9, -0.13, 1.6, 1.42, -4.13, 36];            // el cuadro 0 (P1, P2, P3, Q1, Q1w, Q1p, Q3, Q4, Q5p)
const CAM_H = [1.56, 1.9, -0.1, 1.56, 1.48, -4.2, 38], CAM_M = [1.56, 1.9, -0.5, 1.56, 1.48, -4.2, 38], CAM_Q4 = [-1.7, 2.5, -0.1, 1.35, 0.78, -2.65, 54];            // los dos con la vereda atrás
const CAM_4 = [1.9, 2.0, 3.0, 1.95, 0.95, -1.65, 45];            // el mueble
const CAM_5 = [1.5, 1.6, -9.9, 1.5, 1.42, -5.0, 44], CAM_5W = [1.5, 1.6, -9.5, 1.5, 1.46, -5.0, 42], CAM_5O = [1.9, 1.6, -6.9, 1.62, 1.48, -4.3, 44];
const CAM_5G = [1.95, 1.62, -2.35, 1.98, 1.5, -5.5, 44];
const CAR_5 = (t) => ({ x: 2.3 - 5.5 * Math.pow(Math.max(0, t - T.arranca), 1.7) * 1.4, z: ZF - 2.75, giro: -Math.PI / 2 });
const CAM_5S = [1.62, 1.7, -2.6, 1.7, 1.42, -6, 44], CAM_5V = [1.95, 1.6, -4.4, 2.05, 1.44, -7.4, 44], CAM_5D = [1.65, 1.6, -8.3, 1.65, 1.46, -4.7, 42];
const CAM_C = [1.6, 1.65, -7.2, 1.6, 1.12, -4.4, 44], OSC_C = { x: 1.6, z: -4.4 };
const CAR_M = { x: 1.68, z: -3.35, g: 0 };
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_0, T.p1m, 0.0)],
  ["P1m", T.p1m, fijo(T.p1m, CAM_M, T.p2, 0.06)],
  ["P2", T.p2, fijo(0, CAM_0, 1, 0.0)],
  ["P3", T.p3, fijo(0, CAM_0, 1, 0.0)],
  ["P4", T.p4, fijo(T.p4, CAM_4, T.p5, 0.06)],
  ["P5", T.p5, fijo(T.p5, CAM_5, T.p5g, 0.02)],
  ["P5g", T.p5g, fijo(T.p5g, CAM_5G, T.p5o, 0.08)],
  ["P5o", T.p5o, fijo(T.p5o, CAM_5O, T.p5w, 0.03)],
  ["P5w", T.p5w, fijo(T.p5w, CAM_5W, T.p5f, 0.02)],
  ["P5f", T.p5f, fijo(T.p5f, push(CAM_5O, 0.08), P1, 0.12)],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(0, CAM_0, 1, 0.0)],
  ["Q1t", T.q1t, "tablet"],
  ["Q1w", T.q1w, fijo(0, CAM_0, 1, 0.0)],
  ["Q1c", T.q1c, "cel"],
  ["Q1p", T.q1p, fijo(0, CAM_0, 1, 0.0)],
  ["Q2m", T.q2m, fijo(T.q2m, CAM_M, T.q2, 0.05)],
  ["Q2", T.q2, "tablet"],
  ["Q3", T.q3, fijo(0, CAM_0, 1, 0.0)],
  ["Q3m", T.q3m, fijo(T.q3m, CAM_H, T.q4, 0.05)],
  ["Q4", T.q4, fijo(0, CAM_Q4, 1, 0.0)],
  ["Q4b", T.q4b, fijo(0, CAM_Q4, 1, 0.0)],
  ["Q5", T.q5, fijo(T.q5, CAM_5S, T.q5w, 0.04)],
  ["Q5w", T.q5w, fijo(T.q5w, CAM_5V, T.q5p, 0.03)],
  ["Q5p", T.q5p, fijo(0, CAM_0, 1, 0.0)],
  ["Q5h", T.q5h, fijo(T.q5h, CAM_H, T.c, 0.05)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.04)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
