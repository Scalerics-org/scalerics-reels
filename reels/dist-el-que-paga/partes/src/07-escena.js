// ================= GLOBOS Y RÓTULOS =================
const GL = {};
GL.u1 = crearGlobo(["¿Está [el que paga?]"], 74); GL.h2 = crearGlobo(["No está."], 96); GL.u3 = crearGlobo(["¿Y vos [quién sos?]"], 78); GL.h4 = crearGlobo(["[El que recibe.]"], 88);
GL.h5 = crearGlobo(["[Hoy no.]"], 104);
GL.r6 = crearGlobo(["Héctor."], 104); GL.r7 = crearGlobo(["Decile [que vine.]"], 82); GL.h8 = crearGlobo(["Se va a [alegrar.]"], 82);
GL.u10 = crearGlobo(["¿El celular", "[del que paga?]"], 68); GL.h11 = crearGlobo(["Me lo [dejó.]"], 94);
GL.u12 = crearGlobo(["¿Está [el que recibe?]"], 70); GL.h13 = crearGlobo(["[El que paga.]"], 88);
GL.r17 = crearGlobo(["[El que cobra.]"], 92);
const ROT_ = {
  c12: crearRotulo([["12 cajas", null, 60]], 64), c6: crearRotulo([["Quedan 6", null, 60]], 64), c0: crearRotulo([["Quedan 0", ROJO, 64]], 64),
  plata: crearRotulo([["6 días sin cobrar", null, 64], ["$ 26.400", ROJO, 156], ["y 2 vueltas de más: |$ 8.400", null, 50]], 88),
  cobrado: crearRotulo([["$ 26.400 cobrado ✓", VERDE, 62], ["Vueltas de más: 0", null, 48]], 42),
  prov: crearRotulo([["Su proveedor", null, 54]], 62),
};
// ================= CÁMARAS =================
const encuadre = ([x, y]) => [x, y + 1.44, Z_S + 4.55, x, y + 1.06, Z_S, 46];
const CAM_E = encuadre(LUG.cal), CAM_ED = encuadre(LUG.dep);                              // EL ENCUADRE MADRE (P1, P2, P3, Q1, Q4) y el mismo en el depósito (Q5)
const SG_Y = 1.46, SG_Z = FZ + 0.045;                                                 // el cartel: a la altura de las cabezas
const CAM_I = [VX, VER + SG_Y - 0.02, SG_Z + 1.72, VX, VER + SG_Y - 0.03, SG_Z, 46];            // el cartel de la puerta a pantalla llena (P2i)
const CAM_T = [KXR, 1.5, Z_S + 3.35, KXR, 1.42, Z_S, 46];                                 // P4: Rubén y el Ruso, el camión atrás
const CAM_2 = [VX + 0.02, VER + 1.42, Z_S + 2.3, VX + 0.02, VER + 1.22, Z_S, 46];               // Q2: Héctor de pecho
const CAM_C = [-LX + 0.15, 1.3, Z_S + 2.35, -LX + 0.15, 0.9, Z_S, 46];                       // el cierre
// (r1) push-in corto hacia el que remata: la cámara y el punto que mira van hacia su cabeza
const hacia = (C, x, y, k) => { const P = [x, y, Z_S, x, y, Z_S]; return [...P.map((p, i) => lerp(C[i], p, i < 3 ? k : k)), C[6]]; };
const baja = (C, k) => C.map((v, i) => (i === 4 ? v + k : v));   // mira un poco más arriba: las cabezas bajan y dejan lugar al rótulo
const camDe = (pa) => ({ P2i: CAM_I, P4: CAM_T, Q2: CAM_2, Q5: CAM_ED, C: CAM_C }[pa] ?? CAM_E);
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k, 0)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_E, T.p2, 0.03)],
  ["P2", T.p2, fijo(T.p2, CAM_E, T.ins, 0.015)],
  ["P2i", T.ins, fijo(T.ins, CAM_I, T.v2, 0.05)],
  ["P2b", T.v2, fijo(T.v2, push(CAM_E, 0.015, 0), T.p3, 0.01)],
  ["P3", T.p3, fijo(T.p3, CAM_E, T.p4, 0.035)],
  ["P4", T.p4, fijo(T.p4, CAM_T, P1, 0.05)],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(T.q1, CAM_E, T.q1c, 0.01)],
  ["Q1c", T.q1c, "cel"],
  ["Q1v", T.q1v, [[T.q1v, ...CAM_E], [T.q1v + 0.02, ...CAM_E], [T.q1v + 0.5, ...push(CAM_E, 0.055, 0)], [T.q2, ...push(CAM_E, 0.06, 0)]]],
  ["Q2", T.q2, fijo(T.q2, CAM_2, T.q2c, 0.04)],
  ["Q2c", T.q2c, "cel"],
  ["Q3", T.q3, "cel"],
  ["Q4", T.q4, [[T.q4, ...CAM_E], [T.h13 - 0.1, ...push(CAM_E, 0.02, 0)], [T.h13 + 0.4, ...baja(hacia(push(CAM_E, 0.02, 0), VX - LX * 0.62, VER + 1.3, 0.035), 0.07)], [T.q5, ...baja(hacia(push(CAM_E, 0.02, 0), VX - LX * 0.62, VER + 1.3, 0.038), 0.07)]]],
  ["Q5", T.q5, [[T.q5, ...CAM_ED], [T.r17 - 0.1, ...push(CAM_ED, 0.02, 0)], [T.r17 + 0.4, ...hacia(push(CAM_ED, 0.02, 0), -LX * 0.4, 1.25, 0.055)], [T.c, ...hacia(push(CAM_ED, 0.02, 0), -LX * 0.4, 1.25, 0.065)]]],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.03)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
let planoActual = "P1";
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
