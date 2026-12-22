// =====================================================================================================
// POSES
// =====================================================================================================
const aC = (giro = 0, asiente = 0, ladea = 0.03) => ({ cabeza: { giro, asiente, ladea }, ojos: { x: giro * 0.6, y: -asiente * 0.8, abiertos: 0.95 } });
const SERIO = { ...CARA.neutra, ojos: { abiertos: 0.9, tension: 0, feliz: 0 }, cejas: { alto: 0.12, ang: 0.22, asim: 0 }, boca: { sonrisa: 0.02, abierta: 0, ancho: 0.8 } };
const SECO = { ...CARA.neutra, ojos: { abiertos: 0.85, tension: 0.2, feliz: 0 }, cejas: { alto: -0.05, ang: -0.1 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.8 } };
const MEDIA = { ...CARA.neutra, ojos: { abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.15, ang: 0, asim: 0.5 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.0 } };
const AMABLE = { ...CARA.sonrisa, ojos: { abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.4, ang: 0.25, asim: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } };
const DUDA = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0.15, feliz: 0 }, cejas: { alto: 0.1, ang: 0.45, asim: 0.2 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.85 } };
const SEGURO = { ...CARA.neutra, ojos: { abiertos: 0.95, feliz: 0.15 }, cejas: { alto: 0.2, ang: 0.0, asim: 0 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 1.0 } };
const IRONICA = { ...CARA.neutra, ojos: { abiertos: 0.85, tension: 0.15, feliz: 0 }, cejas: { alto: 0.35, ang: -0.1, asim: 0.6 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.85 } };
const FELIZ = { ...CARA.feliz, ojos: { abiertos: 1, tension: 0, feliz: 0.28 }, boca: { sonrisa: 1, abierta: 0, ancho: 1.15 } };
const bocaVoz = (p, t, k, amp = 0.6, clave = k) => {
  const env = ENV[clave], t0 = T[k]; if (!env) return;
  if (t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca.abierta = Math.max(p.boca.abierta, cl(e * 1.1 - 0.05) * amp); }
  if (t >= t0 - 0.05 && t < t0 + env.length / 30 + 0.05) p.ojos.abiertos = Math.max(p.ojos.abiertos, 0.88);
};
const manoMundo = (per, lado, out = new THREE.Vector3()) => { per.raiz.updateMatrixWorld(true); return per.brazos[lado === "I" ? 0 : 1].mano.getWorldPosition(out); };
function aCuerpo(per, p, w) { per.poner(p); per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
const manoA = (per, p, w, k, lado = "D") => { if (k <= 0) return; const m = aCuerpo(per, p, w); const key = lado === "D" ? "manoD" : "manoI"; p[key] = p[key].map((v, i) => lerp(v, m[i], eio(Math.min(1, k)))); };
const oreja = (per, p, lado = "D") => { per.poner(p); per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(lado === "D" ? -0.3 : 0.3, 0.1, 0.05)); };
const hacia = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
// ---- lugares del living ----
const PE_S = { x: XL - 0.45, z: 0.7 }, MO_1 = { x: XL + 0.74, z: 0.45 }, GU_2 = { x: XL + 0.14, z: -0.3 }, GU_3 = { x: XL - 0.91, z: -0.6 }, MO_4 = { x: XL + 1.0, z: -0.45 }, TI_4 = { x: XL - 0.88, z: 0.35 };
const PE_1 = { x: XL - 0.5, z: 0.75 }, MO_Q1 = { x: XL + 0.62, z: -0.1 };
const GQ2 = { x: -1.12, z: 1.0 }, P13 = { x: -0.32, z: 1.0 };
const ALTA13 = 0.15 + 13 * (CJ.h + 0.002);
// la altura de la baldosa que Pepe apoya: baja y hace clac en tc
const bajaBal = (t, tc) => 0.3 * (1 - ei(sg(t, tc - 0.36, tc)));
// antes de bajar, la baldosa está sobre las rodillas de Pepe (k 1 → 0): el hueco queda a la vista
const enFalda = (t, tc) => 1 - eio(sg(t, tc - 0.4, tc - 0.13));   // primero se corre y se acuesta arriba; después baja
const balPos = (t, tc) => { const k = enFalda(t, tc); return V3(HX - 0.5 * k, -0.006 + 0.52 * (1 - ei(sg(t, tc - 0.36, tc))), HZ + 0.06 * k); };
// en la falda va parada, de cara a cámara y adelante del cuerpo; baja girando hasta quedar plana
const Q_FALDA = new THREE.Quaternion().setFromEuler(new THREE.Euler(1.56, 0.1, 0, "YXZ")), Q_PLANA = new THREE.Quaternion();
const balGiro = (t, tc) => Q_PLANA.clone().slerp(Q_FALDA, enFalda(t, tc));
// la maza (Q3): tirada con el mango al alcance de la derecha; la mano la busca, la levanta y golpea
const MAZA_G = V3(HX - 0.3, 0.06, HZ + 0.34);
// ---- Gustavo ----
function poseGustavo(t, pa) {
  if (LOCAL[pa]) {
    if (pa === "Q2") {
      const p = poseEn(t, [[0, { x: GQ2.x, z: GQ2.z, giro: 0.14, ...aC(0.12, 0.0), ...SEGURO, ...BRAZOS.costado }], [T.g14 + CORTE.g14 - 0.05, { ...aC(-0.12, -0.02, -0.04), ...AMABLE }, 0.2]]);
      const g = Math.abs(Math.sin(cl((t - T.palmea + 0.25) / 0.25, 0, 3) * Math.PI)) * 0.12 * (t < T.palmea + 0.5 ? 1 : 0);
      manoA(gustavo, p, V3(P13.x - 0.17, ALTA13 + 0.045 + g, P13.z + 0.08), 1, "I"); p.codoI = [0.5, 1, -0.6];
      p.t = t; bocaVoz(p, t, "g14", 0.55); return p;
    }
    if (pa === "C") {
      const p = poseEn(t, [[0, { x: G0.x, z: G0.z, giro: 0, ...aC(0.02, 0.02, 0.04), ...MEDIA, ...BRAZOS.apoyado }], [T.g21 + 0.6, { ...aC(0.04, 0.0, 0.0), ...AMABLE }, 0.4]]);
      p.ojos.x = 0; p.ojos.y = 0.05; p.t = t; bocaVoz(p, t, "g21"); return p;
    }
    // al teléfono (P1g, Q3g, Q3h): el tubo en la oreja izquierda (la de atrás)
    const p = poseEn(t, [[0, { x: G0.x, z: G0.z, giro: 0.12, ...aC(0.12, 0.03), ...SEGURO, ...BRAZOS.apoyado }], [T.q3g, { ...aC(0.1, 0.0, 0.06), ...DUDA, cejas: { alto: 0.4, ang: 0.1, asim: 0.7 } }, 0.01], [T.q3h, { ...aC(0.06, 0.05), ...AMABLE }, 0.01]]);
    manoA(gustavo, p, oreja(gustavo, p, "I"), 1, "I"); p.codoI = [1, -0.4, -0.1];
    p.t = t; bocaVoz(p, t, "g2"); bocaVoz(p, t, "g16"); bocaVoz(p, t, "g18"); return p;
  }
  if (pa === "P3k") { const u = eo(sg(t, T.p3k + 0.08, T.p3k + 0.45)); const p = { x: GU_3.x, z: GU_3.z, giro: 0.45, ...aC(0.15, 0.28 + 0.12 * Math.sin(u * Math.PI), 0.16 * u), ...SERIO, ...BRAZOS.costado, t }; return p; }
  // P2 · de pie con la caja abierta a la altura de la cintura
  const p = poseEn(t, [[0, { x: GU_2.x, z: GU_2.z - (pa === "P2r" ? 0.3 : 0), giro: 0.12, ...aC(-0.05, 0.32), ...SERIO, ...BRAZOS.ofrece(0.6, 0.12, 0.36) }], [T.g4 - 0.12, { ...aC(0.3, 0.02), ...SEGURO }, 0.2], [T.p2r + 0.01, { ...aC(0.0, 0.5), ...SERIO }, 0.01], [T.g6 - 0.1, { ...aC(0.22, 0.02, 0.05), ...DUDA, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.9 } }, 0.1], [T.g6 + 1.35, { ...aC(0.15, 0.2, 0.07) }, 0.3]]);
  p.codoI = [1, -0.6, -0.4]; p.codoD = [-1, -0.6, -0.4];
  p.t = t; bocaVoz(p, t, "g4", 0.55); bocaVoz(p, t, "g6", 0.55); return p;
}
// el celular en altavoz a la altura del pecho, en la derecha
const ALTAVOZ = { manoI: [0.29, -0.02, 0.06], manoD: [-0.13, 0.27, 0.33], codoD: [-0.9, -0.7, -0.2], dedoD: 0, dedoI: 0 };
// ---- Mónica ----
function poseMonica(t, pa) {
  if (pa === "Q4m" || pa === "Q4p") {   // en el brazo del sillón, el celular al pecho
    const p = poseEn(t, [[0, { x: SOF.x - 0.12, z: SOF.zb - 0.02, y: SOF.brazo - 0.5, sentado: 1, giro: -Math.PI / 2 + 0.5, ...aC(0.1, 0.25), ...MEDIA, ...BRAZOS.celular }], [T.m20 - 0.1, { ...aC(0.12, 0.02), ...FELIZ }, 0.2]]);
    p.t = t; bocaVoz(p, t, "m20"); return p;
  }
  if (pa.startsWith("Q1")) {
    const p = poseEn(t, [[0, { x: MO_Q1.x, z: MO_Q1.z, giro: -0.2, ...aC(-0.1, 0.25), ...MEDIA, ...BRAZOS.celular }], [T.m12 - 0.1, { ...aC(-0.02, 0.18), ...CARA.sorpresa, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.9 } }, 0.15], [T.m12 + CORTE.m12 - 0.1, { ...aC(-0.12, 0.0, 0.1), ...IRONICA }, 0.2]]);
    p.t = t; bocaVoz(p, t, "m12", 0.55); return p;
  }
  const am = AMUEB.has(pa), b = am || pa === "P3k" ? MO_4 : MO_1;
  if (am) {
    const p = poseEn(t, [[0, { x: b.x, z: b.z, giro: -0.38, ...aC(-0.35, 0.05), ...AMABLE, ...BRAZOS.costado }], [T.p4m, { ...aC(-0.2, 0.05, 0.06), ...SECO }, 0.01]]);
    p.manoD = [-0.05, 0.3, 0.27]; p.codoD = [-1, -0.5, 0]; p.manoI = [0.07, 0.25, 0.28]; p.codoI = [1, -0.5, 0];   // los brazos cruzados adelante
    p.t = t; bocaVoz(p, t, "m9", 0.5); return p;
  }
  if (pa.startsWith("Q3")) {
    const p = poseEn(t, [[0, { x: b.x + (pa === "Q3m" ? 0.16 : 0), z: b.z, giro: -0.4, ...aC(-0.15, 0.3), ...AMABLE, ...ALTAVOZ }], [T.m15 - 0.05, { ...aC(0.0, 0.05), ...FELIZ, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.05 } }, 0.2], [T.m17 - 0.02, { ...aC(0.05, 0.02, 0.06), ...FELIZ }, 0.1]]);
    p.t = t; bocaVoz(p, t, "m15"); bocaVoz(p, t, "m17", 0.55); return p;
  }
  if (pa === "P1" || pa === "P1m") {
    const p = poseEn(t, [[0, { x: b.x, z: b.z, giro: -0.42, ...aC(0.02, 0.1), ...IRONICA, ...ALTAVOZ }], [T.m3 - 0.2, { ...aC(-0.12, 0.3), ...IRONICA }, 0.2], [T.m3 + 0.35, { ...aC(0.02, 0.08, 0.05), ...IRONICA }, 0.2]]);
    p.t = t; bocaVoz(p, t, "m1", 0.55); bocaVoz(p, t, "m3", 0.5); return p;
  }
  // P2, P3 · sin el celular, los brazos cruzados: mira la prima
  const u = pa === "P3k" ? eo(sg(t, T.p3k + 0.12, T.p3k + 0.5)) : 0;
  const p = poseEn(t, [[0, { x: b.x + (pa === "P2r" ? 0.04 : 0), z: b.z - (pa === "P2r" ? 0.45 : 0), giro: -0.4, ...aC(-0.1, 0.32), ...SECO }], [T.p2r, { ...aC(-0.22, 0.5), ...SECO }, 0.01], [T.p2m, { ...aC(-0.02, 0.22), ...SECO, cejas: { alto: 0.1, ang: -0.2, asim: 0.5 } }, 0.05], [T.m5 + 0.2, { ...aC(0.06, 0.02, 0.05), ...IRONICA }, 0.15], [T.p3k, { ...aC(-0.35, 0.18), ...SECO }, 0.01]]);
  p.cabeza = { ...p.cabeza, ladea: p.cabeza.ladea - 0.16 * u, asiente: p.cabeza.asiente + 0.12 * Math.sin(u * Math.PI) };
  p.manoD = [-0.05, 0.3, 0.27]; p.codoD = [-1, -0.5, 0]; p.manoI = [0.07, 0.25, 0.28]; p.codoI = [1, -0.5, 0]; p.dedoD = 0; p.dedoI = 0;
  p.t = t; bocaVoz(p, t, "m5", 0.45); return p;
}
// ---- Pepe ----
const MAZA_P = {};   // dónde está la maza (la pone posePepe)
function posePepe(t, pa) {
  if (pa === "Q4p") {
    const p = poseEn(t, [[0, { x: SOF.x + 0.02, z: SOF.z + 0.16, y: SOF.asiento - 0.48, sentado: 1, piernasRectas: 1, giro: -Math.PI / 2, inclina: -0.16, ...aC(-0.35, 0.12), ...CARA.sonrisa, ...BRAZOS.costado }], [T.p19 - 0.04, { ...aC(-0.3, 0.02, 0.08), ...FELIZ }, 0.15]]);
    p.manoI = [0.34, 0.12, 0.18]; p.manoD = [-0.13, 0.3, 0.3]; p.codoD = [-1, -0.6, -0.1]; p.t = t; bocaVoz(p, t, "p19"); return p;
  }
  if (pa === "Q1" || pa === "Q1p") {   // la cinta de pared a pared: el cuerpo de la cinta en la izquierda, a la altura de la cintura
    const p = poseEn(t, [[0, { x: PE_1.x, z: PE_1.z, giro: 0.3, ...aC(0.1, 0.12), ...SEGURO, ...BRAZOS.costado }], [T.p11 - 0.05, { ...aC(0.12, 0.0), ...SEGURO }, 0.15], [T.p13 - 0.05, { ...aC(0.12, -0.02, 0.05), ...MEDIA }, 0.1]]);
    p.manoI = [0.16, 0.24, 0.34]; p.codoI = [1, -0.6, -0.2]; p.manoD = [-0.1, 0.22, 0.32]; p.codoD = [-1, -0.6, -0.2];
    p.t = t; bocaVoz(p, t, "p11"); bocaVoz(p, t, "p13", 0.55); return p;
  }
  if (pa === "P3k" || pa.startsWith("P4")) {   // parado sobre la baldosa, firme
    const p4 = pa !== "P3k";
    const p = poseEn(t, [[0, { x: HX, z: HZ, giro: 0, ...aC(0.0, 0.0), ...FELIZ, ...BRAZOS.costado }], [T.p4p + 0.12, { ...aC(0.05, 0.3), ...FELIZ }, 0.16], [T.p4p + 0.32, { ...aC(-0.05, 0.0, 0.05), ...FELIZ }, 0.16], [T.p4q, { ...aC(-0.02, 0.02, 0.05), ...FELIZ }, 0.01]]);
    if (p4) { p.manoD = [-0.12, 0.26, 0.31]; p.codoD = [-1, -0.7, -0.1]; }
    p.t = t; return p;
  }
  // sentado en el balde dado vuelta
  const tc = pa === "Q3" ? T.clac2 : pa === "P2" ? T.clac : -9;
  const cheat = pa === "P2r"; const p = poseEn(t, [[0, { x: PE_S.x + (cheat ? 0.03 : 0), z: PE_S.z - (cheat ? 0.5 : 0), y: -0.25, sentado: 1, giro: 0.3, inclina: 0.06, ...aC(0.12, 0.05), ...DUDA, ...BRAZOS.costado }],
    [T.p2, { ...aC(0.2, 0.0), ...CARA.concentrada }, 0.01], [T.p2r, { ...aC(0.16, -0.02), ...SERIO, ojos: { abiertos: 0.85, x: 0.4, y: -0.9 } }, 0.01], [T.p3, { ...aC(0.2, 0.3), ...SERIO }, 0.01], [T.p7 - 0.02, { ...aC(-0.12, -0.08, 0.06), ...FELIZ, cejas: { alto: 0.9, ang: 0.3 } }, 0.16],
    [T.q3, { ...aC(0.2, 0.0), ...CARA.concentrada }, 0.01], [T.maza + 0.2, { ...aC(0.05, 0.0, 0.05), ...FELIZ }, 0.25]]);
  if (pa === "P3") { p.inclina = 0.05; p.manoI = [0.2, 0.05, 0.34]; p.manoD = [-0.2, 0.05, 0.34]; if (t > T.p7 + 0.3) { p.manoI = [0.3, 0.18, 0.4]; p.dedoI = 1; p.codoI = [1, -0.5, -0.2]; } p.t = t; bocaVoz(p, t, "p7", 0.6); return p; }
  if (tc > 0) {   // apoya la baldosa: las dos manos en el borde de este lado, el torso adelante
    const u = pa === "Q3" ? 1 - eio(sg(t, tc + 0.2, tc + 0.4)) : 1 - sg(t, tc + 0.12, tc + 0.32), h = bajaBal(t, tc), bp = balPos(t, tc), kf = enFalda(t, tc); p.inclina = 0.06 + 0.4 * u * (1 - h / 0.3); p.cabeza = { ...p.cabeza, asiente: p.cabeza.asiente - 0.32 * u * (1 - h / 0.3) };
    if (u > 0) { const gb = balGiro(t, tc), enB = (x, y, z) => V3(x, y, z).applyQuaternion(gb).add(bp);   // las manos en los dos bordes; al bajar, la izquierda da la vuelta por el borde de arriba (no cruza la cara de la baldosa)
      manoA(pepe, p, kf > 0.6 ? enB(0.3, 0.03, lerp(-0.29, 0, (kf - 0.6) / 0.4)) : enB(lerp(-0.27, 0.3, kf / 0.6), 0.035, lerp(-0.2, -0.29, kf / 0.6)), u, "I"); manoA(pepe, p, enB(lerp(-0.27, -0.3, kf), 0.035, 0.14 * (1 - kf)), u, "D"); p.codoI = [1, lerp(0.2, -0.5, kf), -0.2]; p.codoD = [-1, lerp(0.2, -0.5, kf), -0.2]; }
    else { p.manoI = [0.22, 0.05, 0.34]; p.manoD = [-0.24, 0.1, 0.34]; }
    if (pa === "Q3" && t > tc + 0.04) {
      const b1 = eio(sg(t, tc + 0.04, tc + 0.18)), b2 = eio(sg(t, tc + 0.2, tc + 0.38)), g = ei(sg(t, T.maza - 0.13, T.maza)), v = eo(sg(t, T.maza, T.maza + 0.18)), a = t < T.maza ? g : 1 - v * 0.8;
      const w = V3(HX - 0.27, 0.03, HZ + 0.14).lerp(MAZA_G, b1).lerp(V3(HX - 0.36, 0.42 - 0.2 * a, HZ + 0.02), b2);
      p.codoD = [-1, 0.1, -0.2]; manoA(pepe, p, w, 1 - sg(t, T.maza + 0.4, T.maza + 0.65), "D");
    }
  } else { p.manoI = [0.22, 0.02, 0.36]; p.manoD = [-0.2, 0.1, 0.36]; p.codoD = [-1, -0.5, -0.2]; }
  p.t = t; return p;
}
// ---- Tito ----
function poseTito(t, pa) {
  const q4 = pa === "Q4", t0 = q4 ? T.t8b : T.t8, k = q4 ? "t8b" : "t8";
  const u = q4 ? 1 : eio(sg(t, t0 - 0.35, t0 + 0.35));
  const p = poseEn(t, [[0, { x: TI_4.x, z: TI_4.z, giro: 0.4, ...aC(0.1, 0.35), ...FELIZ }], [t0 + 0.9, { ...aC(-0.1, 0.12), ...FELIZ }, 0.3], [t0 + CORTE.t8 - 0.12, { ...aC(q4 ? 0.42 : 0.3, q4 ? 0.08 : 0.05, 0.08), ...CARA.esperanza, cejas: { alto: 0.7, ang: 0.35, asim: 0.3 } }, 0.2]]);
  Object.assign(p, BRAZOS.ofrece(0.42, 0.16, 0.36)); p.codoI = [1, -0.7, -0.3]; p.codoD = [-1, -0.7, -0.3];
  p.x = lerp(TI_4.x - 0.1, TI_4.x, u); p.z = lerp(TI_4.z - 0.12, TI_4.z, u); if (u > 0 && u < 1 && !q4) p.paso = 0.7;
  p.t = t; bocaVoz(p, t, k, 0.6, "t8"); return p;
}
