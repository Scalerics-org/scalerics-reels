// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
// la burbuja del teléfono: con una franja navy arriba que dice quién habla (nadie en cuadro es Héctor)
function globoTel(lineas, px, quien = "Súper Héctor", K = 84, minW = 0) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px); const an = Math.max(...lineas.map((l) => med.measureText(l.replace(/[[\]{}]/g, "")).width + (l.includes("[") ? px * 0.5 : 0))), W = Math.round(Math.max(minW, an + px * 1.2, quien === "Súper Héctor" ? 560 : 420)), H = Math.round(lineas.length * px * 1.22 + px * 0.6 + K);
  return crearTarjeta(W, H, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, K); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(56, K / 2, 17, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 52); x.fillText(quien, 92, K / 2 + 3); lineas.forEach((l, i) => textoSel(x, l, w / 2, K + (h - K) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px)); });
}
const navyCola = (k) => (GL[k].userData.cuerpoCola.material = new THREE.MeshBasicMaterial({ color: 0x16243d, transparent: true }));
GL.d1 = crearGlobo(["¿Cuál va", "[primero], jefe?"], 74);
GL.r2 = crearGlobo(["El [urgente.]"], 84);
GL.d3 = crearGlobo(["¿Cuál de", "[los once?]"], 84);
GL.n4a = crearGlobo(["Este."], 104);
GL.n4 = globoTel(["Es urgente [urgente.]"], 84, "Nico", 72);
GL.r5 = crearGlobo(["¿Y los", "[otros?]"], 92);
GL.n6 = crearGlobo(["Urgentes", "[normales.]"], 92);
GL.r7 = crearGlobo(["¿Y cuál [no]", "es urgente?"], 96);
GL.d8a = crearGlobo(["[Ese] de allá."], 96);
GL.d8 = globoTel(["Dijo [«cuando puedas».]"], 74, "Darío", 72);
GL.h9 = crearGlobo(["Rubén, [¿pudiste?]"], 76);
G2("h10", ["Tranquilo.", "[Pudo otro.]"], 76, [1]);
GL.n11 = crearGlobo(["¿Le pongo [urgente?]"], 78);
GL.g13 = crearGlobo(["¿Y el botón de [urgente?]"], 62);
GL.h14 = crearGlobo(["¿Y [«cuando puedas»?]"], 70);
GL.g15 = crearGlobo(["Para el [viernes.]"], 84);
GL.r16 = crearGlobo(["El de [hoy.]"], 92);
GL.h9b = crearGlobo(["Rubén,", "[¿pudiste?]"], 88);
GL.r17 = globoTel(["[Date vuelta.]"], 92, "Rubén", 72); 
GL.h18 = crearGlobo(["[Pudiste.]"], 104);
GL.n19 = crearGlobo(["Jefe, es [urgente.]"], 78);
GL.r20 = crearGlobo(["¿Para", "[qué día?]"], 88);
GL.n21 = crearGlobo(["Para [ayer.]"], 108);
GL.r22 = crearGlobo(["[Ayer] está", "completo."], 104);
const ROT_ = {
  plata: crearRotulo([["Se lo vendió otro:", null, 58], ["$ 36.000", ROJO, 114], ["3 ventas así por mes:", null, 58], ["$ 108.000", ROJO, 114]], 50),
  pudo: crearRotulo([["Pedido el lunes", null, 62], ["Entregado el martes", VERDE, 74], ["$ 36.000 ✓", VERDE, 112]], 50),
};
// ================= CÁMARAS =================
const CAM_0 = [0, 2.95, 3.55, 0, 2.03, -4.3, 46];                                 // el encuadre madre (P1, P2, Q2, Q4)
const CAM_1 = push(CAM_0, 0.035, 0); CAM_1[1] -= 0.05; CAM_1[4] -= 0.05;             // el arranque de P1, un poco más cerca
const CAM_I = [0.0, 1.22, 0.0, 0.0, 1.08, ZF + FRENTE, 46];                     // el inserto de la etiqueta (P2i)
const CAM_2D = [0.0, 2.1, 3.4, 0.0, 1.8, -2.0, 45];                            // Nico, el pallet de Graciela, Rubén (P2d)
const CAM_3 = [0.3, 1.72, 1.35, 0.7, 1.5, ZC, 44];                               // Rubén solo (P3)
const CAM_3D = [-0.5, 1.68, 1.15, -0.74, 1.52, ZC, 44];                           // Darío y el pulgar (P3d)
const CAM_3H = [RX + 0.33, 1.5, 2.6, RX + 0.33, 1.12, -1.7, 46];                   // el pallet solo (P3h)
const CAM_5 = [RX, 2.2, 3.35, RX, 0.9, -1.4, 46];                                // Rubén y Darío a los lados del pallet (P5)
const CAM_V = [CX + 0.38, 2.05, 4.1, CX + 0.38, 1.55, -1.5, 46];                   // la vereda (Q3)
const CAM_VB = [CX + 0.38, 2.0, 3.8, CX + 0.38, 1.3, -1.5, 46];                   // Héctor y el pallet (Q3b)
const CAM_N = [0.14, 1.75, 1.35, 0.04, 1.42, NIC.z, 44];                              // Nico solo (Q4n)
const CAM_NP = [0.05, 1.62, 0.66, 0.0, 1.32, NIC.z, 44];                             // Nico y la etiqueta en el pecho (Q4p)
const CAM_RT = [0.6, 1.8, 1.45, 0.78, 1.28, ZC, 44];                             // Rubén y la tablet (Q4r)
const CAM_C = [0.14, 2.0, 1.6, 0.14, 0.92, -1.2, 46];                              // el cierre
// la partida: [arriba, abajo]
const CAM_V4 = [CX + 0.05, 1.9, 1.05, CX + 0.02, 1.8, -1.35, 40], CAM_R4 = [RX + 0.06, 1.75, 2.35, RX + 0.06, 1.36, -0.9, 40];
const CAM_G1 = [GX + 0.05, 1.8, 3.35, GX + 0.02, 1.5, 0.75, 40], CAM_V1 = [CX + 0.05, 2.0, 1.3, CX + 0.02, 1.7, -1.35, 40];
const camDe = (pa, w) => (pa === "P4" ? (w === 0 ? CAM_V4 : CAM_R4) : pa === "Q1" ? (w === 1 ? CAM_G1 : CAM_V1) : { P2d: CAM_2D, P3: CAM_3, P3d: CAM_3D, P5: CAM_5, Q3: CAM_V, Q3b: CAM_VB, Q4n: CAM_N, Q4p: CAM_NP, Q4r: CAM_RT, C: CAM_C }[pa] ?? CAM_0);
const PARTIDA = { P4: [["cal", CAM_V4], ["rin", CAM_R4]], Q1: [["gra", CAM_G1], ["tar", CAM_V1]] };
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_1], [T.r2 + LEN.r2 - 0.1, ...push(CAM_1, 0.01, 0)], [T.r2 + LEN.r2 + 0.62, ...CAM_0], [T.p2, ...CAM_0]]],
  ["P2", T.p2, [[T.p2, ...CAM_0], [T.p2i, ...push(CAM_0, 0.02, 0)]]],
  ["P2i", T.p2i, fijo(T.p2i, CAM_I, T.p2d, 0.05)],
  ["P2d", T.p2d, fijo(T.p2d, CAM_2D, T.p3, 0.04)],
  ["P3", T.p3, fijo(T.p3, CAM_3, T.p3d, 0.05)],
  ["P3d", T.p3d, fijo(T.p3d, CAM_3D, T.p3h, 0.04)],
  ["P3h", T.p3h, fijo(T.p3h, CAM_3H, T.p4, 0.08)],
  ["P4", T.p4, "partida"],
  ["P5", T.p5, fijo(T.p5, CAM_5, P1, 0.03)],
  // ---- parte 2 ----
  ["Q1", T.q1, "partida"],
  ["Q1c", T.q1c, "cel"],
  ["Q2", T.q2, [[T.q2, ...CAM_0], [T.q2t, ...push(CAM_0, 0.03, 0)]]],
  ["Q2t", T.q2t, "cel"],
  ["Q3", T.q3, [[T.q3, ...CAM_V], [T.gira, ...CAM_V], [T.q3b + 0.25, ...CAM_VB], [T.q4, ...push(CAM_VB, 0.02, 0)]]],
  ["Q4", T.q4, [[T.q4, ...CAM_0], [T.q4n, ...push(CAM_0, 0.03, 0)]]],
  ["Q4n", T.q4n, fijo(T.q4n, CAM_N, T.q4r, 0.04)],
  ["Q4r", T.q4r, fijo(T.q4r, CAM_RT, T.q4p, 0.06)],
  ["Q4p", T.q4p, fijo(T.q4p, CAM_NP, T.c, 0.05)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.04)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
let planoActual = "P1";
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
