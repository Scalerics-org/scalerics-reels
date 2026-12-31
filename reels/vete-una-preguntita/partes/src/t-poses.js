// =====================================================================================================
// POSES
// =====================================================================================================
const SECA = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0.1 }, cejas: { alto: 0.05, ang: -0.05 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 } };
const RARO = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.25, ang: 0.0, asim: 0.55 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.85 } };
const ATENTO = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.4, ang: 0.25 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 1 } };
const PERDIDO = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.6, ang: 0.5, asim: 0.5 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.85 } };
const SEGURO = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.45, ang: 0.0 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1 } };
const VENCIDO = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0.15 }, cejas: { alto: 0.4, ang: 0.8 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.85 } };
const HABLA = {
  gerardo: [["g1", T.g1], ["g3", T.g3], ["g1", T.g1b], ["g13", T.g13]], bruno: [["b11", T.b11], ["b18", T.b18]], walter: [["w4", T.w4], ["w6", T.w6], ["w4", T.w4b], ["w8", T.w8], ["w16", T.w16]],
  ines: [["i2", T.i2], ["i5", T.i5], ["i7", T.i7], ["i2", T.i2b], ["i14", T.i14], ["i19", T.i19]], graciela: [["gr9", T.gr9], ["gr12", T.gr12], ["gr15", T.gr15]],
};
const hablarVoz = (quien, p, t, k) => { for (const [v, t0] of HABLA[quien]) bocaVoz(p, t, t0, ENV[v], k); };
const mira = (x, y, ab = 1) => ({ ojos: { abiertos: ab, x, y } });
const parpa = (t, ...L) => { let k = 1; for (const tb of L) if (t > tb && t < tb + 0.16) k = Math.min(k, 1 - Math.sin(((t - tb) / 0.16) * Math.PI)); return k; };
const lw = (per, v) => per.cuerpo.localToWorld(V3(...v)), dw = (per, x, y, z) => V3(x, y, z).applyQuaternion(per.cuerpo.getWorldQuaternion(new THREE.Quaternion()));
// ---- COCO EN ALTO: las dos manos abiertas a los costados del pecho, por debajo de las patas de adelante; el perro mira para el mismo lado que él ----
const ALTO = { o: [-0.02, 0.5, 0.68], hx: 0.125 };
function perroEnAlto(per, n, pose, dp, o = ALTO.o, rx = -0.1) {   // o: dónde va la base del perro (espacio del cuerpo)
  per.raiz.updateMatrixWorld(true); const c = lw(per, o);
  ponerPerro(coco, { x: c.x, y: c.y, z: c.z, sentado: 1, erguido: 0.12, cola: 0.8, colaAlta: 0.7, orejas: 0.8, cejas: 0.4, jadeo: 0.6, ...dp, giro: pose.giro + (dp.giro ?? 0) });
  coco.raiz.rotation.order = "YXZ"; coco.raiz.rotation.x = rx; coco.raiz.updateMatrixWorld(true);
  const h = coco.estado.hombro, K = COCO_K, P = (s) => coco.raiz.localToWorld(V3(s * ALTO.hx, h.y * K - 0.075, h.z * K - 0.03)), q = coco.raiz.getWorldQuaternion(new THREE.Quaternion()), D = (x, y, z) => V3(x, y, z).applyQuaternion(q);
  if (planoActual === "Q3" || planoActual === "Q3b") {   // (r1) de frente a la cámara: las palmas sobre el pecho, los dedos hacia adentro
    const Q = (s) => coco.raiz.localToWorld(V3(s * 0.105, h.y * K - 0.07, h.z * K + 0.075)), w1 = apoyarMano(per, n, "I", Q(1), D(-1, 0.12, 0.25), D(-0.45, 0, -1), [0.5, 0.5]), w2 = apoyarMano(per, n, "D", Q(-1), D(1, 0.12, 0.25), D(0.45, 0, -1), [0.5, 0.5]);
    per.poner({ ...pose, manoI: per.cuerpo.worldToLocal(w1).toArray(), manoD: per.cuerpo.worldToLocal(w2).toArray() }); return;
  }
  const w1 = apoyarMano(per, n, "I", P(1), D(0, 0.35, 1), D(-1, 0, 0), [0.35, 0.5]), w2 = apoyarMano(per, n, "D", P(-1), D(0, 0.35, 1), D(1, 0, 0), [0.35, 0.5]);
  const a = per.cuerpo.worldToLocal(w1), b = per.cuerpo.worldToLocal(w2); per.poner({ ...pose, manoI: a.toArray(), manoD: b.toArray() });
}
// ---- MORA A UPA de Graciela: sentada sobre el antebrazo derecho (la izquierda queda libre: el papelito o el celular) ----
function moraAUpa(pose, dp) {
  graciela.raiz.updateMatrixWorld(true); const c = lw(graciela, [-0.13, 0.05, 0.33]);
  ponerPerro(mora, { x: c.x, y: c.y, z: c.z, sentado: 1, cola: 0.1, colaAlta: 0.1, orejas: 0.5, cejas: 0.1, jadeo: 0, ...dp, giro: pose.giro + 0.18 });
  mora.raiz.rotation.order = "YXZ"; mora.raiz.rotation.x = -0.2; mora.raiz.updateMatrixWorld(true);
  const w = apoyarMano(graciela, "graciela", "D", lw(graciela, [-0.1, 0.048, 0.37]), dw(graciela, 1, 0.1, 0.15), dw(graciela, 0, 1, 0), [0.45, 0.9]); w.y -= 0.03; graciela.poner({ ...pose, manoD: graciela.cuerpo.worldToLocal(w).toArray() });
}
// ---- lo que hace cada uno ----
function poseGerardo(t) {
  const pa = planoActual; let p;
  const alto = { ...GE, inclina: 0.06, largo: 1.42, largoI: 1.42, codoI: [0.5, -0.4, -0.3], codoD: [-1, -0.12, -0.1], manoI: [0.12, 0.5, 0.6], manoD: [-0.12, 0.5, 0.6] };
  if (pa === "P1") p = poseEn(t, [[0, { ...alto, ...BUENA, ...aC(-0.1, -0.02) }], [r2(T.i2 + 0.3), { ...aC(-0.1, 0.0), ...ATENTO, cejas: { alto: 0.7, ang: 0.2 } }, 0.2], [r2(T.g3 - 0.02), { ...SEGURO, ...aC(-0.1, 0.06) }, 0.2]]);
  else if (pa === "Q1") p = poseEn(t, [[0, { ...alto, ...BUENA, ...aC(-0.1, -0.02) }], [r2(T.b11 + 0.2), { ...aC(0.08, 0.02), ...ATENTO, ...mira(0.6, 0), cejas: { alto: 0.8, ang: 0.1 } }, 0.25], [r2(T.b11 + LEN.b11 + 0.05), { ...BUENA }, 0.25]]);
  else {   // el living: Coco le tapa media cara
    const s = { x: KL - 0.02, y: -0.36, z: -0.06, giro: 0.0, sentado: 1, largo: 1.12, largoI: 1.12, codoI: [1, -0.8, -0.1], codoD: [-1, -0.8, -0.1], manoI: [0.2, 0.36, 0.4], manoD: [0, 0.36, 0.4] };
    if (pa === "Q3") p = poseEn(t, [[0, { ...s, ...ATENTO, ...aC(-0.08, 0.0) }], [r2(T.g13 - 0.06), { ...BUENA, ...aC(-0.12, -0.03) }, 0.2], [r2(T.g13 + 1.3), { ...FELIZ, ...aC(-0.1, 0.05) }, 0.2]]);
    else p = poseEn(t, [[0, { ...s, ...ATENTO, ...aC(-0.08, 0.0) }], [r2(T.i14 + LEN.i14 - 0.25), { ...aC(-0.08, 0.16), ...BUENA }, 0.16], [r2(T.i14 + LEN.i14 + 0.05), { ...aC(-0.08, -0.02), ...BUENA }, 0.16]]);
  }
  p.ojos.abiertos *= parpa(t, 0.9, P2 + 0.9, T.q3 + 0.5); p.t = t; p.respira = 1; hablarVoz("gerardo", p, t, 0.6); return p;
}
function perroCoco(t) {
  const pa = planoActual, p = { t };
  if (pa === "P1" || pa === "Q1") { const t0 = pa === "P1" ? 0 : P2, u = eio(sg(t, (pa === "P1" ? T.asoma : T.pasa) - 0.1, (pa === "P1" ? T.asoma : T.pasa) + 0.25)); p.cabeza = { giro: 0.1 * Math.sin((t - t0) * 2.6), asiente: 0.06 - 0.22 * u * (pa === "P1" ? 1 : 0), ladea: 0.16 * Math.sin((t - t0) * 1.7 + 0.6) }; p.ojos = { x: 0, y: 0.6 * u, abiertos: parpa(t, t0 + 1.3) }; }
  else { p.jadeo = 0.7; p.cabeza = { giro: -0.05, asiente: 0.0, ladea: 0.14 + 0.05 * Math.sin(t * 2) }; p.ojos = { x: 0, y: 0, abiertos: parpa(t, T.q3 + 1.4, T.q3b + 0.9) }; }
  return p;
}
function poseWalter(t) {
  const pa = planoActual; let p;
  if (pa === "P2") p = poseEn(t, [[0, { ...WM, ...BRAZOS.costado, ...BUENA, ...aC(0.05, 0.0) }], [r2(T.i5 + 0.3), { ...ATENTO, ...aC(-0.05, 0.0) }, 0.2], [r2(T.w6 - 0.05), { ...SEGURO, boca: { sonrisa: 0.7, abierta: 0, ancho: 1 }, ...aC(-0.12, -0.1), cejas: { alto: 0.7, ang: 0.1 } }, 0.2]]);
  else if (pa === "P4" || pa === "P4w") {
    const b = { ...WV, ...BRAZOS.costado, manoD: [-0.24, 0.34, 0.3], codoD: [-0.9, -0.7, 0] };
    p = pa === "P4" ? poseEn(t, [[0, { ...b, ...BUENA, ...aC(0.12, 0.0) }], [r2(T.ent + 0.2), { ...BRAZOS.costado, ...ATENTO, ...aC(0.12, 0.0) }, 0.3]])
      : poseEn(t, [[0, { ...b, ...BRAZOS.costado, ...ATENTO, ...aC(0.12, 0.0) }], [r2(T.p4w + 0.02), { giro: 0.75, ...aC(0.95, -0.02), ...ATENTO, ...mira(0.7, 0) }, 0.24], [r2(T.w8 - 0.1), { giro: 0.3, ...aC(0.1, 0.02), ...SEGURO, cejas: { alto: 0.55, ang: 0.15 }, manoD: [-0.24, 0.3, 0.32], codoD: [-0.9, -0.7, 0] }, 0.22]]);
  } else {   // Q5: muy digno, muestra el celular
    p = poseEn(t, [[0, { ...WV, ...BRAZOS.costado, ...ATENTO, ...aC(0.3, 0.0) }], [r2(T.w16 - 0.24), { giro: 0.3, largoI: 1.25, manoI: [0.27, 0.38, 0.55], codoI: [1, -0.7, 0], ...SEGURO, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.95 }, ...aC(0.12, -0.12), cejas: { alto: 0.45, ang: -0.05 } }, 0.26], [r2(T.toc + 0.12), { giro: 0.6, ...aC(0.95, 0.0), ...PERDIDO, ...mira(0.7, 0) }, 0.2]]);
  }
  p.ojos.abiertos *= parpa(t, T.p2 + 0.5, T.p4 + 0.4, T.q5 + 0.5); p.t = t; p.respira = 1; hablarVoz("walter", p, t, 0.6); return p;
}
const poseSimon = (t) => ({ ...SM, y: 0, erguido: 1, apoyo: [0.1, (MOS.alto + 0.05) / 1.4, 0.36], pata: 1, pataA: [-0.1, (MOS.alto + 0.05) / 1.4, 0.36], cola: 0.6, colaAlta: 0.6, orejas: 0.5, cejas: 0.4, jadeo: 0.75, ojos: { abiertos: parpa(t, T.p2 + 1.1, T.w6 + 0.2) }, cabeza: { giro: -0.4 + 0.05 * Math.sin(t * 2.1), asiente: 0.12, ladea: 0.06 + 0.05 * Math.sin(t * 1.4) }, t });
function poseGraciela(t) {
  const pa = planoActual, pap = { manoI: [0.2, 0.27, 0.4], codoI: [0.9, -0.8, 0] }, base = { ...GRE, ...BRAZOS.costado, largo: 1.3, manoD: [-0.1, 0.02, 0.34], codoD: [-0.7, -1, -0.1], ...pap }; let p;
  if (pa === "P5") p = poseEn(t, [[0, { ...base, manoI: [0.13, 0.27, 0.42], x: GR5.x, z: GR5.z, giro: GR5.giro, ...aC(0.05, 0.02), ...SECA, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.85 }, ...mira(0, 0) }], [r2(T.ren[1]), { ...aC(-0.24, 0.0), ...mira(-0.9, 0) }, 0.3], [r2(T.ren[2] + 0.35), { ...aC(0.03, 0.02), ...SECA, ...mira(0, 0), boca: { sonrisa: -0.15, abierta: 0, ancho: 0.85 } }, 0.3]]);
  else if (pa === "Q1g") p = poseEn(t, [[0, { ...base, manoI: [0.12, 0.27, 0.42], giro: -1.6, ...aC(0.12, 0.17), ...ATENTO, ...mira(0.3, -1) }], [r2(T.gr12 - 0.1), { ...aC(-0.04, -0.03), ...CARA.sorpresa, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.8 }, ...mira(0, 0.1) }, 0.16]]);
  else if (pa === "Q5") p = poseEn(t, [[0, { ...base, ...GRQ, manoI: [0.03, 0.16, 0.44], ...aC(-0.12, 0.0), ...SECA, ...mira(-0.8, 0) }], [r2(T.w16 + 0.2), { ...aC(-0.12, 0.02), ...ATENTO, cejas: { alto: 0.7, ang: 0.0 } }, 0.2], [r2(T.toc + 0.12), { giro: -0.62, ...aC(-0.14, -0.06), ...PERDIDO, ...mira(-1, 0) }, 0.2]]);
  else p = poseEn(t, [[0, { ...base, ...SECA, ...aC(pa === "P2" ? 0.25 : 0.05, 0.03), ...mira(pa === "P2" ? 0.4 : 0.1, 0) }]]);
  if (pa === "Q1" && t > T.pasa) p = poseEn(t, [[0, p], [r2(T.pasa + 0.1), { ...aC(0.2, 0), ...ATENTO, cejas: { alto: 0.8, ang: 0.1 } }, 0.2]]);
  p.ojos.abiertos *= parpa(t, 1.2, T.p2 + 2.2, T.p5 + 0.3, P2 + 1.4); p.t = t; p.respira = 1; hablarVoz("graciela", p, t, 0.55); return p;
}
const poseMora = (t) => { const pa = planoActual, v = pa === "P5" || pa === "Q5"; return { t, cabeza: { giro: v ? -0.35 : 0.05, asiente: 0, ladea: 0.12 }, ojos: { x: v ? -0.5 : 0, y: 0.1, abiertos: parpa(t, 2.6, T.p5 + 0.8, T.q1g + 0.5) } }; };
function poseInes(t) {
  const pa = planoActual; let p;
  const abajo = { manoI: [0.26, 0.22, 0.32], manoD: [-0.26, 0.22, 0.32], codoI: [0.9, -0.6, -0.2], codoD: [-0.9, -0.6, -0.2] }, m = { ...IM, ...abajo };
  if (pa === "P1") p = poseEn(t, [[0, { ...m, ...ATENTO, ...aC(0, 0.0) }], [r2(T.asoma), { y: 0.17, x: IM.x - 0.06, inclina: 0.02, ...aC(0.12, 0.16), ...RARO, ...mira(0.1, -0.3) }, 0.26], [r2(T.hora - 0.1), { ...aC(0.1, 0.12), ...SECA, ...mira(0.1, -0.4) }, 0.2]]);
  else if (pa === "P2") p = poseEn(t, [[0, { ...m, ...SECA, ...aC(0.0, 0.3), ...mira(0, -0.9) }], [r2(T.sube), { ...aC(0.05, -0.32), ...ATENTO, ...mira(0, 0.9), cejas: { alto: 0.7, ang: 0 } }, 0.4], [r2(T.i5 + LEN.i5 + 0.1), { ...aC(0.05, -0.05), ...SECA }, 0.25]]);
  else if (pa === "P4i") p = poseEn(t, [[0, { ...m, giro: Math.PI - 0.32, ...aC(0.0, -0.04), ...SECA, ...mira(0.05, 0.1) }], [r2(T.i7 - 0.16), { ...aC(-0.38, 0.0), ...SECA, ...mira(-0.4, 0) }, 0.2], [r2(T.i7 + 1.02), { ...aC(-0.26, 0.05), ...SECA, ...mira(-0.3, -0.05), cejas: { alto: 0.4, ang: 0.0 } }, 0.2]]);
  else if (pa === "Q1") p = poseEn(t, [[0, { ...m, ...ATENTO, ...aC(0, 0.0) }], [r2(T.b11 + 0.25), { ...aC(-0.3, 0), ...BUENA }, 0.25], [r2(T.pasa), { ...aC(-0.62, -0.04), ...FELIZ, ...mira(-0.5, 0) }, 0.3]]);
  else if (pa === "Q3") p = poseEn(t, [[0, { x: CX - 0.05, y: -0.2, z: 0, giro: 0, sentado: 1, manoD: [-0.27, 0.32, 0.36], codoD: [-1, -0.6, 0], manoI: [0.24, 0.5, 0.36], codoI: [1, -0.8, 0], ...SEGURO, ...aC(0, 0.0) }], [r2(T.i2b + LEN.i2 + 0.1), { ...ATENTO, ...aC(0.04, 0.02) }, 0.2], [r2(T.g13 + 1.35), { ...BUENA, ...aC(0.02, 0.03) }, 0.2]]);
  else if (pa === "Q3b") p = poseEn(t, [[0, { x: CX - 0.05, y: -0.2, z: 0, giro: 0, sentado: 1, manoD: [-0.27, 0.32, 0.36], codoD: [-1, -0.6, 0], manoI: [0.24, 0.5, 0.36], codoI: [1, -0.8, 0], ...ATENTO, ...aC(0, 0.05) }], [r2(T.i14 + 1.1), { ...BUENA, ...aC(0.04, 0.0) }, 0.2]]);
  else p = poseEn(t, [[0, { ...IC, ...aC(0, 0.02), ...CARA.sonrisa, ...BRAZOS.costado }], [r2(T.i19 + 1.0), { ...aC(0.05, 0, 0.05), ...BUENA }, 0.5], [r2(T.i19 + 2.0), { ...aC(0, 0.02, 0), ...FELIZ }, 0.4]]);
  p.ojos.abiertos *= parpa(t, T.p2 + 1.4, T.p4i + 0.25, T.q3 + 1.9, T.c + 1.3); p.t = t; p.respira = 1; hablarVoz("ines", p, t, 0.55); return p;
}
function poseBruno(t) {
  const pa = planoActual; let p;
  if (pa === "Q1") p = poseEn(t, [[0, { ...BM, ...BRAZOS.costado, ...ATENTO, ...aC(0.0, 0.0) }], [r2(T.b11 - 0.24), { largo: 1.25, largoI: 1.25, manoI: [0.35, 0.6, 0.4], codoI: [1, -0.7, 0], ...BUENA, ...aC(0.0, 0.0) }, 0.3]]);
  else p = poseEn(t, [[0, { ...BQ, ...BRAZOS.costado, ...PERDIDO, ...aC(-0.7, -0.38), ...mira(-0.5, 0.9) }], [r2(T.q5b + 0.2), { ...aC(-0.85, 0.02), ...PERDIDO, ...mira(-0.8, 0) }, 0.2], [r2(T.b18 - 0.06), { ...aC(0.1, 0.02), ...SECA, cejas: { alto: 0.4, ang: 0.15 } }, 0.2]]);
  if (pa === "Q1") { const u = eio(sg(t, T.b11 - 0.36, T.b11 + 0.08)); p.z = lerp(BM.z - 1.7, BM.z, u); p.paso = u > 0 && u < 1 ? 0.6 : 0; }   // (r1) entra desde la izquierda, justo antes de hablar
  p.t = t; p.respira = 1; hablarVoz("bruno", p, t, 0.6); return p;
}
// ---- LA VACA ----
const VCAB = [0, 1.42, 0.86];
function poseVaca(t) {
  const pa = planoActual, p = { x: VA.x, z: VA.z, giro: 0, cab: VCAB.slice(), cabeza: { giro: 0.04 * Math.sin(t * 0.9), asiente: 0.1, ladea: 0 }, orejas: [0.1, 0.1], ojos: { x: 0, y: 0, abiertos: 0.95 }, t };
  const muge = (t0, len, sube = -0.2) => { const u = Math.min(sg(t, t0, t0 + 0.14), 1 - sg(t, t0 + len - 0.22, t0 + len)); if (u > 0) { p.mandi = eio(u); p.cabeza.asiente = lerp(p.cabeza.asiente, sube, eio(u)); p.orejas = [-0.25 * u, -0.25 * u]; p.ojos.abiertos = 1; } };
  if (pa === "P4") {   // viene por la vereda, desde la derecha, y mete la cabeza por la puerta
    const ux = eo(sg(t, T.ent - 0.1, T.ent + 0.66)), uz = eio(sg(t, T.ent + 0.3, T.ent + 1.0)); p.paso = sg(t, T.ent - 0.2, T.ent) * (1 - sg(t, T.ent + 0.85, T.ent + 1.0)); p.x = lerp(VA.x + 2.3, VA.x, ux); p.z = lerp(-4.35, VA.z, uz); p.giro = -0.75 * (1 - ux); p.orejas = [lerp(-0.75, 0.1, bk(sg(t, T.ent + 0.88, T.ent + 1.08))), lerp(-0.75, 0.1, bk(sg(t, T.ent + 0.94, T.ent + 1.14)))]; p.cab[1] += 0.03 * Math.abs(Math.sin(t * 6)) * (1 - uz); p.ojos.abiertos = 0.95; muge(T.mu, 1.24);
  } else if (pa === "P4w") { p.ojos.x = -0.3; p.masca = 1; p.cabeza.giro = -0.12 * eio(sg(t, T.p4w + 0.2, T.p4w + 0.6)); p.ojos.abiertos = 0.95; }
  else if (pa === "P5") { const u = eio(sg(t, T.ren[0] + 0.5, T.ren[0] + 1.0)); p.cab = [-0.07, 1.2, 1.1]; p.z = -2.86; p.cabeza = { giro: lerp(-0.05, 0.12, u), asiente: 0.06, ladea: 0.07 * u }; p.ojos = { x: 0.3 * u, y: 0, abiertos: 0.95 }; p.masca = 1; }   // estira el cuello por atrás de Graciela y la mira
  else if (pa === "Q5" || pa === "Q5b") {
    // (r1) arranca en la vereda, da un paso, y los cuernos chocan contra el dintel: el marco y la campanita se sacuden (t-render.js)
    const u = sg(t, T.av, T.toc), w = u * u * (3 - 2 * u) * 0.55 + u * 0.45, v = t - T.toc, reb = v > 0 ? Math.exp(-v * 8) * Math.sin(v * 30) : 0; p.paso = pa === "Q5" ? sg(t, T.av, T.av + 0.1) * (1 - sg(t, T.toc - 0.08, T.toc)) : 0; p.z = lerp(VQ0, VQ1, v >= 0 ? 1 : w) - 0.09 * Math.max(0, reb); p.cab = [0, 1.55 + 0.02 * Math.sin(u * Math.PI * 4) * (u < 1 ? 1 : 0), 0.86]; p.cab[1] -= v > 0 ? 0.09 * Math.exp(-v * 5) * Math.abs(Math.sin(v * 14)) : 0;
    p.cabeza = { giro: 0.03 * Math.sin(t * 0.9), asiente: 0.06 + (v > 0 ? 0.2 * Math.exp(-v * 5) * Math.cos(v * 15) : 0), ladea: v > 0 ? 0.09 * Math.exp(-v * 4) * Math.sin(v * 19) : 0 }; p.orejas = v > 0 ? [0.1 + 0.6 * Math.exp(-v * 3) * Math.cos(v * 20), 0.1 - 0.6 * Math.exp(-v * 3) * Math.cos(v * 20)] : [0.1, 0.1]; p.ojos = { x: 0, y: v > 0.35 ? 0.7 : 0, abiertos: 0.95 }; if (pa === "Q5b") { p.masca = t < T.mu2 ? 1 : 0; p.ojos.y = 0; } muge(T.mu2, 0.62, 0.0);
  } else if (pa === "C") { p.z = VQ1; p.cab = [0.1, 1.5, 0.95]; p.masca = 1; p.cabeza = { giro: -0.12, asiente: 0.08, ladea: 0.03 }; p.ojos.abiertos = 0.95; }
  return p;
}
