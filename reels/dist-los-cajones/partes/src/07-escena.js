// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
// la burbuja del teléfono: con una franja navy arriba que dice quién habla (nadie en cuadro es Héctor)
function globoTel(lineas, px, quien = "Súper Héctor", K = 84, minW = 0) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px); const an = Math.max(...lineas.map((l) => med.measureText(l.replace(/[[\]{}]/g, "")).width + (l.includes("[") ? px * 0.5 : 0))), W = Math.round(Math.max(minW, an + px * 1.2, quien === "Súper Héctor" ? 560 : 420)), H = Math.round(lineas.length * px * 1.22 + px * 0.6 + K);
  return crearTarjeta(W, H, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, K); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(56, K / 2, 17, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 52); x.fillText(quien, 92, K / 2 + 3); lineas.forEach((l, i) => textoSel(x, l, w / 2, K + (h - K) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px)); });
}
GL.r1 = globoTel(["¿Y mis [cajones?]"], 78, "Rubén", 72, 470);
GL.h2 = crearGlobo(["¿Qué", "[cajones?]"], 88);
GL.h3 = crearGlobo(["Vení, [sentate.]"], 82);
GL.r1b = crearGlobo(["¿Y mis", "[cajones?]"], 88);
G2("g4", ["Ni uno, Rubén.", "[Ojo con la mesa.]"], 74, [1]);
GL.w5a = crearGlobo(["¿Viste", "[la barra?]"], 96);
GL.w5 = crearGlobo(["Es [reciclada.]"], 84);
GL.r6 = crearGlobo(["Ya la", "[conocía.]"], 104);
G2("n7", ["Jefe, conseguí", "cajones. [Usados.]"], 72, []);
GL.n7a = crearGlobo(["Jefe, conseguí", "cajones."], 72);
GL.r8 = crearGlobo(["¿A [cuánto?]"], 88);
GL.n9 = crearGlobo(["¡Y ya vienen con", "[tu nombre!]"], 76);
GL.u11 = crearGlobo(["Tenés [doce] cajones."], 68);
GL.h12 = crearGlobo(["Yo cuento [once.]"], 84);
GL.u13 = crearGlobo(["[Parate,] Héctor."], 78);
GL.w14a = crearGlobo(["[¿Veinte?]"], 110);
GL.w14 = crearGlobo(["¿Veinte? [¿Dónde?]"], 82);
GL.w15 = crearGlobo(["¿Te llevás [la barra?]"], 72);
GL.u16 = crearGlobo(["Es [retornable.]"], 86);
GL.h17 = crearGlobo(["Rubén,", "[¿y mi cajón?]"], 78);
GL.r18 = crearGlobo(["[¿Qué]", "cajón?"], 84);
GL.r19 = crearGlobo(["Vení,", "[sentate.]"], 82);
const ROT_ = { plata: crearRotulo([["120 cajones usados", null, 62], ["$ 48.000", ROJO, 148], ["y ya eran de él", null, 66]], 50) };
// ================= CÁMARAS =================
const CAM_S = [SX, VER + 1.95, Z_S + 3.98, SX, VER + 1.24, Z_S, 46];                      // EL ENCUADRE MADRE: la vereda (P1, P1s, Q1)
const CAM_DS = [0, 1.95, -0.6 + 3.98, 0, 1.24, -0.6, 46];                              // el mismo, en el depósito (Q5s)
const CAM_W = [SX - 1.27, VER + 2.25, 4.25, SX - 1.27, VER + 1.2, -1.6, 46];                // se abre para contar los once (Q1)
const CAM_G = [GX, 1.66, 4.75, GX, 1.68, 1.0, 46], CAM_GB = [GX - 0.15, 0.95, 6.0, GX - 0.15, 1.2, 1.5, 46];   // la rotisería: medio, y abajo
const CAM_P3 = [BX - 0.48, 1.68, 2.9, BX - 0.48, 1.76, 1.0, 46];                         // Walter de pecho: la barra no asoma
const CAM_B = [BX + 0.01, 1.55, 8.35, BX + 0.01, 1.42, 1.6, 46];                          // LA BARRA (P3 y Q3)
const CAM_BQ = [BX - 0.02, 1.55, 6.9, BX - 0.02, 1.4, 1.4, 46];                           // Q3: la barra que se va, con el Ruso entero
const CAM_BC = [BX - 0.06, 1.5, 5.6, BX - 0.06, 1.2, 1.4, 46];                          // la última columna
const CAM_BC0 = [BX, 1.55, 6.4, BX, 1.3, 1.4, 46];
const CAM_RB = [BX + 0.28, 1.55, 4.75, BX + 0.28, 1.5, 2.4, 46];                         // Rubén, la barra atrás (P3r)
const CAM_D = [0, 1.66, 3.05, 0, 1.8, -0.6, 46];                                      // EL DEPÓSITO (P4 y Q5)
const CAM_DB = [0.44, 0.6, 1.0, 0.455, 0.37, -0.42, 46], CAM_DA = [0, 1.8, 3.5, 0, 1.3, -0.6, 46];   // abajo, el cajón crema; y abierto, para el pie
const CAM_2W = [BX - 0.46, 1.68, 3.55, BX - 0.46, 1.5, 1.0, 46];                         // Walter y los codos (Q2w)
const CAM_C = [LX, 1.25, 1.55, LX, 0.8, -0.6, 46];                                       // el cierre
const camDe = (pa) => ({ P1: CAM_S, P1s: CAM_S, Q1: CAM_S, P2: CAM_G, P3: CAM_P3, P3r: CAM_RB, P4: CAM_D, Q5: CAM_D, Q5s: CAM_DS, Q2w: CAM_2W, Q3: CAM_BC, C: CAM_C }[pa] ?? CAM_S);
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_S, T.p1s, 0.045)],
  ["P1s", T.p1s, fijo(T.p1s, CAM_S, T.p2, 0.02)],
  ["P2", T.p2, [[T.p2, ...CAM_G], [T.baja2, ...push(CAM_G, 0.02, 0)], [T.baja2 + 0.42, ...CAM_GB], [T.p3, ...push(CAM_GB, 0.02, 0)]]],
  ["P3", T.p3, [[T.p3, ...CAM_P3], [T.retro, ...push(CAM_P3, 0.02, 0)], [T.retro + 0.62, ...CAM_B], [T.p3r, ...push(CAM_B, 0.01, 0)]]],
  ["P3r", T.p3r, fijo(T.p3r, CAM_RB, T.p4, 0.05)],
  ["P4", T.p4, [[T.p4, ...CAM_D], [T.n9, ...push(CAM_D, 0.02, 0)], [T.fing, ...push(CAM_D, 0.02, 0)], [P1, ...push(CAM_D, 0.05, 0)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_S], [T.cuenta - 0.24, ...CAM_S], [T.cuenta + 0.2, ...CAM_W], [T.vuelve, ...push(CAM_W, 0.02, 0)], [T.vuelve + 0.42, ...CAM_S], [T.q1c, ...push(CAM_S, 0.02, 0)]]],
  ["Q1c", T.q1c, "cel"],
  ["Q2", T.q2, "cel"],
  ["Q2w", T.q2w, fijo(T.q2w, CAM_2W, T.q3, 0.03)],
  ["Q3", T.q3, [[T.q3, ...CAM_BQ], [T.w15 + 0.1, ...CAM_BQ], [T.z4 + 0.2, ...CAM_BC], [T.saca + 0.25, ...push(CAM_BC, 0.02, 0)], [T.q3c, BX - 0.3, 1.5, 5.2, BX - 0.3, 1.2, 1.4, 46]]],
  ["Q3c", T.q3c, "cel"],
  ["Q4", T.q4, "cel"],
  ["Q5", T.q5, [[T.q5, ...CAM_D], [T.baja5, ...push(CAM_D, 0.02, 0)], [T.baja5 + 0.42, ...CAM_DB], [T.sube5, ...push(CAM_DB, 0.02, 0)], [T.sube5 + 0.4, ...CAM_DA], [T.q5s, ...push(CAM_DA, 0.03, 0)]]],
  ["Q5s", T.q5s, fijo(T.q5s, CAM_DS, T.c, 0.03)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.04)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
let planoActual = "P1";
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
