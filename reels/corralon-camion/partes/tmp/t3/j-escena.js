
// =====================================================================================================
// CÁMARA
// =====================================================================================================
const _m = new THREE.Vector3();
let planoActual = "P1";
function catmull(CAM, t) {
  let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++;
  const a = CAM[i], b = CAM[i + 1] || a;
  const u = sg(t, a[0], b[0]);
  const p1 = a.slice(1, 8), p2 = b.slice(1, 8);
  const p0 = i > 0 ? CAM[i - 1].slice(1, 8) : p1;
  const p3 = i + 2 < CAM.length ? CAM[i + 2].slice(1, 8) : p2;
  const u2 = u * u, u3 = u2 * u;
  return [...p1.map((_, j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3)), a[8] ?? 0];
}
function ponerCam(v, t) {
  const mano = Math.sin(t * 0.9) * 0.002;
  camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + Math.sin(t * 0.67) * 0.0015, v[2]);
  camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.lookAt(_m.set(v[3], v[4], v[5]));
}
const L2 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
// encuadres (px, py, pz, mx, my, mz, fov) · k: 0 → 1 a lo largo del plano
const CP1 = (k) => L2([XO + 1.15, 1.78, 6.4, XO + 0.7, 1.0, 1.6, 44], [XO + 1.1, 1.6, 5.4, XO + 0.85, 1.0, 1.5, 42], eio(k));      // cuadro 0: la obra parada
const CP2 = (k) => L2([-0.05, 1.55, 1.2, -0.5, 1.4, -0.6, 44], [-0.08, 1.55, 1.08, -0.5, 1.41, -0.6, 42], k);                       // Gustavo con el tubo
const CP3 = (k) => L2([XK + 0.62, 2.42, 0.62, XK - 0.42, 2.48, -0.2, 54], [XK + 0.55, 2.42, 0.5, XK - 0.42, 2.5, -0.25, 51], k);     // la cabina: Cacho y el parasol
const CP3c = (k) => L2([XK + 0.4, 2.5, 0.55, XK - 0.5, 2.48, 0.22, 42], [XK + 0.32, 2.5, 0.48, XK - 0.5, 2.48, 0.22, 39], k);       // primer plano de Cacho
const CP4 = (k) => L2([XO + 0.7, 1.75, 5.4, XO + 2.4, 1.35, 1.7, 46], [XO + 0.95, 1.7, 4.8, XO + 2.6, 1.4, 1.5, 44], eio(k));       // Mónica va a la medianera
const CQ1 = (k) => L2([-0.12, 2.2, 3.75, -0.12, 1.05, -0.05, 50], [-0.18, 2.0, 3.1, -0.3, 1.15, -0.2, 46], eio(k));                  // el mostrador: Mónica y Gustavo
const CQ2m = (k) => L2([XO + 0.4, 1.62, 5.6, XO + 1.5, 1.05, 1.9, 46], [XO + 0.5, 1.58, 5.2, XO + 1.45, 1.05, 1.8, 44], k);          // la obra: Mónica avisa, Pepe se levanta
const CQ3c = (k) => L2([XK + 0.42, 2.5, -34.95, XK - 0.9, 2.5, -35.7, 46], [XK + 0.36, 2.5, -35.0, XK - 0.9, 2.5, -35.75, 43], k);   // Cacho y el eucalipto por la ventanilla
const CQ4 = (k) => L2([XO - 1.75, 1.95, -1.9, XO - 0.45, 1.15, 2.8, 54], [XO - 1.65, 1.9, -1.6, XO - 0.4, 1.15, 2.8, 52], k);        // la descarga en lo de Mónica
const CQ5 = (k) => L2([0.3, 1.55, -1.45, -0.45, 1.3, 0.6, 46], [0.18, 1.5, -1.1, -0.5, 1.33, 0.6, 42], k);                          // Tito desde el lado de Gustavo
const CQ5g = (k) => L2([-0.05, 1.55, 1.2, -0.55, 1.42, -0.6, 44], [-0.07, 1.55, 1.1, -0.55, 1.43, -0.6, 42], k);                   // Gustavo: "Ya no."
const CC = (k) => L2([-0.55, 1.55, 1.7, -0.55, 1.3, -0.6, 42], [-0.55, 1.54, 1.6, -0.55, 1.31, -0.6, 41], k);                       // el cierre
const PLANOS = [];
function armarPlanos() {
  const P = (n, a, b, f, cam = null) => PLANOS.push([n, a, cam ?? (f ? [[a, ...f(0)], [b, ...f(1)]] : null), f]);
  P("P1", 0, T.p2, CP1); P("P2", T.p2, T.p3, CP2); P("P3", T.p3, T.p3h, CP3); P("P3h", T.p3h, T.grua);
  // la grúa: sale por el parabrisas y sube hasta ver el camión chico en el camino y las dos filas de eucaliptos
  P("P3g", T.grua, T.p3c, null, [
    [T.grua, XK + 0.45, 2.45, 0.35, XK - 0.25, 2.42, -1.6, 52],
    [T.grua + 0.45, XK + 0.12, 2.42, -0.7, XK, 2.3, -8, 56],
    [T.grua + 0.95, XK + 0.05, 3.4, -2.8, XK, 1.5, -16, 56],
    [T.grua + 1.6, XK + 1.0, 9.0, -0.5, XK, 0.4, -22, 56],
    [T.p3c, XK + 1.8, 15.5, 6.0, XK, 0.0, -24, 54]]);
  P("P3c", T.p3c, T.p4, CP3c); P("P4", T.p4, T.p5, CP4);
  P("P5", T.p5, P1, null, [
    [T.p5, XO + 2.0, 1.85, 3.4, XO + 3.3, 1.85, 1.4, 48],
    [T.p5 + 0.55, XO + 2.9, 3.1, 3.7, XO + 5.4, 1.0, 1.3, 50],
    [P1, XO + 3.0, 3.0, 4.5, XO + 5.7, 1.0, 1.5, 50]]);
  // ---- parte 2 ----
  P("Q1", P2, T.q1t, CQ1); P("Q1t", T.q1t, T.q2c); P("Q2c", T.q2c, T.q2m); P("Q2m", T.q2m, T.q3, CQ2m);
  P("Q3", T.q3, T.q3c, null, [
    [T.q3, XK + 3.0, 13.0, -10.0, XK - 2.0, 1.0, -36.0, 50],
    [T.q3 + 0.8, XK + 2.8, 7.5, -20.0, XK - 3.0, 2.5, -37.5, 50],
    [T.q3c, XK + 2.4, 4.3, -27.0, EU_M.x + 1.0, 3.4, EU_M.z + 0.5, 48]]);
  P("Q3c", T.q3c, T.q4, CQ3c); P("Q4", T.q4, T.q4i, CQ4); P("Q4i", T.q4i, T.q5);
  P("Q5", T.q5, r2(T.g18 - 0.06), CQ5); P("Q5g", r2(T.g18 - 0.06), T.q5i, CQ5g); P("Q5i", T.q5i, T.c);
  P("C", T.c, DUR, CC);
}
armarPlanos();
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }

// =====================================================================================================
// POSES
// =====================================================================================================
const aC = (giro = 0, asiente = 0, ladea = 0.03) => ({ cabeza: { giro, asiente, ladea }, ojos: { x: giro * 0.6, y: -asiente * 0.8, abiertos: 0.95 } });
const SECO = { ...CARA.neutra, ojos: { abiertos: 0.85, tension: 0.2, feliz: 0 }, cejas: { alto: -0.05, ang: -0.1 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.8 } };
const MEDIA = { ...CARA.neutra, ojos: { abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.15, ang: 0, asim: 0.5 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.0 } };
const AMABLE = { ...CARA.sonrisa, ojos: { abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.4, ang: 0.25, asim: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } };
const DUDA = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0.15, feliz: 0 }, cejas: { alto: 0.1, ang: 0.45, asim: 0.2 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.85 } };
const SEGURO = { ...CARA.neutra, ojos: { abiertos: 0.95, feliz: 0.15 }, cejas: { alto: 0.2, ang: 0.0, asim: 0 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 1.0 } };
const ABURRIDO = { ...CARA.neutra, ojos: { abiertos: 0.62, tension: 0, feliz: 0 }, cejas: { alto: -0.1, ang: 0.3, asim: 0 }, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.85 } };
const IRONICA = { ...CARA.neutra, ojos: { abiertos: 0.85, tension: 0.15, feliz: 0 }, cejas: { alto: 0.35, ang: -0.1, asim: 0.6 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.85 } };
const CEJA = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0.1 }, cejas: { alto: 0.7, ang: 0.1, asim: 0.9 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.9 } };
const FELIZ = { ...CARA.feliz, ojos: { abiertos: 1, tension: 0, feliz: 0.28 }, boca: { sonrisa: 1, abierta: 0, ancho: 1.15 } };
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (!env) return;
  if (t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca.abierta = Math.max(p.boca.abierta, cl(e * 1.1 - 0.05) * k); }
  if (t >= t0 - 0.05 && t < t0 + env.length / 30 + 0.05) p.ojos.abiertos = Math.max(p.ojos.abiertos, 0.88);
};
const manoMundo = (per, lado, out = new THREE.Vector3()) => { per.raiz.updateMatrixWorld(true); return per.brazos[lado === "I" ? 0 : 1].mano.getWorldPosition(out); };
function aCuerpo(per, p, w) { per.poner(p); per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
const manoA = (per, p, w, k, lado = "D") => { if (k <= 0) return; const m = aCuerpo(per, p, w); const key = lado === "D" ? "manoD" : "manoI"; p[key] = p[key].map((v, i) => lerp(v, m[i], eio(Math.min(1, k)))); };
const giroHacia = (de, a) => Math.atan2(a.x - de.x, a.z - de.z);
// la oreja (punto de la cabeza, en el mundo, con la pose ya puesta): lado "D" = derecha del personaje (-x local)
const oreja = (per, p, lado = "D") => { per.poner(p); per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(lado === "D" ? -0.3 : 0.3, 0.1, 0.05)); };
const LEJOS = { x: 12, z: 6 };
const lejos = (k = 0) => ({ x: LEJOS.x + k, y: 0, z: LEJOS.z, giro: 0, ...BRAZOS.costado });
const MON0 = { x: 0.38, z: 0.62 }, TITO0 = { x: -0.6, z: 0.72, giro: Math.PI - 0.55 };
const MON_O = { x: XO + 2.3, z: 2.75 }, MED_P = { x: MED.x - 0.42, z: 1.35 };
const PEPE_O = { x: XO + 1.05, z: 1.25 }, TITO_O = { x: XO + 4.35, z: 2.55 }, PEON_O = { x: XO + 6.2, z: 0.0 };
const CACHO_C = { x: -0.55, z: 0.42, y: CAMION.cab.piso + 0.52 - 0.6 };   // sentado al volante (local del camión)
const CACHO_O = { x: XO + 1.0, z: 3.05 }, PEPE_Q4 = { x: XO + 0.55, z: 2.45 };
// la pala de Pepe: la punta en el piso adelante del balde, el mango hacia su cara
const PALA_PIE = V3(PEPE_O.x, 0, PEPE_O.z + 0.62), PALA_INC = -0.3;
const palaPunto = (s) => V3(PALA_PIE.x, s * Math.cos(PALA_INC), PALA_PIE.z + s * Math.sin(PALA_INC));
// ---- Gustavo ----
function poseGustavo(t) {
  const base = { x: G0.x, z: G0.z, giro: 0.3, ...aC(0.2, 0.15), ...CARA.neutra, ...BRAZOS.apoyado };
  if (t < P2) {
    // P2 · el tubo en la oreja izquierda, el celular en la derecha: "Salió a las ocho." · vibra: lo mira
    const p = poseEn(t, [[0, { ...base, giro: 0.15, ...aC(0.1, 0.05), ...SEGURO }], [T.vibra, { ...aC(-0.15, 0.4), ...DUDA, ojos: { abiertos: 0.95, y: -0.6 } }, 0.2]]);
    manoA(gustavo, p, oreja(gustavo, p, "I"), 1, "I"); p.codoI = [1, -0.4, -0.1];
    p.manoD = [-0.14, 0.4, 0.33]; p.codoD = [-0.8, -0.8, -0.2];
    p.t = t; bocaVoz(p, t, T.g2, ENV.g2, 0.6); return p;
  }
  if (t < T.q4) {
    // Q1 · lunes 18:00, la tablet: "¿Dirección?" · la ceja · "Mandame la ubicación."
    const hM = giroHacia(G0, MON0);
    const p = poseEn(t, [[0, { ...base, giro: hM * 0.6, ...aC(hM * 0.3, 0.1), ...MEDIA }], [T.g11 - 0.1, { ...aC(hM * 0.35, 0.02), ...AMABLE }, 0.25], [T.ceja, { ...aC(hM * 0.35, 0.0, 0.08), ...CEJA }, 0.15], [T.g13 - 0.05, { ...aC(hM * 0.35, 0.05), ...MEDIA }, 0.2]]);
    p.t = t; bocaVoz(p, t, T.g11, ENV.g11, 0.55); bocaVoz(p, t, T.g13, ENV.g13, 0.55); return p;
  }
  if (t < T.c) {
    // Q5 · Tito pide arena: "Ya no. Mandame la ubicación." con media sonrisa
    const hT = giroHacia(G0, TITO0);
    const p = poseEn(t, [[0, { ...base, giro: hT * 0.6, ...aC(hT * 0.3, 0.1), ...MEDIA }], [T.g18 - 0.1, { ...aC(hT * 0.3, 0.05), ...AMABLE }, 0.2]]);
    p.t = t; bocaVoz(p, t, T.g18, ENV.g18, 0.55); return p;
  }
  const p = poseEn(t, [[0, { ...base, giro: 0, ...aC(0.02, 0.02, 0.04), ...MEDIA }], [T.g19 + 0.6, { ...aC(0.04, 0.0, 0.0), ...AMABLE }, 0.4]]);
  p.ojos.x = 0.0; p.ojos.y = 0.05;
  p.t = t; bocaVoz(p, t, T.g19, ENV.g19, 0.6); return p;
}
// ---- Mónica ----
function poseMonica(t, pa) {
  if (pa === "P1" || pa === "P4") {
    // en su terreno, el celular en la oreja derecha: "¿y la arena?" · 10:30: "llegó la arena", va a la medianera y se asoma
    const u = pa === "P4" ? sg(t, T.g7 - 0.05, T.puntas) : 0, c = { x: lerp(MON_O.x, MED_P.x, eio(u)), z: lerp(MON_O.z, MED_P.z, eio(u)) };
    const hP = giroHacia(MON_O, { x: XO + 1.0, z: 5.5 }), hW = Math.PI / 2 + 0.05;
    const p = poseEn(t, pa === "P1"
      ? [[0, { x: c.x, z: c.z, giro: hP - 0.3, ...aC(-0.35, 0.12), ...IRONICA, ...BRAZOS.costado }], [T.m1 + CORTE.m1 - 0.1, { ...aC(-0.5, 0.25), ...IRONICA }, 0.25]]
      : [[0, { x: c.x, z: c.z, giro: hP - 0.3, ...aC(-0.1, 0.05), ...CARA.neutra, ...BRAZOS.costado }], [T.g7, { giro: hW, ...aC(0, 0), ...CARA.neutra }, 0.5], [T.puntas, { ...aC(0.0, -0.15), ...IRONICA, cejas: { alto: 0.25, ang: -0.3 } }, 0.2]]);
    p.x = c.x; p.z = c.z; if (u > 0 && u < 1) { p.paso = 1; p.giro = Math.atan2(MED_P.x - MON_O.x, MED_P.z - MON_O.z); }
    if (pa === "P4" && t >= T.puntas) p.y = 0.1 * eo(sg(t, T.puntas, T.puntas + 0.2));
    manoA(monica, p, oreja(monica, p, "D"), 1, "D"); p.codoD = [-1, -0.4, -0.1];
    p.t = t; bocaVoz(p, t, T.m1, ENV.m1, 0.55); bocaVoz(p, t, T.m6, ENV.m6, 0.55); bocaVoz(p, t, T.m8, ENV.m8, 0.5); return p;
  }
  if (pa === "Q1") {
    // en el mostrador: "Después del eucalipto." con total naturalidad; después manda la ubicación con el celular
    const hG = giroHacia(MON0, G0);
    const p = poseEn(t, [[0, { x: MON0.x, z: MON0.z, giro: hG * 0.8, ...aC(hG * 0.2, 0.05), ...AMABLE, ...BRAZOS.costado }], [T.g13 + 0.4, { ...aC(0.0, 0.35), ...MEDIA, ...BRAZOS.celular }, 0.3]]);
    if (t >= T.g13 + LEN.g13 - 0.2) p.dedoD = 1;
    p.t = t; bocaVoz(p, t, T.m12, ENV.m12, 0.5); return p;
  }
  if (pa === "Q2m") {
    // en su obra con el celular en las manos: "Pepe: diez y cuarenta."
    const hP = giroHacia(MON_O, PEPE_O);
    const p = poseEn(t, [[0, { x: MON_O.x, z: MON_O.z, giro: hP + 0.35, ...aC(0.1, 0.35), ...MEDIA, ...BRAZOS.celular }], [T.m14 + 0.2, { ...aC(0.35, 0.05), ...AMABLE }, 0.25]]);
    p.t = t; bocaVoz(p, t, T.m14, ENV.m14, 0.5); return p;
  }
  return lejos(0);
}
// ---- Pepe ----
function posePepe(t, pa) {
  if (pa === "P1" || pa === "P4" || pa === "Q2m") {
    // sentado en el balde dado vuelta, abrazado a la pala (la mejilla en el mango); Q2m: se levanta y suelta la pala
    const up = pa === "Q2m" ? eio(sg(t, T.levanta, T.levanta + 0.4)) : 0;
    const p = poseEn(t, [[0, { x: PEPE_O.x, z: PEPE_O.z, giro: -0.15, sentado: 1, inclina: 0.16, ...aC(0.1, 0.18, 0.28), ...ABURRIDO, ...BRAZOS.costado }],
      ...(pa === "P4" ? [[T.m8 + 0.3, { ...aC(0.75, 0.0, 0.1), ...DUDA }, 0.3]] : []),
      ...(pa === "Q2m" ? [[T.m14 + 0.3, { ...aC(0.6, 0.0, 0.05), ...CARA.sorpresa }, 0.25], [T.p15 + 0.1, { ...aC(0.2, -0.05, 0.0), ...FELIZ }, 0.25]] : [])]);
    p.y = lerp(-0.25, 0, up); p.sentado = 1 - up; p.inclina = lerp(p.inclina, 0.0, up);
    const suelta = pa === "Q2m" ? sg(t, T.levanta + 0.15, T.levanta + 0.35) : 0;
    if (suelta < 1) { manoA(pepe, p, palaPunto(1.02), 1 - suelta, "D"); manoA(pepe, p, palaPunto(1.2), 1 - suelta, "I"); }
    if (pa === "Q2m" && t >= T.levanta + 0.45) { const s = Math.sin((t - T.levanta) * 3) * 0.03; p.manoI = [0.22, 0.95 + s, 0.05]; p.manoD = [-0.22, 0.95 - s, 0.05]; p.codoI = [1, 0.2, -0.2]; p.codoD = [-1, 0.2, -0.2]; }   // se estira
    p.t = t; bocaVoz(p, t, T.p15, ENV.p15, 0.6); return p;
  }
  if (pa === "Q4") {
    // recibe la arena y firma con el dedo en el celular de Cacho
    const hC = giroHacia(PEPE_Q4, CACHO_O);
    const p = poseEn(t, [[0, { x: PEPE_Q4.x, z: PEPE_Q4.z, giro: hC - 0.9, ...aC(-0.6, 0.0), ...FELIZ, ...BRAZOS.costado }], [T.firma - 0.4, { giro: hC - 0.3, ...aC(-0.2, 0.35), ...CARA.concentrada }, 0.3], [T.foto - 0.1, { ...aC(-0.4, 0.0), ...FELIZ }, 0.2]]);
    const kf = sg(t, T.firma - 0.3, T.firma) * (1 - sg(t, T.foto - 0.3, T.foto - 0.1));
    if (kf > 0) { CEL_CAM.updateMatrixWorld(true); manoA(pepe, p, CEL_CAM.localToWorld(V3(Math.sin((t - T.firma) * 9) * 0.02, 0.0, 0.03)), kf, "D"); p.dedoD = 1; }
    p.t = t; return p;
  }
  return lejos(2);
}
// ---- Cacho ----
function poseCacho(t, pa) {
  const enCab = pa === "P3" || pa === "P3h" || pa === "P3g" || pa === "P3c" || pa === "Q3" || pa === "Q3c";
  if (enCab) {
    CAMV.updateMatrixWorld(true);
    const w = enCamion(V3(CACHO_C.x, CACHO_C.y, CACHO_C.z));
    const giroCam = CAMV.rotation.y + Math.PI;
    const claves = pa === "Q3c" || pa === "Q3"
      ? [[0, { ...aC(0.3, 0.0), ...CARA.neutra }], [T.c16 - 0.25, { ...aC(0.75, 0.02), ...IRONICA, cejas: { alto: 0.35, ang: 0.05, asim: 0.6 } }, 0.3], [T.c16 + 0.7, { ...aC(0.55, 0.05), ...MEDIA }, 0.3]]
      : [[0, { ...aC(0.0, -0.32), ...DUDA, ojos: { abiertos: 0.85, y: 0.6 } }], [T.c3 + CORTE.c3, { ...aC(0.05, -0.38), ...DUDA, cejas: { alto: 0.5, ang: 0.3 }, ojos: { abiertos: 0.95, y: 0.7 } }, 0.25],
        [T.g4 + 0.3, { ...aC(0.35, -0.05), ...CARA.neutra }, 0.3], [T.p3c, { ...aC(0.62, 0.0), ...ABURRIDO, ojos: { abiertos: 0.7, tension: 0.4 } }, 0.01], [T.c5 + LEN.c5 + 0.25, { ...aC(0.35, 0.05), ...ABURRIDO, ojos: { abiertos: 0.6 } }, 0.4]];
    const p = poseEn(t, [[0, { x: w.x, y: w.y, z: w.z, giro: giroCam, sentado: 1, inclina: 0.04, ...BRAZOS.costado, ...claves[0][1] }], ...claves.slice(1)]);
    p.x = w.x; p.y = w.y; p.z = w.z; p.giro = giroCam;
    // la derecha en el volante, la izquierda en la ventanilla
    manoA(cacho, p, enCamion(V3(-0.42, CAMION.cab.piso + 0.98, CAMION.cab.z0 + 0.62)), 1, "D");
    manoA(cacho, p, enCamion(V3(-1.05, CAMION.cab.piso + 0.96, 0.05)), 1, "I");
    p.t = t; bocaVoz(p, t, T.c3, ENV.c3, 0.6); bocaVoz(p, t, T.c5, ENV.c5, 0.5); bocaVoz(p, t, T.c16, ENV.c16, 0.55); return p;
  }
  if (pa === "Q4") {
    const hP = giroHacia(CACHO_O, PEPE_Q4);
    const p = poseEn(t, [[0, { x: CACHO_O.x, z: CACHO_O.z, giro: hP + 0.2, ...aC(0.0, 0.3), ...MEDIA, ...BRAZOS.costado, manoD: [-0.1, 0.42, 0.42], codoD: [-0.8, -0.8, -0.2] }], [T.foto - 0.2, { ...aC(-0.1, 0.1), ...AMABLE }, 0.2]]);
    p.t = t; return p;
  }
  return lejos(4);
}
// ---- Tito ----
function poseTito(t, pa) {
  if (pa === "P5") {
    // en su obra, la pala llena en alto: "¡Gracias, Gustavo!" (buena onda)
    const p = poseEn(t, [[0, { x: TITO_O.x, z: TITO_O.z, giro: -1.25, ...aC(0.1, -0.05), ...FELIZ, ...BRAZOS.costado }]]);
    const s = t >= T.t9 ? Math.sin((t - T.t9) * 10) * 0.05 : 0;
    p.manoD = [-0.42 + s, 0.95, 0.15]; p.codoD = [-1, -0.3, 0.0]; p.dedoD = 0;
    p.t = t; bocaVoz(p, t, T.t9, ENV.t9, 0.65); return p;
  }
  if (pa === "Q5" || pa === "Q5g") {
    const p = poseEn(t, [[0, { x: TITO0.x, z: TITO0.z, giro: TITO0.giro, inclina: 0.14, ...aC(-0.15, -0.15), ...CARA.esperanza, ...BRAZOS.apoyado }],
      [T.g18 + 0.3, { ...aC(-0.2, -0.1), ...CARA.neutra, cejas: { alto: 0.3, ang: 0.2 } }, 0.3]]);
    const enTito = (dx, dy, dz) => { const g = TITO0.giro, c = Math.cos(g), sn = Math.sin(g); return V3(TITO0.x + dx * c + dz * sn, dy, TITO0.z - dx * sn + dz * c); };
    manoA(tito, p, enTito(0.2, Y + 0.04, 0.42), 1, "I"); manoA(tito, p, enTito(-0.2, Y + 0.04, 0.42), 1, "D");
    p.t = t; bocaVoz(p, t, T.t17, ENV.t17, 0.6); return p;
  }
  return lejos(6);
}
function posePeon(t, pa) {
  if (pa !== "P5") return lejos(8);
  // palea de la montaña a la hormigonera
  const f = (Math.sin((t - T.p5) * 4.2) + 1) / 2;
  const p = { x: PEON_O.x, z: PEON_O.z, giro: 0.9 - f * 1.4, inclina: 0.35 - f * 0.2, ...aC(0, 0.3), ...CARA.concentrada, ...BRAZOS.costado, t };
  p.manoD = [-0.12, 0.25 + f * 0.3, 0.42]; p.manoI = [0.05, 0.45 + f * 0.25, 0.32]; p.codoD = [-0.8, -0.8, 0]; p.codoI = [0.8, -0.8, 0];
  return p;
}

// =====================================================================================================
// RENDER
// =====================================================================================================
const _a = new THREE.Vector3();
const enManoDe = (obj, per, lado, off = V3(0, 0, 0)) => { const m = manoMundo(per, lado, _a); obj.position.copy(m).add(off); };
const DIA_BG = new THREE.Color(0xe4dfcf), TARDE_BG = new THREE.Color(0xf0dcc4), CIELO_BG = new THREE.Color(0xdde4e2);
function luces(lugar, cx = 0, cz = 0) {
  scene.environmentIntensity = 0.5; cielo.groundColor.set(0x8a8678);
  if (lugar === "afuera") {
    scene.background = CIELO_BG; cielo.color.set(0xf7f4ea); cielo.intensity = 1.9; relleno.intensity = 0.7; rim.intensity = 0.45; sol.intensity = 1.55; sol.color.set(0xfff4e2);
    Object.assign(sol.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9 }); sol.shadow.camera.updateProjectionMatrix();
    sol.position.set(cx + 5, 10, cz + 7); sol.target.position.set(cx, 0.6, cz); sol.target.updateMatrixWorld();
    relleno.position.set(cx + 1.5, 3.6, cz + 9); relleno.target.position.set(cx, 1, cz); relleno.target.updateMatrixWorld(); rim.position.set(cx - 4, 5, cz - 10);
    return;
  }
  Object.assign(sol.shadow.camera, { left: -4.5, right: 4.5, top: 4.5, bottom: -4.5 }); sol.shadow.camera.updateProjectionMatrix();
  relleno.position.set(1.5, 3.6, 9); relleno.target.position.set(0, 1, 0); relleno.target.updateMatrixWorld(); rim.position.set(-4, 5, -10);
  if (lugar === "manana") {
    scene.background = DIA_BG; cielo.color.set(0xf7f4ea); cielo.intensity = 1.75; relleno.intensity = 0.8; rim.intensity = 0.45; sol.intensity = 1.35; sol.color.set(0xfff4e2);
    sol.position.set(3.2, 6.5, 5); sol.target.position.set(-0.8, 0.6, 0); sol.target.updateMatrixWorld();
    return;
  }
  scene.background = TARDE_BG; cielo.color.set(0xf6e6d2); cielo.intensity = 1.6; relleno.intensity = 0.75; rim.intensity = 0.6; sol.intensity = 1.55; sol.color.set(0xffd9a8);
  sol.position.set(4.6, 3.6, 4.2); sol.target.position.set(-0.6, 0.6, -0.2); sol.target.updateMatrixWorld();
}
const OBRA_P = new Set(["P1", "P4", "P5", "Q2m", "Q4"]), CAMINO_P = new Set(["P3", "P3h", "P3g", "P3c", "Q3", "Q3c"]);
// dónde está el camión en cada plano
function ponerCamionPara(t, pa) {
  CAMV.visible = true; let incl = 0, carga = 1;
  if (pa === "P3" || pa === "P3h" || pa === "P3g" || pa === "P3c") ponerCamionEn(XK, 0, 0);
  else if (pa === "P5") { const u = sg(t, T.p5 + 0.3, P1 + 0.5); ponerCamionEn(XO + 6.0 + 9.0 * ei(u), 7.1, -Math.PI / 2); carga = 0; }
  else if (pa === "Q3" || pa === "Q3c") { const u = pa === "Q3c" ? 1 : eo(sg(t, T.q3, T.q3c + 0.1)); ponerCamionEn(XK, lerp(-19, -35.5, u), 0); }
  else if (pa === "Q4") { ponerCamionEn(XO - 1.0, 7.6, Math.PI); incl = eio(sg(t, T.descarga, T.descarga + 0.9)); carga = 1 - eo(sg(t, T.descarga + 0.4, T.descarga + 1.6)); }
  else { CAMV.visible = false; }
  ponerBatea(CAMV, incl, carga);
  return { incl, carga };
}
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const p2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual;
  const afuera = OBRA_P.has(pa) || CAMINO_P.has(pa);
  luces(afuera ? "afuera" : pa === "Q1" ? "tarde" : "manana", CAMINO_P.has(pa) ? XK : XO + 1, CAMINO_P.has(pa) ? (pa.startsWith("Q") ? -35 : 0) : 1.5);
  const cam = ponerCamionPara(t, pa);
  // ---- cámara ----
  if (pl[2]) ponerCam(catmull(pl[2], t), t);
  if (pa === "P3h") { HOJA.updateMatrixWorld(true); const h = HOJA.getWorldPosition(new THREE.Vector3()); const k = sg(t, T.p3h, T.grua); ponerCam([h.x + lerp(0.1, 0.06, k), h.y - lerp(0.3, 0.24, eo(k)), h.z + lerp(0.62, 0.5, eo(k)), h.x, h.y - 0.01, h.z, 38], t); }
  if (pa === "P2" && t >= T.vibra - 0.05) { CEL_GU.updateMatrixWorld(true); const c = CEL_GU.getWorldPosition(new THREE.Vector3()); const k = eio(sg(t, T.vibra + 0.05, T.p3)); const a = CP2(1); ponerCam([lerp(a[0], c.x + 0.04, k), lerp(a[1], c.y + 0.12, k), lerp(a[2], c.z + 0.28, k), lerp(a[3], c.x, k), lerp(a[4], c.y, k), lerp(a[5], c.z, k), lerp(44, 34, k)], t); }
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (VER === "portada") ponerCam([XO + 1.2, 1.65, 4.9, XO + 1.25, 1.05, 1.6, 44], t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  // ---- objetos del set ----
  MATE.visible = TERMO.visible = true; MATE.position.set(-1.72, Y, -0.14); TERMO.position.set(-1.95, Y, -0.18);
  TABLET.visible = p2; TABLET.position.set(pa === "C" ? -0.12 : -0.3, Y, 0.0); TABLET.rotation.y = pa === "Q5" || pa === "Q5g" ? Math.PI - 0.15 : 0.75; if (pa === "C") TABLET.rotation.y = -0.4;
  ponerTablet3D(t); pantallasCel(t, pa);
  HORM_T.userData.eje.rotation.y = t * 3.2; HORM_M.userData.eje.rotation.y = 0;
  PILA_M.visible = pa === "Q4"; if (PILA_M.visible) { const k = eo(sg(t, T.descarga + 0.35, T.descarga + 1.5)); PILA_M.scale.set(Math.max(0.01, 0.3 + 0.7 * k), Math.max(0.01, k), Math.max(0.01, 0.3 + 0.7 * k)); PILA_M.position.y = 0.47 * k; }
  BALDE.visible = pa !== "Q4";
  PIN.visible = pa === "Q3" || pa === "Q3c";
  if (PIN.visible) { const b = Math.sin(t * 4) * 0.08; const lleg = eo(sg(t, T.q3 + 0.2, T.q3 + 0.6)); PIN.position.set(EU_M.x + 0.9, (pa === "Q3c" ? 3.1 : 5.4) + b + (1 - lleg) * 4, EU_M.z + 1.4); PIN.rotation.y = t * 1.5; PIN.scale.setScalar(pa === "Q3c" ? 1.0 : 1.6); }
  // la pala de Pepe: apoyada en él (o caída cuando la suelta)
  { const cae = pa === "Q2m" ? ei(sg(t, T.levanta + 0.25, T.levanta + 0.6)) : 0; PALA_P.visible = pa === "P1" || pa === "P4" || pa === "Q2m";
    PALA_P.position.copy(PALA_PIE); PALA_P.rotation.set(lerp(PALA_INC, Math.PI / 2 - 0.04, cae), 0, 0); }
  // ---- personajes ----
  gustavo.poner(poseGustavo(t));
  monica.poner(poseMonica(t, pa));
  { const pp = posePepe(t, pa); pepe.poner(pp); }
  cacho.poner(poseCacho(t, pa));
  tito.poner(poseTito(t, pa));
  peonT.poner(posePeon(t, pa));
  const ver = (per, k) => Math.abs(per.raiz.position.x - LEJOS.x - k) > 0.01;
  gustavo.raiz.visible = !afuera && pa !== "Q5" && !pa.endsWith("i") && pa !== "Q1t" && pa !== "Q2c";
  monica.raiz.visible = ver(monica, 0) && (pa === "P1" || pa === "P4" || pa === "Q1" || pa === "Q2m");
  pepe.raiz.visible = ver(pepe, 2); cacho.raiz.visible = ver(cacho, 4) && pa !== "P3h"; tito.raiz.visible = ver(tito, 6); peonT.raiz.visible = ver(peonT, 8);
  if (pa === "P3g" && t > T.grua + 0.3) cacho.raiz.visible = true;
  // lo que llevan en la mano
  TUBO.visible = pa === "P2"; if (TUBO.visible) { enManoDe(TUBO, gustavo, "I", V3(0, 0.06, 0)); TUBO.rotation.set(0.1, gustavo.raiz.rotation.y + 0.3, 0.15); }
  CEL_GU.visible = pa === "P2"; if (CEL_GU.visible) { enManoDe(CEL_GU, gustavo, "D", V3(0, 0.07, 0.02)); CEL_GU.rotation.set(-0.75, gustavo.raiz.rotation.y, 0); CEL_GU.scale.setScalar(1.25); if (t >= T.vibra && t < T.vibra + 0.5) CEL_GU.position.x += Math.sin(t * 90) * 0.004; }
  CEL_MO.visible = monica.raiz.visible;
  if (CEL_MO.visible) {
    if (pa === "P1" || pa === "P4") { enManoDe(CEL_MO, monica, "D", V3(0, 0.05, 0)); CEL_MO.rotation.set(0, monica.raiz.rotation.y - Math.PI / 2, 0.2); }
    else { const a = manoMundo(monica, "I", new THREE.Vector3()), b = manoMundo(monica, "D", new THREE.Vector3()); const ry = monica.raiz.rotation.y; CEL_MO.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(Math.sin(ry) * 0.04, 0.07, Math.cos(ry) * 0.04)); CEL_MO.rotation.set(-0.55, ry, 0, "YXZ"); }
    CEL_MO.scale.setScalar(1.25);
  }
  CEL_CAM.visible = pa === "Q4"; if (CEL_CAM.visible) { enManoDe(CEL_CAM, cacho, "D", V3(0, 0.06, 0)); CEL_CAM.rotation.set(-0.9, cacho.raiz.rotation.y, 0, "YXZ"); CEL_CAM.scale.setScalar(1.35); }
  PALA_T.visible = pa === "P5"; if (PALA_T.visible) { enManoDe(PALA_T, tito, "D", V3(0, -0.85, 0)); PALA_T.rotation.set(0, tito.raiz.rotation.y, 0.1); }
  PALA_PE.visible = pa === "P5"; if (PALA_PE.visible) { const a = manoMundo(peonT, "D", new THREE.Vector3()), b = manoMundo(peonT, "I", new THREE.Vector3()); const d = b.clone().sub(a).normalize(); PALA_PE.position.copy(a).addScaledVector(d, -0.75); PALA_PE.quaternion.setFromUnitVectors(V3(0, 1, 0), d); }
  // ---- insertos ----
  const INS = { Q1t: INS_T, Q5i: INS_T, Q2c: INS_O, Q4i: INS_O }[pa];
  for (const I of [INS_T, INS_O]) I.g.visible = I === INS;
  if (INS) {
    if (INS === INS_T) dibujarTabInserto(t, pa); else dibujarCelInserto(t, pa);
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t); camera.updateMatrixWorld(true);
    const k = sg(t, pl[1], pl[1] + 1.4), kk = halfK();
    INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(kk * PXK * lerp(1.0, 1.035, eo(k)));
  }
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);

  // ---- tarjetas ----
  for (const k in GL) GL[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const boca = (per) => bocaPx(per);
    const uno = (k, ti, cx, cy, obj, hasta = 99) => { if (t >= ti - 0.04 && t < hasta) ponerGlobo(GL[k], cx, cy, ent(ti - 0.04), obj, 1); };
    const dos = (k, ti, cx, cy, obj, kc = k) => { if (t < ti - 0.04) return; const tc = ti + CORTE[kc]; if (t < tc) ponerGlobo(GL[k + "a"], cx, cy, ent(ti - 0.04), obj, 1); else ponerGlobo(GL[k], cx, cy, 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18)), obj, 1); };
    const rot = (k, ti, cy = 1790) => { if (t >= ti) ponerGlobo(GL[k], 540, cy, ent(ti), null, 1); };
    if (pa === "P1") dos("m1", T.m1, 640, 1250, boca(monica));
    if (pa === "P2") uno("g2", T.g2, 560, 430, boca(gustavo));
    if (pa === "P3") dos("c3", T.c3, 600, 1380, boca(cacho));
    if (pa === "P3h") { ponerGlobo(GL.c3, 540, 1560, 1, null, 1); rot("rotP3", T.rotP3, 330); }
    if (pa === "P3g") { CEL_CA.updateMatrixWorld(true); dos("g4", T.g4, 540, 1500, t < T.grua + 0.5 ? objPx(CEL_CA) : null); }
    if (pa === "P3c") uno("c5", T.c5, 560, 1420, boca(cacho));
    if (pa === "P4") { uno("m6", T.m6, 560, 430, boca(monica), T.g7 - 0.02); CEL_MO.updateMatrixWorld(true); uno("g7", T.g7, 380, 420, objPx(CEL_MO), T.m8 - 0.02); uno("m8", T.m8, 560, 420, boca(monica)); }
    if (pa === "P5") { uno("t9", T.t9, 560, 420, boca(tito)); rot("rotP5", T.rotP5, 1640); }
    if (pa === "Q1") { uno("g11", T.g11, 420, 380, boca(gustavo), T.m12 - 0.02); uno("m12", T.m12, 640, 380, boca(monica), T.g13 - 0.02); uno("g13", T.g13, 420, 380, boca(gustavo)); }
    if (pa === "Q1t") rot("rotQ1", T.rotQ1);
    if (pa === "Q2c") rot("rotQ2", T.rotQ2);
    if (pa === "Q2m") { uno("m14", T.m14, 640, 400, boca(monica), T.p15 - 0.02); uno("p15", T.p15, 460, 420, boca(pepe)); }
    if (pa === "Q3") rot("rotQ3", T.rotQ3, 1700);
    if (pa === "Q3c") uno("c16", T.c16, 560, 1420, boca(cacho));
    if (pa === "Q4") rot("rotQ4", T.foto - 0.1, 1700);
    if (pa === "Q4i") rot("rotQ4", T.q4i, 1790);
    if (pa === "Q5") dos("t17", T.t17, 420, 440, boca(tito));
    if (pa === "Q5g") dos("g18", T.g18, 560, 430, boca(gustavo));
    if (pa === "Q5i") rot("rotQ5", T.rotQ5);
  }
  renderer.render(scene, camera);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, cam: camera.position.toArray().map(r2), cacho: [cacho.raiz.position.x, cacho.raiz.position.y, cacho.raiz.position.z].map(r2) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
