// =====================================================================================================
// POSES
// =====================================================================================================
const ORGULLO = { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.5, ang: 0.0 }, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.15 } };
const SECA = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0.1 }, cejas: { alto: 0.05, ang: -0.05 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 } };
const PENITA = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0.15 }, cejas: { alto: 0.55, ang: 0.75 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.85 } };
const ATENTO = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.3, ang: 0.05 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 1 } };
const PREOCU = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.7, ang: 0.6 }, boca: { sonrisa: -0.25, abierta: 0, ancho: 0.85 } };
const HABLA = {
  gerardo: [["g1", T.g1], ["g3", T.g3], ["g6", T.g6], ["g12", T.g12], ["g1", T.g1b], ["g14", T.g14], ["g18", T.g18]],
  bruno: [["b2", T.b2], ["b4", T.b4], ["b10", T.b10], ["b11", T.b11], ["b2", T.b2b], ["b4", T.b4b]],
  ines: [["i7", T.i7], ["i8", T.i8], ["i9", T.i9], ["i9", T.i9b], ["i19", T.i19], ["i20", T.i20], ["i21", T.i21]],
  graciela: [["gr17", T.gr17]],
};
const hablarVoz = (quien, p, t, k) => { for (const [v, t0] of HABLA[quien]) bocaVoz(p, t, t0, ENV[v], k); };
const LOMO = V3(0, 0, 0);
function poseGerardo(t) {
  const pa = planoActual;
  const base = { x: GE.x, z: GE.z, giro: GE.giro, ...BRAZOS.costado };
  let p;
  if (pa === "P4t") p = poseEn(t, [[0, { ...base, x: -0.5, giro: 0.15, ...aC(0.38, 0.12), ...ATENTO, ojos: { abiertos: 1, x: 1, y: -0.4 } }], [r2(T.nam + 0.12), { ...aC(0.38, 0.05), cejas: { alto: 1, ang: 0.2 } }, 0.1]]);
  else if (pa === "P4c") p = poseEn(t, [[0, { ...base, ...aC(0.35, 0.1), ...ORGULLO }], [r2(T.g12 + 0.1), { ...aC(-0.05, -0.04), ...ORGULLO, cejas: { alto: 0.9, ang: 0.1 } }, 0.25]]);
  else if (pa === "P2g") p = poseEn(t, [[0, { ...base, ...aC(-0.12, 0.0), ...PENITA, cejas: { alto: 0.4, ang: 0.35 }, boca: { sonrisa: 0, abierta: 0, ancho: 0.9 } }]]);
  else if (pa === "P2r") p = poseEn(t, [[0, { ...base, ...aC(0.1, 0.0), ...ATENTO }], [r2(T.p2r + 0.52), { ...aC(-0.02, -0.03), ...PREOCU, cejas: { alto: 1, ang: 0.4 }, boca: { sonrisa: -0.1, abierta: 0.25, ancho: 0.75 } }, 0.16]]);
  else if (pa === "Q5") p = poseEn(t, [[0, { ...base, ...aC(0.5, 0.16), ...PREOCU }], [r2(T.g18 + 0.15), { ...aC(0.15, 0.04), ...PREOCU }, 0.2]]);
  else {   // P1 y Q1: el mismo arranque
    const q = t >= P2, t1 = q ? T.g1b : T.g1, b = q ? T.b2b : T.b2;
    const k = [[-9, { ...base, ...aC(0.12, 0.0), ...ORGULLO }], [r2(b + 0.2), { ...aC(0.3, 0.02), ...ATENTO }, 0.25]];
    if (q) k.push([r2(T.g14 + 0.02), { ...aC(0.22, 0.02), ...ORGULLO, ojos: { abiertos: 1, feliz: 0.35 } }, 0.2], [r2(T.g14 + 0.5), { ...aC(0.42, 0.14, 0.1) }, 0.25], [r2(T.g14 + 0.85), { ...aC(0.2, -0.02) }, 0.25]);
    else k.push([r2(T.g3 - 0.02), { ...aC(0.36, 0.14), ...PENITA }, 0.25], [r2(T.g3 + 0.5), { ...aC(0.25, 0.02), ...PENITA }, 0.25]);
    p = poseEn(t, k); void t1;
  }
  p.t = t; p.respira = 1;
  if (pa !== "P4t") manoA(gerardo, p, "I", V3(CO.x - 0.15, MOS.alto + (pa === "P4c" ? 0.12 : 0.2), CO.z - (pa === "P4c" ? 0.2 : 0.13)), 1, [0.5, -0.8, -0.3]);   // la mano en el lomo de Coco
  hablarVoz("gerardo", p, t, 0.6); return p;
}
const PEDM = V3(0, 0, 0);
function poseBruno(t) {
  const pa = planoActual, base = { x: BR.x, z: BR.z, giro: BR.giro, ...BRAZOS.costado };
  let p;
  if (pa === "P1q" || pa === "Q2b") { const t0 = pa === "P1q" ? T.p1q : T.q2b; p = poseEn(t - t0, [[-9, { ...base, ...aC(-0.12, 0.02), ...ATENTO, boca: { sonrisa: 0, abierta: 0, ancho: 0.9 }, cejas: { alto: 0.6, ang: 0.15, asim: 0.5 } }]]); p.t = t; }
  else if (pa === "P2r") p = poseEn(t, [[0, { ...base, ...aC(-0.35, 0.05), ...ATENTO }], [r2(T.p2r + 0.42), { ...aC(0.12, 0.0), ...SECA, cejas: { alto: 0.5, ang: 0 } }, 0.2]]);
  else if (pa === "P3b") {
    p = poseEn(t, [[0, { ...base, giro: -0.12, ...aC(0.1, 0.2), ...ATENTO, boca: { sonrisa: 0, abierta: 0, ancho: 0.9 }, ojos: { abiertos: 1, x: 0.4, y: -0.8 } }], [r2(T.b10 + 0.45), { ...aC(0.0, 0.02), ...SECA, cejas: { alto: 0.45, ang: 0.25 } }, 0.25]]);
    p.manoI = [0.2, 0.44, 0.44]; p.codoI = [0.9, -0.7, -0.1];
  } else if (pa === "P4") {
    p = poseEn(t, [[0, { ...base, giro: -0.12, ...aC(-0.05, 0.02), ...CARA.sonrisa }]]); const u = eio(sg(t, T.p4 - 0.02, T.p4 + 0.3));
    p.manoI = [0.15, lerp(0.1, 0.4, u), 0.44]; p.codoI = [0.9, -0.7, -0.1];
  } else if (pa === "P4t") p = poseEn(t, [[0, { ...base, x: 0.03, giro: 0.1, ...aC(0.42, 0.16), ...ATENTO, ojos: { abiertos: 1, x: 1, y: -0.4 } }], [r2(T.nam + 0.14), { ...aC(0.42, 0.06), ...CARA.sorpresa, boca: { sonrisa: 0, abierta: 0.35, ancho: 0.75 }, ojos: { abiertos: 1, x: 1, y: -0.4 } }, 0.1]]);
  else if (pa === "Q4m") { p = poseEn(t, [[0, { ...base, x: 0.5, giro: -0.08, ...aC(-0.05, 0), ...ORGULLO }]]); alzar(p, t, T.q4m, 1); }
  else {
    const q = t >= P2, b = q ? T.b2b : T.b2;
    const k = [[-9, { ...base, ...aC(-0.2, 0.02), ...ATENTO }], [r2(b + 0.05), { ...aC(-0.1, 0.02), ...ATENTO, cejas: { alto: 0.45, ang: 0 } }, 0.2]];
    if (q) k.push([r2(T.g14 + 0.75), { ...aC(-0.1, 0.18), ...CARA.sonrisa }, 0.3]); else k.push([r2(T.g3 + 0.55), { ...aC(-0.25, 0.04), cejas: { alto: 0.6, ang: 0.1, asim: 0.5 }, boca: { sonrisa: 0, abierta: 0, ancho: 0.9 } }, 0.3]);
    p = poseEn(t, k);
  }
  p.t = t; hablarVoz("bruno", p, t, 0.6); return p;
}
// levantan la mano, los dos a la vez
function alzar(p, t, t0, s) { const u = eio(sg(t, t0 + 0.02, t0 + 0.3)), m = [s * lerp(0.29, 0.3, u), lerp(0.2, 1.0, u), lerp(0.2, 0.1, u)], c = [s, -0.5, -0.1]; if (s > 0) { p.manoI = m; p.codoI = c; } else { p.manoD = m; p.codoD = c; } }
function poseInes(t) {
  const pa = planoActual, base = { x: IN.x, z: IN.z, giro: IN.giro, ...BRAZOS.costado };
  let p;
  if (pa === "C") p = poseEn(t, [[0, { x: 0.5, z: -0.6, giro: -0.1, ...aC(0, 0.02), ...CARA.sonrisa, ...BRAZOS.costado }], [r2(T.i21 + 1.2), { ...aC(0.05, 0, 0.05), ...BUENA }, 0.5], [r2(T.i21 + 2.4), { ...aC(0, 0.02, 0), ...FELIZ }, 0.5]]);
  else if (pa === "Q4m") { p = poseEn(t, [[0, { ...base, x: -0.44, giro: 0.08, ...aC(0.05, 0), ...FELIZ }]]); alzar(p, t, T.q4m, -1); }
  else if (pa === "P4t") p = poseEn(t, [[0, { ...base, x: 0.56, giro: 0.02, ...aC(0.42, 0.16), ...SECA, ojos: { abiertos: 1, x: 1, y: -0.4 } }], [r2(T.nam + 0.16), { ...aC(0.42, 0.08), ...SECA, cejas: { alto: 0.8, ang: 0.05 }, ojos: { abiertos: 1, x: 1, y: -0.4 } }, 0.1]]);
  else if (pa === "P2i" || pa === "Q5i") {   // el callback: el mismo encuadre y la misma quietud
    const a = pa === "P2i", t1 = a ? T.i7 : T.i19, t2 = a ? T.i8 : T.i20, l1 = a ? LEN.i7 : LEN.i19;
    p = poseEn(t, [[0, { ...base, inclina: 0.16, ...aC(-0.15, 0.16), ...SECA, ojos: { abiertos: 1, x: -0.3, y: -0.4 } }], [r2(t1 + 0.1), { inclina: 0.05, ...aC(0.0, 0.02), ...SECA }, 0.28], [r2(t1 + l1 + 0.3), { ...aC(-0.14, 0.12), ...SECA, ojos: { abiertos: 1, x: -0.3, y: -0.4 } }, 0.22], [r2(t2 + 0.05), { ...aC(0.0, 0.02), ...SECA }, 0.22]]);
  } else if (pa === "P3" || pa === "Q3") { const t1 = pa === "P3" ? T.i9 : T.i9b; p = poseEn(t, [[0, { ...base, giro: -0.1, ...aC(0.0, 0.02), ...SECA, cejas: { alto: 0.6, ang: 0.3 } }], [r2(t1 + 0.72), { ...aC(0.75, 0.02), ...PREOCU, ojos: { abiertos: 1, x: 0.8 } }, 0.3]]); }
  else p = poseEn(t, [[0, { ...base, ...SECA }]]);
  p.t = t; hablarVoz("ines", p, t, 0.55); return p;
}
function poseGraciela(t) {
  const p = poseEn(t, [[0, { x: GR.x, z: GR.z, giro: GR.giro, ...CARA.neutra, manoI: [0.2, 0.38, 0.4], manoD: [0.19, 0.09, 0.36], codoI: [1, -0.5, 0], codoD: [-0.8, -0.7, 0], ...FELIZ, ...aC(0.08, -0.02, 0.06) }], [r2(T.gr17 + 0.9), { ...aC(-0.08, -0.03, -0.05) }, 0.3]]);
  const u = eo(sg(t, T.q4g - 0.35, T.q4g + 0.3)); p.z = lerp(3.5, GR.z, u); p.paso = 1 - sg(u, 0.85, 1); p.pasoVel = 14; p.t = t; hablarVoz("graciela", p, t, 0.6); return p;
}
// EL GIRO: Coco, mirando a cámara, gira la cabeza despacio y mira para otro lado. u = segundos desde el corte. Es la MISMA función (y el
// mismo encuadre) en P1k y en Q2k: es el callback
function giroCoco(u) {
  const a = eio(sg(u, 0.22, 0.72)), o = eio(sg(u, 0.12, 0.4));
  return { giro: 0.0, sentado: 1, cola: 0.0, colaAlta: 0.5, orejas: lerp(0.95, 0.6, a), cejas: lerp(0.1, 0.75, a), jadeo: 0, ojos: { x: lerp(0, 1, o), y: lerp(0, 0.45, a), abiertos: 1 }, cabeza: { giro: lerp(0.02, 0.72, a), asiente: lerp(0.02, -0.14, a), ladea: lerp(0, -0.05, a) }, t: 0.6 + u * 0.4 };
}
// la nariz en un punto del mundo: se corre la cabeza (el cuello la sigue). k = 0..1
const _n = new THREE.Vector3(), _o = new THREE.Vector3();
function narizA(p, w, k) {
  p.cabOff = [0, 0, 0]; ponerPerro(coco, p); coco.nariz(_n); _o.copy(w).sub(_n); const g = -(p.giro || 0), s = coco.cfg.escala, c = Math.cos(g), sn = Math.sin(g);
  p.cabOff = [((_o.x * c + _o.z * sn) / s) * k, (_o.y / s) * k, ((-_o.x * sn + _o.z * c) / s) * k];
}
const BOTL = V3(0, (0.5 - (BOT.y + BOT.h / 2 - 34) / UH) * (CEL_H - 0.006), 0.0075), BOTN = new THREE.Vector3();   // el botón "Canjear" en el celular
function puntoBoton(sep) { CELG.updateMatrixWorld(true); return CELG.localToWorld(BOTN.copy(BOTL).add(V3(0, 0, sep))).clone(); }
const HUELE = { sinCurvas: true, giro: 1.12, sentado: 1, echado: 0.62, orejas: 0.85, cejas: 0.35, ojos: { x: 0.2, y: -0.6, abiertos: 1 } };
function poseCoco(t) {
  const pa = planoActual, p2 = t >= P2;
  const p = { ...CO, giro: 0.12, sentado: 1, cola: 0.7, colaAlta: 0.8, orejas: 0.8, cejas: 0.2, jadeo: 0, ojos: { x: 0, y: 0, abiertos: 1 }, cabeza: { giro: 0, asiente: 0.02, ladea: 0.05 }, t };
  const parp = (tb) => (t > tb && t < tb + 0.16 ? 1 - Math.sin(((t - tb) / 0.16) * Math.PI) : 1);
  if (pa === "P1" || pa === "Q1") {
    const T0 = p2 ? P2 : 0, u = t - T0; p.cabeza = { giro: -0.12 + 0.3 * eio(sg(u, 1.45, 1.75)), asiente: 0.0, ladea: 0.05 + 0.05 * Math.sin(u * 2.2) }; p.ojos.abiertos = parp(T0 + 1.0); p.jadeo = 0.55 * (1 - sg(u, T.g3 - 0.05, T.g3 + 0.1));
    if (!p2) { const k = eio(sg(t, T.g3 + 0.35, T.g3 + 0.6)); p.cola = 0.7 * (1 - k); p.orejas = lerp(0.8, 0.45, k); p.cejas = lerp(0.2, 0.7, k); p.ojos.x = 0.9 * k; p.cabeza.giro = lerp(p.cabeza.giro, 0.02, k); p.cabeza.ladea *= 1 - k; }
    else p.jadeo = 0.55;
  } else if (pa === "P1k" || pa === "Q2k") Object.assign(p, CO, giroCoco(t - (pa === "P1k" ? T.p1k : T.q2k)));
  else if (pa === "P2g") { p.cabeza = { giro: -0.35, asiente: -0.05, ladea: 0.08 }; p.orejas = 0.6; p.cejas = 0.6; }
  else if (pa === "P2i") { p.x = -0.33; p.giro = 1.2; p.cola = 1; p.colaAlta = 1; p.jadeo = 0; p.cabeza = { giro: 0.28, asiente: -0.16, ladea: 0.08 * Math.sin(t * 3) }; p.ojos = { x: 0.2, y: 0.3, abiertos: parp(T.i8 + 0.2) }; }
  else if (pa === "P2r") { p.cola = 1; p.jadeo = 0.7; p.cabeza = { giro: 0.05, asiente: 0, ladea: 0.14 }; }
  else if (pa === "P4t") { p.x = 1.03; p.z = 0.02; p.giro = 1.35; p.cola = 1; p.colaAlta = 0.55; const u = sg(t, T.nam, T.nam + 0.12); p.x += 0.05 * Math.sin(u * Math.PI); }   // se va de cuadro con la tarjeta: queda la cola
  else if (pa === "P4s") {   // mira cómo cae el sello y lo sigue con los ojos: acá ya se ve lo que va a pasar
    p.z = -0.2; p.giro = 0; p.cola = 0.8; p.orejas = 0.95; p.cejas = 0.5; const i = T.tac.filter((a) => t >= a - 0.08).length, sx = i > 8 ? 0 : ((Math.min(i, 8) % 5) - 2) / 2;
    p.cabeza = { giro: 0.16 * sx, asiente: 0.3, ladea: 0.05 }; p.ojos = { x: 0.8 * sx, y: -0.75, abiertos: 1 }; p.jadeo = 0.3 * sg(t, T.tac[7], T.p4t); }
  else if (pa === "P4c") { const u = t - T.p4c; p.giro = 0; p.muerde = 1; p.cola = u > 0.45 ? 0.9 : 0; p.orejas = 0.95; p.cejas = 0.75; p.cabeza = { giro: -0.06, asiente: -0.02, ladea: lerp(0, 0.13, eio(sg(u, 0.5, 0.8))) }; p.ojos = { x: 0, y: 0.05, abiertos: parp(T.g12 + 0.55) }; }
  else if (pa === "Q2") {
    Object.assign(p, HUELE); const u = t - T.q2, w = eio(sg(t, T.q2 + 0.02, T.q2 + 0.4)), z = eio(sg(t, T.nariz - 0.2, T.nariz)); p.cola = 0.5; const sn = Math.sin(u * 26) * 0.006 * (1 - z);
    p.cabeza = { giro: 0.12, asiente: 0.38, ladea: 0.0 }; const w0 = puntoBoton(lerp(lerp(0.22, 0.075, w), -0.002 + 0.0 * z, z)); w0.y += sn + 0.1 * (1 - z) * (1 - 0.5 * w); narizA(p, w0, 1);
  } else if (pa === "Q5") { Object.assign(p, HUELE); p.cola = 0.5; const u = t - T.q5; p.cabeza = { giro: 0.12, asiente: 0.34, ladea: 0.05 * Math.sin(u * 4) }; const w0 = puntoBoton(0.055 + 0.02 * Math.sin(u * 5)); w0.y += 0.085 + 0.05 * Math.sin(u * 2.4) + 0.005 * Math.sin(u * 28); narizA(p, w0, 1); }
  else if (pa === "Q5i") {   // arranca echado, con la nariz en el celular (como lo dejó Q5), y se sienta
    const u = 1 - eio(sg(t, T.q5i + 0.08, T.q5i + 0.5)), k = eio(sg(t, T.i20 - 0.3, T.i20)); p.x = -0.33; p.giro = 1.2; p.colaAlta = 0.9; p.sinCurvas = u > 0.5; p.echado = 0.62 * u; p.cola = 0.6; p.orejas = 0.85;
    p.cabeza = { giro: lerp(0.28, 0.12, u), asiente: lerp(-0.1, 0.34, u), ladea: 0.1 * k }; p.ojos = { x: 0.2, y: lerp(0.3, -0.6, u), abiertos: 1 };
    if (u > 0.001) { const w0 = puntoBoton(0.06); w0.y += 0.1; narizA(p, w0, u); }
  }
  else if (pa === "Q5k") { const u = eio(sg(t, T.q5k + 0.05, T.q5k + 0.3)); p.giro = 0.2 * (1 - u); p.cola = 0; p.orejas = lerp(0.95, 0.55, u); p.cejas = lerp(0.3, 0.8, u); p.cabeza = { giro: lerp(0.75, 0.02, u), asiente: lerp(0.3, 0.03, u), ladea: 0.12 * u }; p.ojos = { x: lerp(0.4, 0, u), y: lerp(-0.5, 0.1, u), abiertos: 1 }; }
  else if (pa === "Q4m") { const u = eio(sg(t, T.q4m + 0.42, T.q4m + 0.68)); p.x = 0.02; p.giro = 0; p.pata = u; p.pataA = [-0.17, 0.52, 0.56]; p.jadeo = 0.7; p.cola = 1; p.cabeza = { giro: 0.08, asiente: -0.05, ladea: 0.12 * u }; }
  else if (pa === "C") { p.x = -0.1; p.giro = 0.18; p.cola = 0.9; p.jadeo = 0.6; p.cabeza = { giro: -0.05, asiente: 0, ladea: 0.1 }; p.ojos.abiertos = parp(T.c + 1.4); }
  return p;
}
