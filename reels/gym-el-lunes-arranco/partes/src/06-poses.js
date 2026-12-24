// =====================================================================================================
// POSES
// =====================================================================================================
const cara = (ojos, cejas, boca) => ({ ojos: { abiertos: 1, tension: 0, feliz: 0, x: 0, y: 0, ...ojos }, cejas: { alto: 0, ang: 0, asim: 0, ...cejas }, boca: { sonrisa: 0, abierta: 0, ancho: 1, ...boca } });
const E_ = {
  convencido: cara({ feliz: 0.25 }, { alto: 0.35, ang: 0.05 }, { sonrisa: 0.8, ancho: 1.12 }),
  amable: cara({ abiertos: 0.95, feliz: 0.15 }, { alto: 0.3, ang: 0.1 }, { sonrisa: 0.4 }),
  seco: cara({ abiertos: 0.8 }, { alto: 0.0, asim: 0.5 }, { sonrisa: 0.0, ancho: 0.9 }),
  poker: cara({ abiertos: 0.74, tension: 0.15 }, { alto: -0.1, ang: 0.1 }, { sonrisa: -0.25, ancho: 0.9 }),
  resignado: cara({ abiertos: 0.62, tension: 0.4 }, { alto: 0.25, ang: 0.6 }, { sonrisa: -0.45, ancho: 0.9 }),
  asombro: cara({}, { alto: 1, ang: 0.2 }, { sonrisa: 0.3, abierta: 0.25, ancho: 0.9 }),
  euforia: cara({}, { alto: 0.9, ang: 0.0 }, { sonrisa: 0.9, abierta: 0.3, ancho: 1.15 }),
  lee: cara({ abiertos: 0.95, y: -0.55 }, { alto: 0.35, ang: 0.15 }, { sonrisa: 0.1, ancho: 0.9 }),
  duda: cara({ abiertos: 0.95 }, { alto: 0.55, ang: 0.45, asim: 0.4 }, { sonrisa: -0.15, ancho: 0.85 }),
  sereno: cara({ abiertos: 0.86, feliz: 0.1 }, { alto: 0.3, ang: 0.3 }, { sonrisa: 0.25, ancho: 0.95 }),
  picaro: cara({ abiertos: 0.92, feliz: 0.35 }, { alto: 0.3, asim: 0.55 }, { sonrisa: 0.7, ancho: 1.05 }),
  susto: cara({}, { alto: 1, ang: 0.6 }, { sonrisa: -0.35, abierta: 0.05, ancho: 0.8 }),
  dormido: cara({ abiertos: 0.03 }, { alto: 0.2, ang: 0.2 }, { sonrisa: 0.15, abierta: 0.05, ancho: 0.85 }),
  despierta: cara({ abiertos: 0.62, tension: 0.3, y: -0.4 }, { alto: 0.3, ang: 0.4 }, { sonrisa: 0.0, ancho: 0.9 }),
  feliz: cara({ abiertos: 0.95, feliz: 0.4 }, { alto: 0.55, ang: 0.35 }, { sonrisa: 0.95, abierta: 0.22, ancho: 1.15 }),
  contento: cara({ abiertos: 0.95, feliz: 0.15 }, { alto: 0.35, ang: 0.2 }, { sonrisa: 0.45 }),
};
const CO_D = BRAZOS.costado.manoD, CO_I = BRAZOS.costado.manoI;
const LEJOS = { x: 500, z: 500 };
const lejos = (n = 0) => ({ x: LEJOS.x + n * 1.5, z: LEJOS.z, giro: 0, ...BRAZOS.costado });
const fuera = (t, n) => { const p = poseEn(t, [[0, lejos(n)]]); p.t = t; return p; };
const ySentado = (per, asiento) => asiento - per.CADERA * (per.cfg.alto ?? 1);
// ---- en la bici: pies en los pedales, manos al manubrio ----
const CAD = 1.2;
const FASE0 = (n) => 1.1 + n * 0.83;
function enLaBici(per, b, t, base, { fase = 1.2, inclina = 0.1, manos = true, bob = 0 } = {}) {
  const al = per.cfg.alto ?? 1, ry = BICI.asiento - per.CADERA * al + 0.005, zh = -0.07;
  const w = enBici(b, 0, ry, zh);
  const pz = (l) => { const [z, y] = pedalEn(fase, l); return [z - zh, y - ry]; };
  const p = poseEn(t, [[0, { ...base[0][1], x: w.x, y: w.y + bob, z: w.z, giro: b.rotation.y, sentado: 1, inclina }], ...base.slice(1)]);
  Object.assign(p, { x: w.x, y: w.y + bob, z: w.z, giro: b.rotation.y, sentado: 1, pies: { I: pz("I"), D: pz("D") } });
  if (manos) { const [my, mz] = BICI.manubrio; manoA(per, p, enBici(b, 0.17, my + 0.03, mz - 0.01), 1, "I"); p.codoI = [0.9, -0.7, -0.4]; manoA(per, p, enBici(b, -0.17, my + 0.03, mz - 0.01), 1, "D"); p.codoD = [-0.9, -0.7, -0.4]; }
  p.t = t; return p;
}
const pedaleo = (t, n, desde) => (t >= desde ? FASE0(n) + 2 * Math.PI * CAD * (t - desde) : FASE0(n));
const pedalea = (t, n, desde, extra = {}) => { const f = pedaleo(t, n, desde); return { fase: f, inclina: 0.24, bob: Math.abs(Math.sin(f)) * 0.012, ...extra }; };
// ---- dónde está cada uno ----
const LP = { x: XC - 0.49, z: 1.02, giro: 0.62 }, MP = { x: XC + 0.56, z: 0.82, giro: -0.5 };       // la vereda, el plano a dos (P1, P2, Q3)
const LP4 = { x: XC - 0.46, z: 1.02, giro: 0.7 };
const DEDO_UP = { manoI: [0.38, 0.5, 0.26], codoI: [0.9, -1, 0.1], dedoI: 1 };
const BIZ_MANO = { manoD: [-0.36, 0.14, 0.25], codoD: [-0.8, -0.8, -0.1] };
const enP1 = (t) => t < T.p3, enQ3 = (t) => t >= T.q3 && t < T.q4;
// Leandro en ropa de gimnasio
function poseLeandroG(t, pa) {
  if (pa === "Q3m") return fuera(t, 0);
  if (enP1(t) || enQ3(t)) {
    const q = enQ3(t), a = q ? T.q3 : 0, l1 = q ? T.l1b : T.l1, m2 = q ? T.m2b : T.m2, l3 = q ? T.l3b : T.l3;
    const claves = [
      [a, { x: LP.x, z: LP.z, giro: LP.giro, ...aC(0.18, -0.02, 0.04), ...E_.convencido, ...BRAZOS.costado, ...BIZ_MANO, manoI: [0.36, 0.42, 0.28], codoI: [0.9, -1, 0.1], dedoI: 1 }],
      [l1 + 0.72, { ...DEDO_UP }, 0.22],
      [m2 - 0.02, { ...aC(0.22, 0.03, -0.02), manoI: [0.34, 0.36, 0.28], dedoI: 0.7 }, 0.25],
      [l3 - 0.02, { ...aC(0.12, -0.05, 0.09), ...E_.convencido, ojos: { abiertos: 1, feliz: 0.35 }, ...DEDO_UP, manoI: [0.4, 0.56, 0.24] }, 0.14],
    ];
    if (!q) claves.push([T.p2b, { ...aC(0.2, 0, 0.0), ...DEDO_UP, giro: LP.giro + 0.06 }, 0.01], [T.p2c, { ...aC(0.1, -0.03, 0.1), ...DEDO_UP, manoI: [0.4, 0.58, 0.24], giro: LP.giro - 0.05 }, 0.01]);
    else claves.push(
      [T.muestra + 0.3, { ...aC(0.2, 0.12, 0.0), ...E_.lee, manoI: [0.33, 0.3, 0.2], dedoI: 0 }, 0.3],
      [T.m12 + 0.6, { ...aC(0.22, 0.0, 0.03), ...E_.susto }, 0.2],
      [T.q3e, { ...aC(0.1, 0.1, 0.0), ...E_.susto, manoI: [0.32, -0.05, -0.14], manoD: [-0.36, 0.05, 0.1] }, 0.01],
      [T.q3l, { ...aC(0.25, 0.22, 0.05), ...E_.susto }, 0.01],
      [T.q3l + 0.34, { ...aC(-0.35, 0.0, 0.0), ...E_.duda }, 0.16],
      [T.entra, { ...aC(0.0, 0.0, 0.0), ...E_.contento, giro: 2.55 }, 0.18]);
    const p = poseEn(t, claves);
    if (q && t > T.entra) { const u = sg(t, T.entra - 0.02, T.q4 + 0.12); p.x = lerp(LP.x, XC + 0.0, eio(Math.min(1, u * 1.5))); p.z = lerp(LP.z, -0.75, u); p.giro = lerp(2.55, Math.PI, eo(u)); p.paso = 1; p.pasoVel = 13; }
    p.t = t; bocaVoz(p, t, l1, ENV.l1, 0.7); bocaVoz(p, t, l3, ENV.l3, 0.7); return p;
  }
  if ((t >= T.p3 && t < T.p3b) || (t >= P2 && t < T.q2)) {
    const q = t >= P2, a = q ? P2 : T.p3;
    const base = { x: XG - 0.06, z: SOFA.z + 0.13, y: ySentado(leandroG, SOFA.y), giro: 0.08, sentado: 1 };
    const claves = [
      [a, { ...base, inclina: -0.2, ...aC(0.05, 0.42, 0.05), ...E_.lee, ojos: { abiertos: 0.7, y: -0.6 }, manoD: [-0.22, 0.26, 0.33], codoD: [-1, -0.6, 0], manoI: [0.24, 0.06, 0.24], dedoD: 0.3 }],
      [a + 0.36, { inclina: 0.06, y: base.y + 0.03, ...aC(0.02, 0.06, 0.0), ...E_.asombro, manoD: [-0.25, 0.4, 0.34], manoI: [0.24, 0.16, 0.3] }, 0.16],
      [a + 0.8, { y: base.y, ...aC(0.02, 0.22, 0.03), ...E_.asombro, ojos: { abiertos: 1, y: -0.55 } }, 0.25],
    ];
    if (!q) claves.push([T.p3v, { ...aC(0.0, -0.04, 0.0), ...E_.euforia }, 0.01]);
    else claves.push(
      [T.q1v, { inclina: -0.08, ...aC(0.0, 0.26, 0.05), ...E_.picaro, ojos: { abiertos: 0.95, y: -0.55, feliz: 0.35 }, manoD: [-0.23, 0.36, 0.35] }, 0.01],
      [T.l10 - 0.06, { inclina: 0.02, ...aC(0.0, 0.2, 0.0), ...E_.lee, cejas: { alto: 0.8, ang: 0.4 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.8 } }, 0.24],
      [T.l10 + CORTE.l10 - 0.1, { ...aC(0.0, -0.04, -0.03), ...E_.susto, manoI: [0.16, 0.3, 0.32] }, 0.25]);
    const p = poseEn(t, claves);
    if (!q && t >= T.p3v) {   // se levanta de un salto y sale corriendo por la izquierda
      const s = eio(sg(t, T.p3v + 0.16, T.p3v + 0.42)), g = eio(sg(t, T.p3v + 0.3, T.p3v + 0.5)), c = sg(t, T.p3v + 0.4, T.p3v + 1.15);
      p.sentado = 1 - s; p.y = lerp(base.y, 0, s) + 0.1 * Math.sin(Math.PI * sg(t, T.p3v + 0.16, T.p3v + 0.5)); p.z = lerp(base.z, 0.3, eio(sg(t, T.p3v + 0.12, T.p3v + 0.44))); p.giro = lerp(0.08, -1.25, g); p.inclina = lerp(0.2, 0.26, s);
      p.x = base.x - 2.6 * ei(c) - 0.5 * c; p.paso = c > 0 ? 1.1 : 0; p.pasoVel = 20;
      p.manoI = lerp3(p.manoI, [0.24, 0.42, 0.3 * Math.sin(t * 20)], s); p.manoD = lerp3(p.manoD, [-0.24, 0.5, 0.28 - 0.1 * Math.sin(t * 20)], s); p.cabeza.giro = lerp(0, 0.35, g); p.cabeza.asiente = -0.05;
    }
    p.t = t; if (!q) bocaVoz(p, t, T.l4, ENV.l4, 0.8); else { bocaVoz(p, t, T.l9, ENV.l9, 0.6); bocaVoz(p, t, T.l10, ENV.l10, 0.7); } return p;
  }
  if (t >= T.p3b && t < T.p4) {
    // de noche frente a la puerta: mira el reloj de la muñeca izquierda, mira el cartel
    const p = poseEn(t, [
      [T.p3b, { x: XC - 0.46, z: 1.25, giro: 1.95, ...aC(0.35, -0.02, 0.0), ...E_.duda, ...BRAZOS.costado, manoD: [-0.27, 0.02, 0.14], respira: 3 }],
      [T.reloj, { ...aC(-0.12, 0.42, 0.0), ...E_.lee, manoI: [0.1, 0.5, 0.33], codoI: [1, -0.5, 0.1] }, 0.28],
      [T.reloj + 0.72, { ...aC(0.35, -0.08, -0.1), ...E_.duda, manoI: [0.24, 0.12, 0.22] }, 0.26]]);
    p.t = t; return p;
  }
  if (t >= T.q4) {
    const base = [[0, { ...aC(0.1, -0.06, 0.05), ...E_.feliz }],
      [T.l13 + 0.5, { ...aC(-0.1, -0.02, -0.04), ...E_.feliz }, 0.3], [T.q4b, { ...aC(-0.1, -0.05, 0.05), ...E_.feliz }, 0.3]];
    const p = enLaBici(leandroG, BICIS[4], t, base, pedalea(t, 5, T.q4 - 2, { inclina: 0.2 }));
    p.respira = 3.2; p.t = t; bocaVoz(p, t, T.l13, ENV.l13, 0.75); return p;
  }
  return fuera(t, 0);
}
const lerp3 = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
// Leandro con campera (P4 y P4c)
function poseLeandroC(t, pa) {
  if (t < T.p4 || t >= P1) return fuera(t, 1);
  if (pa === "P4m" || pa === "P4i") return fuera(t, 1);
  if (pa === "P4c") {
    const u = t - T.p4c, p = poseEn(t, [[0, { x: XC - 1.55 - 0.75 * u, z: 1.25, giro: -Math.PI / 2 - 0.12, ...aC(0.1, 0, 0), ...E_.convencido, ...BRAZOS.costado, manoD: [-0.27, 0.0, 0.1] }], [T.l1c + 0.2, { manoI: [0.3, 1.02, 0.05], codoI: [1, 0.2, 0], dedoI: 1 }, 0.22]]);
    p.paso = 0.75; p.pasoVel = 9.5; p.x = XC - 1.55 - 0.75 * u; p.t = t; return p;
  }
  const p = poseEn(t, [
    [T.p4, { x: LP4.x, z: LP4.z, giro: LP4.giro, ...aC(0.1, 0, 0.03), ...E_.amable, ...BRAZOS.costado, manoI: [0.3, 0.25, 0.25] }],
    [T.l5 + CORTE.l5, { ...aC(-0.12, -0.02, -0.04), ...E_.duda, manoI: [0.36, 0.45, 0.28], codoI: [0.9, -0.8, 0], dedoI: 1 }, 0.25],
    [T.m6 - 0.05, { ...aC(0.15, 0.0, 0.0), ...E_.amable, manoI: [0.3, 0.1, 0.12], dedoI: 0 }, 0.25],
    [T.p4l, { giro: 0.62, ...aC(0.12, 0.0, 0.0), ...E_.sereno, manoI: CO_I, manoD: CO_D }, 0.01],
    [T.p4l + 0.3, { ...aC(0.05, 0.2, 0.02), ...E_.duda, ojos: { abiertos: 0.8, y: -0.6, x: 0.2 }, manoD: [-0.06, 0.34, 0.26], codoD: [-0.9, -0.6, 0] }, 0.22],
    [T.l7 - 0.04, { ...aC(0.14, -0.02, 0.06), ...E_.sereno }, 0.18],
    [T.l7 + CORTE.l7, { ...aC(0.16, 0.02, 0.1), ...E_.sereno, boca: { sonrisa: 0.45, abierta: 0, ancho: 1 } }, 0.25]]);
  p.t = t; bocaVoz(p, t, T.l5, ENV.l5, 0.65); bocaVoz(p, t, T.l7, ENV.l7, 0.6); return p;
}
// Mauro de gimnasio
function poseMauroG(t, pa) {
  if (enP1(t) || enQ3(t)) {
    const q = enQ3(t), a = q ? T.q3 : 0, m2 = q ? T.m2b : T.m2, l3 = q ? T.l3b : T.l3;
    const claves = [
      [a, { x: MP.x, z: MP.z, giro: MP.giro, ...aC(-0.2, 0, 0.0), ...E_.amable, ...BRAZOS.costado, manoI: [0.16, 0.36, 0.26], codoI: [0.9, -0.6, 0], respira: 1 }],
      [m2 - 0.04, { ...aC(-0.24, 0.03, -0.05), ...E_.amable, manoD: [-0.32, 0.26, 0.26], codoD: [-0.8, -0.8, 0] }, 0.22],
      [l3 + 0.25, { ...aC(-0.2, 0.0, 0.0), ...E_.seco, manoD: CO_D }, 0.22]];
    if (!q) claves.push([T.p2, { ...aC(-0.22, 0.0, 0.03), ...E_.seco, manoI: [0.16, 0.36, 0.26] }, 0.01], [T.p2b, { ...aC(-0.12, 0.04, 0.0), ...E_.poker, manoI: CO_I }, 0.01], [T.p2c, { ...aC(0.28, 0.0, 0.0), ...E_.poker, ojos: { abiertos: 0.7, x: 0.0, tension: 0.2 }, manoI: CO_I }, 0.01]);
    else claves.push(
      [T.muestra, { ...aC(-0.2, 0.0, 0.05), ...E_.picaro, manoI: CO_I, manoD: [-0.3, 0.46, 0.4], codoD: [-0.9, -0.7, 0.1] }, 0.25],
      [T.m12 + CORTE.m12 - 0.05, { ...aC(-0.12, 0.05, 0.09), ...E_.picaro }, 0.2],
      [T.q3e, { ...aC(-0.2, 0.1, 0.0), ...E_.picaro, x: XC + 0.3, z: 0.98, giro: -0.95 }, 0.01],
      [T.q3l, { x: MP.x + 0.02, z: MP.z, giro: MP.giro - 0.1, ...aC(-0.15, 0.0, 0.05), ...E_.picaro, manoD: [-0.2, 0.42, 0.34], manoI: CO_I }, 0.01],
      [T.entra + 0.1, { ...aC(-0.1, 0.0, 0.05), ...E_.contento }, 0.25]);
    const p = poseEn(t, claves);
    if (q && t >= T.q3e && t < T.q3l) { const m = ripMano(t); mauroG.poner(p); mauroG.raiz.updateMatrixWorld(true); const v = mauroG.cuerpo.worldToLocal(m.clone()); p.manoD = [v.x, v.y, v.z]; p.codoD = [-0.6, -1, 0.2]; p.dedoD = 0; }
    p.t = t; bocaVoz(p, t, m2, ENV.m2, 0.6); if (q) bocaVoz(p, t, T.m12, ENV.m12, 0.65); return p;
  }
  if (t >= T.p4 && t < P1) {
    const c = pa === "P4c";
    const p = poseEn(t, [
      [T.p4, { x: MP.x, z: MP.z, giro: MP.giro, ...aC(-0.18, 0, 0), ...E_.amable, ...BRAZOS.costado, manoI: [0.12, 0.3, 0.3], codoI: [0.9, -0.6, 0], dedoI: 0 }],
      [T.p4m - 0.02, { giro: MP.giro + 0.1, ...aC(-0.6, 0.02, 0.0), ...E_.duda }, 0.2],
      [T.m6 + CORTE.m6 - 0.08, { ...aC(-0.1, -0.03, 0.05), ...E_.contento, cejas: { alto: 0.7, ang: 0.1 }, manoD: [-0.3, 0.34, 0.3], codoD: [-0.8, -0.8, 0] }, 0.22],
      [T.p4c, { x: XC + 0.35, z: 1.2, giro: -0.95, ...aC(-0.45, 0, 0), ...E_.seco, manoD: CO_D, manoI: [0.12, 0.3, 0.3] }, 0.01],
      [T.m8 - 0.06, { giro: 0.7, ...aC(0.36, 0.02, 0.0), ...E_.poker }, 0.24]]);
    void c; p.t = t; bocaVoz(p, t, T.m6, ENV.m6, 0.6); bocaVoz(p, t, T.m8, ENV.m8, 0.55); return p;
  }
  if (t >= T.q4 && t < T.c) {
    const base = [[0, { ...aC(0.1, 0.3, 0.0), ...E_.seco, ojos: { abiertos: 0.7, y: -0.5 } }], [T.m14 + 0.55, { ...aC(0.16, 0.0, 0.06), ...E_.picaro }, 0.22]];
    const p = enLaBici(mauroG, BICI_P, t, base, pedalea(t, 0, T.q4 - 2));
    p.t = t; bocaVoz(p, t, T.m14, ENV.m14, 0.6); return p;
  }
  if (t >= T.c) {
    const p = poseEn(t, [[T.c - 0.3, { x: 0.02, y: TAR.h, z: -3.86, giro: Math.PI, ...aC(0.0, 0.0, 0.04), ...E_.amable, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 }, ...BRAZOS.costado, manoD: [-0.36, 0.6, 0.26], codoD: [-1, -0.7, 0], manoI: [0.3, 0.12, 0.12] }], [T.palabra + 0.1, { ...aC(0.0, 0.06, -0.03), cejas: { alto: 0.55, ang: 0.05 } }, 0.25], [T.palabra + 1.0, { ...aC(0.02, 0.0, 0.05) }, 0.4]]);
    p.t = t; bocaVoz(p, t, T.m15, ENV.m15, 0.65); return p;
  }
  return fuera(t, 2);
}
// Mauro en pijama (Q2)
function poseMauroP(t) {
  if (t < T.q2 || t >= T.q3) return fuera(t, 3);
  if (t < T.q2m) {   // dormido, sentado contra el respaldo
    const p = poseEn(t, [[0, { x: XD + 0.22, z: CAMA.z0 + 0.42, y: ySentado(mauroP, 0.56), giro: 0.1, sentado: 1, piernasRectas: 1, inclina: -0.2, ...aC(0.2, 0.24, 0.3), ...E_.dormido, manoI: [0.24, 0.12, 0.22], manoD: [-0.24, 0.12, 0.22], respira: 2.2 }]]);
    p.boca.abierta = 0.04 + 0.1 * Math.max(0, Math.sin((t - T.q2) * 4.5)); p.t = t; return p;
  }
  const p = poseEn(t, [
    [T.q2m, { x: XD + 0.1, z: CAMA.z0 + 0.5, y: ySentado(mauroP, 0.56), giro: 0.12, sentado: 1, piernasRectas: 1, inclina: -0.04, ...aC(0.0, 0.26, 0.03), ...E_.despierta, manoD: [-0.16, 0.42, 0.36], codoD: [-0.9, -0.6, 0], manoI: [0.24, 0.12, 0.24], dedoD: 0.3 }],
    [T.m11 + 0.35, { ...aC(0.0, 0.2, -0.03), ...E_.despierta, ojos: { abiertos: 0.85, y: -0.45 }, cejas: { alto: 0.6, ang: 0.3 } }, 0.25],
    [T.m11 + CORTE.m11 - 0.04, { inclina: 0.08, ...aC(0.0, 0.04, 0.0), ...E_.asombro, boca: { sonrisa: 0.2, abierta: 0.1, ancho: 0.95 }, manoD: [-0.18, 0.46, 0.36] }, 0.16]]);
  p.t = t; bocaVoz(p, t, T.m11, ENV.m11, 0.65); return p;
}
function poseSocio(per, i, t, pa) {
  const e = EN_BICI.find(([q]) => q === per);
  if (t < T.q4 || !e || (pa === "Q4" && e[1] <= 2) || (pa === "Q4b" && e[1] <= 4)) return fuera(t, 5 + i);
  const n = e[1], p = enLaBici(per, BICIS[n - 1], t, [[0, { ...aC(0.12 * Math.sin(n * 1.7), -0.05), ...E_.contento }]], pedalea(t, n, T.q4 - 2));
  p.t = t; return p;
}
// ---- la etiqueta: dónde cuelga y el tirón (Q3e) ----
const OJAL = V3(-0.07, 0.45, 0.168);     // el ojal en el cuerpo de Leandro: el cuello, del lado de la cámara
const ojalW = () => { leandroG.raiz.updateMatrixWorld(true); return leandroG.cuerpo.localToWorld(OJAL.clone()); };
function ripMano(t) {   // la mano de Mauro en el tirón: agarra el borde de abajo y tira para la derecha
  const o = ojalW(), a = V3(o.x + 0.045, o.y - 0.235, o.z + 0.05), u = sg(t, T.ras - 0.05, T.ras + 0.16);
  const pre = 0.03 * eio(sg(t, T.q3e + 0.12, T.ras - 0.05));
  return a.add(V3(pre + 0.2 * eo(u), -0.03 * pre + 0.05 * Math.sin(u * Math.PI) - 0.04 * u, 0.1 * u));
}
