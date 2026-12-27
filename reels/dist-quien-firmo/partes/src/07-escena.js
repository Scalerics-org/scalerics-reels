// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
// la burbuja del teléfono: con una franja navy arriba que dice quién habla (nadie en cuadro es Héctor)
function globoTel(lineas, px, quien = "Súper Héctor", K = 84, minW = 0) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px); const an = Math.max(...lineas.map((l) => med.measureText(l.replace(/[[\]{}]/g, "")).width + (l.includes("[") ? px * 0.5 : 0))), W = Math.round(Math.max(minW, an + px * 1.2, quien === "Súper Héctor" ? 560 : 420)), H = Math.round(lineas.length * px * 1.22 + px * 0.6 + K);
  return crearTarjeta(W, H, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, K); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(56, K / 2, 17, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 52); x.fillText(quien, 92, K / 2 + 3); lineas.forEach((l, i) => textoSel(x, l, w / 2, K + (h - K) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px)); });
}
GL.h1 = globoTel(["Rubén, eso", "[no me llegó.]"], 88);
for (const k of ["h1"]) GL[k].userData.cuerpoCola.material = new THREE.MeshBasicMaterial({ color: 0x16243d, transparent: true });
GL.r2 = crearGlobo(["Está [firmado.]"], 96);
GL.h3 = globoTel(["[¿Por quién?]"], 100);
GL.h3.userData.cuerpoCola.material = new THREE.MeshBasicMaterial({ color: 0x16243d, transparent: true });
GL.n4 = globoTel(["Es un [pescado.]"], 92, "Nico", 70);
GL.u5 = globoTel(["Un [pulpo.]"], 104, "El Ruso", 70);
GL.r6 = crearGlobo(["¿Quién", "[firma así?]"], 104);
GL.n7 = crearGlobo(["Jefe, ¿me firmás", "[las vacaciones?]"], 80);
GL.r8 = crearGlobo(["Dame."], 116);
GL.n9 = crearGlobo(["El pescado", "[sos vos], jefe."], 96);
GL.u10 = crearGlobo(["[Firmame], jefe."], 88);
GL.r11 = crearGlobo(["¿Y la", "[mercadería?]"], 96);
GL.u12 = crearGlobo(["Donde", "[la firmaste.]"], 96);
GL.h13 = globoTel(["[¿Quién firmó?]"], 96);
GL.r14 = crearGlobo(["Un [pescado.]"], 108);
GL.r16 = crearGlobo(["Firma", "[el que recibe.]"], 88);
GL.u17 = globoTel(["Una [foto.]"], 100, "El Ruso", 70, 880);
G2("n18", ["[Lucía.]", "Dice abajo."], 96, [1]);
GL.r19 = globoTel(["Y el de atrás [sos vos.]"], 68, "Rubén", 70);
GL.r6t = globoTel(["¿Quién [firma así?]"], 80, "Rubén", 70);
GL.h20 = crearGlobo(["Salí [bien.]"], 104);
GL.r21 = crearGlobo(["¿[Treinta] días?"], 104);
GL.n22 = crearGlobo(["¿Ahora", "[leés?]"], 124);
const ROT_ = {
  plata2: crearRotulo([["6 remitos así, sin cobrar:", null, 64], ["$ 172.800", ROJO, 168]], 50),
};
// ================= CÁMARAS =================
const CAM_0 = [0, 1.56, 1.62, 0, 1.24, -2.6, 49];                                // el encuadre madre (P1, P3, P6, Q3, Q5)
const CAM_R = [0.08, 1.62, -0.42, 0.0, 1.55, -2.72, 46];                            // Rubén solo (P2r, P6r, Q5r)
const CAM_NR = [-0.3, 1.58, 0.5, -0.38, 1.42, -2.6, 46];                           // Nico y Rubén (P3n, Q3r)
const CAM_RU = [0.3, 1.58, 0.5, 0.39, 1.42, -2.6, 46];                             // Rubén y el Ruso (P5)
const CAM_K = [0.0, 1.32, 1.12, 0.0, 0.88, -1.3, 46];                              // las cajas y el cartón (P5, al final)
const CAM_4 = [0.46, 1.62, 1.35, 0.42, 1.32, -2.6, 48];                              // el martes a las 7 (P4, P4c, Q1)
const CAM_Z = [1.25, 1.75, 1.3, 0.1, 1.15, -4.6, 48];                               // el pallet sube al camión (Q1z)
const CAM_V = [CX + 0.1, 1.72, 2.05, CX + 0.06, 1.42, -1.8, 49.5];                      // la vereda (Q2)
const CAM_F = [CX + 0.07, 1.62, 1.18, CX + 0.05, 1.42, -1.8, 51];                       // la foto (Q2f): lo que ve el Ruso
const CAM_H = [CX + 0.05, 1.85, 0.2, CX + 0.04, 1.83, -1.7, 48], CAM_RB = [0.05, 1.6, -0.75, 0, 1.5, -2.72, 40];   // la partida (Q3h)
const CAM_N = [-0.42, 1.6, -0.35, -0.68, 1.57, -2.55, 46];                            // Nico solo (Q5n)
const CAM_P = [0.02, 1.45, 2.56, 0, 1.5, 0, 46];                                  // el monitor (Q4)
const CAM_C = [0.0, 1.58, -0.22, 0.0, 1.12, -2.3, 46], CAM_6R = [0.05, 1.55, 0.12, 0, 1.14, -2.72, 46];
const camDe = (pa) => ({ P2r: CAM_R, P6r: CAM_6R, Q5r: CAM_R, P3n: CAM_NR, Q3r: CAM_NR, P5: CAM_RU, P4: CAM_4, P4c: CAM_4, Q1: CAM_4, Q1z: CAM_Z, Q2: CAM_V, Q2f: CAM_F, Q3h: CAM_RB, Q5n: CAM_N, C: CAM_C }[pa] ?? CAM_0);
// los cenitales: [x, z del punto que mira, ancho visible]
const CEN = (x, z, w) => { const alto = (w * 16) / 9; return [MX + x, alto / (2 * Math.tan(20 * D2R)), z + 0.0001, MX + x, 0, z, 40]; };
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_0, T.p2, 0.04)],
  ["P2", T.p2, "cen"],
  ["P2r", T.p2r, fijo(T.p2r, CAM_R, T.p3, 0.05)],
  ["P3", T.p3, fijo(T.p3, CAM_0, T.p3i, 0.03)],
  ["P3i", T.p3i, "cen"],
  ["P3n", T.p3n, fijo(T.p3n, CAM_NR, T.p4, 0.05)],
  ["P4", T.p4, fijo(T.p4, CAM_4, T.p4b, 0.03)],
  ["P4b", T.p4b, "cen"],
  ["P4c", T.p4c, fijo(T.p4c, CAM_4, T.p5, 0.03)],
  ["P5", T.p5, [[T.p5, ...CAM_RU], [T.u12 + 0.84, ...push(CAM_RU, 0.05)], [T.cae + 0.1, ...CAM_K], [T.p6, ...push(CAM_K, 0.05)]]],
  ["P6", T.p6, fijo(T.p6, CAM_0, T.p6r, 0.04)],
  ["P6r", T.p6r, fijo(T.p6r, CAM_6R, P1, 0.05)],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(T.q1, CAM_4, T.q1i, 0.04)],
  ["Q1i", T.q1i, "cel"],
  ["Q1z", T.q1z, fijo(T.q1z, CAM_Z, T.q2, 0.06)],
  ["Q2", T.q2, fijo(T.q2, CAM_V, T.q2c, 0.05)],
  ["Q2c", T.q2c, "cel"],
  ["Q2f", T.q2f, fijo(T.q2f, CAM_F, T.q2e, 0.0)],
  ["Q2e", T.q2e, "cel"],
  ["Q3", T.q3, fijo(T.q3, CAM_0, T.q3i, 0.04)],
  ["Q3i", T.q3i, "cel"],
  ["Q3r", T.q3r, fijo(T.q3r, CAM_NR, T.q3f, 0.05)],
  ["Q3f", T.q3f, "cel"],
  ["Q3h", T.q3h, "partida"],
  ["Q4", T.q4, fijo(T.q4, CAM_P, T.q5, 0.05)],
  ["Q5", T.q5, fijo(T.q5, CAM_0, T.q5i, 0.03)],
  ["Q5i", T.q5i, "cen"],
  ["Q5r", T.q5r, fijo(T.q5r, CAM_R, T.q5n, 0.06)],
  ["Q5n", T.q5n, fijo(T.q5n, CAM_N, T.c, 0.05)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.03)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
let planoActual = "P1";
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
