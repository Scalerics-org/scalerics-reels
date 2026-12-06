// ================= POSES DE dist-descuento =================
const MIRA_ARRIBA = (pr, giro, asiente) => { pr.cabeza = { giro, asiente, ladea: 0.03 }; };
// ---------- Rubén ----------
function poseRuben(t, pa, cp) {
  if (pa === "P3" || pa === "Q2b" || pa === "Q5" || pa === "Q1r" || pa === "Q2r" || pa === "Q2c") {
    // en la oficina, sentado detrás del escritorio
    const pr = { x: RUB.x, y: -0.08, z: RUB.z + 0.04, giro: 0, sentado: 1, inclina: 0.04, cabeza: { giro: 0.12, asiente: 0.04, ladea: 0.05 }, ...SONRIE(0.55), manoI: MANO_MATE, codoI: [1, -0.6, -0.25], manoD: [-0.22, 0.3, 0.34], codoD: [-1, -0.6, -0.2], dedoI: 0, dedoD: 0, t };
    if (pa === "P3") { cara(pr, SONRIE(0.85)); pr.cabeza = { giro: 0.05, asiente: t < T.r1 + 0.6 ? 0.28 : 0.05, ladea: 0.08 }; pr.ojos = { x: 0, y: t < T.r1 + 0.6 ? -0.5 : 0, abiertos: 0.95, feliz: 0.45 }; }
    if (pa === "Q2b") { cara(pr, { ...CARA.sonrisa, ojos: { x: 0, y: -0.1, abiertos: 0.8, feliz: 0.3 }, cejas: { alto: 0.3, ang: -0.1, asim: 0.8 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.05 } }); pr.cabeza = { giro: 0.2, asiente: 0.06, ladea: 0.1 }; }
    if (pa === "Q5") { pr.cejas = { alto: 0.2, ang: 0, asim: 0.5 }; }
    bocaVoz(pr, t, T.r4, ENV.r4, 0.6); bocaVoz(pr, t, T.r6, ENV.r6, 0.6);
    return pr;
  }
  // de pie entre las dos pilas (P4, P5, Q4, C)
  const g = giroA(RUBP.x, RUBP.z, cp[0], cp[2]);
  const pr = pose(RUBP.x, RUBP.z, g, t, { y: 0, manoI: MANO_MATE, codoI: [1, -0.6, -0.25] });
  if (pa === "P4") {
    cara(pr, SECO);
    const c = T.r2 + CORTE.r2;
    if (t < T.r2 + 0.45) MIRA_ARRIBA(pr, 0.45, 0.04);                    // "Nico." (Nico está a su izquierda, fuera de cuadro)
    else if (t < c - 0.1) { MIRA_ARRIBA(pr, -0.5, -0.2); pr.ojos = { ...pr.ojos, x: -0.4, y: 0.5 }; }   // las cajas, arriba
    else { MIRA_ARRIBA(pr, 0.45, 0.32); pr.ojos = { ...pr.ojos, x: 0.4, y: -0.5 }; cara(pr, { ...CARA.resignado, ojos: { x: 0.4, y: -0.5, abiertos: 0.6, tension: 0.4 }, cejas: { alto: 0.25, ang: 0.6 }, boca: { sonrisa: -0.4, abierta: 0, ancho: 0.95 } }); }   // los fajos, abajo
    bocaVoz(pr, t, T.r2, ENV.r2, 0.6);
  } else if (pa === "P5") {
    cara(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.85 }, cejas: { alto: 0.1, ang: 0.2 }, boca: { sonrisa: 0, abierta: 0, ancho: 1 } });
    if (t >= T.h2 + CORTE.h2 - 0.05) cara(pr, { ...CARA.incredula, ojos: { x: 0.45, y: 0, abiertos: 0.75 }, cejas: { alto: 0.3, ang: 0.35, asim: 0.6 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.85 } });
    pr.cabeza = { giro: t >= T.h2 + CORTE.h2 - 0.05 ? 0.4 : 0.05, asiente: 0.04, ladea: 0.04 };
  } else if (pa === "Q4") {
    cara(pr, SONRIE(0.6));
    const c = T.r5 + CORTE.r5;
    if (t < T.r5 + 0.45) MIRA_ARRIBA(pr, 0.45, 0.04);
    else if (t < c - 0.1) MIRA_ARRIBA(pr, -0.45, -0.18);
    else { MIRA_ARRIBA(pr, 0.42, 0.2); cara(pr, { ...CARA.sonrisa, ojos: { x: 0.4, y: -0.3, abiertos: 0.95, feliz: 0.45 }, cejas: { alto: 0.35, ang: 0, asim: 0.3 }, boca: { sonrisa: 0.75, abierta: 0, ancho: 1.1 } }); }
    bocaVoz(pr, t, T.r5, ENV.r5, 0.6);
  } else {
    // C · a cámara
    cara(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0.02, abiertos: 0.97, feliz: 0.25 }, cejas: { alto: 0.2, ang: 0, asim: 0.3 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 } });
    pr.cabeza = { giro: 0, asiente: 0.03, ladea: 0.03 };
    if (t >= T.r7 + 0.3) { const w = Math.sin((t - T.r7) * 5) * 0.03; pr.manoD = [-0.26, 0.28 + w, 0.38]; pr.codoD = [-1, -0.4, -0.2]; }
    bocaVoz(pr, t, T.r7, ENV.r7, 0.6);
  }
  return pr;
}
// ---------- Nico ----------
function poseNico(t, pa, cp) {
  if (pa === "P4n" || pa === "Q4n") {
    const g = giroA(NICO_OF.x, NICO_OF.z, cp[0], cp[2]) - 0.25;
    const pr = pose(NICO_OF.x, NICO_OF.z, g, t, { y: 0 });
    const tv = pa === "P4n" ? T.n3 : T.n5;
    // piensa (mira arriba, la mano en el mentón) y se ilumina con el dedo arriba
    cara(pr, { ...CARA.concentrada, ojos: { x: 0.3, y: 0.55, abiertos: 0.9 }, cejas: { alto: 0.35, ang: 0.3 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.9 } });
    pr.cabeza = { giro: 0.15, asiente: -0.08, ladea: 0.1 };
    pr.manoD = [-0.12, 0.42, 0.34]; pr.codoD = [-1, -0.6, -0.1];
    if (t >= tv - 0.12) {
      cara(pr, { ...CARA.feliz, ojos: { x: 0, y: 0.05, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.75, ang: 0.15 }, boca: { sonrisa: 0.85, abierta: 0, ancho: 1.15 } });
      pr.cabeza = { giro: haciaCam(cp, NICO_OF.x, NICO_OF.z, g, 0.5, 0.5), asiente: -0.02, ladea: 0.06 };
      const u = bk(sg(t, tv - 0.12, tv + 0.12));
      pr.manoD = [lerp(-0.12, -0.3, u), lerp(0.42, 0.78, u), lerp(0.34, 0.22, u)]; pr.dedoD = 1;
    }
    bocaVoz(pr, t, T.n3, ENV.n3, 0.7); bocaVoz(pr, t, T.n5, ENV.n5, 0.7);
    return pr;
  }
  // el muelle: P1 / Q1 junto al pedido de Graciela, P2 / Q2 junto al de Héctor
  const P = pa === "P1" || pa === "Q1" ? NIC1 : NIC2;
  const g = giroA(P.x, P.z, cp[0], cp[2]) + (pa === "P1" ? -0.2 : pa === "P2" ? 0.2 : 0);
  const pr = pose(P.x, P.z, g, t);
  cara(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 0.97, feliz: 0.35 }, cejas: { alto: 0.35, ang: 0, asim: -0.4 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.1 } });
  pr.cabeza = { giro: 0.0, asiente: 0.02, ladea: 0.1 };
  if (pa === "Q1" || pa === "Q2") { cara(pr, { ...CARA.neutra, ojos: { x: 0, y: -0.6, abiertos: 0.95 }, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 1 } }); pr.cabeza = { giro: 0.05, asiente: 0.3, ladea: 0.02 }; }
  bocaVoz(pr, t, T.n1, ENV.n1, 0.7); bocaVoz(pr, t, T.n2, ENV.n2, 0.7);
  return pr;
}
// ---------- Graciela (rotisería, al teléfono) ----------
function poseGraciela(t, pa) {
  const pr = { x: GRA.x, y: GRA_Y, z: GRA.z - 0.07, giro: 0.15, inclina: 0.03, cabeza: { giro: 0.05, asiente: 0.04, ladea: 0.06 }, ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.0, asim: 0.4 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1 }, manoI: [0.2, 0.32, 0.42], codoI: [1, -0.5, -0.2], manoD: [-0.2, 0.32, 0.42], codoD: [-1, -0.5, -0.2], dedoI: 0, dedoD: 0, t };
  bocaVoz(pr, t, pa === "Q1" ? T.g1b : T.g1, ENV.g1, 0.7);
  return pr;
}
// ---------- Héctor (la vereda del súper, al teléfono) ----------
function poseHector(t, pa) {
  const pr = { x: HEC_I.x, y: VER, z: HEC_I.z, giro: 0.05, inclina: 0.02, cabeza: { giro: 0.05, asiente: 0.04, ladea: 0.06 }, ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.25 }, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 1 }, manoI: [0.29, -0.06, 0.04], codoI: [1, 0.2, -0.2], manoD: LADO_D, codoD: [-1, 0.2, -0.2], dedoI: 0, dedoD: 0, t };
  if (pa === "P2" || pa === "Q2") { cara(pr, { ...CARA.sonrisa, ojos: { x: 0.1, y: 0.05, abiertos: 0.85, feliz: 0.4 }, cejas: { alto: 0.45, ang: 0.0, asim: 0.5 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } }); pr.cabeza = { giro: 0.1, asiente: -0.02, ladea: 0.1 }; }
  if (pa === "Q5" && t >= T.r6) { cara(pr, { ...CARA.neutra, ojos: { x: 0.3, y: 0.3, abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0.2, asim: 0.4 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.9 } }); pr.cabeza = { giro: 0.2, asiente: -0.06, ladea: 0.1 }; }
  if (pa === "Q5" && t >= T.h3) cara(pr, SONRIE(0.5));
  bocaVoz(pr, t, pa === "Q2" ? T.h1b : T.h1, ENV.h1, 0.7); bocaVoz(pr, t, T.h2, ENV.h2, 0.7); bocaVoz(pr, t, T.h3, ENV.h3, 0.7);
  if (t >= T.h2b) bocaVoz(pr, t, T.h2b - CORTE.h2cola, ENV.h2, 0.7);
  return pr;
}
