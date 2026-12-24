// =====================================================================================================
// POSES
// =====================================================================================================
const G_WI = giroA(WA_P, IN_M), G_IW = giroA(IN_M, WA_P);
const CORRIDO = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.6, ang: 0.55 }, boca: { sonrisa: 0.15, abierta: 0.12, ancho: 0.95 } };
const SUSTO = { ...CARA.sorpresa, ojos: { abiertos: 1 }, cejas: { alto: 1, ang: 0.8 }, boca: { sonrisa: -0.3, abierta: 0.45, ancho: 0.8 } };
const ORGULLO = { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.55, ang: 0.0 }, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.15 } };
const SECA = { ...CARA.neutra, ojos: { abiertos: 0.86, tension: 0.15 }, cejas: { alto: 0.05, ang: -0.05 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 } };
const CEJA = { ...SECA, cejas: { alto: 0.15, ang: 0, asim: 0.55 } };
// las voces de cada uno: [clave, inicio]
const HABLA = {
  walter: [["w1", T.w1], ["w3", T.w3], ["w5", T.w5], ["w9", T.w9], ["w5", T.w5b], ["w1", T.w1b], ["w14", T.w14], ["w9", T.w9b]],
  ines: [["i2", T.i2], ["i4", T.i4], ["i7", T.i7], ["i8", T.i8], ["i12", T.i12], ["i13", T.i13], ["i8", T.i8b], ["i15", T.i15], ["i16", T.i16]],
  bruno: [["b6", T.b6], ["b11", T.b11]],
};
const hablarVoz = (quien, p, t, k) => { for (const [v, t0] of HABLA[quien]) bocaVoz(p, t, t0, ENV[v], k); };
// Walter de rodillas atrás de Simón (S): u = cuánto se asoma (0 escondido, 1 medio ojo y el pelo)
function walterEscondido(S, t, u, cara) {
  const w = deSimon(S, lerp(0.08, 0.2, u), 0, -0.6), tiembla = Math.sin(t * 38) * 0.004;
  const p = { x: w.x + tiembla, y: -0.46, z: w.z, giro: S.giro, talones: 1, inclina: lerp(0.45, 0.32, u), respira: 1.5, cabeza: { giro: 0.14, asiente: lerp(0.2, 0.04, u), ladea: lerp(0.0, -0.28, u) }, ...cara, t };
  const mI = deSimon(S, 0.235, 0.5, -0.1), mD = deSimon(S, -0.235, 0.46, -0.1);
  p.manoI = aCuerpo(walter, completarP(p), mI); p.manoD = aCuerpo(walter, completarP(p), mD); p.codoI = [1, -0.2, -0.3]; p.codoD = [-1, -0.2, -0.3];
  return p;
}
const completarP = (p) => ({ ...BRAZOS.costado, ...p });
const MIEDITO = { ojos: { abiertos: 1, tension: 0.2, x: 0.2, y: 0.15 }, cejas: { alto: 0.75, ang: 0.85 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.75 } };
// (r3) un camino por puntos [t, x, z]: posición y giro según por dónde va; al final, el giro de llegada
function camino(t, P, gFin) {
  let i = 0; while (i < P.length - 2 && t >= P[i + 1][0]) i++; const a = P[i], b = P[i + 1], u = sg(t, a[0], b[0]), g = (q, r) => Math.atan2(r[1] - q[1], r[2] - q[2]);
  const g0 = g(a, b), g1 = i + 2 < P.length ? g(b, P[i + 2]) : gFin, gp = i > 0 ? g(P[i - 1], a) : g0;
  return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), giro: u < 0.3 ? lerp(lerp(gp, g0, 0.5), g0, u / 0.3) : u > 0.7 ? lerp(g0, lerp(g0, g1, i + 2 < P.length ? 0.5 : 1), (u - 0.7) / 0.3) : g0 };
}
function poseWalter(t) {
  const pa = planoActual;
  if (pa === "P4s" || pa === "P4i" || pa === "P4w" || pa === "Q5w" || pa === "Q5n") { const t9 = pa === "Q5w" ? T.w9b : T.w9; const p = walterEscondido(SI_E, t, eio(sg(t, t9 - 0.4, t9 - 0.05)), MIEDITO); hablarVoz("walter", p, t, 0.45); return p; }
  if (pa === "Q3" || pa === "Q3b") {
    const g = giroA(WA_Q, { x: CX + 0.2, z: 1.6 });
    const p = poseEn(t, [[0, { x: WA_Q.x, z: WA_Q.z, giro: g, ...ORGULLO, ...aC(0.15, -0.04), manoI: [0.3, 0.1, 0.12], manoD: [-0.46, 0.84, 0.2], codoD: [-1, -0.6, 0.0], codoI: [0.8, -0.5, -0.3] }], [r2(T.q3b + 0.15), { ...aC(0.35, 0.02), ...FELIZ, manoD: [-0.3, 0.4, 0.3] }, 0.35]]);
    hablarVoz("walter", p, t, 0.6); return p;
  }
  const base = { x: WA_P.x, z: WA_P.z, giro: G_WI, manoD: [-0.3, 0.12, 0.2], codoD: [-0.8, -0.5, -0.4], manoI: [0.27, 0.16, 0.24], codoI: [0.8, -0.5, -0.4] };
  if (t >= P2) {   // Q5: entra por la puerta, agitado; el pan dulce sale de atrás de la espalda
    const atras = { manoI: [0.1, 0.06, -0.3], codoI: [1, -0.1, -0.5] };
    const p = poseEn(t, [[0, { ...base, ...atras, ...CORRIDO, ...aC(0, 0) }], [r2(T.saca), { ...aC(0, 0.02), ...BUENA }, 0.3], [r2(T.saca + 0.14), { manoI: [0.33, 0.16, 0.06], codoI: [1, -0.3, -0.4] }, 0.14], [r2(T.saca + 0.36), { manoI: [0.165, 0.29, 0.37], codoI: [0.9, -0.5, 0], manoD: [-0.165, 0.29, 0.37], codoD: [-0.9, -0.5, 0], ...BUENA, cejas: { alto: 0.5, ang: 0.35 } }, 0.22]]);
    if (t < T.llega) { Object.assign(p, camino(t, [[T.entra - 0.62, -2.75, -3.42], [T.entra + 0.08, -0.62, -3.3], [T.entra + 0.42, -0.48, -2.2], [T.llega, WA_P.x, WA_P.z]], G_WI)); p.paso = 1 - sg(t, T.llega - 0.13, T.llega); p.pasoVel = 14; p.cabeza = { ...p.cabeza, giro: -0.75 * (1 - sg(t, T.entra - 0.05, T.entra + 0.2)) }; }   // (r3) viene por la vereda, desde el costado
    p.respira = 3; hablarVoz("walter", p, t, 0.6); return p;
  }
  if (pa === "P4") {
    const b = T.boom;
    const p = poseEn(t, [[0, { ...base, giro: 0.35, ...aC(0.1, 0), ...BUENA }], [r2(b + 0.1), { ...SUSTO, ...aC(-0.05, -0.05), manoI: [0.3, 0.6, 0.25], codoI: [1, -0.4, 0], aplasta: -0.05 }, 0.08], [r2(b + 0.42), { x: -0.5, z: -1.0, y: -0.17, inclina: 0.35, aplasta: 0.1, talones: 0.6, manoD: [-0.16, 0.42, 0.3], manoI: [0.2, 0.45, 0.28] }, 0.22]]);
    return p;
  }
  const p = poseEn(t, [
    [0, { ...base, ...CORRIDO, ...aC(0, 0) }],
    [r2(T.w3 - 0.05), { ...aC(0.02, 0.02, 0.08), ...CARA.neutra, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 1 } }, 0.25],
    [r2(T.p1e + 0.02), { ...CARA.neutra, ...aC(0, 0.02), cejas: { alto: 0.3, ang: 0.3 } }, 0.02],
    [r2(T.p1e + 0.28), { ...aC(0.24, -0.2), torso: 0.06, ojos: { abiertos: 1, x: 1, y: 0.7 }, cejas: { alto: 0.5, ang: 0.1 } }, 0.2],
    [r2(T.p1f + 0.18), { ...aC(0.0, -0.05), torso: 0, ...ORGULLO, manoI: [0.32, 0.5, 0.28], codoI: [0.9, -0.5, 0] }, 0.22],
    [r2(T.p2v), { ...aC(0, -0.06), ...ORGULLO, ojos: { abiertos: 1, feliz: 0.5 }, manoI: [0.27, 0.16, 0.24], codoI: [0.8, -0.5, -0.4] }, 0.1],
    [r2(T.camp[1]), { ...aC(-0.5, 0), ...CARA.neutra, cejas: { alto: 0.4, ang: 0.2 } }, 0.25],
  ]);
  p.respira = t < T.p1c ? 3 : 1.2; hablarVoz("walter", p, t, 0.6); return p;
}
function poseInes(t) {
  const pa = planoActual, base = { x: IN_M.x, z: IN_M.z, giro: G_IW };
  let p;
  if (pa === "C") p = poseEn(t, [[0, { x: IN_C.x, z: IN_C.z, giro: -0.03, ...aC(0, 0.02), ...CARA.sonrisa, manoI: [0.27, 0.02, 0.22], codoI: [0.8, -0.6, -0.1], manoD: [-0.2, 0.12, 0.36], codoD: [-0.8, -0.6, -0.1] }], [r2(T.i16 + 1.2), { ...aC(0.05, 0, 0.05), ...BUENA }, 0.5], [r2(T.i16 + 2.5), { ...aC(0, 0.02, 0), ...FELIZ }, 0.5]]);
  else if (pa === "Q3" || pa === "Q3b") {
    const g = giroA(IN_Q, { x: CX - 0.1, z: 0.9 });
    p = poseEn(t, [[0, { x: IN_Q.x, z: IN_Q.z, giro: g, ...aC(-0.15, 0.02), ...CARA.neutra, ...BRAZOS.costado }], [r2(T.q3b + 0.02), { ...aC(-0.05, 0.12), ...MEDIA, inclina: 0.12 }, 0.02], [r2(T.i13 + 0.7), { ...BUENA }, 0.3]]);
    if (pa === "Q3b") { p.t = t; manoA(ines, p, "D", deSimon(SI_Q, 0.2, 0.74 + Math.sin(t * 7) * 0.015, -0.16), 1, [-0.8, -0.3, 0.2]); }
  } else if (pa === "P4i" || pa === "Q5n") {   // se asoma por el mostrador, buscándolo
    const t0 = pa === "P4i" ? T.p4i : T.q5n;
    p = poseEn(t, [[0, { ...base, z: 0.56, giro: Math.PI + 0.12, inclina: 0.08, ...aC(0.1, 0.05), ...CEJA, ...BRAZOS.costado }], [r2(t0 + 0.75), { inclina: 0.2, ...aC(-0.3, 0.06), ...CEJA, cejas: { alto: 0.45, ang: 0.15, asim: 0.4 }, ojos: { abiertos: 1, y: -0.5, x: -0.4 } }, 0.5]]);
  } else if (pa === "Q1" || pa === "Q1c") {
    p = poseEn(t, [[0, { x: 0.66, z: 0.64, giro: Math.PI - 0.12, ...aC(0.12, 0.16), ...LEE, ojos: { abiertos: 0.75, y: -0.6 }, cejas: { alto: 0.1, ang: 0.1 }, ...BRAZOS.costado }], [r2(T.i12 - 0.05), { ...aC(0.1, 0.12), ...MEDIA, ojos: { abiertos: 0.78, y: -0.4 } }, 0.2]]);
  } else if (pa === "Q5t") {
    p = poseEn(t, [[0, { ...base, x: 0.78, z: 0.66, giro: Math.PI - 0.1, inclina: 0.06, ...aC(0.2, 0.14), ...SECA, ojos: { abiertos: 0.85, y: -0.5 }, ...BRAZOS.costado }], [r2(T.i15 + 0.5), { ...aC(0.1, 0.05), ...MEDIA }, 0.3]]);
    p.t = t; const u = Math.sin(sg(t, T.toca2 - 0.3, T.toca2 + 0.25) * Math.PI); manoA(ines, p, "I", TABM.localToWorld(V3(-0.02, 0.24, 0.2 - 0.09 * u)), 1, [0.8, -0.6, 0.1]); p.dedoI = 1; p.dedoD = 0;
  } else if (t >= P2) {   // Q5: congelada; mira a Bruno; vuelve
    p = poseEn(t, [[0, { ...base, giro: G_IW, ...aC(0, 0.02), ...SECA, ...BRAZOS.costado }], [r2(T.w1b + LEN.w1 + 0.2), { ...aC(0.55, 0), ojos: { abiertos: 1 }, cejas: { alto: 0.4, ang: 0 } }, 0.2]]);
  } else p = poseEn(t, [
    [0, { ...base, ...aC(0, 0.02), ...SECA, ...BRAZOS.costado }],
    [r2(T.i2 + 0.7), { ...aC(0.0, 0.02), ...CEJA }, 0.2],
    [r2(T.p1d), { ...aC(0.0, 0.05, 0.05), ...SECA }, 0.02],
    [r2(T.i4 + 1.0), { ...aC(0.0, 0.08, 0.0), ...SECA, cejas: { alto: 0.25, ang: 0.2 } }, 0.3],
    [r2(T.p2), { ...aC(-0.5, 0.08), ...CEJA, ...BRAZOS.costado }, 0.02],
    [r2(T.p2v + 0.02), { ...aC(0.35, 0.14), ...LEE }, 0.02],
    [r2(T.i7), { ...aC(0.0, 0.0), ...CEJA }, 0.22],
    [r2(T.i7 + 0.8), { ...MEDIA, ...aC(0.02, 0.02, 0.05) }, 0.25],
    [r2(T.p3), { ...aC(0.2, 0.02), ...SECA, ...BRAZOS.costado }, 0.02],
  ]);
  if (p.ojos.abiertos > 0.5) p.ojos.abiertos = Math.max(0.96, p.ojos.abiertos);   // (r3) sin el párpado, que asomaba por el flequillo
  p.t = t; hablarVoz("ines", p, t, 0.55); return p;
}
const MANO_CARTEL = V3(0.37, 1.55, ZF + 0.12);
function poseBruno(t) {
  const pa = planoActual, enCartel = { x: BR_C.x + 0.08, z: BR_C.z, giro: -0.35 };
  let p;
  if (pa === "P2") {
    const a = T.p2;
    p = poseEn(t, [[0, { x: BR_F.x, z: BR_F.z, giro: Math.PI - 0.1, inclina: 0.15, ...aC(-0.3, 0.2), ...LEE, ojos: { abiertos: 0.84, y: -0.8 }, ...BRAZOS.costado, manoI: [0.2, 0.5, 0.35], codoI: [0.8, -0.5, -0.2] }], [r2(a + 0.45), { inclina: 0.03, ...aC(0.35, 0.1), ...LEE, ojos: { abiertos: 0.84, y: -0.8 } }, 0.3]]);
    p.t = t; const u = sg(t, a + 0.08, a + 0.42), c = V3(FICHERO.position.x - 0.08, MOS.alto + 0.36, FICHERO.position.z + 0.33), f = V3(BR_F.x - 0.28, 1.17, BR_F.z - 0.34); c.lerp(f, eio(u)); c.y -= 0.06 * Math.sin(u * Math.PI); manoA(bruno, p, "I", c, 1, [0.6, -1, -0.2]);
    return p;
  }
  if (pa === "Q1" || pa === "Q1c") {
    p = poseEn(t, [[0, { x: 1.42, z: 0.68, giro: Math.PI + 0.1, ...aC(-0.05, 0.08), ...CARA.neutra, manoI: [0.27, 0.1, 0.16], manoD: [-0.1, 0.47, 0.32], codoD: [-0.9, -0.5, 0], codoI: [0.8, -0.5, -0.3] }], [r2(T.ding + 0.25), { ...aC(0.12, 0.2), ojos: { abiertos: 1, y: -0.5 }, cejas: { alto: 0.6, ang: 0.1 } }, 0.22], [r2(T.q1c + 0.02), { ...aC(0.28, 0.04), ...CARA.incredula, ojos: { abiertos: 1 }, cejas: { alto: 0.5, ang: 0.2, asim: 0.4 } }, 0.02], [r2(T.i12 + 0.45), { ...aC(0.0, 0.0), ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.7, ang: 0.1 } }, 0.2]]);
    p.t = t; hablarVoz("bruno", p, t, 0.55); return p;
  }
  // en el cartel: la mano (su derecha) en el borde, por darlo vuelta
  const mira = giroA(BR_C, WA_P) + 0.35;
  if (t >= P2) p = poseEn(t, [[0, { ...enCartel, ...aC(-0.1, 0.02), ...CARA.neutra, ...BRAZOS.costado }], [r2(T.entra + 0.2), { ...aC(-0.55, 0.02), cejas: { alto: 0.5, ang: 0.3 }, ojos: { abiertos: 1 } }, 0.2], [r2(T.w1b + LEN.w1 + 0.2), { ...aC(0.35, 0), cejas: { alto: 0.6, ang: 0.4 } }, 0.2]]);
  else p = poseEn(t, [[0, { ...enCartel, ...aC(-0.35, 0.02), ...CARA.neutra, cejas: { alto: 0.4, ang: 0.4 }, ...BRAZOS.costado }], [r2(T.camp[1] + 0.15), { ...aC(-0.4, 0.0), ...CARA.neutra, cejas: { alto: 0.7, ang: 0.5 }, ojos: { abiertos: 1 } }, 0.15], [r2(T.camp[2] + 0.4), { ...aC(0.0, 0.12), ...CARA.resignado, ojos: { abiertos: 0.84, tension: 0 } }, 0.3]]);
  p.t = t;
  const agarra = t < P2 ? 1 - sg(t, T.camp[2] + 0.1, T.camp[2] + 0.4) : pa === "C" ? 1 - sg(t, T.gira + 0.28, T.gira + 0.6) : 1;
  const giraC = pa === "C" ? Math.sin(sg(t, T.gira, T.gira + 0.5) * Math.PI) : 0;
  if (pa === "C") { p.x = -0.62; p.giro = 0.35; p.cabeza = { giro: 0.15, asiente: 0.0, ladea: 0.03 }; manoA(bruno, p, "I", V3(-0.31 - 0.08 * giraC, 1.5, ZF + 0.14 + 0.1 * giraC), agarra, [0.6, -0.8, 0.1]); return p; }
  manoA(bruno, p, "D", MANO_CARTEL.clone().add(V3(-0.12 * giraC, 0, 0.1 * giraC)), agarra, [-0.6, -0.8, 0.1]);
  return p;
}
const enBrazos = { ...CARA.neutra, manoI: [0.24, 0.14, 0.3], manoD: [-0.04, 0.1, 0.36], codoI: [0.8, -0.6, 0], codoD: [-0.8, -0.6, 0] };
function poseDueno(per, P0, t, t0, k) {   // entra con la campanita (de afuera a su lugar en 0,3 s) y se queda, agitado
  if (per === graciela && t < t0 + 0.42) return { ...enBrazos, ...CORRIDO, ...camino(t, [[t0 - 0.42, -2.75, -3.15], [t0, -0.75, -3.0], [t0 + 0.42, P0.x, P0.z]], giroA(P0, IN_M)), cabeza: { giro: -0.75 * (1 - sg(t, t0 - 0.1, t0 + 0.15)), asiente: 0, ladea: 0 }, paso: 1 - sg(t, t0 + 0.32, t0 + 0.42), pasoVel: 16, respira: 2.5, t: t + k };   // (r3) desde el costado de la vereda
  const v = FILA.includes(per) ? sg(t, t0 - 0.5, t0 + 0.42) : sg(t, t0 - 0.06, t0 + 0.42), u = eio(v) * 0.5 + v * 0.5, g = giroA(P0, IN_M), D = k <= 2 && P0.z > -2.4 ? { x: -0.7, z: -2.95 } : { x: P0.x + 2.6, z: P0.z };   // (r1) entran caminando por la puerta; la fila llega por la vereda
  return { x: lerp(D.x, P0.x, u), z: lerp(D.z, P0.z, u), giro: u < 0.7 ? giroA(D, P0) : lerp(giroA(D, P0), g, (u - 0.7) / 0.3), ...enBrazos, ...CORRIDO, cabeza: { giro: 0.0, asiente: 0.0, ladea: 0.05 * k }, paso: 1 - sg(v, 0.8, 1), pasoVel: 16, respira: 2.5, t: t + k };
}
function poseSimon(t) {
  const pa = planoActual, S = pa === "Q3" || pa === "Q3b" ? SI_Q : pa === "C" ? { x: -0.36, z: 0.45, giro: 0.08 } : pa === "P4s" || pa === "P4w" || pa === "Q5w" ? SI_E : SI_P;
  const p = { ...S, sentado: 1, cola: 0.12, colaAlta: 0.4, orejas: 0.55, cejas: 0.15, jadeo: 0, ojos: { abiertos: 0.9 }, cabeza: { giro: 0.05, asiente: -0.02, ladea: 0.04 }, t };
  if (pa === "Q3" || pa === "Q3b") { p.cola = 0.9; p.colaAlta = 0.9; p.jadeo = 0.6; p.orejas = 0.8; p.cabeza = { giro: -0.05, asiente: -0.05, ladea: 0.1 * Math.sin(t * 2.2) }; p.ojos = { abiertos: 1 }; }
  if (pa === "C") { p.cola = 0.8; p.colaAlta = 0.8; p.jadeo = 0.5; p.cabeza = { giro: 0.1, asiente: -0.04, ladea: 0.12 }; }
  if (pa === "P4s") { const b = Math.sin(sg(t, T.p4s + 0.12, T.p4s + 1.02) * Math.PI), k = Math.pow(b, 0.7); p.bostezo = k; p.ojos.abiertos = lerp(0.85, 0.1, k); p.cabeza = { giro: 0.05, asiente: -0.02 - 0.3 * k, ladea: 0.05 }; p.cola = 0; }
  if (pa === "P4w" || pa === "Q5w") { const a = (pa === "P4w" ? T.w9 : T.w9b) + 0.35, u = eio(sg(t, a, a + 0.3)); p.cola = 0; p.ojos.abiertos = lerp(0.72, 1, u); p.cabeza = { giro: lerp(-0.28, 0.08, u), asiente: lerp(0.04, -0.02, u), ladea: lerp(0, 0.16, u) }; p.cejas = lerp(0, 0.7, u); }
  if (pa === "Q5" && t < T.llega + 0.05) { Object.assign(p, camino(t, [[T.entra - 0.62, -2.2, -2.85], [T.entra - 0.02, -0.82, -2.85], [T.entra + 0.36, -0.9, -1.75], [T.llega, SI_P.x, SI_P.z]], SI_P.giro)); p.sentado = eio(sg(t, T.llega - 0.25, T.llega + 0.05)); p.paso = p.sentado < 0.5 ? 1 : 0; p.pasoVel = 15; }
  return p;
}
