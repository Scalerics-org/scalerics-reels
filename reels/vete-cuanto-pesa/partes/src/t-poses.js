// =====================================================================================================
// POSES
// =====================================================================================================
const ORGULLO = { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.5, ang: 0.0 }, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.15 } };
const SECA = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0.1 }, cejas: { alto: 0.05, ang: -0.05 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 } };
const PENITA = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0.15 }, cejas: { alto: 0.55, ang: 0.75 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.85 } };
const ATENTO = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.4, ang: 0.4 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 1 } };
const PREOCU = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.7, ang: 0.6 }, boca: { sonrisa: -0.25, abierta: 0, ancho: 0.85 } };
const PERDIDO = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.6, ang: 0.5, asim: 0.5 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.85 } };
const HABLA = {
  gerardo: [["g2", T.g2], ["g4", T.g4], ["g4", T.g4b], ["g8", T.g8], ["g10", T.g10], ["g12", T.g12], ["g4", T.g4c], ["g8", T.g8b]],
  bruno: [["b5", T.b5], ["b17", T.b17]],
  ines: [["i6a", T.i6a], ["i7", T.i7], ["i9", T.i9], ["i13", T.i13], ["i15a", T.i15a], ["i7", T.i7b], ["i16", T.i16], ["i18", T.i18], ["i19", T.i19]],
};
const hablarVoz = (quien, p, t, k) => { for (const [v, t0] of HABLA[quien]) bocaVoz(p, t, t0, ENV[v], k); };
const mira = (x, y) => ({ ojos: { abiertos: 1, x, y } });
// ---- el teléfono en la oreja derecha (de vete-castracion) ----
const OREJA_D = (() => { const Y = V3(0, 0.55, -0.83).normalize(), Z0 = V3(-1, 0, 0.6), Z = Z0.clone().addScaledVector(Y, -Z0.dot(Y)).normalize(), X = new THREE.Vector3().crossVectors(Y, Z).normalize(); const m = new THREE.Matrix4().makeBasis(X, Y, Z); return { q: new THREE.Quaternion().setFromRotationMatrix(m), c: V3(-0.34, 0.27, 0.04).addScaledVector(Y, -0.07 * TELK) }; })();
function enOreja(obj, per) { per.raiz.updateMatrixWorld(true); obj.position.copy(per.cabeza.localToWorld(OREJA_D.c.clone())); per.cabeza.getWorldQuaternion(_qh); obj.quaternion.copy(_qh).multiply(OREJA_D.q); }
function alOido(per, p, obj) { per.poner(p); enOreja(obj, per); obj.updateMatrixWorld(true); manoA(per, p, "D", obj.localToWorld(V3(0.0, -0.11, 0.0)), 1, [-0.9, -0.45, -0.2]); }
const bocaCoco = () => { coco.raiz.updateMatrixWorld(true); return coco.hoc.localToWorld(V3(0, -0.03, 0.1)).clone(); };
const COMIDA = V3(0, 0, 0);
// Gerardo le acerca algo a la boca con la mano izquierda: u 0 lejos .. 1 en la boca
function ofrecer(p, u) { const b = CL, x = lerp(b.x - 0.46, b.x - 0.36, u), y = lerp(0.4, 0.44, u), z = lerp(0.1, 0.24, u); manoA(gerardo, p, "I", V3(x, y, z), 1, [0.3, -0.9, -0.2]); }
function poseGerardo(t) {
  const pa = planoActual;
  let p;
  if (["P1", "P1g", "P2", "P2j", "Q2c", "Q3b", "Q3m"].includes(pa)) {
    const base = { ...GL_, talones: 1, inclina: 0.36, ...BRAZOS.costado, manoD: [-0.2, 0.22, 0.34], codoD: [-1, -0.5, -0.1], manoI: [0.26, 0.1, 0.24], codoI: [1, -0.4, -0.2] };
    if (pa === "P1") p = poseEn(t, [[0, { ...base, ...aC(0.12, 0.12), ...ORGULLO, ...mira(0.5, -0.4) }], [r2(T.i1 + 0.5), { ...aC(-0.28, 0.16), ...ATENTO, ...mira(-0.5, -0.5) }, 0.3], [r2(T.tac1 + 0.2), { ...aC(0.2, 0.26), ...ATENTO, ...mira(0.6, -0.9), cejas: { alto: 0.8, ang: 0.6 }, boca: { sonrisa: 0, abierta: 0, ancho: 0.85 } }, 0.3]]);
    else if (pa === "P1g") p = poseEn(t, [[0, { ...base, ...aC(0.2, 0.26), ...ATENTO, ...mira(0.6, -0.9) }], [r2(T.g2 + 0.12), { ...aC(-0.1, 0.06), ...PENITA, ...mira(-0.3, -0.3) }, 0.25], [r2(T.g2 + 1.1), { ...aC(-0.08, 0.16), ...PENITA }, 0.3]]);
    else if (pa === "P2" || pa === "P2j") { const g = pa === "P2" ? T.g4 : T.g4b; p = poseEn(t, [[0, { ...base, ...aC(0.3, 0.14), ...ATENTO, ...mira(0.6, -0.4) }], [r2(g + 0.12), { ...aC(0.05, -0.08), ...ORGULLO, cejas: { alto: 0.9, ang: 0.05 } }, 0.2]]); const tr = pa === "P2" ? T.trag1 : T.trag2; ofrecer(p, eo(sg(t, tr - 0.3, tr - 0.04)) * (1 - eio(sg(t, tr + 0.02, tr + 0.3)))); const f = eio(sg(t, g + 0.02, g + 0.24)); if (f > 0) { p.manoD = p.manoD.map((v, i) => lerp(v, [-0.36, 0.62, 0.22][i], f)); } }
    else if (pa === "Q2c") p = poseEn(t, [[0, { ...base, ...aC(0.12, 0.14), ...ATENTO, ...mira(0.5, -0.4) }], [r2(T.tac4 + 0.2), { ...aC(0.2, 0.26), ...ATENTO, ...mira(0.6, -0.9), cejas: { alto: 0.8, ang: 0.6 }, boca: { sonrisa: 0, abierta: 0, ancho: 0.85 } }, 0.3]]);
    else if (pa === "Q3m") { p = poseEn(t, [[0, { ...base, z: -0.3, inclina: 0.7, ...aC(0.25, 0.1), ...ATENTO, ...mira(0.2, -1) }]]); const d = eio(sg(t, T.mete - 0.36, T.mete)), a = eio(sg(t, T.mete + 0.14, T.mete + 0.4)); manoA(gerardo, p, "I", V3(PLA.position.x, lerp(0.3, 0.165, d) + 0.16 * a, PLA.position.z - 0.055 - 0.08 * a), 1, [0.9, 0.2, -0.4]); }
    else { p = poseEn(t, [[0, { ...base, ...aC(0.3, 0.14), ...ATENTO, ...mira(0.6, -0.4) }]]); let u = 0; for (const b of T.bo) u = Math.max(u, sg(t, b - 0.2, b - 0.05) * (1 - sg(t, b + 0.02, b + 0.14))); ofrecer(p, 0.35 + 0.65 * eio(u)); }
    if (LIMPIO && pa === "P1") { p.inclina = 0.8; p.y = -0.48; p.x = KL - 0.4; p.cabeza = { giro: 0.25, asiente: -0.25, ladea: 0 }; p.ojos = { x: 0.6, y: -0.5, abiertos: 1 }; }   // solo la portada: la cara en cuadro
  } else if (pa === "Q3s") {
    const u = eo(sg(t, T.q3s - 0.2, T.q3s + 0.15)); p = poseEn(t, [[0, { x: SI.x - 0.06, z: SI.z + 0.62, y: lerp(-0.62, -0.2, u), giro: Math.PI, inclina: 0.42, ...BRAZOS.apoyado, manoI: [0.36, 0.42, 0.2], manoD: [-0.36, 0.42, 0.2], ...aC(0.2, 0.3), ...ATENTO, ...mira(0.4, -0.8) }], [r2(T.q3s + 0.2), { ...aC(-0.2, 0.24), ...ATENTO, ...mira(-0.4, -0.7), cejas: { alto: 0.9, ang: 0.1 } }, 0.18], [r2(T.g4c + 0.06), { ...aC(0.0, -0.12), ...FELIZ, cejas: { alto: 0.9, ang: 0.0 } }, 0.16]]);
  } else {
    const base = { ...GC, ...BRAZOS.costado, manoI: [0.2, 0.1, 0.3], manoD: [-0.2, 0.1, 0.3] };
    if (pa === "P4" || pa === "P4q" || pa === "Q1") p = poseEn(t, [[0, { ...base, ...aC(-0.2, 0.06), ...ATENTO }], [r2(T.p4q + 0.1), { ...aC(-0.3, 0.0), ...ORGULLO }, 0.2]]);
    else if (pa === "P4g") p = poseEn(t, [[0, { ...base, ...aC(-0.1, 0.0), ...ORGULLO }], [r2(T.g8 + 0.2), { ...aC(0.02, -0.1), ...ORGULLO, cejas: { alto: 0.9, ang: 0 }, manoD: [-0.12, 0.42, 0.26], codoD: [-1, -0.5, 0] }, 0.2]]);
    else if (pa === "P4i") p = poseEn(t, [[0, { ...base, ...aC(-0.3, 0.34), ...PREOCU, ...mira(-0.4, -1) }]]);
    else if (pa === "P4h") p = poseEn(t, [[0, { ...base, ...aC(-0.3, 0.34), ...PREOCU, ...mira(-0.3, -1) }], [r2(T.g10 + 0.06), { ...aC(-0.12, 0.02), ...PENITA, manoI: [0.34, 0.34, 0.3], manoD: [-0.34, 0.34, 0.3], codoI: [0.7, -0.9, 0], codoD: [-0.7, -0.9, 0] }, 0.26]]);
    else if (pa === "Q1m") p = poseEn(t, [[0, { ...base, ...aC(-0.5, 0.0), ...PREOCU }], [r2(T.g12 + 0.3), { ...aC(-0.42, 0.06), ...PREOCU }, 0.2], [r2(T.i13 + 0.5), { ...aC(-0.45, 0.0), ...ATENTO, cejas: { alto: 0.7, ang: 0.1 } }, 0.2]]);
    else if (pa === "Q4") p = poseEn(t, [[0, { ...base, ...aC(-0.3, 0.0), ...ATENTO }], [r2(T.g8b + 0.1), { ...aC(0.0, -0.08), ...ORGULLO }, 0.2], [r2(T.nada + 0.2), { ...aC(-0.3, 0.34), ...ATENTO, ...mira(-0.4, -1) }, 0.2], [r2(T.pata + 0.3), { ...aC(-0.25, 0.08), ...FELIZ }, 0.25]]);
    else p = poseEn(t, [[0, { ...base, ...ATENTO }]]);
  }
  p.t = t; p.respira = 1; hablarVoz("gerardo", p, t, 0.6); return p;
}
function poseBruno(t) {
  const pa = planoActual; let p;
  if (pa === "P3") { p = poseEn(t, [[0, { ...BR, ...BRAZOS.costado, manoI: [0.26, 0.3, 0.34], ...aC(0.08, 0.05), ...PERDIDO, ...mira(0.2, -0.6) }], [r2(T.b5 + 0.1), { ...aC(-0.05, -0.02), ...PERDIDO }, 0.25], [r2(T.b5 + 1.4), { ...aC(0.06, 0.1, 0.1), ...PERDIDO, ...mira(0, -0.7) }, 0.3]]); p.t = t; alOido(bruno, p, TEL); }
  else { p = poseEn(t, [[0, { x: KC + 1.42, z: -1.95, giro: -0.32, ...BRAZOS.ofrece(0.26, 0.36, 0.4), ...aC(0.1, 0.32), ...PERDIDO, ...mira(0, -0.9) }], [r2(T.b17 + 0.2), { ...aC(0.0, 0.02), ...PERDIDO }, 0.2]]); p.t = t; }
  hablarVoz("bruno", p, t, 0.6); return p;
}
function poseInes(t) {
  const pa = planoActual, base = { ...IC, ...BRAZOS.costado, manoI: [0.2, 0.1, 0.3], manoD: [-0.2, 0.1, 0.3] }; let p;
  if (pa === "Q3i") { p = poseEn(t, [[0, { ...IR, ...BRAZOS.costado, manoI: [0.26, 0.3, 0.34], ...aC(0.0, 0.02), ...BUENA }], [r2(T.i15a + 0.6), { ...aC(0.06, 0.04, 0.08), ...MEDIA }, 0.3]]); p.t = t; alOido(ines, p, TEL); }
  else if (pa === "P4") { p = poseEn(t, [[0, { ...base, ...aC(0.32, 0.4), ...SECA, ...mira(0.4, -0.9) }], [r2(T.i6a + 0.7), { ...aC(0.22, 0.12), ...SECA }, 0.25]]); manoA(ines, p, "I", V3(CM.x - 0.2, MESA.alto + 0.14, CM.z + 0.12), 1, [0.6, -0.6, 0]); }
  else if (pa === "P4q") p = poseEn(t, [[0, { ...base, ...aC(0.3, 0.1), ...SECA }], [r2(T.i7 + 0.1), { ...aC(0.55, 0.0), ...SECA, cejas: { alto: 0.4, ang: 0.1 } }, 0.2]]);
  else if (pa === "P4i") p = poseEn(t, [[0, { ...base, ...aC(0.3, 0.36), ...SECA, ...mira(0.4, -1) }], [r2(T.i9 + 0.45), { ...aC(0.3, 0.16), ...SECA, ...mira(0.4, -0.2) }, 0.3]]);
  else if (pa === "Q1" || pa === "Q1i") { p = poseEn(t, [[0, { ...base, ...aC(0.1, 0.34), ...SECA, ...mira(0, -1) }], [r2(T.i13 - 0.1), { ...aC(0.45, 0.0), ...MEDIA }, 0.25], [r2(T.i13 + 0.6), { ...aC(0.36, 0.02, 0.08), ...MEDIA }, 0.3]]); p.manoI = [0.17, 0.3, 0.36]; p.manoD = [-0.17, 0.3, 0.36]; p.codoI = [1, -0.7, -0.1]; p.codoD = [-1, -0.7, -0.1]; }
  else if (pa === "Q4") { p = poseEn(t, [[0, { ...base, ...aC(0.3, 0.1), ...SECA }], [r2(T.i7b + 0.1), { ...aC(0.55, 0.0), ...SECA, cejas: { alto: 0.4, ang: 0.1 } }, 0.2], [r2(T.nada + 0.24), { ...aC(0.3, 0.36), ...SECA, ...mira(0.4, -1) }, 0.2], [r2(T.pata + 0.3), { ...aC(0.25, 0.14), ...BUENA }, 0.25]]); }
  else if (pa === "Q5i") p = poseEn(t, [[0, { ...base, x: KC - 0.5, giro: 0.3, ...aC(0.5, 0.0), ...SECA, ...mira(0.8, 0) }], [r2(T.q5i + 0.3), { ...aC(0.42, 0.18), ...MEDIA, ...mira(0.7, -0.5) }, 0.25]]);
  else p = poseEn(t, [[0, { x: KC - 0.27, z: -1.08, giro: 0.1, ...aC(0, 0.02), ...CARA.sonrisa, ...BRAZOS.costado }], [r2(T.i19 + 1.2), { ...aC(0.05, 0, 0.05), ...BUENA }, 0.5], [r2(T.i19 + 2.4), { ...aC(0, 0.02, 0), ...FELIZ }, 0.5]]);
  p.t = t; hablarVoz("ines", p, t, 0.55); return p;
}
// ---- Coco ----
// la nariz en un punto del mundo: se corre la cabeza (el cuello la sigue). k = 0..1
const _n = new THREE.Vector3(), _o = new THREE.Vector3();
function narizA(p, w, k) {
  p.cabOff = [0, 0, 0]; ponerPerro(coco, p); coco.nariz(_n); _o.copy(w).sub(_n); const g = -(p.giro || 0), s = coco.cfg.escala, c = Math.cos(g), sn = Math.sin(g);
  p.cabOff = [((_o.x * c + _o.z * sn) / s) * k, (_o.y / s) * k, ((-_o.x * sn + _o.z * c) / s) * k];
}
const parpa = (t, tb) => (t > tb && t < tb + 0.16 ? 1 - Math.sin(((t - tb) / 0.16) * Math.PI) : 1);
// EL GESTO: baja la cabeza, apoya la pastilla en `pil` (tac en u = 0), la levanta y mira a cámara. u = segundos desde el tac
function apoyar(p, u, pil) {
  const d = eio(sg(u, -BAJA, -0.05)) * (1 - eio(sg(u, 0.08, 0.38))), g = p.giro || 0;
  p.echado = 0.8 * d; p.cola = 0; p.masca = 0; p.jadeo = 0; p.labio = 0.75 * sg(u, -BAJA - 0.12, -BAJA + 0.05) * (1 - sg(u, 0.1, 0.25));
  const a = eio(sg(u, 0.14, 0.42));
  p.cabeza = { giro: lerp(0, 0.0, a), asiente: lerp(0.04, 0.5, d), ladea: 0.0 + 0.1 * eio(sg(u, 0.42, 0.7)) }; p.ojos = { x: 0, y: lerp(lerp(0, -0.8, sg(u, -BAJA, -0.2)), 0.08, a), abiertos: 1 }; p.orejas = lerp(0.6, 0.95, a); p.cejas = lerp(0.2, 0.85, a);
  if (d > 0.001) narizA(p, V3(pil.x - Math.sin(g) * 0.035, pil.y + 0.098, pil.z - Math.cos(g) * 0.035), d);
  return p;
}
function poseCoco(t) {
  const pa = planoActual, sala = ["P1", "P1g", "P2", "P2j", "Q2c", "Q3b", "Q3m"].includes(pa);
  const p = { ...(sala ? CL : CM), giro: 0, sentado: 1, cola: 0.7, colaAlta: 0.8, orejas: 0.8, cejas: 0.2, jadeo: 0, ojos: { x: 0, y: 0, abiertos: 1 }, cabeza: { giro: 0, asiente: 0.02, ladea: 0.05 }, venda: t < P2 || sala || pa === "Q1" || pa === "Q1m", t };
  if (pa === "P1") {
    if (t < T.baja) { const k = 1 - sg(t, T.i1 + 0.75, T.baja - 0.02); p.masca = k; p.cola = 0.9; p.ojos = { x: 0.1, y: 0.1, abiertos: lerp(1, 0.72, 0.5 + 0.5 * Math.sin(t * 7.5)) }; p.cabeza = { giro: -0.05, asiente: 0.03 * Math.sin(t * 15), ladea: 0.07 * Math.sin(t * 7) }; p.cejas = 0.5; const l = sg(t, T.baja - 0.34, T.baja - 0.02); if (l > 0 && l < 1) { p.masca = 0; p.lame = lerp(-1, 1, eio(l)); p.lameK = Math.sin(l * Math.PI) ** 0.5; } }
    if (t >= T.baja - 0.12) { const m = p.lame; apoyar(p, t - T.tac1, PILA); if (m !== undefined && t < T.baja) { p.lame = m; p.labio = 0; } }
    if (LIMPIO && t > T.tac1) { p.ojos = { x: 0, y: 0.15, abiertos: 1 }; p.cabeza.asiente = 0.08; p.orejas = 0.95; p.cejas = 0.8; p.lame = 0.45; p.lameK = 1; p.labio = 0; }   // solo la portada: se relame a cámara
  } else if (pa === "Q2c") { if (t < T.bajab + 0.001) p.lame = null; apoyar(p, t - T.tac4, PILA); }
  else if (pa === "P1g") { p.cola = 0.35; p.orejas = 0.9; p.cejas = 0.6; const k = eio(sg(t, T.g2 + 0.3, T.g2 + 0.6)); p.cabeza = { giro: lerp(0, -0.12, k), asiente: 0, ladea: lerp(0.1, 0.14, k) }; p.ojos = { x: lerp(0, -0.5, k), y: 0.08, abiertos: parpa(t, T.g2 + 1.0) }; }
  else if (pa === "P2" || pa === "P2j") {
    const tr = pa === "P2" ? T.trag1 : T.trag2, k = sg(t, tr - 0.02, tr + 0.04), v = eio(sg(t, tr + 0.42, tr + 0.72));
    p.cabeza = { giro: lerp(-0.42, lerp(-0.05, 0.62, v), eio(sg(t, tr, tr + 0.25))), asiente: lerp(0.08, lerp(0, -0.1, v), k), ladea: 0.06 }; p.bostezo = 0.41 * sg(t, tr - 0.2, tr - 0.1) * (1 - k); p.masca = k * (1 - 0.85 * v); p.cola = lerp(0.9, 0.2, v); p.ojos = { x: lerp(-0.6 * (1 - k), 0.95, v), y: 0.2 * v, abiertos: 1 }; p.cejas = lerp(0.3, 0.9, v); p.orejas = lerp(0.85, 0.6, v);   // disimula: mira para otro lado con el cachete lleno
  } else if (pa === "P2s" || pa === "P2t") {
    const i = pa === "P2s" ? 0 : 6, q = lugar(i), T0 = pa === "P2s" ? T.tac2 : T.tac3; p.x = q.x; p.y = 0; p.z = q.z + 0.53; p.giro = Math.PI; apoyar(p, t - T0, q);
    if (pa === "P2t") { const k = eio(sg(t, T0 + 0.42, T0 + 0.6)); p.lame = null; p.cejas = lerp(p.cejas, 0.4, k); p.ojos.x = 0; }
  } else if (pa === "Q3m") { p.cabeza = { giro: -0.45, asiente: 0.35, ladea: 0.08 }; p.ojos = { x: -0.7, y: -0.8, abiertos: 1 }; p.jadeo = 0.5; p.cola = 1; p.cejas = 0.7;
  } else if (pa === "Q3b") {
    let o = 0; for (const b of T.bo) o = Math.max(o, sg(t, b - 0.18, b - 0.06) * (1 - sg(t, b - 0.02, b + 0.05))); const n = T.bo.filter((b) => t >= b).length; p.cabeza = { giro: -0.3 + 0.12 * (n ? Math.sin((t - T.bo[n - 1]) * 14) * Math.exp(-(t - T.bo[n - 1]) * 7) : 0), asiente: 0.06 - 0.16 * o, ladea: 0.05 }; p.bostezo = 0.41 * o; p.masca = n && !o ? 0.9 : 0; p.cola = 1; p.ojos = { x: -0.5, y: -0.1, abiertos: 1 }; p.cejas = 0.7; p.orejas = 0.95;
  } else if (pa === "P4b") { p.panza = 1; p.cola = 0.3; }
  else if (pa === "P4" || pa === "P4q" || pa === "P4i" || pa === "P4c") {
    p.panza = 1; p.cola = 0.4; p.orejas = 0.8;
    if (pa === "P4") { p.cabeza = { giro: -0.12, asiente: 0, ladea: 0.05 }; p.ojos = { x: -0.5, y: 0.1, abiertos: 1 }; }
    if (pa === "P4q") { p.cola = 0; p.cabeza = { giro: 0.0, asiente: 0, ladea: 0.05 }; p.ojos = { x: 0.0, y: 0.05, abiertos: parpa(t, T.i7 + 0.5) }; p.cejas = 0.6; }
    if (pa === "P4c") { const k = eio(sg(t, T.tic - 0.06, T.tic + 0.12)), z = eio(sg(t, T.tic + 0.36, T.tic + 0.5)); p.cola = 0; p.orejas = lerp(0.95, 0.5, k); p.cejas = lerp(0.5, 1, k); p.cabeza = { giro: 0, asiente: lerp(0.0, 0.16, k * (1 - 0.6 * z)), ladea: 0 }; p.ojos = { x: lerp(0.6 * sg(t, T.p4c + 0.1, T.p4c + 0.25), 0.1, k) * (1 - z), y: lerp(0.1, -0.9, k) * (1 - z), abiertos: 1 }; }
    if (pa === "P4i") { p.cola = 0; p.orejas = 0.45; p.cejas = 0.9; const k = eio(sg(t, T.i9 + 0.3, T.i9 + 0.55)); p.cabeza = { giro: 0.45 * k, asiente: lerp(0.12, -0.08, k), ladea: 0 }; p.ojos = { x: 0.9 * k, y: lerp(-0.8, 0.3, k), abiertos: 1 }; }   // mira para otro lado
  } else if (pa === "Q1" || pa === "Q1m") { p.jadeo = 0.6; p.cabeza = { giro: -0.05, asiente: 0, ladea: 0.1 }; }
  else if (pa === "Q4") {
    const n = eio(sg(t, T.nada + 0.06, T.nada + 0.22)) * (1 - eio(sg(t, T.pata, T.pata + 0.2))), u = eio(sg(t, T.pata + 0.02, T.pata + 0.3)); p.cola = n > 0.5 ? 0 : 0.9; p.cabeza = { giro: 0, asiente: 0.22 * n, ladea: 0.12 * u }; p.ojos = { x: 0, y: -0.9 * n, abiertos: 1 }; p.jadeo = 0.7 * sg(t, T.pata + 0.1, T.pata + 0.3); p.pata = u; p.pataA = [-0.2, 0.5, 0.52]; p.cejas = 0.3 + 0.4 * n; { const r = eio(sg(t, T.i16 + 0.9, T.i16 + 1.1)); p.ojos.x = 0.95 * r; p.ojos.y -= 0.5 * r; p.cabeza.giro = 0.22 * r; }   // al final relojea el refuerzo
  } else if (pa === "Q5i") { p.x = KC + 0.1; p.cola = 0; p.cabeza = { giro: 0.58, asiente: -0.12, ladea: 0 }; p.ojos = { x: 0.9, y: 0.4, abiertos: 1 }; p.cejas = 0.8; p.orejas = 0.6; }
  else if (pa === "Q5k") {
    const k = eio(sg(t, T.q5k + 0.06, T.q5k + 0.3)); p.cola = 0.25; p.cabeza = { giro: lerp(0.7, 0, k), asiente: lerp(-0.1, 0.0, k), ladea: 0.12 * k }; p.ojos = { x: lerp(0.8, 0, k), y: 0.06, abiertos: 1 }; p.cejas = 0.7; p.orejas = 0.95;
    const l = sg(t, T.q5k + 0.36, T.q5k + 1.15), l2 = sg(t, T.q5k + 1.35, T.q5k + 1.95); const q = l < 1 ? l : l2; if (q > 0 && q < 1) { const s = l < 1 ? 1 : -1; p.lame = s * lerp(-1, 1, eio(q)); p.lameK = Math.min(1, 1.6 * Math.sin(q * Math.PI)); p.ojos.abiertos = 1 - 0.35 * Math.sin(q * Math.PI); }
  } else if (pa === "C") { p.x = KC + 0.24; p.z = -0.62; p.giro = -0.12; p.cola = 0.9; p.jadeo = 0.6; p.cabeza = { giro: 0.02, asiente: 0, ladea: 0.1 }; p.ojos.abiertos = parpa(t, T.c + 1.4); }
  return p;
}
