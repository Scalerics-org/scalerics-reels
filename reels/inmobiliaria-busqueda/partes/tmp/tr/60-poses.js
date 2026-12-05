const sube2 = (t, a, b) => eio(sg(t, a, b));
const mundo = (o, v) => { o.updateMatrixWorld(true); return o.localToWorld(v.clone()); };
const caraHacia = (per, w) => { per.raiz.updateMatrixWorld(true); const v = per.raiz.worldToLocal(w.clone()); return Math.atan2(v.x, v.z); };
// ---------- Silvana: sentada en su escritorio ----------
const lev = (t) => (t >= T.p4b && t < P1 ? sube2(t, T.s3 - 0.1, T.s3 + 0.25) * (1 - sube2(t, T.p5c, T.p5c + 0.3)) : 0);   // P4b: se levanta a medias
const raizSilvana = (t) => ({ x: SIL.x, y: -0.08 + 0.07 * lev(t), z: SIL.z, giro: 0, sentado: 1, inclina: 0.03 + 0.14 * lev(t) });
const MANO_I0 = [0.2, 0.32, 0.36], MANO_D0 = [-0.2, 0.32, 0.36];
function tacoTop() { return V3(TACO.x, MESA_Y + 0.034, TACO.z); }
function lugarAgW() { return mundo(monS, monS.userData.lugarAg); }
function poseSilvanaOf(t) {
  const pr = { ...raizSilvana(t), ...aC(0.1, 0.08), ...NADA, manoI: MANO_I0.slice(), codoI: [1, -0.6, -0.2], manoD: MANO_D0.slice(), codoD: [-1, -0.6, -0.2], dedoI: 0, dedoD: 0, t };
  pr.birome = 0;
  const feliz = { ojos: { abiertos: 1, x: 0, y: 0, feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } };
  if (t < P1) {
    if (t < T.p2) {
      // P1: escribe el post-it en el taco con la derecha (la birome ya en movimiento en el cuadro 0); mira a Agustina
      Object.assign(pr, feliz); pr.birome = 1;
      const top = aCuerpo(silvana, tacoTop().add(V3(0.0, 0.03, -0.01)));
      const esc = [top[0] + Math.sin(t * 17) * 0.012, top[1] + Math.abs(Math.sin(t * 9)) * 0.008, top[2] + Math.cos(t * 13) * 0.008];
      pr.manoD = esc; pr.codoD = [-1, -0.5, -0.1];
      const mira = t < T.a1 + LEN.a1 * 0.6 ? 0.25 + 0.15 * Math.sin(t * 1.3) : 0.42;
      pr.cabeza = { giro: t < 0.9 ? -0.22 : lerp(-0.22, mira, sube(t, 0.9, 0.35)), asiente: t < 0.9 ? 0.3 : 0.12, ladea: 0.04 };
      pr.ojos = { abiertos: 1, x: t < 0.9 ? -0.2 : 0.3, y: t < 0.9 ? -0.7 : -0.1, feliz: 0.25 };
      if (t >= T.rip - 0.1) {
        // arranca la hoja y la pega en el borde del monitor
        const u = sube2(t, T.rip, T.pega), dest = aCuerpo(silvana, lugarAgW().add(V3(0.02, -0.02, 0.06)));
        pr.manoD = lerpV(esc, dest, u); pr.birome = u < 0.15 ? 1 : 0; pr.codoD = [-1, -0.3, 0];
        pr.cabeza = { giro: lerp(0.42, -0.5, u), asiente: 0.06, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: -0.4 * u, y: 0, feliz: 0.3 };
        if (t >= T.pega + 0.25) { const v = sube(t, T.pega + 0.25, 0.3); pr.manoD = lerpV(dest, MANO_D0, v); pr.cabeza.giro = lerp(-0.5, 0.35, v); }
      }
    } else if (t < T.p4) {
      // P3: el celular; "¡Divino!" encantada
      Object.assign(pr, feliz);
      pr.cabeza = { giro: 0.38, asiente: 0.16, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: 0.4, y: -0.4, feliz: 0.3 };
      if (t >= T.s2 - 0.25) { pr.cabeza = { giro: 0.2, asiente: 0.02, ladea: 0.06 }; pr.ojos = { abiertos: 1, x: 0.25, y: -0.1, feliz: 0.6 }; pr.cejas = { alto: 0.7, ang: -0.05 }; pr.boca = { sonrisa: 0.75, abierta: 0, ancho: 1.12 }; }
    } else if (t < T.p5) {
      // P4: mira hacia la puerta; P4b: se levanta a medias, contenta: "¡Qué bueno! ¿Dónde?"
      Object.assign(pr, feliz); pr.cabeza = { giro: -0.3, asiente: -0.02, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: -0.3, y: 0.05, feliz: 0.4 };
      if (t >= T.p4b) { pr.cabeza = { giro: -0.22, asiente: -0.04, ladea: 0.05 }; pr.cejas = { alto: 0.7, ang: 0 }; pr.ojos = { abiertos: 1, x: -0.25, y: 0.05, feliz: 0.5 }; pr.boca = { sonrisa: 0.7, abierta: 0, ancho: 1.1 }; pr.manoI = [0.22, 0.3, 0.4]; pr.manoD = [-0.22, 0.3, 0.4]; }
    } else if (t < T.p5c) {
      // P5: sigue el dedo de Agustina por encima de su hombro izquierdo, hasta la ficha
      Object.assign(pr, feliz); const u = sube(t, T.senala + 0.15, 0.35);
      pr.cabeza = { giro: lerp(-0.22, 1.05, u), asiente: lerp(-0.04, -0.12, u), ladea: 0.04 }; pr.ojos = { abiertos: 1, x: lerp(-0.25, 0.6, u), y: lerp(0.05, 0.2, u), feliz: 0.3 };
      if (t >= T.p5b) { pr.cabeza = { giro: -0.22, asiente: -0.02, ladea: 0.04 }; pr.ojos = { abiertos: 1, x: -0.3, y: 0.05, feliz: 0.3 }; }
    } else {
      // P5c: la sonrisa congelada; P6: mira a Diego; P6b: cierra los ojos
      pr.cabeza = { giro: 0.0, asiente: 0.0, ladea: 0.0 }; pr.ojos = { abiertos: 1, x: 0, y: 0, tension: 0 }; pr.cejas = { alto: 0.55, ang: 0 }; pr.boca = { sonrisa: 0.5, abierta: 0, ancho: 1.06 };
      if (t >= T.p6) { const u = sube(t, T.d1, 0.3); pr.cabeza = { giro: lerp(0, -0.55, u), asiente: 0.04, ladea: 0.02 }; pr.ojos = { abiertos: 1, x: -0.5 * u, y: 0.1 * u, tension: 0.1 }; }
      if (t >= T.p6b) { const k = sube(t, T.p6b + 0.05, 0.25); pr.cabeza = { giro: -0.05, asiente: lerp(0.04, 0.12, k), ladea: 0.03 }; pr.ojos = { abiertos: lerp(0.9, 0.08, k), x: 0, y: -0.1, tension: 0.5 }; pr.cejas = { alto: 0.3, ang: 0.7 }; pr.boca = { sonrisa: lerp(0.4, -0.35, k), abierta: 0, ancho: 0.95 }; }
    }
    bocaVoz(pr, t, T.s1, ENV.s1, 0.45); bocaVoz(pr, t, T.s2, ENV.s2, 0.5); bocaVoz(pr, t, T.s3, ENV.s3, 0.5);
    return pr;
  }
  // parte 2: tranquila y contenta
  Object.assign(pr, { ...CARA.sonrisa, ...feliz });
  if (t < T.q1b) {
    // Q1: tipea la búsqueda en el teclado, mira el monitor y a Agustina
    const tk = [aCuerpo(silvana, mundo(tecS, V3(0.09, 0.04, 0.0))), aCuerpo(silvana, mundo(tecS, V3(-0.09, 0.04, 0.0)))];
    pr.manoI = [tk[0][0], tk[0][1] + Math.max(0, Math.sin(t * 22)) * 0.012, tk[0][2]]; pr.manoD = [tk[1][0], tk[1][1] + Math.max(0, Math.sin(t * 22 + 1.7)) * 0.012, tk[1][2]];
    pr.codoI = [1, -0.6, -0.1]; pr.codoD = [-1, -0.6, -0.1];
    const m = t < T.a1b + LEN.a1c * 0.5 ? 0.38 : -0.48;
    pr.cabeza = { giro: m, asiente: 0.08, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: m * 0.7, y: -0.1, feliz: 0.3 };
  } else if (t < T.q2b) {
    pr.cabeza = { giro: 0.35, asiente: 0.04, ladea: 0.05 }; pr.ojos = { abiertos: 1, x: 0.3, y: 0, feliz: 0.45 };
    if (t >= T.q2) { pr.cabeza = { giro: 0.38, asiente: 0.16, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: 0.4, y: -0.4, feliz: 0.3 }; }
  } else if (t < T.q4) {
    pr.cabeza = { giro: -0.12, asiente: 0.02, ladea: 0.05 }; pr.ojos = { abiertos: 1, x: -0.05, y: 0.05, feliz: 0.5 }; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.08 };
  } else if (t < T.z) {
    pr.cabeza = { giro: -0.3, asiente: -0.02, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: -0.3, y: 0.05, feliz: 0.4 };
    if (t >= T.q4b) { pr.cabeza = { giro: -0.22, asiente: 0.02, ladea: -0.06 }; pr.ojos = { abiertos: 1, x: -0.25, y: 0.05, feliz: 0.45 }; pr.cejas = { alto: 0.45, ang: 0.05, asim: 0.8 }; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.08 }; }
  } else {
    pr.cabeza = { giro: -0.04, asiente: 0.02, ladea: 0.04 }; pr.ojos = { abiertos: 1, x: 0.0, y: 0.05, feliz: 0.3 }; pr.cejas = { alto: 0.25, ang: 0 }; pr.inclina = 0.06; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.08 }; pr.manoI = [0.16, 0.34, 0.4]; pr.manoD = [-0.16, 0.34, 0.4];
  }
  bocaVoz(pr, t, T.s4, ENV.s4, 0.45); bocaVoz(pr, t, T.s5, ENV.s5, 0.45); bocaVoz(pr, t, T.s6, ENV.s6, 0.45); bocaVoz(pr, t, T.s7, ENV.s7, 0.45);
  return pr;
}
// ---------- Diego ----------
const D_ESP = Math.PI + 0.3;
function poseDiego(t) {
  const enPanel = (t >= T.p3b && t < T.p4) || (t >= T.q5 && t < T.z);
  const agachado = t >= T.p6 && t < P1;
  let pr;
  if (enPanel) {
    pr = { x: DGP.x, y: 0, z: DGP.z, giro: Math.PI - 0.55, sentado: 0, inclina: 0.03, ...aC(-0.35, 0.0), ...NADA, manoI: [0.19, 0.12, 0.1], codoI: [1, -0.6, -0.2], manoD: [-0.19, 0.12, 0.1], codoD: [-1, -0.6, -0.2], dedoI: 0, dedoD: 0, t };
    Object.assign(pr, { ojos: { abiertos: 1, x: -0.3, y: 0.1, feliz: 0.2 }, cejas: { alto: 0.2, ang: 0 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 1 } });
    pr.mano = "panel";
  } else if (agachado) {
    const u = sube2(t, T.sube, T.sube + 0.45);
    pr = { x: DGA.x, y: lerp(-0.62, -0.16, u), z: DGA.z, giro: 0.35, sentado: 1, inclina: lerp(0.3, 0.06, u), ...aC(0.12, 0.05), ...NADA, manoI: [0.19, 0.22, 0.3], codoI: [1, -0.6, -0.2], manoD: [-0.12, 0.4, 0.34], codoD: [-1, -0.7, -0.1], dedoI: 0, dedoD: 0, t };
    Object.assign(pr, { ojos: { abiertos: 0.85, x: 0.25, y: 0, tension: 0.15 }, cejas: { alto: 0.25, ang: 0.35 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.92 } });
    pr.cabeza = { giro: 0.3, asiente: 0.06, ladea: 0.02 };
    pr.mano = "postit";
  } else {
    pr = { x: DG.x, y: -0.08, z: DG.z, giro: D_ESP, sentado: 1, inclina: 0.04, ...aC(0.12, 0.0), ...NADA, manoI: [0.19, 0.2, 0.3], codoI: [1, -0.6, -0.2], manoD: [-0.19, 0.2, 0.3], codoD: [-1, -0.6, -0.2], dedoI: 0, dedoD: 0, t };
    diego.poner({ ...pr }); const tecI = aCuerpo(diego, V3(-0.96, MESA_Y + 0.05, -1.84)), tecD = aCuerpo(diego, V3(-0.7, MESA_Y + 0.05, -1.84));
    pr.manoI = [tecI[0], tecI[1] + Math.max(0, Math.sin(t * 19)) * 0.01, tecI[2]]; pr.manoD = [tecD[0], tecD[1] + Math.max(0, Math.sin(t * 19 + 2)) * 0.01, tecD[2]];
    if (t >= T.z) { pr.giro = 0.4; pr.manoI = [0.19, 0.2, 0.3]; pr.manoD = [-0.19, 0.2, 0.3]; Object.assign(pr, { ojos: { abiertos: 1, x: 0, y: 0.05, feliz: 0.4 }, cejas: { alto: 0.25, ang: 0 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 } }); }
    pr.mano = "";
  }
  bocaVoz(pr, t, T.d1, ENV.d1, 0.5);
  return pr;
}
// ---------- Agustina ----------
// dónde está: AG1 (octubre), entrando por la puerta (P4/Q4), AG2 (jueves), el palier (Q3)
function raizAgustina(t) {
  const camina = (t >= T.p4 && t < T.p4b) || (t >= T.q4 && t < T.q4b);
  if (camina) { const t0 = t < P1 ? T.p4 : T.q4, t1 = t < P1 ? T.p4b : T.q4b, u = sg(t, t0 + 0.12, t1 + 0.15); return { x: lerp(-0.72, -0.42, u), z: lerp(5.55, 2.7, u), giro: Math.PI - 0.12, paso: u > 0 && u < 1 ? 1 : 0, y: 0 }; }
  if ((t >= T.p4b && t < P1) || (t >= T.q4b && t < T.q5)) return { x: AG2.x, z: AG2.z, giro: AG2.giro, paso: 0, y: 0 };
  return { x: AG1.x, z: AG1.z, giro: AG1.giro, paso: 0, y: 0 };
}
const PUP_L = [-0.02, 0.04, 0.19];   // el cachorro en brazos, en el espacio del cuerpo de Agustina
function poseAgustinaOf(t) {
  const r = raizAgustina(t);
  const pr = { ...r, inclina: 0.02, ...aC(0, 0), ...CARA.sonrisa, ojos: { abiertos: 1, x: 0, y: 0, feliz: 0.3 }, cejas: { alto: 0.45, ang: 0.05 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.06 },
    manoD: [-0.1, 0.07, 0.21], codoD: [-1, -0.5, 0.2], manoI: [0.12, 0.2, 0.24], codoI: [1, -0.5, 0.2], dedoI: 0, dedoD: 0, t };
  // a quién mira: a Silvana (cabeza a la cara de ella)
  pr.cabeza = { giro: 0, asiente: 0.04, ladea: 0.05 };
  if (!r.paso) { const g = caraHacia({ raiz: agustina.raiz }, V3(SIL.x, 1.2, SIL.z)); pr.cabeza.giro = cl(g, -0.8, 0.8); pr.ojos.x = cl(g * 0.6, -0.6, 0.6); }
  if (t < T.p2 || (t >= P2 && t < T.q2)) { pr.cejas = { alto: 0.55, ang: 0.15 }; pr.boca = { sonrisa: 0.5, abierta: 0, ancho: 1.04 }; }   // pidiendo el favor
  if (r.paso) { pr.ojos = { abiertos: 1, x: 0, y: 0.05, feliz: 0.6 }; pr.cejas = { alto: 0.75, ang: -0.05 }; pr.boca = { sonrisa: 0.8, abierta: 0, ancho: 1.12 }; pr.cabeza = { giro: 0.1, asiente: -0.04, ladea: 0.05 }; }
  // señala la ficha con la izquierda (P5 y Q4c), por encima del hombro de Silvana
  const sen = t < P1 ? (t >= T.senala && t < T.p5c + 0.2 ? sube(t, T.senala, 0.25) * (1 - sube(t, T.p5c - 0.05, 0.25)) : 0) : (t >= T.senala2 && t < T.q5 ? sube(t, T.senala2, 0.25) : 0);
  if (sen > 0) {
    agustina.poner({ ...pr }); const f = mundo(fichaPro, V3(0, 0, 0)), h = agustina.cuerpo.localToWorld(V3(0.17, 0.42, 0.05)), d = f.sub(h).normalize().multiplyScalar(0.5).add(h);
    pr.manoI = lerpV(pr.manoI, aCuerpo(agustina, d), sen); pr.dedoI = sen > 0.4 ? 1 : 0; pr.codoI = [1, -0.3, -0.2];
    pr.boca = { sonrisa: 0.75, abierta: 0, ancho: 1.1 }; pr.ojos = { abiertos: 1, x: 0.2, y: 0.05, feliz: 0.6 };
  }
  bocaVoz(pr, t, T.a1, ENV.a1, 0.5); bocaVoz(pr, t, T.a2, ENV.a2, 0.55); bocaVoz(pr, t, T.a3, ENV.a3, 0.5);
  bocaVoz(pr, t, T.a1b, ENV.a1c, 0.5); bocaVoz(pr, t, T.a2b, ENV.a2, 0.55); bocaVoz(pr, t, T.a5, ENV.a5, 0.5);
  return pr;
}
// el palier (Q3): sale con el cachorro con correa; mira el aviso; "¡Nos avisaron!" mirando al cachorro
function poseAgustinaPa(t) {
  const pr = { x: PX + 0.0, y: 0, z: 0.72, giro: 0.08, paso: 0, inclina: 0.03, ...aC(0, 0.3), ...CARA.sonrisa, ojos: { abiertos: 1, x: 0, y: -0.7, feliz: 0.15 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 1 }, manoI: [0.08, 0.42, 0.34], manoD: [-0.08, 0.42, 0.34], codoI: [0.6, -0.8, -0.3], codoD: [-0.6, -0.8, -0.3], dedoI: 0, dedoD: 0, t };
  if (t < T.vibA) { pr.manoI = [0.2, 0.08, 0.06]; pr.manoD = [-0.08, 0.3, 0.3]; pr.cabeza = { giro: -0.3, asiente: 0.25, ladea: 0.05 }; pr.ojos = { abiertos: 1, x: -0.3, y: -0.5, feliz: 0.4 }; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.05 }; }
  if (t >= T.visita) { pr.ojos = { abiertos: 1, x: 0, y: -0.2, feliz: 0.6 }; pr.cejas = { alto: 0.7, ang: -0.05 }; pr.boca = { sonrisa: 0.8, abierta: 0, ancho: 1.12 }; }
  if (t >= T.q3b - 0.05) { pr.cabeza = { giro: -0.35, asiente: 0.45, ladea: 0.12 }; pr.ojos = { abiertos: 1, x: -0.4, y: -0.8, feliz: 0.6 }; pr.cejas = { alto: 0.75, ang: -0.1 }; pr.boca = { sonrisa: 0.85, abierta: 0, ancho: 1.14 }; pr.manoI = [0.14, 0.3, 0.3]; pr.manoD = [-0.1, 0.36, 0.3]; pr.inclina = 0.12; }
  bocaVoz(pr, t, T.a4, ENV.a4, 0.55);
  return pr;
}
// ---------- el cachorro ----------
function posePerro(t, lugar, ag) {
  const base = { sentado: 1, cola: 0.7, colaAlta: 0.8, orejas: 0.5, jadeo: 0.55, cejas: 0.2, ojos: { x: 0, y: 0, abiertos: 1 }, cabeza: { giro: 0, asiente: 0, ladea: 0.1 * Math.sin(t * 1.7) }, t };
  const ladra = (t0) => { const u = sg(t, t0 - 0.05, t0 + 0.28); return u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0; };
  if (lugar === "of") {
    ag.cuerpo.updateMatrixWorld(true);
    const p = ag.cuerpo.localToWorld(V3(...PUP_L));
    const giro = ag.raiz.rotation.y + 0.0;
    const pr = { ...base, x: p.x, y: p.y, z: p.z, giro };
    if (t >= T.p6 && t < P1) {
      // le ladra al post-it de Diego
      const g = caraHacia(perro, V3(DGA.x, 1.0, DGA.z)); pr.cabeza = { giro: cl(g, -1.1, 1.1), asiente: -0.15, ladea: 0 }; pr.orejas = 1; pr.cejas = 0.6;
      const b = ladra(T.ladra); pr.jadeo = Math.max(0.15, b); pr.cola = 1;
    }
    return pr;
  }
  // el palier: parado al lado de ella; al final se para contra su pierna y ladra contento
  const pr = { ...base, x: PX + 0.34, y: 0, z: 1.02, giro: -0.6, sentado: 0, cola: 1 };
  if (t >= T.q3b - 0.1) { const u = sube(t, T.q3b - 0.1, 0.3); pr.x = lerp(PX + 0.34, PX + 0.24, u); pr.z = lerp(1.02, 0.98, u); pr.giro = lerp(-0.6, -1.2, u); pr.erguido = 0.85 * u; pr.apoyo = [0.04, 0.42, 0.2]; pr.cabeza = { giro: -0.2, asiente: -0.35 * u, ladea: 0.15 }; pr.jadeo = Math.max(0.6, ladra(T.ladra2), ladra(T.ladra2 + 0.3)); pr.orejas = 0.9; }
  return pr;
}
