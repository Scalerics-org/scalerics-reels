// ================= POSES =================
const manoW = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
const LADO = [0.29, -0.06, 0.04], LADO_D = [-0.29, -0.06, 0.04];
function pose(x, z, giro, t, extra = {}) {
  return { x, y: DEP_Y, z, giro, inclina: 0.03, cabeza: { giro: 0, asiente: 0.04, ladea: 0.02 }, ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0 }, cejas: { alto: 0.15, ang: 0.05 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 1 }, manoI: LADO, codoI: [1, 0.2, -0.2], manoD: LADO_D, codoD: [-1, 0.2, -0.2], dedoI: 0, dedoD: 0, t, ...extra };
}
const cara = (pr, c) => Object.assign(pr, c);
const SONRIE = (k = 0.5) => ({ ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 0.97, feliz: 0.3 * k + 0.1 }, cejas: { alto: 0.25, ang: 0 }, boca: { sonrisa: 0.3 + 0.4 * k, abierta: 0, ancho: 1.05 } });
const MANO_MATE = [0.17, 0.33, 0.34];
// ---------- Rubén ----------
function poseRuben(t, pa, cp) {
  if (pa === "P1" || pa === "Q1" || pa === "Q1p") {
    const g = Math.PI / 2 - 0.55;
    const pr = pose(RUB1.x, RUB1.z, g, t, { inclina: 0.05 });
    cara(pr, SONRIE(0.6));
    if (pa === "P1") { pr.cabeza = { giro: t < T.esc1 - 0.2 ? haciaCam(cp, RUB1.x, RUB1.z, g, 0.5, 0.6) : 0.35, asiente: t < T.esc1 - 0.2 ? 0.05 : 0.3, ladea: -0.08 }; pr.ojos = { x: t < T.esc1 - 0.2 ? 0 : 0.3, y: t < T.esc1 - 0.2 ? 0 : -0.5, abiertos: 0.95, feliz: 0.25 }; }
    else { pr.cabeza = { giro: haciaCam(cp, RUB1.x, RUB1.z, g, 0.45, 0.6), asiente: 0.25, ladea: 0.03 }; pr.ojos = { x: 0, y: -0.55, abiertos: 0.95, feliz: 0.3 }; if (pa === "Q1p") { pr.cabeza = { giro: haciaCam(cp, RUB1.x, RUB1.z, g, 0.6, 0.7), asiente: 0.02, ladea: 0.04 }; pr.ojos = { x: 0, y: 0, abiertos: 0.97, feliz: 0.35 }; } }
    bocaVoz(pr, t, pa === "P1" ? T.r1 : T.r1b, ENV.r1, 0.6);
    return pr;
  }
  if (pa === "C") {
    const g = giroA(RUBC.x, RUBC.z, cp[0], cp[2]);
    const pr = pose(RUBC.x, RUBC.z, g, t, { manoI: [0.18, 0.36, 0.36], codoI: [1, -0.5, -0.2] });
    cara(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0.02, abiertos: 0.97, feliz: 0.25 }, cejas: { alto: 0.2, ang: 0, asim: 0.3 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 } });
    pr.cabeza = { giro: 0, asiente: 0.03, ladea: 0.03 };
    if (t >= T.r5 + 0.3) { const w = Math.sin((t - T.r5) * 5) * 0.03; pr.manoD = [-0.26, 0.28 + w, 0.38]; pr.codoD = [-1, -0.4, -0.2]; }
    bocaVoz(pr, t, T.r5, ENV.r5, 0.6);
    return pr;
  }
  if (pa === "Q5" || pa === "Q5i" || pa === "Q3i" || pa === "Q4m") {
    // en la oficina, sentado: el celular en la oreja, el mate; media sonrisa de vendedor
    const pr = { x: RUB.x, y: -0.08, z: RUB.z + 0.04, giro: 0, sentado: 1, inclina: 0.04, cabeza: { giro: 0.12, asiente: 0.04, ladea: 0.05 }, ...SONRIE(0.55), manoI: MANO_MATE, codoI: [1, -0.6, -0.25], manoD: [-0.22, 0.3, 0.34], codoD: [-1, -0.6, -0.2], dedoI: 0, dedoD: 0, t };
    pr.cejas = { alto: 0.2, ang: 0, asim: 0.5 };
    bocaVoz(pr, t, T.r4, ENV.r4, 0.6);
    return pr;
  }
  // P4 / P4r / P5 (abajo): frente al costado de HÉCTOR, el mate en la izquierda
  const g = giroA(RUB4.x, RUB4.z, SID.x - 0.3, SID.z + 4.3) - 0.15;
  const pr = pose(RUB4.x, RUB4.z, g, t, { manoI: MANO_MATE, codoI: [1, -0.6, -0.25] });
  cara(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.85, tension: 0.15, feliz: 0 }, cejas: { alto: 0.05, ang: 0.15 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 1 } });
  pr.cabeza = { giro: -0.1, asiente: 0.04, ladea: 0.02 };
  if (pa === "P4" && t >= T.d2 - 0.1) { pr.cabeza = { giro: 0.45, asiente: 0.05, ladea: 0.03 }; cara(pr, { ...CARA.incredula, ojos: { x: 0.5, y: 0, abiertos: 0.75 }, cejas: { alto: 0.3, ang: 0.1, asim: 0.8 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.85 } }); }
  if (pa === "P4" && t >= T.n2 - 0.1) { pr.cabeza = { giro: -0.45, asiente: 0.05, ladea: -0.03 }; pr.ojos = { ...pr.ojos, x: -0.5 }; }
  if (pa === "P4" && t >= T.grua0 + 0.4) { pr.cabeza = { giro: 0, asiente: 0.1, ladea: 0 }; }
  if (pa === "P4r") { cara(pr, { ...CARA.resignado, ojos: { x: 0, y: 0, abiertos: 0.62, tension: 0.4 }, cejas: { alto: 0.3, ang: 0.65 }, boca: { sonrisa: -0.45, abierta: 0, ancho: 0.95 } }); pr.cabeza = { giro: haciaCam(cp, RUB4.x, RUB4.z, g, 0.5, 0.5), asiente: 0.05, ladea: 0.04 }; pr.manoI = [0.14, 0.52, 0.36]; pr.codoI = [1, -0.6, -0.2]; }
  if (pa === "P5") { cara(pr, { ...CARA.incredula, ojos: { x: 0, y: -0.4, abiertos: 0.7 }, cejas: { alto: 0.25, ang: 0.4, asim: 0.4 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.9 } }); pr.cabeza = { giro: t >= T.r3 - 0.1 && t < T.h3 ? 0.55 : 0.1, asiente: t >= T.r3 - 0.1 && t < T.h3 ? 0.12 : 0.04, ladea: 0.03 }; }
  bocaVoz(pr, t, T.r2, ENV.r2, 0.6); bocaVoz(pr, t, T.r3, ENV.r3, 0.5);
  return pr;
}
// ---------- Nico ----------
function poseNico(t, pa, cp) {
  if (pa === "P2" || pa === "Q2" || pa === "Q2i") {
    const g = -Math.PI / 2 + (pa === "P2" ? 0 : 0.15);
    const pr = pose(NIC2.x, NIC2.z, g, t, { inclina: pa === "P2" ? -0.07 : 0.03 });
    if (pa === "P2") { cara(pr, { ...CARA.sonrisa, ojos: { x: 0.1, y: 0.1, abiertos: 0.97, feliz: 0.35 }, cejas: { alto: 0.35, ang: 0, asim: -0.4 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.1 } }); pr.cabeza = { giro: 0.15, asiente: -0.02, ladea: 0.18 }; }
    else { cara(pr, { ...CARA.neutra, ojos: { x: 0, y: -0.7, abiertos: 0.95 }, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 1 } }); pr.cabeza = { giro: 0.05, asiente: 0.3, ladea: 0.02 }; if (t >= T.n4) { pr.cabeza.asiente = 0.1; pr.ojos = { x: 0, y: -0.2, abiertos: 1, feliz: 0.2 }; } }
    bocaVoz(pr, t, T.n1, ENV.n1, 0.7); bocaVoz(pr, t, T.n4, ENV.n4, 0.65);
    return pr;
  }
  if (pa === "Q4") { const g = giroA(SID_B.x - 0.75, SID_B.z + 0.75, cp[0], cp[2]); const pr = pose(SID_B.x - 0.75, SID_B.z + 0.75, g, t); cara(pr, SONRIE(0.7)); return pr; }
  // P4: llega por su costado (-x); después rodea el pallet por atrás hasta el costado liso
  const llega = eo(sg(t, T.p4 - 0.2, T.p4 + 0.35));
  let x = lerp(NIC4.x - 0.7, NIC4.x, llega), z = NIC4.z, g = giroA(NIC4.x, NIC4.z, CAM_P4[0], CAM_P4[2]) - 0.35, paso = llega < 1 ? 1 : 0;
  if (t >= T.rodea0) {
    const u = sg(t, T.rodea0, T.rodea1);
    const P = [V3(NIC4.x, 0, NIC4.z), V3(SID.x - 1.0, 0, SID.z - 0.95), V3(NIC4L.x, 0, NIC4L.z)];
    const s = u < 0.5 ? P[0].clone().lerp(P[1], u * 2) : P[1].clone().lerp(P[2], (u - 0.5) * 2);
    const d = u < 0.5 ? P[1].clone().sub(P[0]) : P[2].clone().sub(P[1]);
    x = s.x; z = s.z; g = Math.atan2(d.x, d.z); paso = u < 1 ? 1 : 0;
    if (u >= 1) g = Math.PI + 0.25;   // en el costado liso, de frente a la cámara de P4n
  }
  const pr = pose(x, z, g, t, { paso, pasoVel: 11 });
  cara(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 1 }, cejas: { alto: 0.2, ang: 0.05 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 1 } });
  if (t >= T.r2 && t < T.rodea0) pr.cabeza = { giro: 0.35, asiente: 0.03, ladea: 0.02 };
  if (pa === "P4n" || t >= T.rodea1) {
    // se ilumina: cejas arriba, sonrisa de vendedor; la mano derecha palmea el costado liso
    cara(pr, { ...CARA.feliz, ojos: { x: 0, y: 0.05, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.75, ang: 0.15 }, boca: { sonrisa: 0.85, abierta: 0, ancho: 1.15 } });
    pr.cabeza = { giro: haciaCam(cp, x, z, g, 0.5, 0.5), asiente: -0.02, ladea: 0.06 };
    pr.manoI = [0.3, 0.42, 0.25]; pr.codoI = [1, -0.4, -0.2]; pr.dedoI = 1;
  }
  bocaVoz(pr, t, T.n2, ENV.n2, 0.7); bocaVoz(pr, t, T.n3, ENV.n3, 0.7);
  return pr;
}
// ---------- Darío ----------
function poseDario(t, pa, cp) {
  if (pa === "P3" || pa === "P3o" || pa === "Q3") {
    const g = giroA(DAR3.x, DAR3.z, CAM_P3(0)[0], CAM_P3(0)[2]) - 0.5;
    const pr = pose(DAR3.x, DAR3.z, g, t);
    cara(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 1 }, cejas: { alto: 0.25, ang: 0.05 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 1 } });
    pr.cabeza = { giro: -0.25, asiente: 0.04, ladea: 0.02 };
    const mira = pa !== "Q3" && t >= T.mira3 && t < T.d1 - 0.05;
    if (mira) { pr.cabeza = { giro: -0.7, asiente: 0.15, ladea: 0 }; pr.ojos = { x: -0.6, y: -0.2, abiertos: 1 }; }
    if (pa !== "Q3" && t >= T.d1 - 0.05) cara(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 } });
    if (pa === "Q3") { cara(pr, SONRIE(0.6)); if (t >= T.senala) { pr.cabeza = { giro: -0.35, asiente: 0.02, ladea: 0.04 }; } }
    bocaVoz(pr, t, T.d1, ENV.d1, 0.7); bocaVoz(pr, t, T.d3, ENV.d3, 0.65);
    return pr;
  }
  if (pa === "Q4") { const g = giroA(SID_C.x + 0.2, SID_C.z + 0.85, cp[0], cp[2]) - 0.3; const pr = pose(SID_C.x + 0.2, SID_C.z + 0.85, g, t); cara(pr, SONRIE(0.6)); return pr; }
  // P4: llega con la zorra por el costado de MARTA (+x)
  const llega = eo(sg(t, T.p4 - 0.2, T.p4 + 0.35));
  const x = lerp(DAR4.x + 0.7, DAR4.x, llega), z = DAR4.z, g = giroA(DAR4.x, DAR4.z, CAM_P4[0], CAM_P4[2]) + 0.35;
  const pr = pose(x, z, g, t, { paso: llega < 1 ? 1 : 0, pasoVel: 11 });
  cara(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 1 }, cejas: { alto: 0.25, ang: 0.05 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 1 } });
  if (t >= T.d2 - 0.1) { pr.cabeza = { giro: -0.3, asiente: 0.03, ladea: 0.05 }; cara(pr, { ...CARA.neutra, ojos: { x: -0.4, y: 0, abiertos: 1 }, cejas: { alto: 0.5, ang: 0.1 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } }); }
  if (t >= T.n2 - 0.1) { pr.cabeza = { giro: -0.5, asiente: 0.03, ladea: 0 }; }
  if (pa === "P4n" || pa === "P4r" || t >= T.grua0 + 0.4) pr.cabeza = { giro: 0, asiente: 0.1, ladea: 0 };
  bocaVoz(pr, t, T.d2, ENV.d2, 0.65);
  return pr;
}
// ---------- Marta (del lado del muelle, la bolsa con el pan dulce en la izquierda, señala con la derecha) ----------
function poseMarta(t, pa, cp) {
  const g = giroA(MAR3.x, MAR3.z, SID.x + 0.6, SID.z + 0.2) + 0.55;
  const pr = pose(MAR3.x, MAR3.z, g, t, { manoI: [0.24, 0.02, 0.1], codoI: [1, 0.1, -0.2] });
  cara(pr, { ...CARA.sonrisa, ojos: { x: -0.2, y: 0, abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1 } });
  pr.cabeza = { giro: -0.3, asiente: 0.02, ladea: 0.04 };
  const m = pa === "Q3" ? T.m1b : T.m1;
  if (t >= m - 0.1 && t < m + LEN.m1 + 0.3) { const blanco = caraW(palS, "marta", V3(0, 0, 0.2)); pr.manoD = aCuerpo(marta, marta.cuerpo.localToWorld(V3(-0.1, 0.5, 0.42)).lerp(blanco, 0.15)); pr.codoD = [-1, -0.4, -0.2]; pr.dedoD = 1; }
  bocaVoz(pr, t, m, ENV.m1, 0.7);
  return pr;
}
// ---------- Graciela (rotisería, al teléfono) ----------
function poseGraciela(t, pa) {
  const pr = { x: GRA.x, y: GRA_Y, z: GRA.z - 0.07, giro: 0.15, inclina: 0.03, cabeza: { giro: 0.05, asiente: 0.04, ladea: 0.06 }, ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.3, ang: 0.15 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 1 }, manoI: [0.2, 0.32, 0.42], codoI: [1, -0.5, -0.2], manoD: [-0.2, 0.32, 0.42], codoD: [-1, -0.5, -0.2], dedoI: 0, dedoD: 0, t };
  bocaVoz(pr, t, pa === "Q2" ? T.g1b : T.g1, ENV.g1, 0.7);
  return pr;
}
// ---------- Héctor ----------
function poseHector(t, pa, cp) {
  if (pa === "P5" || pa === "P5h") {
    const pr = { x: HEC_S.x, y: VER + 2 * GRIS.h - 0.47, z: HEC_S.z, giro: 0.1, sentado: 1, inclina: 0.02, cabeza: { giro: 0.05, asiente: 0.04, ladea: 0.05 }, ...CARA.sonrisa, ojos: { x: 0.1, y: 0, abiertos: 1, feliz: 0.25 }, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 1 }, manoI: [0.3, 0.02, 0.16], codoI: [1, -0.2, -0.2], manoD: LADO_D, codoD: [-1, 0.2, -0.2], dedoI: 0, dedoD: 0, t };
    if (t >= T.h3 - 0.1) cara(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.15 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 1 } });
    if (t >= T.h4 - 0.15) { cara(pr, { ...CARA.sonrisa, ojos: { x: 0.15, y: 0.05, abiertos: 0.8, feliz: 0.4 }, cejas: { alto: 0.5, ang: 0.0, asim: 0.5 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } }); pr.cabeza = { giro: 0.12, asiente: -0.02, ladea: 0.1 }; }
    // la palmada: la izquierda sube y cae sobre la caja de al lado
    const u = sg(t, T.palma - 0.25, T.palma), v = sg(t, T.palma, T.palma + 0.25);
    if (u > 0) pr.manoI = [lerp(0.3, 0.42, u), lerp(0.02, 0.18, Math.sin(Math.PI * u)) - (u >= 1 ? 0.14 * (1 - v) : 0), lerp(0.16, 0.2, u)];
    bocaVoz(pr, t, T.h2, ENV.h2, 0.7); bocaVoz(pr, t, T.h3, ENV.h3, 0.7); bocaVoz(pr, t, T.h4, ENV.h4, 0.75);
    return pr;
  }
  const P = pa === "Q5" ? HEC5 : HEC_I;
  const g = pa === "Q5" ? Math.PI - 0.1 : 0.05;
  const pr = { x: P.x, y: VER, z: P.z, giro: g, inclina: 0.02, cabeza: { giro: 0.05, asiente: 0.04, ladea: 0.06 }, ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.25 }, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 1 }, manoI: [0.29, -0.06, 0.04], codoI: [1, 0.2, -0.2], manoD: LADO_D, codoD: [-1, 0.2, -0.2], dedoI: 0, dedoD: 0, t };
  if (pa === "Q5" && t >= T.r4 + 0.6 && t < T.h5) { cara(pr, { ...CARA.neutra, ojos: { x: 0.3, y: 0.3, abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0.2, asim: 0.4 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.9 } }); pr.cabeza = { giro: 0.2, asiente: -0.08, ladea: 0.1 }; }
  bocaVoz(pr, t, pa === "Q1" ? T.h1b : T.h1, ENV.h1, 0.7); bocaVoz(pr, t, T.h2b, ENV.h2, 0.7); bocaVoz(pr, t, T.h5, ENV.h5, 0.7);
  return pr;
}
