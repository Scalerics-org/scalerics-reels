// =====================================================================================================
// LAS TARJETAS (globos, chips, rótulos)
// =====================================================================================================
const GL = {
  c31: chip("31 de diciembre, 17:50.", 58), c16: chip("16 de noviembre.", 62), c24: chip("24 de noviembre, 10:00.", 58), cdic: chip("Noviembre y diciembre.", 62), c31b: chip("31 de diciembre, 17:50.", 58),
  w1: crearGlobo(["Doctora,", "por los [cohetes.]"], 60), w1b: crearGlobo(["Doctora,", "por los [cohetes.]"], 64),
  i2: crearGlobo(["¿Los de [hoy?]"], 80), w3: crearGlobo(["Los de las [doce.]"], 72), i4: crearGlobo(["Esto se prepara", "[antes.]"], 72), w5: crearGlobo(["¡Vine [antes!]"], 84),
  b6: crearGlobo(["El año pasado", "vino a las [seis.]"], 60, { cab: { cv: FOTO.bruno, nombre: "Bruno" } }), i7: crearGlobo(["Vas [mejorando.]"], 72),
  g1: crearGlobo(["¡Los [cohetes!]"], 62), g2: crearGlobo(["¡Los [cohetes!]"], 62),
  cont: crearTarjeta(900, 124, () => {}, { fondo: "#16243d", borde: C.cr }), contV: crearTarjeta(900, 124, () => {}, { fondo: "#16243d", borde: C.cr }),
  plata: crearRotulo([["23 fichas dicen «cohetes»", null, 56], ["23 × $ 1.500 = $ 34.500", ROJO_T, 70], ["sin agendar", ROJO_T, 60]], 56),
  pum: crearTarjeta(430, 190, (x, w, h) => { x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 130); x.fillText("¡PUM!", w / 2, h / 2 + 8); }, { fondo: "#5ce611" }),
  pum2: crearTarjeta(430, 190, (x, w, h) => { x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 130); x.fillText("¡PUM!", w / 2, h / 2 + 8); }, { fondo: "#5ce611" }),
  i8: crearGlobo(["Walter. ¿Quién", "les tiene [miedo?]"], 70), w9: crearGlobo(["[Simón.]"], 62), i8b: crearGlobo(["Walter. ¿Quién", "les tiene [miedo?]"], 70), w9b: crearGlobo(["[Simón.]"], 62),
  b11: crearGlobo(["¿Ahora? Estamos", "en [noviembre.]"], 66), i12: crearGlobo(["Por [eso.]"], 80),
  rq1: crearRotulo([["La ficha avisa sola,", "#5ce611", 58], ["semanas antes", "#5ce611", 58]], 58), rq2: crearRotulo([["WhatsApp automático:", "#5ce611", 60], ["reserva con un toque", null, 60]], 56), rq4: crearRotulo([["Repartidas,", "#5ce611", 58], ["no todas juntas", "#5ce611", 58]], 58),
  w5b: crearGlobo(["¡Vine [antes!]"], 84), i13: crearGlobo(["Ahora [sí.]"], 80), w14: crearGlobo(["[Gracias.]"], 80), i15: crearGlobo(["Te abro [ficha.]"], 76),
};
let contK = "";
function ponerCont(t, g, pasos, colores, cx, cy) {   // pasos: [[t, texto], ...]
  const n = pasos.filter(([a]) => t >= a).length; if (!n) return; const [tn, txt] = pasos[n - 1];
  if (contK !== txt) { contK = txt; redibujar(g, (x, W, H) => { x.textAlign = "center"; x.textBaseline = "middle"; const full = pasos.at(-1)[1]; ajustar(x, full, 800, 58, W - 60); const w = x.measureText(full).width; x.textAlign = "left"; x.fillStyle = colores; x.fillText(txt, (W - w) / 2, H / 2 + 4); }); }
  ponerGlobo(g, cx, cy, n === 1 ? 0.75 + 0.25 * bk(sg(t, tn, tn + 0.18)) : 1 + 0.05 * Math.sin(sg(t, tn, tn + 0.2) * Math.PI), null, 2);
}
// =====================================================================================================
// LUGARES
// =====================================================================================================
const IN_M = { x: 0.71, z: 0.62 };       // Inés detrás del mostrador
const BR_C = { x: 0.52, z: -2.0 };       // Bruno en el cartel de la puerta
const BR_F = { x: 1.42, z: 0.66 };       // Bruno en el fichero (y con la tablet en Q1)
const WA_P = { x: -0.32, z: -0.75 };     // Walter
const SI_P = { x: -0.86, z: -0.6, giro: 0.32 };   // Simón, sentado
const GE_P = { x: 0.88, z: -0.78 }, GR_P = { x: -1.08, z: -1.5 };   // Gerardo y Graciela (P3)
const FI_P = [{ x: -0.62, z: -3.2 }, { x: -1.12, z: -3.8 }, { x: -0.6, z: -4.6 }];   // la fila de la vereda
const IN_C = { x: 0.45, z: 0.95 };        // Inés a cámara (cierre)
const WA_Q = { x: CX - 0.46, z: -0.62 }, SI_Q = { x: CX + 0.16, z: -0.2, giro: -0.05 }, IN_Q = { x: CX + 0.62, z: -0.7 };   // el consultorio
const giroA = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
const deSimon = (S, x, y, z) => { const c = Math.cos(S.giro), s = Math.sin(S.giro); return V3(S.x + x * c + z * s, y, S.z - x * s + z * c); };
// =====================================================================================================
// CÁMARA: PLANOS [nombre, desde, claves | null (inserto)]; clave [t, px, py, pz, mx, my, mz, fov]
// =====================================================================================================
const CK = (globalThis.__CK || {});
const K0 = CK.K0 || [0.0, 1.85, 4.3, 0.02, 1.27, -1.5, 47], K0b = CK.K0b || [0.0, 1.82, 4.02, 0.0, 1.27, -1.5, 46];
const KI = CK.KI || [-0.25, 1.6, -1.05, 0.72, 1.46, 0.6, 46];
const KW = CK.KW || [0.42, 1.65, 1.85, -0.54, 1.32, -0.75, 46];
const KF = CK.KF || [0.8, 1.75, -2.05, 1.12, 1.42, 0.6, 50];
const K3 = CK.K3 || [0.1, 2.75, 3.5, -0.16, 0.86, -1.5, 57];
const K4 = CK.K4 || [0.15, 2.1, 1.95, -0.68, 1.12, -0.8, 53];
const K4S = CK.K4S || [-0.3, 1.0, 0.95, -0.82, 0.88, -0.6, 40];
const K4I = CK.K4I || [0.42, 1.5, -1.62, 0.63, 1.42, 0.55, 48];
const K4W = CK.K4W || [-0.1, 1.05, 1.55, -0.78, 0.8, -0.75, 42];
const KQ1 = CK.KQ1 || [0.85, 1.75, -2.2, 1.07, 1.5, 0.6, 50];
const KQ3 = CK.KQ3 || [CX - 0.1, 1.65, 3.4, CX - 0.09, 1.2, -0.7, 50];
const KQ3B = CK.KQ3B || [CX + 0.2, 1.55, 2.2, CX + 0.38, 1.18, -0.6, 45];
const KQ3T = CK.KQ3T || [CX + 0.6, 1.4, -0.72, CX + 0.62, 1.2, -1.65, 44];
const KPD = CK.KPD || [0.04, 1.45, -0.88, 0.4, 1.2, 0.12, 42];
const KT = CK.KT || [0.64, 1.65, -1.95, 0.78, 1.42, 0.6, 52];
const KC = CK.KC || [0.05, 1.55, 3.95, 0.1, 0.74, -0.2, 47];
// (r3) el bostezo y el escondite, girados alrededor de Simón (que gira igual): el mismo encuadre, con la pared del banco de
// fondo; la puerta, Graciela y la fila quedan fuera de cuadro
const GIRO_E = 1.02, SI_E = { ...SI_P, giro: SI_P.giro + GIRO_E };
const girar = ([px, py, pz, mx, my, mz, f]) => { const c = Math.cos(GIRO_E), s = Math.sin(GIRO_E), R = (x, z) => [SI_P.x + (x - SI_P.x) * c + (z - SI_P.z) * s, SI_P.z - (x - SI_P.x) * s + (z - SI_P.z) * c], a = R(px, pz), b = R(mx, mz); return [a[0], py, a[1], b[0], my, b[1], f]; };
const off = (k, d) => k.map((v, i) => v + (d[i] ?? 0));
const PLANOS = [
  ["P1", 0, [[0, ...K0], [T.p1b, ...K0b]]],
  ["P1b", T.p1b, [[T.p1b, ...KI], [T.p1c, ...off(KI, [0.04, 0, 0.05, 0, 0, 0, -1])]]],
  ["P1c", T.p1c, [[T.p1c, ...KW], [T.p1d, ...off(KW, [-0.04, 0, -0.08, 0, 0, 0, -1])]]],
  ["P1d", T.p1d, [[T.p1d, ...off(KI, [0.02, 0, 0.03, 0, 0, 0, -1])], [T.p1e, ...off(KI, [0.06, 0, 0.08, 0, 0, 0, -2])]]],
  ["P1e", T.p1e, [[T.p1e, ...off(KW, [-0.04, 0, -0.08, 0, 0, 0, -1])], [T.p1r, ...off(KW, [-0.05, 0, -0.1, 0, 0, 0, -1])]]],
  ["P1r", T.p1r, [[T.p1r, 0.75, 2.1, 0.0, 1.12, 2.57, -2.4, 19], [T.p1f, 0.77, 2.1, -0.1, 1.12, 2.57, -2.4, 18]]],
  ["P1f", T.p1f, [[T.p1f, ...off(KW, [-0.05, 0, -0.1, 0, 0, 0, -1])], [T.p2, ...off(KW, [-0.06, 0, -0.17, 0, 0, 0, -1])]]],
  ["P2", T.p2, [[T.p2, ...KF], [T.p2i, ...off(KF, [0.06, -0.02, 0.1, 0, 0, 0, -2])]]],
  ["P2i", T.p2i, null],
  ["P2v", T.p2v, [[T.p2v, ...KI], [T.p2w, ...off(KI, [0.05, 0, 0.06, 0, 0, 0, -1])]]],
  ["P2w", T.p2w, [[T.p2w, ...KW], [T.p3, ...off(KW, [-0.03, 0, -0.06, 0, 0, 0, -1])]]],
  ["P3", T.p3, [[T.p3, ...K3], [T.rot, ...off(K3, [-0.06, -0.03, -0.18, 0, 0, 0, -1])], [T.p4, ...off(K3, [-0.08, -0.04, -0.22, 0, 0, 0, -1])]]],
  ["P4", T.p4, [[T.p4, ...K4], [T.p4s, ...off(K4, [-0.02, 0, -0.06, 0, 0, 0, -1])]]],
  ["P4s", T.p4s, [[T.p4s, ...girar(K4S)], [T.p4i, ...girar(off(K4S, [-0.02, 0, -0.08, 0, 0, 0, -1]))]]],
  ["P4i", T.p4i, [[T.p4i, ...K4I], [T.p4w, ...off(K4I, [0.05, 0, 0.08, 0, 0, 0, -1])]]],
  ["P4w", T.p4w, [[T.p4w, ...girar(off(K4W, [0, 0.35, 0.1, 0, 0.75, 0, 0]))], [r2(T.p4w + 0.12), ...girar(off(K4W, [0, 0.3, 0.08, 0, 0.66, 0, 0]))], [r2(T.p4w + 0.6), ...girar(K4W)], [P1, ...girar(off(K4W, [-0.03, -0.01, -0.12, 0, 0, 0, -1]))]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, ...KQ1], [T.q1i, ...off(KQ1, [0.05, 0, 0.12, 0, 0, 0, -1])]]],
  ["Q1i", T.q1i, null],
  ["Q1c", T.q1c, [[T.q1c, ...off(KQ1, [0.05, 0, 0.12, 0, 0, 0, -1])], [T.q2, ...off(KQ1, [0.1, 0, 0.25, 0, 0, 0, -2])]]],
  ["Q2", T.q2, null],
  ["Q3", T.q3, [[T.q3, ...KQ3], [T.q3b, ...off(KQ3, [0, 0, -0.12, 0, 0, 0, -1])]]],
  ["Q3b", T.q3b, [[T.q3b, ...KQ3B], [T.q3t, ...off(KQ3B, [0.03, 0, -0.08, 0, 0, 0, -1])]]],
  ["Q3t", T.q3t, [[T.q3t, ...KQ3T], [T.q4, ...off(KQ3T, [0, 0, -0.07, 0, 0, 0, 0])]]],
  ["Q4", T.q4, null],
  ["Q5", T.q5, [[T.q5, ...K0], [T.q5g, ...K0b]]],
  ["Q5g", T.q5g, [[T.q5g, ...off(KW, [0, 0, 0.05, 0.05, 0, 0, 1])], [T.q5p, ...off(KW, [-0.05, 0, -0.05, 0.05, 0, 0, 0])]]],
  ["Q5p", T.q5p, [[T.q5p, ...KPD], [T.q5n, ...off(KPD, [0.02, 0, 0.05, 0, 0, 0, -1])]]],
  ["Q5n", T.q5n, [[T.q5n, ...K4I], [T.q5w, ...off(K4I, [0.05, 0, 0.08, 0, 0, 0, -1])]]],
  ["Q5w", T.q5w, [[T.q5w, ...girar(K4W)], [T.q5t, ...girar(off(K4W, [-0.03, -0.01, -0.12, 0, 0, 0, -1]))]]],
  ["Q5t", T.q5t, [[T.q5t, ...KT], [T.q5i, ...off(KT, [0.04, 0, 0.06, 0, 0, 0, -1])]]],
  ["Q5i", T.q5i, null],
  ["C", T.c, [[T.c, ...KC], [DUR, ...off(KC, [0, 0, -0.14, 0, 0, 0, 0])]]],
];
