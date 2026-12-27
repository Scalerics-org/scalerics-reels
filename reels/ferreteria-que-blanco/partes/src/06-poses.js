// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const manoMundo = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const CODO_I = [0.9, -0.6, -0.1], CODO_D = [-0.9, -0.6, -0.1];
const LADO_I = [0.29, -0.06, 0.08], LADO_D = [-0.29, -0.06, 0.08];
const VC = (c) => V3(c[0], c[1], c[2]);
function parado(pos, t, cam, a, k, m, extra = {}, alto = 1.35, lim = 0.9) { const pr = BASE(pos.x, pos.z, 0, t); pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, m, alto, lim)); return cara(pr, extra); }
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
const mira = (pr, w, lim = 0.8, alto = 1.35) => mirar(pr.x, pr.z, pr.giro, w, alto, lim);
const E_NEUTRA = { cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.1, ancho: 0.95 } };
const E_BIEN = { ojos: { feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.6, ancho: 1.04 } };
const E_SERIA = { ojos: { abiertos: 0.9 }, cejas: { alto: 0.1, ang: -0.1 }, boca: { sonrisa: 0.02, ancho: 0.88 } };
const CARA_DE = (p, y = 1.4) => V3(p.x, y, p.z);
const MOSTR = (pr) => { pr.manoI = [0.25, 0.2, 0.36]; pr.manoD = [-0.25, 0.2, 0.36]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr; };
const MADRE = ["P1", "P3", "Q1", "Q2", "Q4"];
// ---- SUSANA ----
function poseSusana(t, pa) {
  if (pa === "P1" || pa === "Q2" || pa === "Q1") {
    const pr = parado(SUS_1, t, CAM_0, GUS_1, 0.78, CARA_DE(GUS_1), E_BIEN), n = mira(pr, CARA_DE(GUS_1), 0.95), h = mira(pr, VC(CAM_0), 0.7); Object.assign(pr, mirarMix(n, h, 0.42)); cara(pr, { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: 0.4, ancho: 1 } });
    pr.manoD = LADO_D; pr.manoI = LADO_I;
    if (pa !== "Q1") { const u = 0.02 * Math.sin((t - (pa === "P1" ? 0 : T.q2)) * 7); pr.manoI = [0.31, 0.72 + u, 0.36]; pr.codoI = [1, -0.7, 0]; } else { pr.manoI = [0.14, 0.12, 0.29]; pr.manoD = [-0.14, 0.1, 0.29]; pr.codoI = CODO_I; pr.codoD = CODO_D; }
    SPK(pr, [T.s1, "s1"], [T.s1b, "s1c"]); return pr;
  }
  if (pa === "P1s" || pa === "Q2s" || pa === "P1c") {
    const cam = pa === "P1c" ? CAM_SC : CAM_S, pr = parado(SUS_1, t, cam, GUS_1, 0.35, CARA_DE(GUS_1), E_BIEN); pr.manoI = LADO_I; pr.manoD = LADO_D;
    if (pa === "P1c") { // mira las tapas de izquierda a derecha, muy seria, y decide
      const m = (dx) => mira(pr, V3(GUS_1.x + dx, 1.22, GUS_1.z + 0.35), 0.8), u = eio(sg(t, T.p1c + 0.02, T.p1c + 0.34)), v = eio(sg(t, T.s5 - 0.1, T.s5 + 0.08)); Object.assign(pr, mirarMix(mirarMix(m(-0.3), m(0.35), u), mira(pr, CARA_DE(GUS_1), 0.8), v)); cara(pr, E_SERIA); pr.ojos.x = lerp(lerp(-0.5, 0.5, u), pr.ojos.x, v); pr.cejas = { alto: lerp(-0.05, 0.3, v), ang: lerp(-0.2, 0.0, v) }; pr.manoD = [-0.1, 0.44, 0.3]; pr.manoD = LADO_D; }
    SPK(pr, [T.s3, "s3"], [T.s3b, "s3"], [T.s5, "s5"]); return pr;
  }
  if (pa === "P2" || pa === "P2b") {
    const n = t < T.l2 ? 1 : t < T.l3 ? 2 : t < T.l4 ? 3 : t < T.l5 ? 4 : 5, pr = BASE(LS.x, LS.z, 0, t);
    if (pa === "P2b") { pr.giro = Math.PI - 0.25; Object.assign(pr, { cabeza: { giro: -0.1, asiente: -0.14, ladea: [0.03, 0.1][t > T.rot2 ? 1 : 0] } }); pr.manoI = [0.12, 0.1, 0.3]; pr.manoD = LADO_D; return pr; }
    // mira el parche nuevo (la cabeza de costado) y después a él
    pr.giro = 0.62; const L = LUGAR[n - 1], a = mira(pr, L, 1.25), g = mira(pr, CARA_DE(LG, 1.4), 1.1), c = mira(pr, VC(CAM_L), 0.8);
    const t0 = [T.p2, T.l2, T.l3, T.l4, T.l5][n - 1], u = n === 1 ? eio(sg(t, T.s6 + 0.3, T.s6 + 0.55)) : n === 2 ? eio(sg(t, T.s8 + 0.3, T.s8 + 0.55)) : n === 5 ? eio(sg(t, T.s10 + 0.25, T.s10 + 0.5)) : 0; void t0;
    Object.assign(pr, mirarMix(mirarMix(a, c, n === 3 ? 0.2 : 0.4), mirarMix(g, c, 0.25), u)); cara(pr, n < 3 ? { ojos: { abiertos: 0.95 }, cejas: { alto: 0.15 + 0.1 * n, ang: 0.0, asim: 0.4 }, boca: { sonrisa: -0.02, ancho: 0.9 } } : { ojos: { abiertos: 1 }, cejas: { alto: 0.55, ang: 0.2 }, boca: { sonrisa: 0.08, ancho: 0.88 } });
    pr.manoI = [0.13, 0.14, 0.29]; pr.manoD = [-0.12, 0.1, 0.29]; pr.codoI = CODO_I; pr.codoD = CODO_D; if (n === 5) { pr.manoI = LADO_I; }
    if (LIMPIO) { Object.assign(pr, mirarMix(c, a, 0.12)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.6, ang: 0.2 }, boca: { sonrisa: -0.05, ancho: 0.85 } }); }   // portada: los dos de frente
    SPK(pr, [T.s6, "s6"], [T.s8, "s8"], [T.s10, "s10"]); return pr;
  }
  if (pa === "Q3l") {
    // busca; después se acerca hasta casi tocar la pared con la nariz
    const u = eio(sg(t, fin_("g19") - 0.05, T.s20 + 0.05)), pr = BASE(lerp(LS.x, XL - 0.34, u), lerp(LS.z, ZP + 0.4, u), 0, t); pr.paso = Math.sin(Math.PI * u); pr.giro = lerp(0.62, 1.06, u); pr.y = 0.13 * u;
    const w = 0.4 * Math.sin((t - T.q3l) * 4.2), a = mira(pr, LUGAR[0].clone().add(V3(w, 0.1, 0)), 1.2), b = { cabeza: { giro: 0.12, asiente: -0.3, ladea: 0.05 }, ojos: { x: 0.35, y: 0.3 } }, c = mira(pr, VC(CAM_L), 0.8); Object.assign(pr, mirarMix(mirarMix(a, c, 0.35), b, u)); cara(pr, { ojos: { abiertos: lerp(1, 0.7, u) }, cejas: { alto: 0.35, ang: 0.15, asim: 0.3 }, boca: { sonrisa: 0.05, ancho: 0.88 } });
    pr.manoI = [0.13, 0.14, 0.29]; pr.manoD = [-0.12, 0.1, 0.29]; pr.codoI = CODO_I; pr.codoD = CODO_D; SPK(pr, [T.s18, "s18"], [T.s20, "s20"]); return pr;
  }
  if (pa === "Q2d") {
    const pr = parado(SUS_1, t, CAM_D, GUS_1, 0.78, CARA_DE(GUS_1), E_BIEN); Object.assign(pr, mirarMix(mira(pr, CARA_DE(GUS_1), 0.95), mira(pr, VC(CAM_D), 0.7), 0.4)); cara(pr, { ojos: { feliz: 0.35 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.5 } }); const q = Math.sin(Math.PI * sg(t, T.s5b, T.s5b + 0.7)); pr.cabeza.ladea = 0.09 * q; pr.manoI = [0.14, 0.12, 0.29]; pr.manoD = [-0.14, 0.1, 0.29]; pr.codoI = CODO_I; pr.codoD = CODO_D; SPK(pr, [T.s5b, "s5"]); return pr;
  }
  if (pa === "FOTO") { // posa delante de su pared: manos en la cintura, orgullosa
    const pr = BASE(XL + 0.0, 0.8, 0.0, 0); pr.y = -0.14; cara(pr, { ojos: { abiertos: 0.95, feliz: 0.5 }, cejas: { alto: 0.4, ang: 0 }, boca: { sonrisa: 0.95, ancho: 1.12 } }); pr.cabeza = { giro: 0, asiente: -0.04, ladea: 0.09 }; pr.manoI = [0.27, 0.12, 0.1]; pr.manoD = [-0.27, 0.12, 0.1]; pr.codoI = [1, 0.1, -0.3]; pr.codoD = [-1, 0.1, -0.3]; return pr;
  }
  return null;
}
const fin_ = (k) => T[k] + LEN[k];
// ---- GUSTAVO ----
function poseGustavo(t, pa) {
  if (MADRE.includes(pa)) {
    const pr = parado(GUS_1, t, CAM_0, SUS_1, 0.42, CARA_DE(SUS_1), E_BIEN); MOSTR(pr); pr.inclina = 0.08;
    if (pa === "P1" || pa === "Q2") { const w = pa === "P1" ? V3(-0.05, 1.45, 0.75) : V3(-0.05, 1.4, 0.75); Object.assign(pr, mira(pr, w, 0.9)); cara(pr, pa === "P1" ? { ojos: { abiertos: 1 }, cejas: { alto: 0.4, ang: 0.15 }, boca: { sonrisa: 0.15, ancho: 0.95 } } : E_BIEN); }
    if (pa === "P3") cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.35, ang: 0.25 }, boca: { sonrisa: 0.15 } });
    if (pa === "Q1") { // aprieta la tapa con la derecha (el tarro está a su costado); la izquierda en el mostrador
      pr.inclina = 0.12; const u = Math.max(0, Math.sin((t - P2) * 9)) * (1 - sg(t, P2 + 0.35, P2 + 0.55)); pr.manoD = manoMundo(gustavo, pr, V3(TN.x + 0.11, MOS.h + 0.36 - 0.02 * u, TN.z - 0.06)); pr.codoD = [-1, -0.5, -0.2]; const a = mira(pr, V3(TN.x, 1.15, TN.z), 0.7), b = mira(pr, CARA_DE(SUS_1), 0.9); Object.assign(pr, mirarMix(a, b, lerp(0.6, 1, eio(sg(t, P2 + 0.05, P2 + 0.3))))); cara(pr, E_BIEN); }
    SPK(pr, [T.g15, "g15"]); return pr;
  }
  if (pa === "P1t" || pa === "Q2t") {
    // gira hacia los blancos: tres cuartos de espaldas, la cara de costado
    const t0 = pa === "P1t" ? T.p1t : T.q2t, u = eio(sg(t, t0 + 0.32, t0 + 0.75)), pr = BASE(0.05, -0.72, lerp(-0.25, pa === "P1t" ? -0.62 : -0.5, u), t), a = mira(pr, V3(-0.5, 1.4, 0.9), 0.8), b = mira(pr, lataY(1).clone().add(V3(0, -0.1, 0)), 1.0); Object.assign(pr, mirarMix(a, b, u * (pa === "P1t" ? 1 : 0.6))); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.35, ang: 0.15 }, boca: { sonrisa: 0.1, ancho: 0.95 } });
    pr.manoI = LADO_I; pr.manoD = LADO_D; SPK(pr, [T.g2, "g2"], [T.g2b, "g2"]); return pr;
  }
  if (pa === "P1f") {
    const pr = parado(GUS_1, t, CAM_F, { x: CAM_F[0], z: CAM_F[2] }, 0, V3(0.0, 1.42, 1.3), { ojos: { abiertos: 0.95 }, cejas: { alto: 0.4, ang: 0.0, asim: 0.4 }, boca: { sonrisa: 0.35, ancho: 1 } }, 1.45); pr.manoI = [0.29, 0.44, 0.3]; pr.manoD = [-0.29, 0.44, 0.3]; pr.codoI = [1, -0.6, 0]; pr.codoD = [-1, -0.6, 0]; SPK(pr, [T.g4, "g4"]); return pr;
  }
  if (pa === "P2" || pa === "P2b" || pa === "Q3l") {
    const pr = BASE(LG.x, LG.z, -0.62, t); pr.y = -0.07; pr.manoD = [-0.3, 0.12, 0.3]; pr.codoD = [-1, -0.8, 0]; pr.manoI = LADO_I;
    if (pa === "P2b") { pr.giro = Math.PI + 0.25; pr.cabeza = { giro: 0.1, asiente: -0.14, ladea: t > T.rot2 ? -0.1 : -0.02 }; pr.manoD = [-0.3, 0.2, 0.22]; return pr; }
    const c = mira(pr, VC(CAM_L), 0.8), s = mira(pr, CARA_DE(LS), 1.1);
    if (pa === "Q3l") { // se arrima y apoya el rodillo justo donde estaba el primer parche
      const u = eio(sg(t, T.g19 - 0.36, T.g19 + 0.02)), v = eio(sg(t, T.s20 - 0.3, T.s20 + 0.05)); pr.x = lerp(LG.x, XL + 0.57, u); pr.z = lerp(LG.z, -0.2, u); pr.y = lerp(-0.07, 0, u); pr.giro = lerp(-0.62, -0.95, u); pr.paso = Math.sin(Math.PI * u);
      const s2 = mira(pr, CARA_DE(LS), 1.1), c2 = mira(pr, VC(CAM_L), 1.1), p2 = mirarMix(mira(pr, LUGAR[0], 1.2), c2, 0.5), h2 = mirarMix(s2, c2, 0.4); Object.assign(pr, mirarMix(mirarMix(h2, p2, u), h2, v)); cara(pr, { ojos: { feliz: 0.35 }, cejas: { alto: 0.4, ang: 0.05, asim: 0.3 }, boca: { sonrisa: 0.75, ancho: 1.06 } });
      if (u > 0.01) { const w = manoMundo(gustavo, pr, PUNTA_ROD), q = u * (1 - eio(sg(t, T.s20 - 0.42, T.s20 - 0.12))); pr.manoD = lerpV(pr.manoD, w, q); pr._ap = q; } pr.codoD = [-1, -0.6, 0]; SPK(pr, [T.g19, "g19"]); return pr; }
    const n = t < T.l2 ? 1 : t < T.l3 ? 2 : t < T.l4 ? 3 : t < T.l5 ? 4 : 5; let m = mirarMix(s, c, 0.45), e = { ojos: { abiertos: 0.85 }, cejas: { alto: 0.32, ang: -0.25 }, boca: { sonrisa: 0.02, ancho: 0.95 } };
    if (n === 1) { const u = eio(sg(t, T.g7 - 0.25, T.g7)); m = mirarMix(m, c, u); }
    if (n === 2) { const u = eio(sg(t, T.g7b - 0.25, T.g7b)); m = mirarMix(mirarMix(mira(pr, LUGAR[1], 1.2), c, 0.4), c, u); e = { ojos: { abiertos: 0.95 }, cejas: { alto: 0.3, ang: 0.35 }, boca: { sonrisa: -0.12, ancho: 0.88 } }; }
    if (n === 3 || n === 4) { m = mirarMix(mira(pr, LUGAR[n - 1], 1.2), c, 0.45); e = { ojos: { abiertos: 1 }, cejas: { alto: 0.45, ang: 0.6 }, boca: { sonrisa: -0.3, ancho: 0.85 } }; }
    if (n === 5) { // el parche, el tarro, y se rinde
      const u = eio(sg(t, T.g11 - 0.42, T.g11 - 0.28)), v = eio(sg(t, T.g11 - 0.17, T.g11 - 0.03)), p = mirarMix(mira(pr, LUGAR[4], 1.2), c, 0.35), l = { cabeza: { giro: -0.35, asiente: 0.35, ladea: 0.02 }, ojos: { x: -0.4, y: -0.7 } }; m = mirarMix(mirarMix(p, l, u), c, v); e = { ojos: { abiertos: lerp(1, 0.68, v) }, cejas: { alto: 0.3, ang: 0.65 }, boca: { sonrisa: -0.35, ancho: 0.86 } }; }
    Object.assign(pr, m); cara(pr, e); pr.manoI = LADO_I; SPK(pr, [T.g7, "g7"], [T.g7b, "g7"], [T.g11, "g11", 0.55]); return pr;
  }
  if (pa === "P3g" || pa === "P3c") {
    const pr = parado(GUS_1, t, CAM_G, { x: CAM_G[0], z: CAM_G[2] }, 0, V3(-0.25, 1.35, 1.0), {}); MOSTR(pr); const f = mira(pr, V3(-0.35, 1.32, 0.9), 0.8), l = { cabeza: { giro: 1.0, asiente: -0.16, ladea: 0.02 }, ojos: { x: 0.8, y: 0.35 } }, c = mira(pr, VC(CAM_G), 0.6);
    const u = eio(sg(t, T.g13 - 0.62, T.g13 - 0.4)), v = eio(sg(t, T.g13 - 0.2, T.g13 - 0.02)), w = eio(sg(t, T.p3c - 0.05, T.p3c + 0.15)); Object.assign(pr, mirarMix(mirarMix(mirarMix(f, l, u), f, v), c, w)); cara(pr, { ojos: { abiertos: lerp(1, 0.7, v) }, cejas: { alto: 0.35, ang: lerp(0.35, 0.7, v) }, boca: { sonrisa: lerp(-0.1, -0.4, v), ancho: 0.86 } }); SPK(pr, [T.g13, "g13", 0.55]); return pr;
  }
  if (pa === "Q4g") {
    const pr = parado(GUS_1, t, CAM_QG, { x: CAM_QG[0], z: CAM_QG[2] }, 0, V3(TAB_POS.x, 1.15, TAB_POS.z), {}); MOSTR(pr); const a = mira(pr, V3(TAB_POS.x - 0.1, 1.12, TAB_POS.z), 0.6), b = mira(pr, V3(-0.4, 1.38, 0.9), 0.8), u = eio(sg(t, T.g22 + 0.6, T.g22 + 0.8)); Object.assign(pr, mirarMix(a, b, u)); cara(pr, { ojos: { abiertos: 0.92, feliz: 0.15 }, cejas: { alto: 0.35, ang: 0, asim: 0.45 }, boca: { sonrisa: 0.35, ancho: 1 } }); SPK(pr, [T.g22, "g22"]); return pr;
  }
  if (pa === "Q2d" || pa === "Q4d") {
    const quien = pa === "Q2d" ? SUS_1 : SUS_1, pr = parado(GUS_1, t, CAM_D, quien, 0.5, CARA_DE(quien), {}); MOSTR(pr); const s = mira(pr, CARA_DE(quien), 0.95), tb = mira(pr, V3(TAB_POS.x, 1.12, TAB_POS.z), 0.9);
    if (pa === "Q2d") { Object.assign(pr, mirarMix(tb, s, eio(sg(t, T.s5b - 0.3, T.s5b)))); cara(pr, E_BIEN); }
    else { const u = eio(sg(t, T.g24 - 0.42, T.g24 - 0.22)), v = eio(sg(t, T.g24 + 0.25, T.g24 + 0.45)); Object.assign(pr, mirarMix(mirarMix(s, mirarMix(s, tb, 0.4), u), s, v)); pr.ojos.x = lerp(pr.ojos.x, 0.95, u * (1 - v)); pr.ojos.y = lerp(pr.ojos.y, -0.45, u * (1 - v)); cara(pr, { ojos: { abiertos: 0.92 }, cejas: { alto: 0.25, ang: 0.05, asim: 0.35 }, boca: { sonrisa: 0.05, ancho: 0.94 } }); }
    SPK(pr, [T.g17, "g17"], [T.g24, "g24"]); return pr;
  }
  if (pa === "C") {
    const pr = parado(GUS_C, t, CAM_C, { x: CAM_C[0], z: CAM_C[2] }, 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.45); pr.manoD = LADO_D; pr.manoI = [0.27, 0.2, 0.34]; pr.codoI = CODO_I; SPK(pr, [T.g25, "g25"]); return pr;
  }
  return null;
}
// ---- GRACIELA ----
function poseGraciela(t, pa) {
  if (pa === "P3" || pa === "Q4") {
    const pr = parado(SUS_1, t, CAM_0, GUS_1, 0.85, CARA_DE(GUS_1), {}); const n = mira(pr, CARA_DE(GUS_1), 0.95), h = mira(pr, VC(CAM_0), 0.7); Object.assign(pr, mirarMix(n, h, 0.55)); cara(pr, { ojos: { abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.55, ang: 0.05 }, boca: { sonrisa: 0.85, ancho: 1.1 } });
    const t0 = pa === "P3" ? T.p3 : T.q4, e = eo(sg(t, t0 - 0.2, t0 + 0.2)); pr.y = 0.03 * Math.abs(Math.sin((t - t0) * 6)) * (1 - sg(t, t0 + 0.6, t0 + 0.9)); pr.manoI = lerpV([0.28, 0.4, 0.34], [0.34, 0.64, 0.38], e); pr.codoI = [1, -0.7, 0]; pr.manoD = LADO_D; SPK(pr, [T.c9, "c9"], [T.c9b, "c9"]); return pr;
  }
  if (pa === "Q4d") {
    const pr = parado(SUS_1, t, CAM_D, GUS_1, 0.9, CARA_DE(GUS_1), {}); Object.assign(pr, mirarMix(mira(pr, CARA_DE(GUS_1), 0.95), mira(pr, VC(CAM_D), 0.9), 0.8)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.5, ang: 0.7 }, boca: { sonrisa: -0.2, ancho: 0.88 } }); pr.manoI = [0.12, 0.16, 0.3]; pr.manoD = [-0.12, 0.13, 0.3]; pr.codoI = CODO_I; pr.codoD = CODO_D; SPK(pr, [T.c23, "c23"]); return pr;
  }
  return null;
}
const DIR_ROD = V3(-0.2, 0.8, -0.5).normalize(), PUNTA_ROD = LUGAR[0].clone().add(V3(0, 0, 0.05)).addScaledVector(DIR_ROD, -0.4);   // el puño, para que el rodillo caiga en el centro del parche
const TN = V3(-0.07, MOS.h, -0.12);   // el tarro nuevo en el mostrador (Q1)
