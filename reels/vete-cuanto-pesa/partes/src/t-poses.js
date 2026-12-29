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
  gerardo: [["g2", T.g2], ["g4", T.g4], ["g5", T.g5], ["g7", T.g7], ["g9", T.g9], ["g2", T.g2b], ["g5", T.g5b], ["g13", T.g13], ["g7", T.g7b], ["g18", T.g18]],
  bruno: [["b8", T.b8], ["b10", T.b10], ["b15", T.b15]],
  walter: [["w16", T.w16], ["w17", T.w17]],
  ines: [["i1", T.i1], ["i3", T.i3], ["i6", T.i6], ["i1", T.i1b], ["i12", T.i12], ["i14", T.i14], ["i1", T.i1d], ["i19", T.i19]],
};
const hablarVoz = (quien, p, t, k) => { for (const [v, t0] of HABLA[quien]) bocaVoz(p, t, t0, ENV[v], k); };
const mira = (x, y) => ({ ojos: { abiertos: 1, x, y } });
// EL GESTO de los tres: miran para arriba y contestan rápido
const ARRIBA = { cabeza: { giro: -0.2, asiente: -0.3, ladea: 0.08 }, ojos: { abiertos: 1, x: -0.5, y: 1 }, cejas: { alto: 0.95, ang: 0.15 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.75 } };
const A_INES = { ...aC(0.42, 0.02) };
// ---- (r1) COCO A UPA: sentado sobre el antebrazo derecho, que pasa horizontal por debajo de la cola; la mano izquierda abierta al costado del pecho.
// Todo en el espacio del cuerpo, por persona: `o` dónde se sienta, `m` la mano de abajo, `c` la del costado ----
const UPA = { gerardo: { o: [0.085, 0.03, 0.4], m: [0.075, -0.006, 0.42], c: [0.2, 0.2, 0.43] }, bruno: { o: [0.085, 0.03, 0.365], m: [0.075, -0.006, 0.385], c: [0.2, 0.2, 0.395] } };
if (window.__UPA) for (const k in UPA) Object.assign(UPA[k], window.__UPA);
const conCoco = () => ({ largo: 1.3, largoI: 1.04, manoD: [0.09, 0.0, 0.4], codoD: [-0.7, -1, -0.1], manoI: [0.26, 0.2, 0.36], codoI: [0.55, -1, -0.2] });
function cocoAUpa(per, n, pose, dp) {   // después de per.poner(pose): el perro sigue al torso (respira con él) y las manos quedan apoyadas en él
  per.raiz.updateMatrixWorld(true); const U = UPA[n], lw = (v) => per.cuerpo.localToWorld(V3(...v)), dw = (x, y, z) => V3(x, y, z).applyQuaternion(per.cuerpo.getWorldQuaternion(new THREE.Quaternion())), c = lw(U.o);
  ponerPerro(coco, { x: c.x, y: c.y, z: c.z, giro: pose.giro + 0.04 + (dp.meneo || 0), sentado: 1, cola: 0, colaAlta: 0.05, orejas: 0.75, cejas: 0.2, jadeo: 0, ojos: { x: 0, y: 0, abiertos: 1 }, cabeza: { giro: 0, asiente: 0, ladea: 0 }, ...dp });
  coco.raiz.rotation.order = "YXZ"; coco.raiz.rotation.x = -0.24; coco.raiz.updateMatrixWorld(true);
  const w1 = apoyarMano(per, n, "D", lw(U.m), dw(1, 0.06, 0.25), dw(0, 1, 0), [0.35, 0.75]), w2 = apoyarMano(per, n, "I", lw(U.c), dw(-0.35, 0.25, 1), dw(-1, 0, -0.1), [0.75, 0.85]);
  const a = per.cuerpo.worldToLocal(w1), b = per.cuerpo.worldToLocal(w2); per.poner({ ...pose, manoD: a.toArray(), manoI: b.toArray() });
}
const parpa = (t, tb) => (t > tb && t < tb + 0.16 ? 1 - Math.sin(((t - tb) / 0.16) * Math.PI) : 1);
function poseCoco(t) {   // lo que hace a upa
  const pa = planoActual, p = { t };
  const inquieto = (k) => { p.paso = 0.9 * k; p.pasoVel = 15; p.meneo = 0.17 * Math.sin(t * 7.1) * k; p.pata = (0.5 + 0.5 * Math.sin(t * 11)) * k; p.pataA = [-0.2, 0.42, 0.34]; p.cabeza = { giro: 0.22 * Math.sin(t * 6.3) * k, asiente: 0.05 * Math.sin(t * 9) * k, ladea: 0.12 * Math.sin(t * 4.7) * k }; p.ojos = { x: 0.6 * Math.sin(t * 6.3) * k, y: 0.1, abiertos: 1 }; p.jadeo = 0.5 * k; };
  if (pa === "P1") inquieto(1 - 0.75 * sg(t, T.g2, T.g2 + 0.5)); else if (pa === "P4" || pa === "Q1") inquieto(0.7);
  else if (pa === "P1k") { p.cabeza = { giro: 0, asiente: 0.04, ladea: 0.22 * eio(sg(t, T.p1k + 0.25, T.p1k + 0.5)) }; p.cejas = 0.8; p.orejas = 0.95; }
  else if (pa === "P1g" || pa === "Q1g") {   // en la pausa gira la cabeza y lo mira a él
    const a = pa === "P1g" ? T.calla + 0.3 : T.q1g + 0.02, u = eio(sg(t, a, a + 0.32)); p.cabeza = { giro: -0.82 * u, asiente: -0.34 * u, ladea: 0.1 * u }; p.ojos = { x: -0.8 * u, y: 0.6 * u, abiertos: 1 }; p.cejas = lerp(0.2, 0.7, u); p.orejas = 0.95;
  } else if (pa === "P1f" || pa === "Q1b" || pa === "Q1m") { const u = eio(sg(t, T.i6 + 0.1, T.i6 + 0.4)); p.cabeza = { giro: 0.45 * u, asiente: -0.12, ladea: 0.14 }; p.ojos = { x: 0.5 * u, y: 0.3, abiertos: 1 }; p.jadeo = 0.5; p.cejas = 0.6; }
  return p;
}
const enBalanza = (giro = 0) => ({ x: PE.x, y: PE.y, z: PE.z, giro });
// la respuesta: a Inés, para arriba, "Ochenta.", a Inés otra vez. t0 = cuando arranca la voz
const respuesta = (base, cara, t0, len) => [[0, { ...base, ...cara, ...A_INES }], [r2(t0 - 0.06), { ...ARRIBA }, 0.16], [r2(t0 + len + 0.22), { ...SEGURO, ...A_INES }, 0.2]];
function poseGerardo(t) {
  const pa = planoActual; let p;
  const upa = { ...enBalanza(0.05), ...conCoco() };
  if (pa === "P1" || pa === "P1i") p = poseEn(t, respuesta(upa, ATENTO, T.g2, LEN.g2));
  else if (pa === "P1k") p = poseEn(t, [[0, { ...upa, ...SEGURO, ...A_INES }]]);
  else if (pa === "P1g") p = poseEn(t, [[0, { ...upa, ...SEGURO, ...aC(0.36, 0.02) }], [r2(T.calla + 0.55), { ...aC(0.12, 0.12), ...SEGURO, ...mira(0.5, -0.8), boca: { sonrisa: 0.15, abierta: 0, ancho: 0.9 } }, 0.25], [r2(T.g5 + 0.02), { ...aC(0.24, 0.03), ...VENCIDO, ...mira(0.4, -0.3) }, 0.25]]);
  else if (pa === "P1f") p = poseEn(t, [[0, { ...upa, ...VENCIDO, ...aC(0.2, 0.18), ...mira(0.3, -0.6) }]]);
  else if (pa === "Q1") p = poseEn(t, respuesta(upa, ATENTO, T.g2b, LEN.g2));
  else if (pa === "Q1m") p = poseEn(t, [[0, { ...upa, ...SEGURO, ...aC(0.55, 0.1), ...mira(0.6, -0.4) }], [r2(T.i12 + 0.4), { ...aC(0.5, 0.05), ...VENCIDO, ...mira(0.6, -0.2) }, 0.2]]);
  else if (pa === "Q1g") p = poseEn(t, [[0, { ...upa, ...aC(0.12, 0.12), ...VENCIDO, ...mira(0.5, -0.8) }], [r2(T.g5b), { ...aC(0.24, 0.03), ...VENCIDO, ...mira(0.4, -0.3) }, 0.2]]);
  else if (pa === "Q1b") p = poseEn(t, [[0, { ...conCoco(), x: -0.1, y: 0, z: 0.02, giro: 0.42, ...aC(0.3, 0.02), ...ATENTO }], [r2(T.g13 - 0.02), { inclina: 0.13, ...aC(0.42, 0.04), ...VENCIDO, cejas: { alto: 0.7, ang: 0.6 } }, 0.25], [r2(T.i14 + LEN.i14 - 0.1), { inclina: 0.0, ...aC(0.1, -0.12), ...SEGURO, ojos: { abiertos: 0.3 }, boca: { sonrisa: 0.5, abierta: 0.12, ancho: 0.9 } }, 0.22]]);
  else if (pa === "P2" || pa === "Q2") p = poseEn(t, [[0, { ...GM, manoI: [0.26, 0.36, 0.3], codoI: [0.9, -0.6, 0], manoD: [-0.24, 0.02, 0.14], ...aC(-0.12, 0.02), ...ATENTO }]]);
  else if (pa === "P2g") p = poseEn(t, [[0, { ...GM, giro: 0.6, manoD: [-0.06, 0.34, 0.36], codoD: [-1, -0.5, 0], manoI: [0.27, -0.04, 0.12], ...aC(-0.2, -0.08), ...VENCIDO, cejas: { alto: 0.95, ang: 0.4 } }], [r2(T.g9b - 0.02), { manoD: [-0.24, 0.0, 0.12], ...aC(-0.12, 0.02), ...ATENTO, cejas: { alto: 0.8, ang: 0.0 } }, 0.2], [r2(T.g9c - 0.08), { ...ARRIBA, ...aC(-0.25, -0.08), ...SEGURO }, 0.18]]);
  else if (pa === "Q2c") p = poseEn(t, [[0, { ...GM, z: -0.1, giro: 0.7, largo: 1.3, manoI: [0.24, 0.26, 0.32], codoI: [0.9, -0.6, 0], manoD: [-0.24, 0.1, 0.22], ...aC(-0.12, 0.1), ...ATENTO }], [r2(T.rq2), { ...aC(-0.15, 0.0), ...BUENA }, 0.25]]);
  else {   // P4, Q4, Q4g y Q4f: atrás de la columna
    const cruz = { ...BRAZOS.costado }, conCaja = { ...BRAZOS.costado };
    if (pa === "P4") p = poseEn(t, [[0, { ...OT, ...cruz, ...aC(0.2, 0.0), ...ATENTO, cejas: { alto: 0.7, ang: 0.1 } }], [r2(T.b10 + 0.45), { ...aC(0.2, 0.2), ...SEGURO }, 0.18], [r2(T.b10 + 0.75), { ...aC(0.2, -0.02), ...SEGURO }, 0.18]]);
    else if (pa === "Q4") p = poseEn(t, [[0, { ...OT, ...conCaja, ...aC(0.2, 0.02), ...ATENTO }]]);
    else if (pa === "Q4g") p = poseEn(t, [[0, { ...OT, ...conCaja, ...aC(-0.55, 0.0), ...ATENTO, cejas: { alto: 0.6, ang: 0.1 } }], [r2(T.g18 - 0.06), { ...aC(-0.05, 0.03), ...SEGURO, ...mira(0.75, 0), cejas: { alto: 0.35, ang: 0.3 } }, 0.24]]);
    else p = poseEn(t, [[0, { ...OT, ...conCaja, ...aC(0.2, 0.02), ...SEGURO }]]);
  }
  p.t = t; p.respira = pa === "P1g" ? 1.6 : 1; hablarVoz("gerardo", p, t, 0.6); return p;
}
function poseBruno(t) {
  const pa = planoActual; let p;
  if (pa === "P4" || pa === "P4i") p = poseEn(t, respuesta({ ...enBalanza(0.05), ...conCoco() }, ATENTO, T.b10, LEN.b10));
  else if (pa === "P2") p = poseEn(t, [[0, { ...BM, manoD: [-0.24, 0.36, 0.3], codoD: [-0.9, -0.6, 0], manoI: [0.27, 0.0, 0.12], ...aC(0.05, 0.02), ...ATENTO }], [r2(T.g7 + 0.7), { ...aC(-0.35, 0.3), ...PERDIDO, ...mira(-0.3, -1) }, 0.25], [r2(T.b8 - 0.04), { ...aC(0.1, 0.0), ...PERDIDO }, 0.2]]);
  else if (pa === "P2c") { p = poseEn(t, [[0, { x: KB + 0.44, z: 0.3, giro: -0.5, inclina: 0.26, largo: 1.45, ...aC(-0.1, 0.24), ...ATENTO, ...mira(-0.2, -0.7), manoI: [0.27, -0.04, 0.12] }]]); p.t = t; }
  else if (pa === "Q2") p = poseEn(t, [[0, { ...BM, manoD: [-0.24, 0.36, 0.3], codoD: [-0.9, -0.6, 0], manoI: [0.27, 0.0, 0.12], ...aC(0.05, 0.02), ...ATENTO }], [r2(T.g7b + 0.75), { ...aC(0.1, 0.34), ...ATENTO, ...mira(0.1, -1) }, 0.25]]);
  else if (pa === "Q2c") { const u = eio(sg(t, T.q2c, T.q2c + 0.34)); p = poseEn(t, [[0, { ...BM, z: -0.1, giro: -0.7, largo: 1.3, ...aC(0.0, 0.06), ...BUENA, manoI: [0.27, lerp(0.0, 0.02, u), 0.12] }]]); }
  else p = poseEn(t, [[0, { ...BQ, giro: 0.4, ...BRAZOS.costado, ...aC(0.2, 0.0), ...PERDIDO, boca: { sonrisa: 0, abierta: 0, ancho: 0.8 } }], [r2(T.g18 + 0.1), { ...aC(0.28, 0.02), cejas: { alto: 0.9, ang: 0.2 } }, 0.2]]);   // Q4g
  p.t = t; p.respira = 1; hablarVoz("bruno", p, t, 0.6); return p;
}
function poseWalter(t) {
  const pa = planoActual, base = { x: WQ.x, y: PLAT, z: WQ.z, giro: 0.05, ...BRAZOS.costado, manoI: [0.3, 0.24, 0.24], codoI: [1, -0.4, -0.1], manoD: [-0.29, -0.06, 0.08] }; let p;
  if (pa === "Q4") p = poseEn(t, [[0, { ...base, ...aC(0.38, 0.0), ...ATENTO }], ...respuesta(base, ATENTO, T.w17, LEN.w17).slice(1)]);
  else { p = poseEn(t, [[0, { ...base, ...SEGURO, ...aC(0.1, 0.06), ...mira(0.1, -0.5) }], [r2(T.rq4 + 0.1), { ...aC(0.36, 0.02), ...BUENA }, 0.25]]); const u = sg(t, T.q4f + 0.08, T.q4f + 0.68); if (u < 1) p.cabeza.asiente += 0.34 * Math.sin(u * Math.PI * 2) ** 2; }   // (r1) dos cabeceos con el 47; recién después cambia
  p.t = t; p.respira = 1; hablarVoz("walter", p, t, 0.6); return p;
}
const poseSimon = (t) => ({ ...SQ, y: PLAT, sentado: 1, cola: 0.35, colaAlta: 0.4, orejas: 0.7, cejas: 0.2, jadeo: 0.7, ojos: { abiertos: 1 }, cabeza: { giro: 0.12 * Math.sin(t * 1.3), asiente: -0.03, ladea: 0.08 }, t });
function poseInes(t) {
  const pa = planoActual, p2 = t >= P2; let p;
  const sost = p2 ? { manoI: [0.16, 0.24, 0.36], codoI: [1, -0.7, 0], manoD: [-0.16, 0.24, 0.36], codoD: [-1, -0.7, 0] } : { manoI: [0.14, 0.2, 0.34], codoI: [1, -0.7, 0], manoD: [-0.13, 0.33, 0.37], codoD: [-1, -0.6, 0] };
  const base = { ...IN, ...sost };
  const leer = { ...aC(0.0, 0.3), ...SECA, ...mira(0, -1) }, aEl = { ...aC(-0.25, 0.0), ...SECA };
  if (pa === "P1") p = poseEn(t, [[0, { ...base, ...aEl }], [r2(T.g2 + 0.2), { ...leer }, 0.25]]);
  else if (pa === "P1i") p = poseEn(t, [[0, { ...base, ...leer }], [r2(T.i3 - 0.02), { ...aC(-0.12, 0.1), ...RARO, ...mira(-0.2, -0.5) }, 0.16], [r2(T.i3 + 0.6), { ...aC(-0.35, 0.12), ...RARO, ...mira(-0.6, -0.4) }, 0.18]]);
  else if (pa === "P1f") p = poseEn(t, [[0, { ...base, ...leer }], [r2(T.i6 - 0.05), { ...aC(-0.3, 0.16), ...SECA, ...mira(-0.5, -0.5) }, 0.18]]);
  else if (pa === "P4") p = poseEn(t, [[0, { ...base, ...aEl }], [r2(T.b10 + 0.15), { ...leer }, 0.25]]);
  else if (pa === "P4i") p = poseEn(t, [[0, { ...base, giro: -0.3, ...aC(0.0, 0.26), ...SECA, ...mira(0, -1) }], [r2(T.p4i + 0.04), { ...aC(0.3, 0.02), ...SECA, ...mira(0, 0.05), cejas: { alto: -0.05, ang: -0.1 } }, 0.16]]);
  else if (pa === "Q1") p = poseEn(t, [[0, { ...base, ...aEl }], [r2(T.g2b + 0.1), { ...leer }, 0.2]]);
  else if (pa === "Q1m") p = poseEn(t, [[0, { ...base, giro: -0.4, manoI: [0.12, 0.22, 0.42], manoD: [-0.2, 0.22, 0.42], ...aC(-0.35, 0.02), ...SECA }]]);
  else if (pa === "Q1b") p = poseEn(t, [[0, { ...base, giro: -0.4, ...leer }]]);
  else if (pa === "Q4") p = poseEn(t, [[0, { ...base, ...aEl }], [r2(T.w17 + 0.15), { ...leer }, 0.22], [r2(T.pau + 0.1), { ...aC(-0.4, 0.0), ...RARO }, 0.2]]);
  else if (pa === "Q4f") p = poseEn(t, [[0, { ...base, ...leer }], [r2(T.rq4 + 0.2), { ...aC(-0.25, 0.02), ...BUENA }, 0.25]]);
  else p = poseEn(t, [[0, { x: 0.1, z: 0.3, giro: -0.05, ...aC(0, 0.02), ...CARA.sonrisa, ...BRAZOS.costado }], [r2(T.i19 + 1.0), { ...aC(0.05, 0, 0.05), ...BUENA }, 0.5], [r2(T.i19 + 2.0), { ...aC(0, 0.02, 0), ...FELIZ }, 0.4]]);
  p.t = t; p.respira = 1; hablarVoz("ines", p, t, 0.55); return p;
}
