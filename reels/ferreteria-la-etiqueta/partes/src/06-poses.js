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
const KP = 0.24;   // la portada: cuánto se despegó la de 540
const fin_ = (k) => T[k] + LEN[k];
const COLGANDO = (pr) => { pr.manoI = LADO_I; pr.manoD = LADO_D; return pr; };
const JUNTAS = (pr) => { pr.manoI = [0.13, 0.13, 0.3]; pr.manoD = [-0.13, 0.11, 0.3]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr; };
const EXW_ = (x, y, z = 0.03) => { EX.updateMatrixWorld(true); return EX.localToWorld(V3(x, y, z)); };   // un punto del exhibidor en el mundo
const ETQ_C = EXW_(0, YE + EH / 2), VISOR = V3(REP.x, MOS.h + 0.28, REP.z + 0.12);
const TW5 = V3(-0.92, MOS.h, 0.1);      // el exhibidor del taladro (P5)
const MARP = V3(0.32, 2.32, ZB + 0.02);   // el marco
// ---- SUSANA ----
function poseSusana(t, pa) {
  if (pa === "P1" || pa === "Q3") {
    const pr = parado(SUS_1, t, CAM_E0, GUS_1, 0.82, CARA_DE(GUS_1), E_BIEN), g = mira(pr, CARA_DE(GUS_1), 0.95), h = mira(pr, VC(CAM_E0), 0.7), e = mira(pr, ETQ_C, 0.95), v = mira(pr, VISOR, 0.95);
    if (pa === "P1") { const u = eio(sg(t, 0.5, 0.75)); Object.assign(pr, mirarMix(mirarMix(e, h, 0.42), mirarMix(g, h, 0.4), u)); cara(pr, { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.4, ang: 0.15 }, boca: { sonrisa: 0.35, ancho: 1 } }); }
    else { const u = eio(sg(t, T.q3 + 0.12, T.q3 + 0.3)), w = eio(sg(t, T.s16 + 0.75, T.s16 + 1.0)); Object.assign(pr, mirarMix(mirarMix(mirarMix(e, h, 0.4), mirarMix(v, h, 0.35), u), mirarMix(g, h, 0.45), w)); cara(pr, { ojos: { abiertos: 0.92 }, cejas: { alto: 0.3, ang: 0.35 }, boca: { sonrisa: -0.1, ancho: 0.92 } }); }
    pr.manoD = LADO_D; const w = manoMundo(susana, pr, EXW_(-EW / 2 - 0.17, YE - 0.0, 0.2)); pr.manoI = pa === "P1" ? w : [0.2, 0.14, 0.32]; pr.codoI = [0.6, -0.9, 0.0]; if (pa === "P1") pr.manoI[1] += 0.008 * Math.sin(t * 8);
    if (LIMPIO) { Object.assign(pr, mirarMix(mirarMix(e, h, 0.55), g, 0.1)); pr.boca = { sonrisa: 0.05, abierta: 0.25, ancho: 0.9 }; pr.cejas = { alto: 0.7, ang: 0.2 }; }
    SPK(pr, [T.s1, "s1"], [T.s16, "s16"]); return pr;
  }
  if (pa === "P2s" || pa === "P4c") {
    const cam = pa === "P2s" ? CAM_S : CAM_SC, pr = parado(SUS_1, t, cam, GUS_1, 0.55, CARA_DE(GUS_1), E_BIEN), g = mira(pr, V3(-0.35, 1.36, -0.9), 0.8);
    if (pa === "P2s") { // la etiqueta de 540 en la mano: la mira, mira la pila, mira a Gustavo
      const p = mira(pr, V3(-0.62, 1.2, 0.2), 0.8), e = mira(pr, ETQ_C, 0.8), u = eio(sg(t, T.p2s + 0.02, T.p2s + 0.16)), v = eio(sg(t, T.s3 + 0.02, T.s3 + 0.2)); Object.assign(pr, mirarMix(mirarMix(mirarMix(p, g, 0.75), mirarMix(e, g, 0.6), u), g, v)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.5, ang: 0.3, asim: 0.4 }, boca: { sonrisa: 0.0, ancho: 0.9 } }); pr.manoI = manoMundo(susana, pr, V3(-0.88, 1.03, 0.16)); pr.codoI = [0.7, -1, 0]; pr.manoD = [-0.2, 0.14, 0.34]; pr.codoD = CODO_D; }
    else { // mira la etiqueta, mira a Gustavo, y se decide
      const e = mira(pr, ETQ_C.clone().add(V3(0, 0.1, 0)), 0.8), c = mira(pr, V3(CAM_SC[0] + 0.18, 1.42, CAM_SC[2]), 0.8), u = eio(sg(t, T.p4c + 0.3, T.p4c + 0.5)), q = eio(sg(t, T.s11 - 0.16, T.s11 + 0.06)); Object.assign(pr, mirarMix(mirarMix(e, c, 0.55), c, u)); cara(pr, { ojos: { abiertos: lerp(1, 0.92, q), feliz: 0.4 * q }, cejas: { alto: lerp(0.15, 0.4, q), ang: 0.1 }, boca: { sonrisa: lerp(0.0, 0.7, q), ancho: lerp(0.9, 1.05, q) } }); pr.cabeza.ladea = 0.1 * q; JUNTAS(pr); }
    SPK(pr, [T.s3, "s3"], [T.s11, "s11"]); return pr;
  }
  if (pa === "P3" || pa === "Q3r") {
    const pr = parado(SUS_1, t, CAM_R, GUS_1, 0.4, CARA_DE(GUS_1), {}), e = mira(pr, ETQ_C.clone().add(V3(0, 0.12, 0)), 0.7), c = mira(pr, V3(0.1, 1.4, -0.8), 0.8); const t0 = pa === "P3" ? T.r6 : T.r19, u = eio(sg(t, t0 + 0.35, t0 + 0.6)), rr_ = mira(pr, CARA_DE(RUL_3), 0.75);
    Object.assign(pr, pa === "P3" ? mirarMix(e, c, 0.5 * u) : mirarMix(e, c, 0.5)); void rr_; cara(pr, pa === "P3" ? { ojos: { abiertos: 0.9 }, cejas: { alto: 0.3, ang: 0.0 }, boca: { sonrisa: 0.35, ancho: 1 } } : { ojos: { abiertos: 0.9 }, cejas: { alto: 0.2, ang: 0.4 }, boca: { sonrisa: -0.15, ancho: 0.9 } }); JUNTAS(pr); return pr;
  }
  if (pa === "P4b") {
    const pr = parado(SUS_1, t, CAM_3, GUS_4, 0.75, ETQ_C, {}), e = mira(pr, ETQ_C, 0.95), h = mira(pr, VC(CAM_3), 0.7), g = mira(pr, CARA_DE(GUS_4), 0.95), n = mira(pr, CARA_DE(NAH_4), 1.0), u = eio(sg(t, T.g8 + 0.1, T.g8 + 0.35)), v = eio(sg(t, T.n9 - 0.1, T.n9 + 0.12)), w = eio(sg(t, T.g10 - 0.05, T.g10 + 0.15));
    Object.assign(pr, mirarMix(mirarMix(mirarMix(mirarMix(e, g, u), n, v), g, w), h, 0.5)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.4, ang: 0.3 }, boca: { sonrisa: 0.05, ancho: 0.9 } }); JUNTAS(pr); return pr;
  }
  if (pa === "Q4" || pa === "Q4d") {
    const pr = parado(SUS_4, t, pa === "Q4" ? CAM_Q4 : CAM_Q4D, GUS_1, 0.8, CARA_DE(GUS_1), {}), h = mira(pr, VC(pa === "Q4" ? CAM_Q4 : CAM_Q4D), 0.7), g = mira(pr, CARA_DE(GUS_1), 0.95), m = mira(pr, MARP, 1.0);
    if (pa === "Q4") { const u = eio(sg(t, T.q4 + 0.04, T.q4 + 0.28)), v = eio(sg(t, T.s1b + 0.95, T.s1b + 1.2)) * 0.5, b = mira(pr, V3(pr.x - 0.1, 1.0, pr.z + 0.6), 0.7); Object.assign(pr, mirarMix(mirarMix(mirarMix(g, h, 0.3), mirarMix(m, h, 0.3), u), mirarMix(g, h, 0.4), v)); cara(pr, { ojos: { abiertos: 1, feliz: 0.1 * v }, cejas: { alto: lerp(0.5, 0.6, u), ang: 0.3 }, boca: { sonrisa: lerp(0.35, 0.4, u), ancho: 1 } }); const k = eio(sg(t, T.q4 + 0.02, T.q4 + 0.4)); pr.manoD = [-0.13, 0.13, 0.3]; pr.codoD = CODO_D; const q = eio(sg(t, T.q4 + 0.14, T.q4 + 0.44)); void k; pr.manoI = lerpV([0.14, 0.13, 0.3], manoMundo(susana, pr, V3(-0.13, 1.76, 0.42)), q); pr.codoI = [0.8, -0.7, 0.1]; }
    else { Object.assign(pr, mirarMix(g, h, 0.45)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.45, ang: 0.1 }, boca: { sonrisa: 0.45, ancho: 1.02 } }); JUNTAS(pr); }
    SPK(pr, [T.s1b, "s1"]); return pr;
  }
  return null;
}
// ---- GUSTAVO ----
const E_FIRME = { ojos: { abiertos: 0.88 }, cejas: { alto: 0.12, ang: -0.12 }, boca: { sonrisa: 0.18, ancho: 0.95 } };
function poseGustavo(t, pa) {
  if (pa === "P1" || pa === "Q3" || pa === "P1g" || pa === "Q3g") {
    const cam = pa === "P1" || pa === "Q3" ? CAM_E0 : CAM_G1, pr = parado(GUS_1, t, cam, SUS_1, 0.55, CARA_DE(SUS_1), {}); MOSTR(pr); pr.inclina = 0.07; const s = mira(pr, CARA_DE(SUS_1), 0.95), h = mira(pr, VC(cam), 0.7), v = mira(pr, VISOR, 0.8), e = mira(pr, ETQ_C, 0.9);
    if (LIMPIO && pa === "P1") { pr.y = 0.05; pr.x += 0.03; } if (pa === "P1") { const u = eio(sg(t, 0.3, 0.55)); Object.assign(pr, mirarMix(mirarMix(v, h, 0.4), mirarMix(s, h, 0.35), u)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.35, ang: 0.15 }, boca: { sonrisa: 0.12, ancho: 0.95 } }); }
    else if (pa === "P1g") { const a = eio(sg(t, T.p1g + 0.02, T.p1g + 0.16)), b_ = eio(sg(t, T.g2 - 0.02, T.g2 + 0.2)); Object.assign(pr, mirarMix(mirarMix(mirarMix(v, h, 0.4), mirarMix(e, h, 0.7), a), mirarMix(s, h, 0.5), b_)); cara(pr, E_FIRME); }
    else { Object.assign(pr, mirarMix(s, h, 0.45)); cara(pr, pa === "Q3" ? E_BIEN : { ojos: { abiertos: 0.86 }, cejas: { alto: 0.2, ang: 0, asim: 0.3 }, boca: { sonrisa: 0.25, ancho: 0.97 } }); }
    SPK(pr, [T.g2, "g2"], [T.g18, "g18"]); return pr;
  }
  if (pa === "P2g" || pa === "P4d") {
    const pr = parado(GUS_1, t, CAM_G, { x: CAM_G[0], z: CAM_G[2] }, 0, V3(-0.3, 1.4, 1.0), {}); MOSTR(pr); const c = mira(pr, V3(0.0, 1.42, 1.2), 0.7), d = mira(pr, V3(0.22, 1.5, 1.3), 0.6); Object.assign(pr, pa === "P4d" ? d : c); cara(pr, pa === "P2g" ? E_FIRME : { ojos: { abiertos: 1 }, cejas: { alto: 0.45, ang: 0.0 }, boca: { sonrisa: -0.05, ancho: 0.82 } }); SPK(pr, [T.g4, "g4"]); return pr;
  }
  if (pa === "P4b" || pa === "P4n") { // se acerca a la etiqueta: la conoce
    const u = eio(sg(t, T.p4b - 0.05, T.p4b + 0.34)), pr = parado({ x: lerp(0.52, GUS_4.x, u), z: GUS_4.z }, t, pa === "P4b" ? CAM_3 : CAM_3N, { x: EXP.x, z: EXP.z }, 0.6, ETQ_C, {}); pr.paso = 0.6 * Math.sin(Math.PI * u); MOSTR(pr); pr.inclina = 0.05; const e = mira(pr, ETQ_C, 0.9), h = mira(pr, VC(pa === "P4b" ? CAM_3 : CAM_3N), 0.7), n = mira(pr, CARA_DE(NAH_4), 1.0), v = eio(sg(t, T.g10 - 0.3, T.g10 - 0.05));
    Object.assign(pr, mirarMix(mirarMix(e, h, 0.72), mirarMix(n, h, 0.3), v)); cara(pr, { ojos: { abiertos: lerp(0.9, 0.8, v), feliz: 0.2 * (1 - v) }, cejas: { alto: lerp(0.5, 0.15, v), ang: lerp(0.45, -0.05, v) }, boca: { sonrisa: lerp(0.35, 0.0, v), ancho: 0.95 } }); SPK(pr, [T.g8, "g8"], [T.g10, "g10"]); return pr;
  }
  if (pa === "P5") { const pr = parado(GUS_1, t, CAM_P5G, { x: CAM_P5G[0], z: CAM_P5G[2] }, 0, VISOR, {}); MOSTR(pr); pr.inclina = 0.02; const v = mira(pr, V3(REP.x - 0.05, 1.1, REP.z + 0.1), 0.8), h = mira(pr, V3(-0.5, 1.4, 1.5), 0.7), u = eio(sg(t, T.cobra + 0.25, T.cobra + 0.5)); Object.assign(pr, mirarMix(v, mira(pr, V3(0.1, 1.42, 1.6), 0.6), u)); cara(pr, { ojos: { abiertos: lerp(0.85, 1, u) }, cejas: { alto: lerp(0.1, 0.4, u), ang: lerp(0.3, 0.55, u) }, boca: { sonrisa: -0.15, ancho: 0.88 } }); pr.manoD[1] += 0.02 * Math.abs(Math.sin(t * 16)) * (t < T.cobra ? 1 : 0); return pr; }
  if (pa === "Q1") { const pr = parado(GUS_Q, t, CAM_Q1, { x: CAM_Q1[0], z: CAM_Q1[2] }, 0, V3(0.2, 1.1, -0.1), {}); const a = mira(pr, V3(TQ.x, 1.18, TQ.z), 0.7), n = mira(pr, CARA_DE(NAH_1), 0.9), c = mira(pr, VC(CAM_Q1), 0.6), u = eio(sg(t, T.n14 + 0.05, T.n14 + 0.35)); Object.assign(pr, mirarMix(mirarMix(a, c, 0.45), mirarMix(n, c, 0.35), u)); cara(pr, E_BIEN); pr.manoI = manoMundo(gustavo, pr, V3(TQ.x + 0.17, TQ.y + 0.17, TQ.z - 0.02)); pr.manoD = manoMundo(gustavo, pr, V3(TQ.x - 0.17, TQ.y + 0.17, TQ.z - 0.02)); pr.codoI = CODO_I; pr.codoD = CODO_D; return pr; }
  if (pa === "Q4" || pa === "Q4d") { const pr = parado(GUS_1, t, CAM_Q4, SUS_1, 0.55, CARA_DE(SUS_4), {}); MOSTR(pr); Object.assign(pr, mirarMix(mira(pr, CARA_DE(SUS_4), 0.95), mira(pr, VC(CAM_Q4), 0.7), 0.4)); cara(pr, pa === "Q4" ? E_BIEN : { ojos: { abiertos: 0.9 }, cejas: { alto: 0.2, ang: 0.05 }, boca: { sonrisa: 0.0, ancho: 0.9 } }); return pr; }
  if (pa === "Q4g" || pa === "Q4b") { // orgulloso, sin darse vuelta · después: el billete, el marco, el billete
    const pr = parado(GUS_Q4, t, CAM_Q4G, { x: CAM_Q4G[0], z: CAM_Q4G[2] }, 0.0, V3(-0.25, 1.42, 1.0), {}); MOSTR(pr); const s = mira(pr, V3(-0.35, 1.42, 1.2), 0.7);
    if (pa === "Q4g") { Object.assign(pr, s); cara(pr, { ojos: { abiertos: 0.9, feliz: 0.2 }, cejas: { alto: 0.3, ang: -0.08 }, boca: { sonrisa: 0.45, ancho: 1 } }); pr.cabeza.asiente = -0.07; }
    else { const b = mira(pr, V3(0.34, 1.12, 0.72), 0.7), m = { cabeza: { giro: -0.85, asiente: -0.26, ladea: 0.03 }, ojos: { x: -0.85, y: 0.45 } }, sua = (x) => x * x * (3 - 2 * x), a1 = sua(sg(t, T.q4h + 0.08, T.q4h + 0.36)), a2 = sua(sg(t, T.q4h + 0.54, T.q4h + 0.82)), a3 = eio(sg(t, T.g20 - 0.14, T.g20 + 0.06)); Object.assign(pr, mirarMix(mirarMix(mirarMix(b, m, a1), b, a2), s, a3)); cara(pr, { ojos: { abiertos: 0.95 }, cejas: { alto: 0.25, ang: 0.1, asim: 0.25 * a1 }, boca: { sonrisa: 0.0, ancho: 0.88 } }); }
    SPK(pr, [T.g2b, "g2"], [T.g20, "g20"]); return pr;
  }
  if (pa === "Q2b") { const pr = parado({ x: 0.3, z: -0.62 }, t, CAM_Q2, { x: CAM_Q2[0], z: CAM_Q2[2] }, 0, VISOR, {}); MOSTR(pr); const v = mira(pr, V3(REP.x - 0.1, 1.15, 0.3), 0.7), c = mira(pr, VC(CAM_Q2), 0.6), u = eio(sg(t, T.salta + 0.15, T.salta + 0.4)); Object.assign(pr, mirarMix(mirarMix(v, c, 0.25), c, 0.75 * u)); cara(pr, { ojos: { abiertos: 0.95, feliz: 0.3 * u }, cejas: { alto: lerp(0.2, 0.45, u), ang: 0.05 }, boca: { sonrisa: lerp(0.15, 0.75, u), ancho: 1.02 } }); return pr; }
  if (pa === "C") { const pr = parado(GUS_C, t, CAM_C, { x: CAM_C[0], z: CAM_C[2] }, 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.45); pr.manoD = LADO_D; pr.manoI = [0.27, 0.2, 0.34]; pr.codoI = CODO_I; SPK(pr, [T.g21, "g21"]); return pr; }
  return null;
}
const GUS_Q4 = { x: 0.5, z: -0.7 }, TQ = V3(0.3, MOS.h, -0.26);
// ---- RULO ----
function poseRulo(t, pa) {
  if (pa === "P3" || pa === "Q3r") { // asomado por atrás de Susana, con el candado en alto
    const p3 = pa === "P3", t0 = p3 ? T.p3 : T.q3r, e = p3 ? eo(sg(t, t0 - 0.02, t0 + 0.24)) : 1, pr = parado({ x: RUL_3.x - 0.25 * (1 - e), z: RUL_3.z }, t, CAM_R, GUS_1, 0.55, ETQ_C, {}); const a = mira(pr, ETQ_C, 0.8), c = mira(pr, V3(-0.5, 1.45, -1.0), 0.7); Object.assign(pr, mirarMix(a, c, 0.6)); pr.ladea = p3 ? -0.05 * e : 0; pr.paso = p3 ? 0.5 * Math.sin(Math.PI * e) : 0;
    cara(pr, p3 ? { ojos: { abiertos: 1, feliz: 0.25 }, cejas: { alto: 0.6, ang: 0.05 }, boca: { sonrisa: 0.75, ancho: 1.08 } } : { ojos: { abiertos: 0.95 }, cejas: { alto: 0.35, ang: 0.6 }, boca: { sonrisa: -0.2, ancho: 0.88 } }); pr.manoI = p3 ? [0.12, 0.5 + 0.02 * Math.sin(t * 9), 0.4] : [0.12, 0.46, 0.4]; pr.codoI = [1, -0.7, 0]; pr.manoD = LADO_D; SPK(pr, [T.r6, "r6"], [T.r19, "r19"]); return pr;
  }
  if (pa === "P5r") { const pr = parado(RUL_5, t, CAM_P5, TW5, 0.85, TW5, {}), e = mira(pr, TW5.clone().add(V3(0.05, 0.15, 0.05)), 0.9), h = mira(pr, VC(CAM_P5), 0.7); Object.assign(pr, mirarMix(e, h, 0.5)); cara(pr, { ojos: { abiertos: 1, feliz: 0.15 }, cejas: { alto: 0.5, ang: 0.0 }, boca: { sonrisa: 0.4, ancho: 1 } }); pr.inclina = 0.1; pr.manoI = manoMundo(rulo, pr, V3(TW5.x + 0.13, TW5.y - 0.04, TW5.z + 0.2)); pr.codoI = [0.7, -0.9, 0]; pr.manoD = LADO_D; SPK(pr, [T.r12, "r12"]); return pr; }
  return null;
}
// ---- NAHUEL ----
function poseNahuel(t, pa) {
  if (pa === "P4n") { const u = eo(sg(t, T.p4n - 0.12, T.p4n + 0.14)); const pr = parado({ x: lerp(1.7, NAH_4.x, u), z: NAH_4.z }, t, CAM_3N, GUS_4, 0.6, ETQ_C, {}), e = mira(pr, ETQ_C, 0.9), g = mira(pr, CARA_DE(GUS_4), 0.95), h = mira(pr, VC(CAM_3N), 0.7), v = eio(sg(t, T.n9 + 0.3, T.n9 + 0.55)); pr.ladea = 0.1 * u; pr.paso = Math.sin(Math.PI * u); Object.assign(pr, mirarMix(mirarMix(e, g, v), h, 0.5)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.55, ang: 0.3, asim: 0.4 }, boca: { sonrisa: 0.0, ancho: 0.88 } }); MOSTR(pr); SPK(pr, [T.n9, "n9"]); return pr; }
  if (pa === "Q1") { const pr = parado(NAH_1, t, CAM_Q1, GUS_Q, 0.75, CARA_DE(GUS_Q), {}); Object.assign(pr, mirarMix(mira(pr, CARA_DE(GUS_Q), 0.9), mira(pr, VC(CAM_Q1), 0.7), 0.45)); cara(pr, { ojos: { abiertos: 0.82 }, cejas: { alto: 0.15, ang: 0.6 }, boca: { sonrisa: -0.3, ancho: 0.88 } }); pr.manoI = [0.3, 0.46, 0.38]; pr.manoD = [-0.27, 0.46, 0.38]; pr.codoI = CODO_I; pr.codoD = CODO_D; SPK(pr, [T.n14, "n14"]); return pr; }
  if (pa === "Q1i") { const pr = parado({ x: -0.12, z: -0.72 }, t, CAM_I, { x: CAM_I[0], z: CAM_I[2] }, 0, V3(IMPP.x, 1.0, IMPP.z + 0.3), {}), a = mira(pr, V3(IMPP.x, 1.02, IMPP.z + 0.25), 0.6), c = mira(pr, VC(CAM_I), 0.6), u = eio(sg(t, T.q1i + 0.45, T.q1i + 0.75)); Object.assign(pr, mirarMix(a, c, 0.15 + 0.5 * u)); cara(pr, { ojos: { abiertos: 1, feliz: 0.4 * u }, cejas: { alto: lerp(0.3, 0.6, u), ang: lerp(0.3, 0.0, u) }, boca: { sonrisa: lerp(0.0, 0.9, u), ancho: lerp(0.9, 1.1, u) } }); COLGANDO(pr); return pr; }
  return null;
}
const SUS_4 = { x: -0.34, z: 0.56 };
const IMPP = V3(-0.28, MOS.h, 0.02);
