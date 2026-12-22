// ================= GLOBOS Y RÓTULOS =================
const ROJO = "#e7a59d", VERDE = "#5ce611";
const GL = {
  r2: crearGlobo(["Vendemos por [mayor,]", "señora."], 66), c5: crearGlobo(["¿Y [medio] paquete?"], 84), n6: crearGlobo(["Jefe, este quería", "por [mayor.]"], 78),
  c9: crearGlobo(["¿Y [mi] paquete?"], 92), r14: crearGlobo(["Que lo diga", "[otra vez.]"], 96), r16: crearGlobo(["De [nada.]"], 116), c5b: crearGlobo(["¿Y [medio]", "paquete?"], 78),
  c1: crearGlobo(["Querido, ¿me vendés", "[un paquete] de fideos?"], 56), c3m: crearGlobo(["Soy [mayor.]"], 84), c3z: crearGlobo(["Tengo [setenta]", "[y cuatro.]"], 88), n12a: crearGlobo(["Sergio, soy Nico."], 78),
};
{
  const par = (k, L, px, v) => { const [a, g] = globo2(L, px, v); GL[k] = g; GL[k + "a"] = a; };
  par("c3", ["Soy [mayor.]", "Tengo setenta y cuatro."], 56, [1]);
  par("r4", ["Por [fardo.]", "Vienen veinte."], 88, [1]);
  par("r7", ["¡Por fin!", "¿Qué le [dijiste?]"], 84, [1]);
  par("n8", ["Nada.", "Estábamos con", "la [señora.]"], 86, [1, 2]);
  par("c10", ["Ah, no.", "Yo quería [moñitas.]"], 80, [1]);
  GL.n12 = crearGlobo(["Fideos, arroz", "y aceite."], 82);
  GL.s13a = crearGlobo(["~Sergio, por altavoz", "Eso."], 84); GL.s13 = crearGlobo(["~Sergio, por altavoz", "Eso. Por [mayor.]"], 84);
  par("h15", ["Rubén,", "¿me la [mandaste vos?]"], 74, [1]);
}
const ROTU = {
  otro: crearRotulo([["4 cantinas", null, 76], ["$ 96.000 por mes", null, 72], ["le compró a otro", ROJO, 80]], 64),
  cero: crearRotulo([["Vendido hoy: $ 0", ROJO, 92]], 80),
  momento: crearRotulo([["Contestado en el momento", VERDE, 62]], 60),
  sergio: crearRotulo([["Sergio · 4 cantinas", null, 70], ["primer pedido $ 96.000 ✓", VERDE, 66]], 60),
  repone: crearRotulo([["Súper Héctor pide", null, 74], ["más moñitas ✓", VERDE, 78]], 60),
};
// ================= LOS LUGARES =================
const CHE = { x: PX, z: DOCK.z + 0.62 };             // Chela afuera, contra la chapa (mira a +z)
const CH4 = { x: PX + 0.05, z: DOCK.z + 0.5 };       // P4: Chela en el umbral, mirando adentro (−z)
const CB = { x: PX + 0.42, z: DOCK.z - 1.0 }, RB = { x: PX - 0.5, z: DOCK.z - 1.2 };   // P4b: ella y Rubén (cámara desde −z: +x queda a la izquierda)
const RC = { x: PX - 0.1, z: DOCK.z - 1.7 };         // C: Rubén a cámara, el portón abierto y el pallet de Sergio atrás
const CV = { x: CX - 0.42, z: FZ + 1.5 }, HV = { x: CX + 0.56, z: FZ + 0.95 };   // Q4: la vereda
const NQ = { x: 0.9, z: -1.5 };                     // Q2: Nico de pie con el altavoz
// ================= LOS ENCUADRES [px, py, pz, mx, my, mz, fov] =================
const CAM_A = [CHE.x, 1.3, CHE.z + 2.6, CHE.x - 0.125, 1.17, CHE.z, 25];   // (r1) Chela a la derecha: el chip entra a su izquierda
const CAM_B = [0.34, 1.52, 1.6, 0.34, 1.3, -1.6, 36];
const PLANOS = [
  ["P1", 0, null],
  ["P2", T.p2, [[T.p2, 0.27, 1.5, 2.15, 0.29, 1.36, -1.5, 52], [T.p2c, 0.27, 1.5, 2.03, 0.29, 1.36, -1.5, 52]]],
  ["P2c", T.p2c, [[T.p2c, CHE.x + 0.15, 1.3, CHE.z + 2.35, CHE.x + 0.08, 1.3, CHE.z, 42], [T.p2i, CHE.x + 0.13, 1.3, CHE.z + 2.2, CHE.x + 0.08, 1.3, CHE.z, 42]]],
  ["P2i", T.p2i, null],
  ["P3", T.p3, [[T.p3, 1.35, 1.5, 0.8, 0.93, 1.56, -1.55, 46], [T.p3r, 1.3, 1.5, 0.68, 0.93, 1.56, -1.55, 46]]],
  ["P3r", T.p3r, [[T.p3r, -0.15, 1.45, 0.45, 0.12, 1.36, -1.72, 42], [T.p3d, -0.12, 1.45, 0.25, 0.12, 1.36, -1.72, 42]]],
  ["P3d", T.p3d, [[T.p3d, 0.46, 1.5, 1.75, 0.51, 1.36, -1.6, 47], [T.p3n, 0.46, 1.5, 1.7, 0.51, 1.36, -1.6, 47]]],
  ["P3n", T.p3n, [[T.p3n, 0.6, 1.52, 0.65, 0.92, 1.53, -1.55, 46], [T.p3i, 0.62, 1.52, 0.48, 0.92, 1.53, -1.55, 46]]],
  ["P3i", T.p3i, null],
  ["P4", T.p4, [[T.p4, PX + 0.12, 1.3, DOCK.z - 4.0, PX + 0.43, 1.08, DOCK.z, 54], [T.p4x, PX + 0.12, 1.3, DOCK.z - 3.85, PX + 0.43, 1.08, DOCK.z, 54]]],
  ["P4x", T.p4x, [[T.p4x, PX - 0.1, 1.33, DOCK.z - 2.9, PX + 0.04, 1.15, DOCK.z, 45], [T.p4b, PX - 0.1, 1.33, DOCK.z - 2.5, PX + 0.04, 1.18, DOCK.z, 45]]],
  ["P4b", T.p4b, [[T.p4b, PX - 0.02, 1.45, DOCK.z - 5.0, PX - 0.02, 1.14, DOCK.z - 1.1, 50], [T.p4i, PX - 0.02, 1.45, DOCK.z - 4.8, PX - 0.02, 1.14, DOCK.z - 1.1, 50]]],
  ["P4i", T.p4i, null],
  ["P4c", T.p4c, [[T.p4c, CB.x - 0.2, 1.36, CB.z - 2.4, CB.x + 0.02, 1.26, CB.z, 44], [T.p4r, CB.x - 0.18, 1.36, CB.z - 2.25, CB.x + 0.02, 1.26, CB.z, 44]]],
  ["P4r", T.p4r, [[T.p4r, RB.x + 0.05, 1.42, RB.z - 2.1, RB.x, 1.27, RB.z, 44], [P1, RB.x + 0.05, 1.42, RB.z - 1.95, RB.x, 1.27, RB.z, 44]]],
  // ---- parte 2 ----
  ["Q1", P2, null],
  ["Q1i", T.q1i, null],
  ["Q1c", T.q1c, [[T.q1c, CHE.x - 0.18, 1.32, CHE.z + 2.35, CHE.x + 0.08, 1.33, CHE.z, 42], [T.q1j, CHE.x - 0.15, 1.32, CHE.z + 2.15, CHE.x + 0.08, 1.33, CHE.z, 42]]],
  ["Q1j", T.q1j, null],
  ["Q2i", T.q2, null],
  ["Q2f", T.q2f, null],
  ["Q2d", T.q2d, [[T.q2d, 0.46, 1.5, 1.75, 0.51, 1.38, -1.6, 47], [T.q2s, 0.46, 1.5, 1.58, 0.51, 1.38, -1.6, 47]]],
  ["Q2s", T.q2s, [[T.q2s, 0.62, 1.45, 0.62, 0.42, 1.3, -1.7, 48], [T.q2r, 0.6, 1.45, 0.5, 0.41, 1.3, -1.7, 48]]],
  ["Q2r", T.q2r, [[T.q2r, 0.32, 1.42, 0.8, 0.12, 1.34, -1.72, 42], [T.r14 + 0.4, 0.28, 1.42, 0.4, 0.12, 1.36, -1.72, 42], [T.q3, 0.27, 1.42, 0.32, 0.12, 1.36, -1.72, 42]]],
  ["Q3", T.q3, null],
  ["Q4i", T.q4, null],
  ["Q4", T.q4a, [[T.q4a, CX - 0.05, 1.5, FZ + 5.6, CX + 0.02, 1.66, FZ + 0.6, 48], [T.q4h, CX - 0.03, 1.5, FZ + 5.4, CX + 0.02, 1.66, FZ + 0.6, 48]]],
  ["Q4h", T.q4h, [[T.q4h, HV.x - 0.25, 1.62, HV.z + 2.6, HV.x + 0.06, 1.7, HV.z, 46], [T.q4r, HV.x - 0.23, 1.62, HV.z + 2.45, HV.x + 0.06, 1.7, HV.z, 46]]],
  ["Q4r", T.q4r, [[T.q4r, -0.12, 1.42, 0.55, 0.06, 1.33, -1.72, 42], [T.q4s, -0.1, 1.42, 0.35, 0.06, 1.33, -1.72, 42]]],
  ["Q4s", T.q4s, [[T.q4s, CX - 0.04, 1.5, FZ + 5.7, CX - 0.02, 1.62, FZ + 0.6, 50], [T.c, CX - 0.06, 1.5, FZ + 5.6, CX - 0.04, 1.62, FZ + 0.6, 50]]],
  ["C", T.c, [[T.c, RC.x + 0.24, 1.42, RC.z - 2.75, RC.x + 0.31, 1.1, RC.z, 47], [DUR, RC.x + 0.22, 1.42, RC.z - 2.66, RC.x + 0.29, 1.11, RC.z, 46]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
const LUGAR = { P1: "ofi", Q1: "ofi", P2: "ofi", P2c: "chapa", P2i: "ofi", P3: "ofi", P3r: "ofi", P3d: "ofi", P3n: "ofi", P3i: "ofi", P4: "dep", P4b: "dep", P4i: "dep", P4c: "dep", P4r: "dep", Q1i: "chapa", Q1c: "chapa", Q1j: "chapa", P4x: "dep", Q2s: "ofi", Q2i: "ofi", Q2f: "ofi", Q2d: "ofi", Q2r: "ofi", Q3: "ofi", Q4: "cal", Q4i: "cal", Q4h: "cal", Q4r: "ofi", Q4s: "cal", C: "dep" };
const PARTIDA = new Set(["P1", "Q1"]);
// ================= LAS POSES =================
// Rubén sentado detrás del escritorio (la oficina)
function poseRuben(t, pa) {
  const pr = { x: RUB.x, y: -0.08, z: RUB.z + 0.04, giro: 0.12, sentado: 1, inclina: 0.05, cabeza: { giro: 0.05, asiente: 0.04, ladea: 0.02 }, ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.97, feliz: 0 }, cejas: { alto: 0.15, ang: 0.05 }, boca: { sonrisa: 0.12, abierta: 0, ancho: 0.95 }, manoI: [0.24, 0.3, 0.36], codoI: [1, -0.6, -0.2], manoD: [-0.25, 0.32, 0.34], codoD: [-1, -0.6, -0.25], dedoI: 0, dedoD: 0, t };
  if (pa === "P1") {
    pr.ojos.y = t < T.r2 - 0.1 ? -0.55 : 0; pr.cabeza.asiente = t < T.r2 - 0.1 ? 0.14 : 0.04;
    if (t >= T.r2 - 0.1) cara(pr, { ojos: { x: 0, y: -0.1, abiertos: 0.92, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0.35 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.95 } });
    if (t >= T.c3 + 0.1) { cara(pr, { ...CARA.incredula, ojos: { x: 0, y: -0.2, abiertos: 0.85 }, cejas: { alto: 0.45, ang: 0.15, asim: 0.7 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.85 } }); if (t >= T.c3 + CORTE.c3 + 0.5) { pr.ojos = { x: 0, y: 0, abiertos: 0.9 }; pr.cabeza = { giro: 0.02, asiente: 0.02, ladea: 0.06 }; } }
  } else if (pa === "P2" || pa === "P2i") {
    cara(pr, { ojos: { x: 0, y: -0.1, abiertos: 0.92, feliz: 0.05 }, cejas: { alto: 0.3, ang: 0.3 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } }); pr.giro = 0; pr.cabeza = { giro: -0.12, asiente: 0.05, ladea: 0.04 };
    if (pa === "P2i") { cara(pr, SONRIE(0.55)); pr.cabeza = { giro: 0.55, asiente: 0.0, ladea: 0.05 }; pr.ojos = { x: 0.6, y: 0.25, abiertos: 0.95, feliz: 0.25 }; pr.manoI = [0.2, 0.42, 0.36]; pr.manoD = [-0.16, 0.42 + 0.02 * Math.sin(t * 9), 0.38]; }   // mira a Nico: nadie mira el celular
  } else if (pa === "P3i" || pa === "P3" || pa === "P3n") { cara(pr, CANSADO); pr.cabeza = { giro: 0.5, asiente: 0.1, ladea: 0.06 }; }
  else if (pa === "P3r") { cara(pr, { ...CARA.feliz, ojos: { x: 0.25, y: 0.15, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.9, ang: 0.15 }, boca: { sonrisa: 0.75, abierta: 0, ancho: 1.1 } }); pr.cabeza = { giro: 0.12, asiente: -0.06, ladea: 0.04 }; pr.inclina = 0.0; }
  else if (pa === "P3d") { cara(pr, { ...CARA.esperanza, ojos: { x: 0.5, y: 0.2, abiertos: 1, feliz: 0.25 }, cejas: { alto: 0.75, ang: 0.35 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1 } }); pr.cabeza = { giro: 0.45, asiente: -0.05, ladea: 0.03 }; }
  else if (pa === "Q1") { cara(pr, SONRIE(0.55)); pr.ojos = { x: 0.1, y: -0.75, abiertos: 0.9, feliz: 0.2 }; pr.cabeza = { giro: 0.08, asiente: 0.18, ladea: 0.03 }; if (t > P2 + 1.2) { pr.ojos = { x: 0.75, y: -0.4, abiertos: 0.92, feliz: 0.25 }; pr.cabeza = { giro: 0.3, asiente: 0.1, ladea: 0.04 }; } }
  else if (pa === "Q2i" || pa === "Q2f" || pa === "Q3") { cara(pr, SONRIE(0.5)); pr.cabeza = { giro: 0.3, asiente: 0.04, ladea: 0.03 }; }
  else if (pa === "Q2d" || pa === "Q2s") { cara(pr, SONRIE(0.45)); pr.cabeza = { giro: 0.4, asiente: 0.0, ladea: 0.03 }; pr.ojos = { x: 0.4, y: 0.1, abiertos: 0.97, feliz: 0.15 }; if (t >= T.s13 + CORTE.s13 - 0.05) { cara(pr, { ...CARA.sorpresa, ojos: { x: 0.35, y: 0.1, abiertos: 1 }, cejas: { alto: 0.95, ang: 0.2 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 0.9 } }); } }
  else if (pa === "Q2r") { const u = eio(sg(t, T.q2r + 0.08, T.q2r + 0.4)); cara(pr, { ojos: { x: 0.1 * (1 - u), y: 0, abiertos: u > 0.6 ? 0.05 : 1, feliz: 0.3 }, cejas: { alto: 0.6 + 0.35 * u, ang: 0.25 }, boca: { sonrisa: 0.35 + 0.5 * u, abierta: 0, ancho: 1.05 } }); pr.cabeza = { giro: 0.12, asiente: -0.16 * u, ladea: 0.05 * u }; }
  else if (pa === "Q4r") { cara(pr, { ojos: { x: -0.1, y: 0, abiertos: 0.88, feliz: 0.2 }, cejas: { alto: 0.35, ang: 0, asim: 0.8 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1 } }); pr.giro = -0.02; pr.cabeza = { giro: -0.06, asiente: 0.03, ladea: 0.05 }; }
  bocaVoz(pr, t, T.r2, ENV.r2, 0.65); bocaVoz(pr, t, T.r4, ENV.r4, 0.65); bocaVoz(pr, t, T.r7, ENV.r7, 0.7); bocaVoz(pr, t, T.r16, ENV.r16, 0.55);
  { const o = pr.ojos.abiertos; bocaVoz(pr, t, T.r14, ENV.r14, 0.55); if (pa === "Q2r") { pr.ojos.abiertos = o; } }
  return pr;
}
function poseNico(t, pa) {
  const pr = pose(NIC.x, 0, NIC.z, -0.12, t); cara(pr, { ...CARA.neutra, ojos: { x: 0, y: -0.1, abiertos: 0.97 }, cejas: { alto: 0.3, ang: 0.15 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 1 } }); pr.cabeza = { giro: -0.3, asiente: 0.12, ladea: -0.03 };
  if (pa === "P1" && t >= T.c3 + CORTE.c3) { cara(pr, { ojos: { x: -0.4, y: -0.1, abiertos: 0.9, feliz: 0.6 }, cejas: { alto: 0.6, ang: 0.1 }, boca: { sonrisa: 0.75, abierta: 0, ancho: 0.95 } }); }
  if (pa === "P2" || pa === "P2i") { cara(pr, { ojos: { x: -0.3, y: 0, abiertos: 0.88, feliz: 0.75 }, cejas: { alto: 0.55, ang: 0.1 }, boca: { sonrisa: 0.95, abierta: 0.12, ancho: 1.1 } }); pr.cabeza = { giro: -0.2, asiente: 0.14 + 0.03 * Math.sin(t * 16), ladea: -0.08 }; }   // se le escapa la risa (del lado de ellos)
  if (pa === "P3") { cara(pr, { ojos: { x: 0, y: t < T.n6 + 0.9 ? -0.75 : -0.1, abiertos: 0.95 }, cejas: { alto: 0.7, ang: 0.45 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.9 } }); pr.giro = 0.12; pr.cabeza = { giro: t < T.n6 + 0.9 ? 0.05 : -0.25, asiente: t < T.n6 + 0.9 ? 0.22 : 0.04, ladea: 0.02 }; }
  if (pa === "P3d") { const baja = t > T.p3d + 0.2; cara(pr, { ojos: { x: baja ? 0 : -0.6, y: baja ? -0.8 : 0, abiertos: 0.97 }, cejas: { alto: 0.75, ang: 0.6 }, boca: { sonrisa: -0.25, abierta: 0, ancho: 0.8 } }); pr.cabeza = { giro: baja ? -0.05 : -0.4, asiente: baja ? 0.26 : 0.04, ladea: 0.02 }; }
  if (pa === "P3n") { cara(pr, { ojos: { x: -0.35, y: 0, abiertos: 0.97 }, cejas: { alto: 0.65, ang: 0.75 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.85 } }); pr.cabeza = { giro: -0.35, asiente: 0.08, ladea: 0.06 }; }
  if (pa === "P3i") { cara(pr, { ojos: { x: 0, y: -0.7, abiertos: 0.9 }, cejas: { alto: 0.6, ang: 0.7 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.85 } }); }
  if (pa === "Q2d" || pa === "Q2f" || pa === "Q2s") { pr.x = NQ.x; pr.z = NQ.z; cara(pr, SONRIE(0.6)); pr.cabeza = { giro: -0.1, asiente: 0.06, ladea: 0.03 }; pr.ojos = { x: -0.1, y: -0.3, abiertos: 0.97, feliz: 0.15 }; if (t >= T.s13) { pr.cabeza.giro = -0.35; pr.ojos = { x: -0.5, y: -0.1, abiertos: 0.97, feliz: 0.3 }; } }
  bocaVoz(pr, t, T.n6, ENV.n6, 0.7); bocaVoz(pr, t, T.n8, ENV.n8, 0.65); bocaVoz(pr, t, T.n12, ENV.n12, 0.7);
  return pr;
}
const ALEGRE = { ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.22 }, cejas: { alto: 0.4, ang: 0.15 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } };
function poseChela(t, pa) {
  let pr;
  if (["P1", "Q1", "P2c", "Q1c", "Q1s"].includes(pa)) {
    pr = pose(CHE.x, 0, CHE.z, 0.06, t); cara(pr, ALEGRE); pr.cabeza = { giro: 0.02, asiente: 0.0, ladea: 0.05 }; pr.ojos.x = 0.1;
    if (pa === "P1" && t > T.r2 && t < T.c3) { pr.ojos = { x: 0.7, y: -0.2, abiertos: 1, feliz: 0.1 }; pr.cabeza = { giro: 0.22, asiente: 0.05, ladea: 0.1 }; pr.cejas = { alto: 0.6, ang: 0.2 }; }   // escucha con atención
    if (((pa === "P1" && t >= T.c3)) || pa === "Q1c") { pr.cabeza = { giro: -0.02, asiente: -0.08, ladea: 0.03 }; pr.cejas = { alto: 0.7, ang: 0 }; pr.boca.sonrisa = 0.75; }   // orgullosa
    if (pa === "P2c" && t < T.c5 - 0.05) { pr.ojos = { x: -0.5, y: 0.8, abiertos: 1, feliz: 0 }; pr.cejas = { alto: 0.7, ang: 0.1, asim: 0.4 }; pr.boca = { sonrisa: 0.1, abierta: 0, ancho: 0.75 }; pr.cabeza = { giro: -0.12, asiente: -0.08, ladea: 0.12 }; }   // lo piensa
    if (pa === "Q1s") { const u = sg(t, T.q1s + 0.06, T.q2); pr.x = CHE.x - 1.15 * u * u - 0.1 * u; pr.giro = lerp(0.06, -1.1, eio(cl(u * 3))); pr.paso = u > 0.02 ? 0.7 : 0; pr.pasoVel = 14; cara(pr, { ...ALEGRE, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.1 } }); }
  } else if (pa === "P4" || pa === "P4x") { pr = pose(CH4.x, 0, CH4.z, Math.PI + 0.02, t); cara(pr, { ...ALEGRE, boca: { sonrisa: 0.8, abierta: 0, ancho: 1.1 } }); pr.cabeza = { giro: 0.02, asiente: 0, ladea: 0.07 }; }
  else if (["P4b", "P4i", "P4c", "P4r"].includes(pa)) {
    pr = pose(CB.x, 0, CB.z, Math.PI + 0.35, t); cara(pr, ALEGRE); pr.cabeza = { giro: 0.25, asiente: 0.05, ladea: 0.04 }; pr.ojos = { x: 0.4, y: -0.3, abiertos: 1, feliz: 0.2 };
    if (pa === "P4c") { pr.giro = Math.PI + 0.12; const mira = t < T.c10 + 0.35; pr.cabeza = { giro: mira ? 0.05 : 0.18 + 0.1 * Math.sin((t - T.c10) * 11) * (t < T.c10 + CORTE.c10 ? 1 : 0), asiente: mira ? 0.2 : 0, ladea: 0.05 }; pr.ojos = { x: mira ? 0 : 0.3, y: mira ? -0.75 : 0.05, abiertos: 1, feliz: 0.1 }; pr.cejas = { alto: 0.55, ang: 0.3 }; pr.boca.sonrisa = 0.35; }
  } else {
    pr = pose(CV.x, VER, CV.z, 0.42, t); cara(pr, { ...ALEGRE, boca: { sonrisa: 0.75, abierta: 0, ancho: 1.1 } }); pr.cabeza = { giro: 0.18, asiente: -0.05, ladea: 0.05 }; pr.ojos = { x: 0.35, y: 0.1, abiertos: 1, feliz: 0.2 };
    if (pa === "Q4s") { const u = sg(t, T.q4s + 0.2, T.c); pr.x = CV.x - 0.15 + 0.13 * u; pr.z = CV.z + 0.65 * u; pr.giro = lerp(0.0, -0.45, eio(cl(u * 3))); pr.paso = u > 0.01 ? 0.5 : 0; pr.pasoVel = 13; pr.cabeza = { giro: lerp(0.2, 0.45, u), asiente: -0.02, ladea: 0.06 }; pr.boca = { sonrisa: 1, abierta: 0.15, ancho: 1.15 }; }
  }
  for (const [k, e] of [["c1", "c1"], ["c3", "c3"], ["c5", "c5"], ["c9", "c9"], ["c10", "c10"], ["c1b", "c1"], ["c3b", "c3"], ["c5b", "c5"]]) bocaVoz(pr, t, T[k], ENV[e], 0.7);
  if (t < 0.12) { pr.boca.abierta = Math.max(pr.boca.abierta, 0.4); pr.boca.sonrisa = 0.3; }   // el cuadro 0 ya la encuentra hablando
  return pr;
}
function poseHector(t, pa) {
  const pr = pose(HV.x, VER, HV.z, -0.2, t); cara(pr, SONRIE(0.55)); pr.cabeza = { giro: -0.2, asiente: 0.06, ladea: 0.04 }; pr.ojos = { x: -0.4, y: -0.2, abiertos: 0.97, feliz: 0.1 };
  if (pa === "Q4" && t > T.c5b + 0.55) { cara(pr, { ...CARA.sorpresa, ojos: { x: -0.4, y: -0.2, abiertos: 1 }, cejas: { alto: 0.9, ang: 0.1 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.8 } }); }
  if (pa === "Q4h") { pr.giro = -0.05; pr.cabeza = { giro: 0.05, asiente: 0.06, ladea: 0.08 }; pr.ojos = { x: 0.1, y: 0, abiertos: 0.93, feliz: 0.35 }; pr.cejas = { alto: 0.5, ang: 0.1, asim: 0.6 }; }
  if (pa === "Q4s") { cara(pr, CARA.feliz); pr.boca = { sonrisa: 0.9, abierta: 0.22, ancho: 1.15 }; pr.cabeza = { giro: -0.35, asiente: 0.02 + 0.04 * Math.sin(t * 15), ladea: 0.05 }; }
  bocaVoz(pr, t, T.h15, ENV.h15, 0.6); return pr;
}
