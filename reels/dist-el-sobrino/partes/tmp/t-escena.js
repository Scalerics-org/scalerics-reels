// ================= GLOBOS Y RÓTULOS =================
const ROJO = "#e7a59d", VERDE = "#5ce611";
const GL = {
  r2: crearGlobo(["¿Eso es un", "[error?]"], 68), n3: crearGlobo(["El [siete.]"], 84),
  r7: crearGlobo(["¿Qué [hace?]"], 84), f6: crearGlobo(["¿Tocaron", "la celda", "[amarilla?]"], 54), f8: crearGlobo(["No me [acuerdo.]"], 88), f9: crearGlobo(["Pero no la [toquen.]"], 80), r11: crearGlobo(["[Avanzamos.]"], 104),
  r14: crearGlobo(["¿Se puede", "[tocar?]"], 68), n15: crearGlobo(["[Todo.]"], 88), r16: crearGlobo(["No [explotó.]"], 100), n17: crearGlobo(["¿Y esto", "[qué hace?]"], 92), r18: crearGlobo(["Lo dice [ahí.]"], 84),
  n19: crearGlobo(["¿Y a quién", "[llamamos?]"], 88), f23: crearGlobo(["¿Quién [habla?]"], 96),
};
{
  const par = (k, L, px, v) => { const [a, g] = globo2(L, px, v); GL[k] = g; GL[k + "a"] = a; };
  par("n1", ["Jefe, la planilla dice:", "[llamar a Rafa.]"], 50, [1]);
  par("f4", ["¡Tío!", "¡Te [acordaste!]"], 48, [1]);
  par("r5", ["Sí.", "[Error siete.]"], 76, [1]);
  GL.r20a = crearGlobo(["Uh…"], 104); GL.r20 = crearGlobo(["Uh… [Rafa.]"], 104);   // (r2) un renglón: entra arriba de la cabeza y conserva la cola
  par("n10", ["La reinicié.", "[Error ocho.]"], 64, [1]);
  par("n13", ["Jefe, ¿facturo", "lo de [Héctor?]"], 62, []);
  par("f21", ["Tío.", "¿Qué", "[error] es?"], 54, [1, 2]);
  par("r22", ["Ninguno.", "[Feliz cumpleaños.]"], 70, [1]);
}
const ROTU = {
  rafa: crearRotulo([["Rafa armó", null, 52], ["la planilla", null, 52], ["en 2018", VERDE, 66]], 50),
  frenados: crearRotulo([["26 pedidos frenados", null, 66], ["$ 780.000", ROJO, 124]], 60),
  otro: crearRotulo([["3 le compraron a otro", null, 66], ["$ 90.000", ROJO, 124]], 60),
  todos: crearRotulo([["Todos adentro, a la vez", VERDE, 76]], 70),
  regla: crearRotulo([["Cada regla, explicada", VERDE, 80]], 70),
};
// ================= LOS ENCUADRES [px, py, pz, mx, my, mz, fov] =================
const CAM_R = [RX + 0.03, 1.55, 1.45, RX + 0.03, 1.29, -1.5, 28.5];      // Rafa en la mitad de arriba
const CAM_B = [0.3, 1.52, 1.35, 0.42, 1.335, -1.6, 36];                 // Rubén y Nico en la de abajo
const D2 = () => [0.42, 1.5, 1.73, 0.425, 1.36, -1.6, 55];   // (r2) fijo: los dos enteros y el calendario completo       // el plano a dos
const PLANOS = [
  ["P1", 0, null],
  ["P2", T.p2, null],
  ["P2i", T.p2i, null],
  ["P2c", T.p2c, null],
  ["P2r", T.p2r, [[T.p2r, RX + 0.02, 1.5, 1.2, RX + 0.02, 1.44, -1.4, 48], [T.f9 - 0.24, RX + 0.02, 1.5, 1.14, RX + 0.02, 1.44, -1.4, 48], [T.f9 + 0.04, RX + 0.13, 1.46, 0.5, RX + 0.17, 1.44, -1.5, 42], [T.p3, RX + 0.13, 1.46, 0.42, RX + 0.17, 1.44, -1.5, 42]]],
  ["P3", T.p3, [[T.p3, 0.8, 1.55, -3.75, 0.9, 1.62, -8.6, 51], [T.p3s, 1.15, 1.5, -4.0, 1.08, 1.62, -8.6, 51]]],
  ["P3s", T.p3s, null],
  ["P3r", T.p3r, [[T.p3r, -0.05, 1.46, 0.35, 0.08, 1.36, -1.7, 42], [P1, -0.02, 1.45, 0.12, 0.08, 1.37, -1.7, 42]]],
  // ---- parte 2 ----
  ["Q1", P2, null],
  ["Q1i", T.q1i, null],
  ["Q1r", T.q1r, [[T.q1r, -0.1, 1.46, 0.35, 0.08, 1.35, -1.75, 42], [T.q2, -0.08, 1.46, 0.15, 0.08, 1.35, -1.75, 42]]],
  ["Q2", T.q2, null],
  ["Q3", T.q3, [[T.q3, ...D2(1.95)], [T.q3i, ...D2(1.85)]]],
  ["Q3i", T.q3i, null],
  ["Q3b", T.q3b, [[T.q3b, ...D2(1.92)], [T.q3c, ...D2(1.82)]]],
  ["Q3c", T.q3c, [[T.q3c, CALE.x + 0.08, CALE.y - 0.02, PARED + 1.32, CALE.x, CALE.y, PARED, 42], [T.q3r, CALE.x + 0.05, CALE.y - 0.01, PARED + 1.2, CALE.x, CALE.y, PARED, 42]]],
  ["Q3r", T.q3r, [[T.q3r, 0.14, 1.46, 0.28, 0.02, 1.36, -1.7, 42], [T.q4, 0.13, 1.46, 0.1, 0.02, 1.37, -1.7, 42]]],
  ["Q4", T.q4, null],
  ["Q4p", T.q4p, [[T.q4p, RX + 0.02, 1.5, 1.16, RX + 0.02, 1.44, -1.4, 48], [T.q4c, RX + 0.02, 1.5, 1.09, RX + 0.02, 1.44, -1.4, 48]]],
  ["Q4c", T.q4c, [[T.q4c, ...D2(1.9)], [T.c, ...D2(1.82)]]],
  ["C", T.c, [[T.c, 0.02, 1.52, 0.75, -0.07, 0.98, -1.7, 48], [DUR, 0.02, 1.52, 0.72, -0.07, 0.99, -1.7, 47]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
const LUGAR = { P2r: "casa", Q4p: "casa", P3: "dep" };     // el resto, la oficina
const PARTIDA = new Set(["P1", "P2", "P2c", "P3s", "Q1", "Q4"]), CON_RAFA = new Set(["P2", "P2c", "Q4"]);
// ================= LAS POSES =================
const sua = (t, t0, d = 0.16) => eio(sg(t, t0, t0 + d));
// mezcla dos poses de cabeza y ojos en el tiempo (giros con aceleración, nunca secos)
const mix = (a, b, u) => { const o = { ...a }; for (const k in b) o[k] = typeof b[k] === "number" ? lerp(a[k] ?? 0, b[k], u) : b[k]; return o; };
function estados(pr, t, L) {   // L: [[t0, { cabeza, ojos, cejas, boca, inclina }, dur], ...] en orden
  for (const [t0, e, d = 0.2] of L) { if (t < t0) break; const u = eio(sg(t, t0, t0 + d)); for (const k in e) pr[k] = typeof e[k] === "number" ? lerp(pr[k] ?? 0, e[k], u) : mix(pr[k] || {}, e[k], u); }
  return pr;
}
const PANT_R = { cabeza: { giro: -0.34, asiente: 0.03, ladea: 0.02 }, ojos: { x: -0.35, y: 0, abiertos: 0.95, feliz: 0, tension: 0, guiño: 0 } };   // Rubén mira el monitor (a la izquierda del cuadro)
const A_NICO = { cabeza: { giro: 0.36, asiente: -0.03, ladea: 0.03 }, ojos: { x: 0.5, y: 0.25, abiertos: 0.95, feliz: 0, tension: 0, guiño: 0 } };
const AL_CEL = { cabeza: { giro: 0.05, asiente: 0.13, ladea: 0.02 }, ojos: { x: 0.1, y: -0.45, abiertos: 0.95, feliz: 0, tension: 0, guiño: 0 } };
const DUDA = { cejas: { alto: 0.35, ang: 0.1, asim: 0.7 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.9 } }, SERIO = { cejas: { alto: 0.1, ang: 0.05, asim: 0 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.95 } };
const CULPA = { cejas: { alto: 0.55, ang: 0.75, asim: 0 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.85 } }, CONTENTO = { cejas: { alto: 0.35, ang: 0.1, asim: 0 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.02 } };
let RETIRO = 0;   // cuánto alejó la silla
function poseRuben(t, pa) {
  const pr = { x: RUB.x, y: -0.08, z: RUB.z + 0.04, giro: -0.02, sentado: 1, inclina: 0.05, ...structuredClone(PANT_R), ...structuredClone(SERIO), manoI: [0.24, 0.345, 0.44], codoI: [1, -0.5, -0.2], manoD: [-0.2, 0.4, 0.36], codoD: [-1, -0.6, -0.1], dedoI: 0, dedoD: 0, t };
  RETIRO = 0;
  if (pa === "P1") estados(pr, t, [[T.r2 - 0.12, DUDA], [T.n3 + 0.12, A_NICO, 0.24], [T.n3 + 0.5, { ojos: { x: 0.3, y: 0, abiertos: 0.7, feliz: 0 }, cejas: { alto: 0.1, ang: 0, asim: 0.9 } }]]);
  else if (pa === "P2" || pa === "P2c") { Object.assign(pr, structuredClone(AL_CEL)); estados(pr, t, [[T.f4 + 0.3, { cejas: { alto: 0.55, ang: 0.1 } }], [fin("f4") + 0.05, { ...A_NICO, ...CULPA }, 0.2], [T.r5 - 0.08, { ...AL_CEL, ...CULPA }, 0.2], [T.r5 + CORTE.r5, { ...SERIO }, 0.2], [T.f6 + 0.35, DUDA], [T.r7 - 0.06, { cejas: { alto: 0.6, ang: 0.1, asim: 0.5 }, cabeza: { giro: 0.05, asiente: 0.02, ladea: 0.09 } }]]); }
  else if (pa === "P3s") { cara(pr, CANSADO); Object.assign(pr, structuredClone(PANT_R)); pr.ojos.abiertos = 0.8; estados(pr, t, [[T.vuelve + 0.12, { cejas: { alto: 0.75, ang: 0.1 }, ojos: { abiertos: 1 }, boca: { sonrisa: -0.1 } }, 0.12]]); }
  else if (pa === "P3r") { Object.assign(pr, { cabeza: { giro: -0.3, asiente: 0.03, ladea: 0.02 }, ojos: { x: -0.4, y: 0, abiertos: 0.72, feliz: 0, tension: 0.2, guiño: 0 }, cejas: { alto: 0.15, ang: 0.1, asim: 0.3 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.95 } }); const as = Math.sin(cl((t - T.p3r - 0.86) / 0.28) * Math.PI * 1) * 0.11 + Math.sin(cl((t - fin("r11") - 0.02) / 0.3) * Math.PI) * 0.08; estados(pr, t, [[T.p3r + 0.78, { cabeza: { giro: -0.12, asiente: 0.03, ladea: 0.03 }, ojos: { x: -0.1, y: 0, abiertos: 0.8 }, boca: { sonrisa: 0.12 } }, 0.24]]); pr.cabeza.asiente += as; pr._mate = eio(sg(t, T.p3r - 0.1, T.p3r + 0.2)) * (1 - eio(sg(t, T.p3r + 0.76, T.p3r + 0.98))); if (pr._mate > 0.8) pr.boca = { sonrisa: 0, abierta: 0.0, ancho: 0.6 }; }
  else if (pa === "Q1") { RETIRO = eio(sg(t, T.r14 - 0.1, T.r14 + 0.35)); estados(pr, t, [[T.r14 - 0.12, { cejas: { alto: 0.7, ang: 0.45, asim: 0 }, ojos: { x: -0.4, y: 0, abiertos: 1 }, boca: { sonrisa: -0.3, ancho: 0.8 }, inclina: -0.06 }, 0.3], [T.n15 + 0.05, { cabeza: { giro: 0.3, asiente: 0, ladea: 0.04 }, ojos: { x: 0.45, y: 0.2 } }, 0.2]]); }
  else if (pa === "Q1r") { RETIRO = 1; const u = eio(sg(t, T.q1r + 0.52, T.q1r + 0.68)); Object.assign(pr, { inclina: lerp(-0.08, 0.0, u), cabeza: { giro: lerp(0.42, -0.16, u), asiente: lerp(0.06, 0.02, u), ladea: lerp(0.14, 0.04, u) }, ojos: { x: lerp(-0.8, -0.35, u), y: 0, abiertos: lerp(0.62, 1, u), feliz: 0, tension: 0, guiño: 1 - u }, cejas: { alto: lerp(0.0, 0.75, u), ang: 0.2, asim: 0 }, boca: { sonrisa: lerp(-0.45, 0.2, u), abierta: 0, ancho: 0.9 } }); estados(pr, t, [[fin("r16") - 0.1, { boca: { sonrisa: 0.5, ancho: 1 } }]]); }
  else if (pa === "Q3") { Object.assign(pr, structuredClone(CONTENTO)); estados(pr, t, [[T.n17 + 0.5, A_NICO, 0.26], [T.n17 + 0.85, { cejas: { alto: 0.45, asim: 0.4 } }]]); }
  else if (pa === "Q3b") { Object.assign(pr, structuredClone(CONTENTO)); Object.assign(pr, structuredClone(A_NICO)); estados(pr, t, [[fin("n19") - 0.12, { boca: { sonrisa: 0.2, abierta: 0.22, ancho: 0.9 }, cejas: { alto: 0.5 } }, 0.12], [fin("n19") + 0.06, { cabeza: { giro: -0.42, asiente: -0.08, ladea: 0 }, ojos: { x: -0.55, y: 0.4, abiertos: 1, feliz: 0 }, cejas: { alto: 0.8, ang: 0.25, asim: 0 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.8 } }, 0.2]]); }
  else if (pa === "Q3r") { Object.assign(pr, { cabeza: { giro: -0.1, asiente: 0.02, ladea: 0.02 }, ojos: { x: -0.2, y: 0.2, abiertos: 1, feliz: 0, tension: 0, guiño: 0 }, ...structuredClone(CULPA) }); pr.cejas.alto = 0.9; estados(pr, t, [[T.r20 + CORTE.r20 - 0.05, { cabeza: { giro: 0.08, asiente: 0.09, ladea: 0.05 }, ojos: { x: 0.1, y: -0.2, abiertos: 0.85 } }]]); }
  else if (pa === "Q4") { Object.assign(pr, structuredClone(AL_CEL), structuredClone(CONTENTO)); estados(pr, t, [[T.r22 - 0.06, { cejas: { alto: 0.55, ang: 0.35 }, ojos: { feliz: 0.25 } }]]); }
  else if (pa === "Q4c") { Object.assign(pr, { ...structuredClone(AL_CEL), cejas: { alto: 0.7, ang: 0.3, asim: 0.3 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.85 } }); estados(pr, t, [[T.q4c + 0.08, { ...A_NICO }, 0.2]]); }
  else if (pa === "C") { Object.assign(pr, { giro: -0.04, cabeza: { giro: 0.0, asiente: 0.02, ladea: 0.03 }, ojos: { x: 0, y: 0.02, abiertos: 0.97, feliz: 0.25, tension: 0, guiño: 0 }, cejas: { alto: 0.4, ang: -0.05, asim: 0.3 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } }); }
  pr.z -= 0.2 * RETIRO;
  for (const [k, a] of [["r2", 0.6], ["r5", 0.6], ["r7", 0.65], ["r11", 0.55], ["r14", 0.6], ["r16", 0.65], ["r18", 0.6], ["r20", 0.6], ["r22", 0.6], ["r24", 0.6]]) bocaVoz(pr, t, T[k], ENV[k], a);
  return pr;
}
const PANT_N = { cabeza: { giro: -0.36, asiente: 0.04, ladea: -0.02 }, ojos: { x: -0.4, y: -0.1, abiertos: 0.97, feliz: 0 } };
const N_JEFE = { cabeza: { giro: -0.46, asiente: 0.14, ladea: 0.02 }, ojos: { x: -0.5, y: -0.4, abiertos: 0.97, feliz: 0 } };
const N_CEL = { cabeza: { giro: -0.28, asiente: 0.2, ladea: 0 }, ojos: { x: -0.25, y: -0.6, abiertos: 0.97, feliz: 0 } };
function poseNico(t, pa) {
  const pr = pose(NIC.x, 0, NIC.z, -0.1, t); Object.assign(pr, structuredClone(PANT_N), { cejas: { alto: 0.35, ang: 0.15, asim: 0 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } });
  if (pa === "P1") { estados(pr, t, [[1.35, N_JEFE, 0.25], [T.n3 - 0.05, { cejas: { alto: 0.5, ang: 0 }, boca: { sonrisa: 0.3 } }]]); }
  else if (pa === "P2" || pa === "P2c") {
    Object.assign(pr, structuredClone(N_CEL)); estados(pr, t, [[T.p2 + 0.3, { cejas: { alto: 0.75, ang: 0.3 } }], [T.f4 + 0.85, N_JEFE, 0.24], [fin("f4") + 0.2, { cabeza: { giro: 0.42, asiente: -0.05, ladea: 0.04 }, ojos: { x: 0.6, y: 0.5, abiertos: 1 }, cejas: { alto: 0.8, ang: 0.5 }, boca: { sonrisa: -0.1, ancho: 0.7 } }, 0.24], [T.f6 - 0.05, { ...N_CEL, cejas: { alto: 0.4, ang: 0.2 }, boca: { sonrisa: 0, ancho: 0.9 } }, 0.24]]);
    if (pa === "P2c") { pr._arriba = eo(sg(t, T.p2c - 0.02, T.p2c + 0.2)); Object.assign(pr, { cejas: { alto: 0.95, ang: 0.5, asim: 0 }, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.8 } }); pr.ojos.y = -0.2; estados(pr, t, [[T.r7 + 0.3, { cabeza: { giro: -0.2, asiente: 0.16, ladea: 0.03 } }]]); }
  }
  else if (pa === "P3s") { estados(pr, t, [[T.n10 + 0.3, N_JEFE, 0.22], [T.vuelve + 0.05, { ...PANT_N, cejas: { alto: 0.8, ang: 0.2 }, boca: { sonrisa: 0.3 } }, 0.2]]); }
  else if (pa === "Q1") { Object.assign(pr, structuredClone(CONTENTO)); pr.boca.sonrisa = 0.35; estados(pr, t, [[T.n13 + 0.75, N_JEFE, 0.24], [T.n15 - 0.04, { boca: { sonrisa: 0.6 }, cejas: { alto: 0.3, ang: 0 } }]]); }
  else if (pa === "Q3") { Object.assign(pr, { cabeza: { giro: -0.62, asiente: 0.06, ladea: 0.02 }, ojos: { x: -0.6, y: -0.1, abiertos: 0.97, feliz: 0 }, cejas: { alto: 0.55, ang: 0.1, asim: 0.6 }, boca: { sonrisa: 0, abierta: 0, ancho: 0.9 } }); estados(pr, t, [[fin("n17") - 0.12, N_JEFE, 0.2]]); }
  else if (pa === "Q3b") { Object.assign(pr, structuredClone(N_JEFE), { cejas: { alto: 0.7, ang: 0.45, asim: 0 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 } }); estados(pr, t, [[fin("n19") + 0.2, { cabeza: { giro: -0.62, asiente: 0.0 }, ojos: { x: -0.6, y: 0.2 } }, 0.2]]); }
  else if (pa === "Q4") { Object.assign(pr, structuredClone(N_CEL), structuredClone(CONTENTO)); estados(pr, t, [[T.f21 + 0.7, { ...N_JEFE, boca: { sonrisa: 0.75 } }, 0.24], [T.r22 + CORTE.r22, N_CEL, 0.24]]); }
  else if (pa === "Q4c") { Object.assign(pr, structuredClone(N_CEL), { cejas: { alto: 0.8, ang: 0.4, asim: 0 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.8 } }); estados(pr, t, [[T.q4c + 0.16, { ...N_JEFE }, 0.2]]); }
  if (pa === "Q3" || pa === "Q3b" || pa === "Q4c") { pr.x = 0.94; pr.manoI = [0.24, -0.08, 0.08]; pr.manoD = [-0.24, -0.08, 0.02]; }   // (r2) en el plano a dos no se tocan
  for (const [k, a] of [["n1", 0.65], ["n3", 0.65], ["n10", 0.65], ["n13", 0.65], ["n15", 0.65], ["n17", 0.65], ["n19", 0.65]]) bocaVoz(pr, t, T[k], ENV[k], a);
  if (t < 0.1) pr.boca.abierta = Math.max(pr.boca.abierta, 0.35);   // el cuadro 0 ya lo encuentra hablando
  return pr;
}
const R_CEL = { cabeza: { giro: 0.12, asiente: 0.15, ladea: 0.02 }, ojos: { x: 0.25, y: -0.6, abiertos: 0.97, feliz: 0 } };
function poseRafa(t, pa) {
  const pr = { x: RAF.x, y: -0.08, z: RAF.z, giro: -0.04, sentado: 1, inclina: 0.04, ...structuredClone(R_CEL), ...structuredClone(SERIO), manoI: [0.3, 0.375, 0.3], codoI: [1, -0.4, -0.3], manoD: [-0.22, 0.375, 0.34], codoD: [-1, -0.4, -0.3], dedoI: 0, dedoD: 0, t };
  if (t < P2) {
    Object.assign(pr, { cabeza: { giro: 0.08, asiente: 0.03, ladea: 0.04 }, ojos: { x: 0.15, y: -0.2, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.7, ang: 0.1, asim: 0 }, boca: { sonrisa: 0.95, abierta: 0, ancho: 1.12 } });
    estados(pr, t, [[T.r5 + CORTE.r5 + 0.35, { boca: { sonrisa: -0.1, ancho: 0.95 }, cejas: { alto: 0.25, ang: 0.35 }, ojos: { feliz: 0, abiertos: 0.95 } }, 0.4], [T.f6 - 0.08, { ...R_CEL, cejas: { alto: -0.25, ang: -0.3 }, boca: { sonrisa: -0.25 } }, 0.22]]);
    if (pa === "P2r") estados(pr, t, [[T.p2r + 0.14, { cabeza: { giro: -0.12, asiente: -0.1, ladea: 0.1 }, ojos: { x: -0.35, y: 0.85, abiertos: 1 }, cejas: { alto: 0.7, ang: 0.15, asim: 0.4 }, boca: { sonrisa: -0.05, ancho: 0.7 } }, 0.26], [T.f8 - 0.12, { cabeza: { giro: 0.02, asiente: 0.04, ladea: 0.05 }, ojos: { x: 0.05, y: -0.25 }, cejas: { alto: 0.6, ang: 0.7, asim: 0 } }, 0.22], [T.f9 - 0.12, { cabeza: { giro: -0.02, asiente: 0.05, ladea: 0 }, ojos: { x: 0, y: 0, abiertos: 0.98 }, cejas: { alto: -0.2, ang: -0.35 }, boca: { sonrisa: -0.3, ancho: 0.95 } }, 0.2]]);
  } else {
    Object.assign(pr, { cejas: { alto: 0.3, ang: 0.65, asim: 0 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.95 } }); pr.ojos.abiertos = 0.7;
    estados(pr, t, [[T.r22 + CORTE.r22 + 0.4, { cejas: { alto: 0.75, ang: 0.1, asim: 0.3 }, ojos: { abiertos: 1 }, boca: { sonrisa: 0, ancho: 0.8 } }, 0.2]]);
    if (pa === "Q4p") estados(pr, t, [[T.q4p + 0.36, { cabeza: { giro: -0.03, asiente: 0.01, ladea: 0.03 }, ojos: { x: 0, y: 0, abiertos: 1 } }, 0.16], [T.q4p + 0.72, { ...R_CEL, cejas: { alto: 0.1, ang: -0.1, asim: 0.9 } }, 0.16], [T.f23 + 0.02, { cejas: { alto: -0.05, ang: -0.2, asim: 0.9 }, cabeza: { giro: 0.1, asiente: 0.12, ladea: 0.07 }, ojos: { abiertos: 0.72 } }, 0.16]]);
  }
  for (const [k, a] of [["f4", 0.75], ["f6", 0.6], ["f8", 0.55], ["f9", 0.6], ["f21", 0.6], ["f23", 0.6]]) bocaVoz(pr, t, T[k], ENV[k], a);
  return pr;
}
