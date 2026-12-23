// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const manoMundo = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const CODO_I = [0.9, -0.6, -0.1], CODO_D = [-0.9, -0.6, -0.1];
const LADO_I = [0.29, -0.06, 0.08], LADO_D = [-0.29, -0.06, 0.08];
const VC = (c) => V3(c[0], c[1], c[2]);
// una pose parada en `pos`, girada hacia `a` (con teatro k hacia la cámara) y mirando `m` (mundo)
function parado(pos, t, cam, a, k, m, extra = {}, alto = 1.35, lim = 0.9) {
  const pr = BASE(pos.x, pos.z, 0, t); pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, m, alto, lim)); return cara(pr, extra);
}
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
const mira = (pr, w, lim = 0.8, alto = 1.35) => mirar(pr.x, pr.z, pr.giro, w, alto, lim);
const E_NEUTRA = { cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.1, ancho: 0.95 } };
const E_BIEN = { ojos: { feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.6, ancho: 1.04 } };
const CARA_DE = (p, y = 1.4) => V3(p.x, y, p.z);
// ---- SUSANA ----
function poseSusana(t, pa) {
  if (pa === "P1" || pa === "Q1") {
    // dibuja la pieza en el aire con las dos manos
    const t0 = pa === "P1" ? T.s1 : T.s1b, pr = parado(SUS_1, t, CAM_0, NAH_1, 0.72, CARA_DE(NAH_1), { ojos: { abiertos: 1 }, cejas: { alto: 0.4, ang: 0.15 }, boca: { sonrisa: 0.35, ancho: 1.0 } });
    { const h = mira(pr, VC(CAM_0), 0.7), n = mira(pr, CARA_DE(NAH_1), 0.9); Object.assign(pr, mirarMix(h, n, 0.18)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.4, ang: 0.15 }, boca: { sonrisa: 0.35, ancho: 1.0 } }); }
    const a = (t - t0) * 5.2; pr.manoI = [0.2 + 0.07 * Math.sin(a), 0.36 + 0.07 * Math.cos(a), 0.4]; pr.manoD = [-0.2 - 0.07 * Math.sin(a), 0.36 + 0.07 * Math.cos(a), 0.4]; pr.codoI = CODO_I; pr.codoD = CODO_D; if (LIMPIO) { pr.manoI = [0.24, 0.52, 0.4]; pr.manoD = [-0.3, 0.5, 0.36]; }
    SPK(pr, [t0, "s1", 0.7]); return pr;
  }
  if (pa === "P1s") {
    // "chiquito": las palmas enfrentadas se van juntando
    const pr = parado(SUS_1, t, CAM_1S, NAH_1, 0.45, CARA_DE(NAH_1), { ojos: { abiertos: 1 }, cejas: { alto: 0.55, ang: 0.1 }, boca: { sonrisa: 0.45, ancho: 1.0 } });
    const u = eio(sg(t, T.p1s - 0.2, T.s3 + 0.15)); pr.manoD = [-0.34, 0.46 + 0.04 * u, 0.3]; pr.codoD = [-1, -0.8, 0]; pr.manoI = [0.27, 0.6, 0.2]; pr.codoI = [1, -0.8, 0]; pr.manoI = LADO_I; SPK(pr, [T.s3, "s3", 0.7]); return pr;
  }
  if (pa === "P3" || pa === "P3s") {
    const cam = pa === "P3" ? CAM_3 : CAM_3S, pr = parado(SUS_3, t, cam, { x: ARO_M.x, z: 0 }, pa === "P3" ? 0.45 : 0.6, ARO_M, { ojos: { abiertos: 1 }, cejas: { alto: 0.45, ang: 0.15 }, boca: { sonrisa: 0.05, ancho: 0.9 } });
    const e = { ojos: { abiertos: 1 }, cejas: { alto: 0.5, ang: 0.25 }, boca: { sonrisa: 0.15, ancho: 0.95 } };
    if (pa === "P3") { // solo se mueven los ojos: el aro, Nahuel, el aro
      const u = eio(sg(t, T.quieto + 0.28, T.quieto + 0.4)) * (1 - eio(sg(t, T.quieto + 0.68, T.quieto + 0.8))); pr.ojos.x = lerp(pr.ojos.x, 0.95, u); pr.ojos.y = lerp(pr.ojos.y, 0.05, u); }
    else { const n = mira(pr, V3(0.35, 1.38, -0.75), 0.75), a = mira(pr, ARO_M, 0.8), c = mira(pr, VC(CAM_3S), 0.75); const u = eio(sg(t, T.s12 - 0.26, T.s12 - 0.02)), v = eio(sg(t, T.s12 + 0.45, T.s12 + 0.75)); Object.assign(pr, mirarMix(mirarMix(n, a, u), c, v)); cara(pr, e); if (t > T.s12 - 0.2) pr.cejas = { alto: 0.35, ang: 0.35 }; }
    pr.manoI = [0.13, 0.1, 0.29]; pr.manoD = [-0.13, 0.08, 0.29]; pr.codoI = CODO_I; pr.codoD = CODO_D; SPK(pr, [T.s11, "s11", 0.65], [T.s12, "s12", 0.65]); return pr;
  }
  if (pa === "Q1n" || pa === "Q1s") {
    const cam = pa === "Q1n" ? CAM_Q1N : CAM_Q1S, tb = V3(TAB_POS.x - 0.25, pa === "Q1s" ? 1.3 : 1.15, 0.05), pr = parado(SUS_1, t, cam, NAH_1, pa === "Q1n" ? 0.35 : 0.4, tb, { ojos: { abiertos: 1 }, cejas: { alto: 0.5, ang: 0.1 }, boca: { sonrisa: 0.4, ancho: 1.0 } });
    pr.manoI = LADO_I; pr.manoD = [-0.13, 0.08, 0.29]; pr.codoD = CODO_D;
    if (pa === "Q1s") { const u = eio(sg(t, T.q1s - 0.2, T.s16 + 0.12)); pr.manoI = lerpV([0.2, 0.55, 0.3], [0.16, 0.55, 0.36], u); pr.codoI = [1, -0.35, 0.1]; cara(pr, { ojos: { abiertos: 1, feliz: 0.45 }, cejas: { alto: 0.4, ang: 0.3 }, boca: { sonrisa: 0.7, ancho: 1.05 } }); }
    SPK(pr, [T.s16, "s16", 0.75]); return pr;
  }
  if (pa === "Q2") {
    // señala el aro con la cabeza
    const pr = parado(SUS_1, t, CAM_Q2, NAH_1, 0.8, CARA_DE(NAH_1), E_BIEN);
    const n = mira(pr, VC(CAM_Q2), 0.8), a = mira(pr, ARO_C, 1.15), u = eio(sg(t, T.s18 + 0.1, T.s18 + 0.42)); Object.assign(pr, mirarMix(n, a, u * 0.62)); cara(pr, E_BIEN); pr.ojos.x = lerp(n.ojos.x, a.ojos.x > 0 ? 0.9 : -0.9, u); pr.cabeza.ladea = -0.1 * u;
    pr.manoI = [0.13, 0.1, 0.29]; pr.manoD = [-0.13, 0.08, 0.29]; pr.codoI = CODO_I; pr.codoD = CODO_D; SPK(pr, [T.s18, "s18", 0.65]); return pr;
  }
  if (pa === "Q2t") {
    const pr = parado(SUS_1, t, CAM_Q2T, { x: CAM_Q2T[0], z: CAM_Q2T[2] }, 0, VC(CAM_Q2T), { ojos: { feliz: 0.45 }, cejas: { alto: 0.45, ang: 0.05 }, boca: { sonrisa: 0.85, ancho: 1.1 } });
    const u = bk(sg(t, T.q2t - 0.25, T.q2t + 0.1)); pr.manoI = [0.3, 0.02, 0.16]; pr.codoI = [1, -0.3, 0]; pr.manoD = lerpV([-0.3, 0.2, 0.3], [-0.4, 0.62, 0.24], u); pr.codoD = [-0.7, -1, 0]; SPK(pr, [T.s18, "s18", 0.65]); return pr;
  }
  return null;
}
// ---- NAHUEL ----
function poseNahuel(t, pa) {
  if (pa === "P1") {
    const pr = parado(NAH_1, t, CAM_0, SUS_1, 0.35, V3(SUS_1.x + 0.15, 1.2, SUS_1.z), { ojos: { abiertos: 1 }, cejas: { alto: 0.45, ang: 0.3 }, boca: { sonrisa: 0.05, ancho: 0.85 } }); pr.inclina = 0.1; pr.manoI = [0.24, 0.2, 0.36]; pr.manoD = [-0.24, 0.2, 0.36]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr;
  }
  if (pa === "P1n") {
    const pr = parado(NAH_1, t, CAM_1N, SUS_1, 0.6, V3(-0.35, 1.35, 0.9), { ojos: { abiertos: 1 }, cejas: { alto: 0.6, ang: 0.35, asim: 0.4 }, boca: { sonrisa: 0.0, ancho: 0.85 } });
    pr.manoI = [0.3, 0.26, 0.3]; pr.manoD = [-0.3, 0.26, 0.3]; pr.codoI = CODO_I; pr.codoD = CODO_D; SPK(pr, [T.n2, "n2", 0.7]); return pr;
  }
  if (pa === "P2k" || pa === "P2l") {
    const pr = parado(NAH_1, t, CAM_1N, { x: 0.0, z: 1.2 }, 0.75, V3(-0.3, 1.25, 0.9), pa === "P2k" ? { ojos: { abiertos: 0.85 }, cejas: { alto: 0.1, ang: 0.55 }, boca: { sonrisa: -0.1, ancho: 0.85 } } : { ojos: { abiertos: 1, feliz: 0.15 }, cejas: { alto: 0.9, ang: 0.1 }, boca: { sonrisa: 0.65, ancho: 1.08 } });
    pr.manoI = [0.375, 0.76, 0.12]; pr.codoI = [1, -0.8, 0.1]; pr.manoD = [-0.3, 0.2, 0.3]; pr.codoD = CODO_D;
    if (pa === "P2l") { const u = eio(sg(t, T.n10 - 0.05, T.n10 + 0.25)); pr.manoD = lerpV([-0.3, 0.2, 0.3], [-0.4, 0.66, 0.26], u); pr.codoD = [-1, -0.7, 0]; pr.dedoD = 0; pr.y = 0.03 * Math.sin(Math.PI * sg(t, T.n10, T.n10 + 0.3)); }
    SPK(pr, [T.n8, "n8", 0.7], [T.n10, "n10", 0.75]); return pr;
  }
  if (pa === "P3" || pa === "P3s") {
    const cam = pa === "P3" ? CAM_3 : CAM_3S, pr = parado(NAH_3, t, cam, { x: ARO_M.x, z: 0 }, 0.5, CARA_DE(SUS_3), { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.45, ang: 0.0 }, boca: { sonrisa: 0.95, ancho: 1.12 } });
    const m = mira(pr, CARA_DE(SUS_3), 0.7), c = mira(pr, ARO_M, 0.6); Object.assign(pr, mirarMix(m, c, 0.35)); cara(pr, { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.45, ang: 0.0 }, boca: { sonrisa: 0.95, ancho: 1.12 } });
    pr.manoI = [0.27, -0.07, -0.06]; pr.manoD = [-0.27, -0.07, -0.06]; pr.codoI = [0.6, -0.3, -1]; pr.codoD = [-0.6, -0.3, -1]; return pr;
  }
  if (pa === "P4g") {
    const pr = parado(NAH_4, t, CAM_4G, { x: CAM_4G[0], z: CAM_4G[2] }, 0, V3(0.35, 1.35, 1), { ojos: { abiertos: 1 }, cejas: { alto: 0.3, ang: 0.15 }, boca: { sonrisa: 0.1, ancho: 0.9 } });
    // no mueve la cabeza: los ojos van a la gaveta que se abrió al lado
    const u = eio(sg(t, T.abre + 0.26, T.abre + 0.46)); pr.y = 0.15; pr.cabeza = { giro: -0.05, asiente: 0.03, ladea: 0.02 }; pr.ojos.x = lerp(0.15, -1, u); pr.ojos.y = lerp(0, 0.35, u); pr.cejas = { alto: lerp(0.2, 0.75, u), ang: 0.3 }; pr.boca = { sonrisa: lerp(0.1, -0.25, u), ancho: lerp(0.9, 0.75, u), abierta: 0 };
    pr.manoI = [0.14, 0.12, 0.27]; pr.manoD = [-0.14, 0.1, 0.27]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr;
  }
  if (pa === "Q1") {
    const pr = parado(NAH_1, t, CAM_0, SUS_1, 0.35, CARA_DE(SUS_1), E_BIEN), u = eio(sg(t, T.s1b + 0.9, T.s1b + 1.25)); const m = mira(pr, V3(TAB_POS.x, 1.12, -0.1), 0.9); Object.assign(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, m, u)); cara(pr, E_BIEN);
    pr.manoI = lerpV([0.3, 0.24, 0.34], [0.26, 0.3, 0.5], u); pr.manoD = [-0.24, 0.2, 0.36]; pr.codoI = CODO_I; pr.codoD = CODO_D; pr.dedoI = u; return pr;
  }
  if (pa === "Q1n") {
    const pr = parado(NAH_1, t, CAM_Q1N, SUS_1, 0.72, CARA_DE(SUS_1), E_BIEN); Object.assign(pr, mirarMix(mira(pr, CARA_DE(SUS_1), 0.8), mira(pr, VC(CAM_Q1N), 0.8), 0.35)); cara(pr, E_BIEN); pr.manoI = manoMundo(nahuel, pr, V3(TAB_POS.x - 0.13, 1.06, TAB_POS.z - 0.2)); pr.codoI = CODO_I; pr.manoD = [-0.24, 0.2, 0.36]; pr.codoD = CODO_D; SPK(pr, [T.n15, "n15", 0.7]); return pr;
  }
  if (pa === "Q1g") {
    // abre la 115 sin mirar, con la mano atrás, y apoya el flotador en el mostrador
    const c = eio(sg(t, T.sale + 0.42, T.apoya - 0.06)), pos = { x: 0.03, z: lerp(-1.24, -0.78, c) };
    const pr = parado(pos, t, CAM_Q1G, { x: CAM_Q1G[0], z: CAM_Q1G[2] }, 0, V3(-0.1, 1.42, 1.4), { ojos: { abiertos: 0.9, feliz: 0.4 }, cejas: { alto: 0.35, ang: 0.0, asim: 0.45 }, boca: { sonrisa: 0.8, ancho: 1.08 } }); pr.y = 0.18 * (1 - sg(c, 0, 0.7));
    const gv = G115.clone().add(V3(0.02, 0.15, 0.3)), me = V3(-0.03, MOS.h + 0.205, -0.04), w = gv.clone().lerp(V3(-0.36, 1.3, -0.45), sg(c, 0, 0.6)).lerp(me, eio(sg(c, 0.35, 1))); w.x -= 0; pr.manoD = manoMundo(nahuel, pr, w); pr._c = c; pr.codoD = [-1, -0.5, 0.1]; pr.manoI = [0.3, 0.1, 0.12]; pr.codoI = CODO_I; SPK(pr, [T.n17, "n17", 0.65]);
    pr._c = c; const s = eio(sg(t, T.apoya + 0.06, T.apoya + 0.3)); pr.manoD = lerpV(pr.manoD, [-0.3, 0.02, 0.1], s); return pr;
  }
  if (pa === "Q2x") { const pr = parado(NAH_1, t, CAM_Q2, SUS_1, 0.4, CARA_DE(SUS_1), E_BIEN); pr.manoI = [0.24, 0.2, 0.36]; pr.manoD = [-0.24, 0.2, 0.36]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr; }
  return null;
}
// ---- GUSTAVO ----
const RECOSTADO = (t) => { const pr = BASE(CX - 0.05 - 0.08 * Math.sin(G_S), -0.08 * Math.cos(G_S), G_S, t); pr.y = 0.09; pr.sentado = 1; pr.piernasRectas = 0.5; pr.inclina = -REC; return pr; };
const E_DORM = { ojos: { abiertos: 0.74, feliz: 0 }, cejas: { alto: 0.35, ang: 0.35, asim: 0.25 }, boca: { sonrisa: -0.1, ancho: 0.92 } };
const CRUZ = (pr) => { pr.manoI = [0.05, 0.14, 0.33]; pr.manoD = [-0.06, 0.11, 0.34]; pr.codoI = [1, -0.35, 0]; pr.codoD = [-1, -0.35, 0]; };
const FONO = [-0.2, 0.2, 0.4];
function poseGustavo(t, pa) {
  if (pa === "P2" || pa === "Q3") {
    const pr = RECOSTADO(t); CRUZ(pr);
    pr.cabeza = { giro: -0.55, asiente: 0.24, ladea: 0.02 }; pr.ojos = { x: -0.3, y: 0.1 }; cara(pr, E_DORM);
    if (pa === "P2") { const u = eio(sg(t, T.vib + 0.04, T.g5 - 0.04)); pr.ojos.x = lerp(-0.3, 0.2, u); pr.cabeza.giro = lerp(-0.45, -0.6, u); pr.inclina = -REC + 0.22 * (1 - eio(sg(t, T.toma, T.g5 + 0.1))); const cB = V3(BAND_P.x + CEL_B.x - 0.02, BAND_P.y + 0.08, BAND_P.z + CEL_B.z - 0.03), tm = manoMundo(gustavo, pr, cB); pr.manoD = t < T.toma ? lerpV(pr.manoD, tm, eio(sg(t, T.vib - 0.1, T.toma))) : lerpV(tm, FONO, eio(sg(t, T.toma, T.g5 - 0.02))); pr.codoD = [-1, -0.7, 0.1]; SPK(pr, [T.g5, "g5", 0.75]); }
    else cara(pr, { ojos: { abiertos: 0.8, feliz: 0.35 }, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0.5, ancho: 1.0 } });
    return pr;
  }
  if (pa === "P2g" || pa === "P2d") {
    const pr = RECOSTADO(t); CRUZ(pr); pr.manoD = FONO.slice(); pr.codoD = [-1, -0.7, 0.1];
    pr.cabeza = { giro: -0.5, asiente: 0.26, ladea: 0.03 }; pr.ojos = { x: -0.2, y: 0.1 };
    if (pa === "P2g") { const u = eio(sg(t, T.g7 - 0.14, T.g7 + 0.06)); cara(pr, { ojos: { abiertos: lerp(0.78, 1, u), feliz: 0 }, cejas: { alto: lerp(0.35, 0.75, u), ang: lerp(0.2, -0.25, u) }, boca: { sonrisa: -0.05, ancho: lerp(0.9, 1.1, u) } }); pr.cabeza.asiente = lerp(0.24, 0.36, Math.sin(Math.PI * sg(t, T.g7, T.g7 + 0.9))); const s = eio(sg(t, T.n6 + 1.25, T.n6 + 1.5)) * (1 - u); pr.cejas.alto += 0.45 * s; pr.ojos.x = lerp(pr.ojos.x, 0.25, s); pr.ojos.abiertos = lerp(pr.ojos.abiertos, 1, s); SPK(pr, [T.g7, "g7", 0.9]); }
    else { // asiente y la señala con la izquierda
      const u = eio(sg(t, T.d9 + 0.25, T.d9 + 0.5)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.6, ang: 0.1 }, boca: { sonrisa: 0.1, ancho: 0.95 } }); pr.cabeza = { giro: -0.35, asiente: 0.24 + 0.09 * Math.sin(sg(t, T.d9 + 0.4, T.p2l) * Math.PI * 4) * u, ladea: 0.02 }; pr.manoI = lerpV([0.05, 0.14, 0.33], [0.34, 0.3, 0.42], u); pr.codoI = CODO_I; pr.manoI = [0.05, 0.14, 0.33]; pr.dedoI = 0; }
    return pr;
  }
  if (pa === "P4g") {
    const e = eo(sg(t, T.p4g - 0.25, T.p4g + 0.28)), pos = { x: lerp(GUS_4.x - 0.5, GUS_4.x, e), z: GUS_4.z };
    const pr = parado(pos, t, CAM_4G, { x: CAM_4G[0], z: CAM_4G[2] }, 0.2, V3(-0.1, 1.45, -0.5), E_DORM); pr.paso = 1 - e; pr.y = 0.2;
    const h = mira(pr, G115.clone().add(V3(0.1, 0.05, 0.6)), 0.8), c = mira(pr, VC(CAM_4G), 0.6), u = eio(sg(t, T.g13 - 0.1, T.g13 + 0.2)); Object.assign(pr, mirarMix(h, c, u)); cara(pr, { ojos: { abiertos: 0.62, feliz: 0 }, cejas: { alto: 0.1, ang: 0.5 }, boca: { sonrisa: -0.3, ancho: 0.92 } });
    const op = eo(sg(t, T.abre, T.abre + 0.28)), sa = eio(sg(t, T.saca, T.saca + 0.4)), en_ = eio(sg(t, T.abre + 0.12, T.saca)); const w = V3(G115.x - 0.06, G115.y - 0.07, G115.z + 0.13 + 0.32 * op).lerp(V3(G115.x - 0.09, G115.y + 0.15, G115.z + 0.24), en_).lerp(V3(-0.5, 1.42, -0.98), sa); w.y += 0.1 * Math.sin(Math.PI * sa); pr.manoI = manoMundo(gustavo, pr, w); pr.codoI = [0.4, -1, 0.2]; pr.manoD = LADO_D; SPK(pr, [T.g13, "g13", 0.6]); return pr;
  }
  if (pa === "P4m") {
    const pr = parado(GUS_4, t, CAM_4M, { x: CAM_4M[0], z: CAM_4M[2] }, 0.0, VC(CAM_4M), {}); const u = 1 - eio(sg(t, T.chorro + 0.12, T.chorro + 0.4));
    pr.cabeza = { giro: 0.02, asiente: lerp(0.03, 0.1, u), ladea: 0.02 }; pr.ojos = { x: 0, y: lerp(0, -0.5, u) }; cara(pr, { ojos: { abiertos: lerp(0.6, 0.85, u), feliz: 0 }, cejas: { alto: lerp(0.05, 0.25, u), ang: lerp(0.35, 0.05, u), asim: lerp(0.45, 0, u) }, boca: { sonrisa: lerp(-0.35, 0, u), ancho: lerp(0.86, 0.6, u) } });
    pr.manoI = LADO_I; pr.manoD = [-0.17, 0.3, 0.36]; pr.codoD = [-1, -0.6, 0.1]; pr._mate = u; return pr;
  }
  if (pa === "Q3c") return null;
  if (pa === "Q3p") {
    const pr = RECOSTADO(t); CRUZ(pr); pr.manoD = [-0.17, 0.2, 0.36]; pr.codoD = [-1, -0.7, 0.1]; pr.manoI = [0.14, 0.06, 0.32];
    const de = { cabeza: { giro: -0.2, asiente: 0.18, ladea: 0.02 }, ojos: { x: 0.5, y: 0.35 } }, te = { cabeza: { giro: -0.5, asiente: -0.08, ladea: 0.02 }, ojos: { x: -0.35, y: 1 } }, ca = { cabeza: { giro: -0.78, asiente: 0.22, ladea: 0.02 }, ojos: { x: -0.35, y: 0.0 } };
    const u = eio(sg(t, T.g22 - 0.62, T.g22 - 0.3)), v = eio(sg(t, T.d23 + 0.75, T.d23 + 1.1)); Object.assign(pr, mirarMix(mirarMix(de, te, u), ca, v));
    cara(pr, { ojos: { abiertos: lerp(0.95, 0.8, u), feliz: 0.1 }, cejas: { alto: lerp(0.4, 0.75, u), ang: lerp(0.1, 0.35, u) }, boca: { sonrisa: v > 0.5 ? 0.5 : -0.05, ancho: lerp(0.95, 0.72, u) } });
    SPK(pr, [T.g22, "g22", 0.75]); const g = en(t, T.guino + 0.04, T.guino + 0.48) ? 1 : 0; pr.ojos.guiño = -g; if (g) pr.cejas = { alto: 0.5, ang: 0.1 }; return pr;
  }
  if (pa === "C") {
    const pr = parado(GUS_C, t, CAM_C, { x: CAM_C[0], z: CAM_C[2] }, 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.45);
    pr.manoD = [-0.4, 0.6 + 0.012 * Math.sin(t * 3), 0.24]; pr.codoD = [-0.7, -1, 0]; pr.manoI = [0.3, 0.12, 0.2]; pr.codoI = CODO_I; SPK(pr, [T.g24, "g24", 0.65]); return pr;
  }
  return null;
}
// ---- LA DENTISTA (barbijo: actúa con ojos, cejas y cabeza) ----
function poseDentista(t, pa) {
  const habla = (pr, k, t0) => { const e = t >= t0 && t < t0 + LEN[k] ? ENV[k][Math.floor((t - t0) * 30)] ?? 0 : 0; pr._b = Math.max(pr._b ?? 0, e); pr.cabeza.asiente += 0.035 * e; pr.cejas.alto += 0.18 * e; };
  if (["P2", "P2g", "P2d", "Q3"].includes(pa)) {
    const cam = pa === "P2d" ? CAM_2D : CAM_2, ins = V3(CX + 0.32, 1.02, 0.15), pr = parado(DEN, t, cam, { x: CX - 0.3, z: 0 }, 0.72, ins, { ojos: { abiertos: 0.9 }, cejas: { alto: 0.3, ang: 0.5 } });
    if (pa === "Q3") { const u = eio(sg(t, T.q3 + 0.25, T.q3 + 0.55)); Object.assign(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, mira(pr, V3(CX - 0.35, 1.2, 0.2), 0.8), u)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.4, ang: 0.15, asim: 0.4 } }); }
    pr.manoD = [-0.2, 0.34 + 0.008 * Math.sin(t * 6), 0.33]; pr.manoI = [0.24, 0.16, 0.3]; pr.codoI = [1, -0.8, -0.1]; pr.codoD = [-1, -0.8, -0.1]; habla(pr, "d9", T.d9); return pr;
  }
  if (pa === "Q3c") {
    const pr = parado(DEN, t, CAM_Q3C, { x: CX - 0.3, z: 0.3 }, 0.8, V3(CX - 0.4, 1.2, 0.2), { ojos: { abiertos: 1 }, cejas: { alto: 0.35, ang: 0.15 } });
    // mira de reojo la canilla, vuelve a Gustavo
    const g = mira(pr, V3(CX - 0.5, 1.2, 0.3), 0.8), c = mira(pr, V3(PILETA.x + 0.1, 1.05, PILETA.z), 0.9), u = eio(sg(t, T.q3c + 0.1, T.q3c + 0.4)) * (1 - eio(sg(t, T.d20 + CORTE.d20 - 0.25, T.d20 + CORTE.d20 + 0.05))), w = eio(sg(t, T.d20 + CORTE.d20 + 0.7, T.d20 + CORTE.d20 + 1.0)); Object.assign(pr, mirarMix(mirarMix(g, c, u), c, w * 0.8)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.45, ang: 0.35, asim: 0.3 } });
    const s0 = eio(sg(t, T.d20 + CORTE.d20 - 0.15, T.d20 + CORTE.d20 + 0.15)), s = eio(sg(t, T.d20 + CORTE.d20 + 0.5, T.d20 + CORTE.d20 + 0.85)); pr.manoD = lerpV([-0.24, 0.12, 0.26], [-0.3, 0.3, 0.34], s0); pr.codoD = [-1, -0.8, -0.1]; pr.manoI = lerpV([0.24, 0.12, 0.26], [0.33, 0.34, 0.34], s); pr.codoI = [1, -0.8, -0.1]; pr._s = s; pr._s0 = s0; habla(pr, "d20", T.d20); return pr;
  }
  if (pa === "Q3p") {
    const pr = parado(DEN, t, CAM_Q3P, { x: CX - 0.3, z: 0.2 }, 0.85, V3(CX - 0.5, 1.2, -0.1), {}); const g = mira(pr, V3(CX - 0.42, 1.2, 0.15), 0.9); Object.assign(pr, g);
    const u = eio(sg(t, T.d23 - 0.12, T.d23 + 0.15)); cara(pr, { ojos: { abiertos: lerp(1, 0.75, u), feliz: lerp(0.2, 0, u) }, cejas: { alto: lerp(0.6, 0.0, u), ang: lerp(0.45, -0.1, u), asim: 0.6 * u } }); if (t < T.d23) pr.cabeza.ladea = 0.08;
    pr.manoD = [-0.16, 0.3, 0.32]; pr.manoI = [0.15, 0.17, 0.32]; pr.codoI = [0.8, -0.9, -0.1]; pr.codoD = [-0.9, -0.8, -0.1]; habla(pr, "d21", T.d21); habla(pr, "d23", T.d23); return pr;
  }
  return null;
}
