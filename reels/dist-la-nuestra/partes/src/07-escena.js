// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const DUAL = (k, a, lineas, px, pa = px) => { GL[k + "a"] = crearGlobo(a, pa); GL[k] = crearGlobo(lineas, px); };   // la segunda mitad aparece cuando suena
DUAL("g1", ["Vino una chica."], ["Vino una chica.", "[Me lo deja a menos.]"], 74, 86); GL.g1a2 = crearGlobo(["Vino una chica."], 86);
GL.n2 = crearGlobo(["Jefe, hay otra", "[distribuidora.]"], 78); GL.a5 = crearGlobo(["Jefe, hay otra", "[distribuidora.]"], 78);
GL.r3 = crearGlobo(["[Bajale el precio.]"], 88);
GL.g4 = crearGlobo(["Vino un muchacho."], 80);
GL.r6 = crearGlobo(["A ver quién", "[se funde primero.]"], 80);
GL.n7 = crearGlobo(["¡Jefe! Le saqué", "[Graciela] a la otra."], 80);
GL.a8 = crearGlobo(["Jefe… la otra", "me sacó a [Graciela.]"], 80);
GL.r9 = crearGlobo(["[¿Qué otra?]"], 128);
GL.n10 = crearGlobo(["[La nuestra.]"], 128);
DUAL("r11", ["Corrimos solos."], ["Corrimos solos.", "[Y salimos segundos.]"], 74, 96);
GL.g12 = crearGlobo(["Rubén, ¿quién", "[viene el lunes?]"], 84);
DUAL("a15", ["Te atiende [Nico.]"], ["Te atiende [Nico.]", "Le aviso."], 84);
GL.a16 = crearGlobo(["¡Jefe! Le saqué", "[Walter] a la otra."], 80);
GL.a18 = crearGlobo(["[La de verdad.]"], 116);
DUAL("r17", ["Ahora sí."], ["Ahora sí.", "[Salimos primeros.]"], 70, 100);
DUAL("r19", ["[Nico.]"], ["[Nico.]", "Al mismo precio."], 80, 110);
GL.g20 = crearGlobo(["[Había que probar.]"], 88);
const ROT_ = {
  cuesta: crearRotulo([["Nos cuesta $ 470", ROJO, 78]], 50),
  cierra: crearRotulo([["Se lo lleva a $ 420", null, 66], ["Nos cuesta $ 470", ROJO, 78]], 50),
  plata: crearRotulo([["40 bidones a $ 420", null, 62], ["Lista $ 540: |− $ 4.800", null, 72]], 40),
  plata2: crearRotulo([["20 clientes así, por mes:", null, 56], ["− $ 96.000", ROJO, 136]], 40),
  q1: crearRotulo([["Te avisa antes", null, 72], ["de pasar precio", VERDE, 72]], 44),
  q4: crearRotulo([["$ 96.000 por mes que no se regalan", VERDE, 46]], 30),
};
// ================= CÁMARAS =================
let planoActual = "P1";
const CAM_0 = [0, 1.95, 3.3, 0, 1.13, -0.5, 42];                          // el cuadro 0: P1, P1b, P2, P2b, P2c, Q1, Q1b y Q2, al milímetro
const CAM_T = [-0.72, 1.62, 3.15, -0.46, 1.58, 0.55, 36];                   // partida, arriba: el vendedor aparte
const CAM_R = [OX + 0.62, 1.45, 1.75, OX, 1.26, -0.62, 32];           // partida, abajo: Rubén y el cartel de la empresa atrás
const CAM_R4 = [OX + 0.3, 1.45, 1.75, OX, 1.06, -0.62, 38];                       // partida, abajo: Rubén y los dos (Q4, Q5s)
const CAM_G = [0.4, 1.6, 2.6, 0.42, 1.62, 0.0, 37];                   // partida, arriba: Graciela (Q5s)
const CAM_M = [0, 1.46, 2.0, 0, 1.12, -1.45, 44];                         // P2d: el apretón de manos
const CAM_QN = [-0.0, 1.66, 2.1, -0.185, 1.42, -0.5, 40];                   // Q2n: Nico cerca, Graciela asiente
const CAM_O = [OX, 1.92, 2.72, OX, 1.06, -1.2, 44];                        // la oficina, general (P3, Q3)
const CAM_D = [OX, 1.6, 2.5, OX, 1.22, -1.2, 41];                         // el plano de los dos
const CAM_P = [OX, 1.4, 1.95, OX, 1.02, -0.62, 40];                        // Rubén, primer plano (P3r, P4, Q3r)
const CAM_E = [OX, 1.62, 2.3, OX, 0.63, -0.7, 44];                        // el celular adelante, los tres atrás (P5, Q5)
const CAM_C = [OX, 1.55, 2.72, OX, 0.9, -0.62, 45];
// el celular del escritorio: su lugar sale de la cámara, para que ocupe lo mismo en P5 y en Q5
const CEL_POS = () => V3(OX, 0.66, 0.92);
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_0, 1, 0.0)],
  ["P1s", T.p1s, ["rot", CAM_T, "ofi", CAM_R]],
  ["P1b", T.p1b, fijo(0, CAM_0, 1, 0.0)],
  ["P2", T.p2, fijo(0, CAM_0, 1, 0.0)],
  ["P2s", T.p2s, ["rot", CAM_T, "ofi", CAM_R]],
  ["P2b", T.p2b, fijo(0, CAM_0, 1, 0.0)],
  ["P2c", T.p2c, fijo(0, CAM_0, 1, 0.0)],
  ["P2d", T.p2d, fijo(T.p2d, CAM_M, T.p3, 0.03)],
  ["P3", T.p3, fijo(T.p3, CAM_O, T.p3m, 0.05)],
  ["P3m", T.p3m, fijo(T.p3m, CAM_D, T.p3r, 0.03)],
  ["P3r", T.p3r, fijo(T.p3r, CAM_P, T.p3n, 0.05)],
  ["P3n", T.p3n, fijo(T.p3n, CAM_D, T.p4, 0.04)],
  ["P4", T.p4, fijo(T.p4, CAM_P, T.p5, 0.05)],
  ["P5", T.p5, fijo(0, CAM_E, 1, 0.0)],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(0, CAM_0, 1, 0.0)],
  ["Q1c", T.q1c, "cel"],
  ["Q1b", T.q1b, fijo(0, CAM_0, 1, 0.0)],
  ["Q2", T.q2, fijo(0, CAM_0, 1, 0.0)],
  ["Q2n", T.q2n, fijo(T.q2n, CAM_QN, T.q2c, 0.05)],
  ["Q2c", T.q2c, "cel"],
  ["Q3", T.q3, fijo(T.q3, CAM_O, T.q3r, 0.05)],
  ["Q3r", T.q3r, fijo(T.q3r, CAM_P, T.q3n, 0.05)],
  ["Q3n", T.q3n, fijo(T.q3n, CAM_D, T.q4, 0.04)],
  ["Q4", T.q4, ["panel", CAM_R4, "ofi", CAM_R4]],
  ["Q5", T.q5, fijo(0, CAM_E, 1, 0.0)],
  ["Q5s", T.q5s, ["rot", CAM_G, "ofi", CAM_R4]],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.0)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
