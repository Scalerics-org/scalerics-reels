// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
// la burbuja del teléfono: con una franja navy arriba que dice quién habla (nadie en cuadro es Héctor)
function globoTel(lineas, px, quien = "Héctor", K = 84, minW = 0) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px); const an = Math.max(...lineas.map((l) => med.measureText(l.replace(/[[\]{}]/g, "")).width + (l.includes("[") ? px * 0.5 : 0))), W = Math.round(Math.max(minW, an + px * 1.2, 320)), H = Math.round(lineas.length * px * 1.22 + px * 0.6 + K);
  return crearTarjeta(W, H, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, K); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(56, K / 2, 17, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 52); x.fillText(quien, 92, K / 2 + 3); lineas.forEach((l, i) => textoSel(x, l, w / 2, K + (h - K) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px)); });
}
GL.h1 = crearGlobo(["Rubén,", "¿me pasás", "[la factura?]"], 66);
GL.h1p = crearGlobo(["Rubén, ¿me", "pasás [la factura?]"], 56);
GL.r2 = crearGlobo(["[¿Otra vez?]"], 84);
GL.h3 = crearGlobo(["Es que [sin factura]", "no te puedo pagar."], 52);
G2("r4", ["Nico.", "[Más grande.]"], 76, [1]);
GL.h1b = globoTel(["Rubén,", "¿me pasás", "[la factura?]"], 56, "Héctor", 70);
GL.r5 = crearGlobo(["¿No [la ves?]"], 82);
GL.h6 = globoTel(["No veo nada.", "[Se nubló.]"], 52, "Héctor", 68); GL.h6a = globoTel(["No veo nada."], 52, "Héctor", 68);
GL.h7 = crearGlobo(["Ahora [sí.]"], 100);
GL.h8 = crearGlobo(["¿Me la pasás", "[por mail?]"], 92);
GL.n10 = crearGlobo(["[¿Más grande?]"], 84);
G2("r9", ["Nico.", "[Más chica.]"], 76, [1]);
GL.h12 = globoTel(["[¡Mirá qué chiquita!]"], 64, "Héctor", 72);
GL.h13 = crearGlobo(["Rubén, la factura", "[no la vi.]"], 58);
GL.r14 = globoTel(["La abriste [tres veces.]"], 56, "Rubén", 62);
GL.h15 = crearGlobo(["Es que", "quedó [linda.]"], 92);
GL.h16 = crearGlobo(["Igual, pago", "[los viernes.]"], 58);
GL.r17 = crearGlobo(["[Es viernes.]"], 88);
GL.r18 = crearGlobo(["Héctor, ¿me pasás", "[la factura?]"], 70);
GL.r19 = globoTel(["[Se nubló.]"], 88, "Rubén", 80);
const ROT_ = { plata: crearRotulo([["$ 144.000", ROJO, 146], ["parados hace 40 días", null, 66], ["y una hora por día", null, 56], ["reenviando facturas", null, 56]], 50) };
// ================= CÁMARAS =================
const CAM_H = [CX - 0.255, 1.72, 1.5, CX - 0.255, 1.62, -1.5, 46];                 // P1: la cara de Héctor y las tres hojas
const CAM_L = [CX, 1.75, 6.45, CX, 2.4, LZ, 46];                                // el encuadre madre de la lona (P3, Q4)
const CAM_P2 = [CX, 2.3, 4.4, CX, 2.9, LZ, 46];                                 // la caída, más cerca (P2)
const CAM_4 = [CX + 1.42, 1.72, 3.75, CX + 1.42, 2.12, -0.8, 46];                // Héctor sale por el costado (P4)
const CAM_4B = [CX + 1.86, 1.78, 1.0, CX + 1.93, 1.72, -1.12, 44];              // Héctor solo (P4b)
const CAM_5 = [CX + 0.56, 2.15, 3.85, CX + 0.56, 1.07, -0.3, 44];                  // Rubén quieto, Nico entra (P5)
const CAM_2H = [CX - 0.52, 1.78, 0.6, CX - 0.52, 1.7, -1.65, 44];               // Héctor agarrado (Q2h)
const CAM_C = [CX + 0.02, 2.0, 2.15, CX + 0.02, 0.98, -0.55, 46];                // el cierre
const CAM_HA = [CX - 0.25, 1.72, 1.5, CX - 0.25, 1.78, -1.5, 25], CAM_RB = [-0.08, 1.72, 2.1, -0.08, 1.44, -1.2, 38];   // la partida: [arriba, abajo]
const camDe = (pa, w) => (PARTS[pa] ? (w === 1 ? CAM_RB : CAM_HA) : { P1: CAM_H, P2: CAM_P2, P4: CAM_4, P4b: CAM_4B, P5: CAM_5, Q2h: CAM_2H, C: CAM_C }[pa] ?? CAM_L);
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_H, T.p1b, 0.05)],
  ["P1b", T.p1b, "partida"],
  ["P2", T.p2, fijo(T.p2, CAM_P2, T.p3, 0.03)],
  ["P3", T.p3, [[T.p3, ...push(CAM_P2, 0.03)], [T.p3 + 0.7, ...CAM_L], [T.p4, ...push(CAM_L, 0.02, 0)]]],
  ["P4", T.p4, fijo(T.p4, CAM_4, T.p4b, 0.05)],
  ["P4b", T.p4b, fijo(T.p4b, CAM_4B, T.p5, 0.04)],
  ["P5", T.p5, fijo(T.p5, CAM_5, P1, 0.03)],
  // ---- parte 2 ----
  ["Q1", T.q1, "partida"],
  ["Q1c", T.q1c, "cel"],
  ["Q2", T.q2, "partida"],
  ["Q2t", T.q2t, "cel"],
  ["Q2h", T.q2h, fijo(T.q2h, CAM_2H, T.q3, 0.05)],
  ["Q3", T.q3, "partida"],
  ["Q3c", T.q3c, "cel"],
  ["Q4", T.q4, [[T.q4, ...push(CAM_L, 0.08, 0).map((v, i) => (i === 1 || i === 4 ? v - 0.18 : i % 3 === 0 && i < 6 ? v - 0.12 : v))], [T.tira - 0.35, ...push(CAM_L, 0.075, 0).map((v, i) => (i === 1 || i === 4 ? v - 0.17 : i % 3 === 0 && i < 6 ? v - 0.12 : v))], [T.tira + 0.3, ...CAM_L], [T.c, ...push(CAM_L, 0.03, 0)]]],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.04)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
let planoActual = "P1";
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
