// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const manoMundo = (per, pr, w) => { per.poner({ ...pr, y: per === gustavo ? ALZA : pr.y }); return aCuerpo(per, w); };
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const CODO_I = [0.9, -0.6, -0.1], CODO_D = [-0.9, -0.6, -0.1], LADO_I = [0.29, -0.06, 0.08], LADO_D = [-0.29, -0.06, 0.08];
const VC = (c) => V3(c[0], c[1], c[2]);
function parado(pos, t, cam, a, k, m, extra = {}, alto = 1.35, lim = 0.9) { const pr = BASE(pos.x, pos.z, 0, t); pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, m, alto, lim)); return cara(pr, extra); }
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
const mira = (pr, w, lim = 0.8, alto = 1.35) => mirar(pr.x, pr.z, pr.giro, w, alto, lim);
const CARA_DE = (p, y = 1.4) => V3(p.x, y, p.z);
const mezE = (a, b, u) => { const o = {}; for (const k of ["ojos", "cejas", "boca"]) { o[k] = {}; for (const q of new Set([...Object.keys(a[k] ?? {}), ...Object.keys(b[k] ?? {})])) { const d = { abiertos: 0.95, ancho: 1 }[q] ?? 0; o[k][q] = lerp(a[k]?.[q] ?? d, b[k]?.[q] ?? d, u); } } return o; };
const TAPA = (h) => V3(CJ.x, MOS.h + h, CJ.z);
// LA SACUDIDA: idéntica en P1, P3 y Q4 (dos idas y vueltas en 0,56 s)
const DN = 0.56; const negar = (t, t0) => { const u = (t - t0) / DN; return u <= 0 || u >= 1 ? 0 : 0.27 * Math.sin(u * Math.PI * 4) * Math.min(1, Math.min(u, 1 - u) * 7); };
const E_LISTO = { ojos: { abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.3, ang: 0.05 }, boca: { sonrisa: 0.3, ancho: 1 } };
const E_NO = { ojos: { abiertos: 0.9 }, cejas: { alto: 0.25, ang: 0.0 }, boca: { sonrisa: -0.02, ancho: 0.86 } };
const E_FELIZ = { ojos: { abiertos: 0.95, feliz: 0.45 }, cejas: { alto: 0.6, ang: 0.05 }, boca: { sonrisa: 0.95, ancho: 1.12 } };
const E_UY = { ojos: { abiertos: 1 }, cejas: { alto: 0.45, ang: 0.5 }, boca: { sonrisa: -0.12, ancho: 0.8 } };
const reposoCli = (per, pr, pa) => { pr.manoD = LADO_D; pr.manoI = [0.27, 0.06, 0.24]; pr.codoI = CODO_I; void per; void pa; return pr; };
// ---- WALTER ----
function poseWalter(t, pa) {
  if (pa === "P1" || pa === "Q2" || pa === "Q4" || pa === "Q4f") {
    const pr = parado(CLI, t, CAM_N0, GUS, 0.8, CARA_DE(GUS), {}), g = mira(pr, CARA_DE(GUS), 0.95), c = mira(pr, VC(CAM_N0), 0.7), e = mira(pr, TAPA(0.3), 0.95), F_ = mirarMix(g, c, 0.7), B_ = mirarMix(e, c, 0.68);
    const [t1, t2, tn, tv] = pa === "P1" ? [T.w1, T.g2, T.niega, T.w3] : pa === "Q2" ? [T.w1b, T.g2b, 99, 99] : [T.w1c, T.g2c, T.niega4, T.w3c];
    reposoCli(walter, pr, pa);
    if (pa === "Q4f") { // mira la valija, mira a Gustavo, y confiesa
      const a = eio(sg(t, T.q4f + 0.1, T.q4f + 0.3)), b = eio(sg(t, T.q4f + 0.5, T.q4f + 0.72)); const V_ = mirarMix(e, c, 0.45); V_.cabeza.asiente += 0.1; V_.ojos.y = -0.75; Object.assign(pr, mirarMix(mirarMix(F_, V_, a), F_, b)); cara(pr, E_NO); pr.cejas = { alto: 0.3, ang: 0.3 }; pr.cabeza.asiente += 0.05 * eio(sg(t, fin_("w14", T.w14) - 0.3, fin_("w14", T.w14))); SPK(pr, [T.w14, "w14"]); return pr; }
    const u = eio(sg(t, t1 + 0.85, t1 + 1.1)), v = eio(sg(t, t2 + 0.1, t2 + 0.3)) * (1 - 0), w = eio(sg(t, tn - 0.2, tn));
    Object.assign(pr, mirarMix(mirarMix(F_, B_, 0.75 * (1 - u) * (t < t1 + 0.9 ? 1 : 1) * (pa === "P1" ? sg(t, -0.2, 0.3) : 1)), F_, v)); cara(pr, mezE(mezE(E_LISTO, { ...E_LISTO, cejas: { alto: 0.45, ang: 0.1 }, boca: { sonrisa: 0.15, ancho: 0.95 } }, v), E_NO, w));
    pr.manoI = lerpV([0.27, 0.06, 0.24], [0.33, 0.16, 0.3], Math.sin(Math.PI * sg(t, t1 + 0.1, t1 + 1.2))); pr.codoI = CODO_I;
    if (pa === "Q2") { const n = (t - T.nube) / 0.5, k = n <= 0 || n >= 1 ? 0 : Math.sin(n * Math.PI * 3) * (1 - 0.35 * n); const f = eio(sg(t, T.nube - 0.08, T.nube + 0.12)); cara(pr, mezE({ ojos: pr.ojos, cejas: pr.cejas, boca: pr.boca }, E_FELIZ, f)); pr.cabeza.asiente += 0.4 * k; pr.cabeza.asiente -= 0.08 * eio(sg(t, T.nube + 0.5, T.nube + 0.8)); pr.inclina = 0.03 + 0.05 * f; SPK(pr, [T.w1b, "w1"], [T.w9, "w9", 0.95]); return pr; }
    pr.cabeza.giro += negar(t, tn); pr.ojos.x -= negar(t, tn) * 0.8; if (pa === "P1" && LIMPIO) cara(pr, E_NO);
    SPK(pr, [t1, "w1"], [tv, "w3", 0.8]); return pr;
  }
  if (pa === "P2w" || pa === "P4" || pa === "Q4w") {
    const cam = pa === "P2w" ? CAM_W : CAM_W4, pr = parado(CLI, t, cam, GUS, 0.55, CARA_DE(GUS), {}), g = mira(pr, V3(0.2, 1.42, -0.9), 0.8), b = mira(pr, V3(-0.1, 1.0, -0.3), 0.7), l = mira(pr, V3(-1.0, 1.3, -1.0), 0.7); reposoCli(walter, pr, pa); pr.manoI = [0.26, 0.05, 0.22];
    if (pa === "P2w") { // ¡una maravilla!… y se oyó
      const a = eo(sg(t, T.w5 - 0.1, T.w5 + 0.08)), z = eio(sg(t, fin_("w5", T.w5) + 0.05, fin_("w5", T.w5) + 0.42)), z2 = eio(sg(t, fin_("w5", T.w5) + 0.4, fin_("w5", T.w5) + 0.62));
      Object.assign(pr, mirarMix(g, mirarMix(b, g, 0.35), z2 * 0.8)); cara(pr, mezE(mezE(E_LISTO, E_FELIZ, a), E_UY, z)); pr.cabeza.ladea = 0.06 * a * (1 - z); pr.cabeza.asiente -= 0.08 * a * (1 - z); SPK(pr, [T.w5, "w5", 0.95]); return pr; }
    if (pa === "P4") { // bajito, se sincera
      const a = eio(sg(t, T.p4 + 0.02, T.p4 + 0.22)), z = eio(sg(t, T.w7 + 0.62, T.w7 + 0.86)); Object.assign(pr, mirarMix(mirarMix(l, b, 0.5), g, lerp(0.15, 0.95, z) * a)); cara(pr, { ojos: { abiertos: 0.92 }, cejas: { alto: 0.5, ang: 0.6 }, boca: { sonrisa: lerp(-0.1, 0.12, z), ancho: 0.86 } }); pr.cabeza.ladea = 0.08; pr.inclina = 0.1; SPK(pr, [T.w7, "w7", 0.55]); return pr; }
    Object.assign(pr, g); cara(pr, { ojos: { abiertos: 0.9 }, cejas: { alto: 0.25, ang: 0.05 }, boca: { sonrisa: 0.05, ancho: 0.9 } }); pr.cabeza.asiente += 0.06 * Math.sin(Math.PI * sg(t, T.w12 + 0.3, T.w12 + 0.7)); SPK(pr, [T.w12, "w12"]); return pr;
  }
  if (pa === "Q1") { // en su casa, con el cuadro, mira la cruz en la pared
    const pr = parado(WQ1, t, CAM_Q1, { x: AGU.x, z: 0 }, 0.86, AGU, {}), m = ((v) => { v.ojos.y *= 0.35; return v; })(mira(pr, AGU, 0.55)), b = mira(pr, V3(pr.x + 0.35, 1.0, pr.z + 0.5), 0.8), u = eio(sg(t, T.q1 + 0.42, T.q1 + 0.68)); Object.assign(pr, mirarMix(m, b, 0.55 * u)); cara(pr, { ojos: { abiertos: 0.95 }, cejas: { alto: 0.35, ang: 0.15, asim: 0.3 }, boca: { sonrisa: lerp(0.0, 0.25, u), ancho: 0.9 } }); pr.manoI = [0.27, 0.13, 0.33]; pr.manoD = [-0.27, 0.13, 0.33]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr;
  }
  return null;
}
const fin_ = (k, t0) => t0 + LEN[k];
// ---- SUSANA ----
function poseSusana(t, pa) {
  if (pa !== "P3" && pa !== "Q2s") return null;
  const pr = parado({ x: CLI.x + 0.01, z: CLI.z - 0.02 }, t, CAM_N0, GUS, 0.8, CARA_DE(GUS), {}), g = mira(pr, CARA_DE(GUS), 0.95), c = mira(pr, VC(CAM_N0), 0.7), F_ = mirarMix(g, c, 0.7); Object.assign(pr, F_); reposoCli(susana, pr, pa);
  if (pa === "P3") { cara(pr, { ojos: { abiertos: 0.88 }, cejas: { alto: 0.45, ang: 0.2 }, boca: { sonrisa: -0.02, ancho: 0.82 } }); pr.cabeza.asiente -= 0.07; pr.cabeza.giro += negar(t, T.niega3); pr.ojos.x -= negar(t, T.niega3) * 0.8; pr.manoI = [0.2, 0.1, 0.27]; pr.manoD = [-0.2, 0.1, 0.27]; pr.codoI = CODO_I; pr.codoD = CODO_D; SPK(pr, [T.s6, "s6"]); return pr; }
  const a = eio(sg(t, T.s10 + 0.7, T.s10 + 1.0)); cara(pr, { ojos: { abiertos: 0.95, feliz: 0.45 }, cejas: { alto: 0.6, ang: 0.05 }, boca: { sonrisa: 0.9, ancho: 1.1 } }); pr.cabeza.ladea = 0.06 * Math.sin((t - T.q2s) * 3); pr.cabeza.asiente -= 0.06 * a; const b_ = (c) => { const u = (t - c) / 0.5; return u <= 0 || u >= 1 ? 0 : Math.sin(Math.PI * u) ** 2; }, v = b_(T.s10 + 0.8) + b_(T.s10 + 1.5); pr.manoD = [-0.29 - 0.05 * v, -0.06 + 0.03 * v, 0.08 + 0.05 * v];   // (r2) brazo bajo con dos vaivenes chicos: señalando no entraba en cuadro
  SPK(pr, [T.s10, "s10", 0.8]); return pr;
}
// ---- GUSTAVO ----
const APOYA = (pr, dx = 0) => { pr.manoI = manoMundo(gustavo, pr, V3(pr.x + 0.2 + dx, MOS.h + 0.045, -0.24)); pr.manoD = manoMundo(gustavo, pr, V3(pr.x - 0.15 + dx, MOS.h + 0.045, -0.24)); pr.codoI = CODO_I; pr.codoD = CODO_D; pr.apoya = true; return pr; };
const VT = V3(-0.14, MOS.h, -0.06);   // la valija en el plano del toc, toc
const E_GUS = { ojos: { abiertos: 0.95, feliz: 0.15 }, cejas: { alto: 0.3, ang: 0.0 }, boca: { sonrisa: 0.3, ancho: 1 } };
function poseGustavo(t, pa) { const pr = poseGustavo0(t, pa); if (pr) pr.y = ALZA; return pr; }
const ALZA = 0.045;   // (r1) cuello más corto: los pies quedan atrás del mostrador
function poseGustavo0(t, pa) {
  if (["P1", "P3", "Q2", "Q2s", "Q4", "Q4f"].includes(pa)) {
    const pr = parado(GUS, t, CAM_N0, CLI, 0.55, CARA_DE(CLI), {}), s = mira(pr, CARA_DE(CLI), 0.95), c = mira(pr, VC(CAM_N0), 0.7), e = mira(pr, TAPA(0.34), 0.95), m = mira(pr, V3(-0.28, MOS.h, 0.25), 0.95), F_ = mirarMix(s, c, 0.4), K_ = mirarMix(e, c, 0.3); pr.inclina = 0.06;
    Object.assign(pr, F_); cara(pr, E_GUS);
    if (pa === "P1") { const a = eio(sg(t, 0.35, 0.6)) * (1 - eio(sg(t, T.g2 - 0.25, T.g2 - 0.02))), b = eio(sg(t, T.niega + 0.42, T.niega + 0.95)), z = eio(sg(t, T.niega + 1.15, T.niega + 1.4)), P_ = mirarMix(mira(pr, V3(-0.3, lerp(1.6, 1.0, b), 0.3), 0.95), c, 0.25); Object.assign(pr, mirarMix(mirarMix(F_, K_, 0.7 * a), P_, sg(t, T.niega + 0.15, T.niega + 0.4))); void z; cara(pr, mezE(E_GUS, { ojos: { abiertos: 1 }, cejas: { alto: 0.55, ang: 0.05 }, boca: { sonrisa: 0.05, ancho: 0.86 } }, eio(sg(t, T.niega + 0.1, T.niega + 0.4)))); }
    if (pa === "P3") { const a = eio(sg(t, fin_("s6", T.s6) + 0.08, fin_("s6", T.s6) + 0.34)); Object.assign(pr, mirarMix(F_, mirarMix(mira(pr, V3(-0.1, MOS.h, 0.3), 0.95), c, 0.25), a)); cara(pr, mezE(E_GUS, { ojos: { abiertos: 1 }, cejas: { alto: 0.55, ang: 0.05 }, boca: { sonrisa: 0.0, ancho: 0.84 } }, eio(sg(t, T.niega3 + 0.1, T.niega3 + 0.4)))); }
    if (pa === "Q2") { const a = eio(sg(t, T.nube + 0.18, T.nube + 0.3)) * (1 - eio(sg(t, T.nube + 0.72, T.nube + 0.86))); pr.cabeza.giro += 0.12 * a; cara(pr, { ojos: { abiertos: lerp(0.95, 0.1, a), feliz: 0.3 * eio(sg(t, T.w9 + 0.5, T.w9 + 0.8)) }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: lerp(0.35, 0.95, eio(sg(t, T.w9 + 0.5, T.w9 + 0.8))), ancho: lerp(1, 1.1, eio(sg(t, T.w9 + 0.5, T.w9 + 0.8))) } }); }
    if (pa === "Q2s") cara(pr, { ojos: { abiertos: 0.95, feliz: 0.35 }, cejas: { alto: 0.45, ang: 0.05 }, boca: { sonrisa: 0.8, ancho: 1.06 } });
    if (pa === "Q4") { const b = eio(sg(t, T.niega4 + 0.3, T.niega4 + 0.55)), P_ = mirarMix(mira(pr, V3(-0.3, lerp(1.6, 1.0, b), 0.3), 0.95), c, 0.25); Object.assign(pr, mirarMix(mirarMix(F_, P_, sg(t, T.niega4 + 0.15, T.niega4 + 0.4)), F_, 0)); cara(pr, mezE(E_GUS, { ojos: { abiertos: 1 }, cejas: { alto: 0.5, ang: 0.15, asim: 0.3 }, boca: { sonrisa: -0.02, ancho: 0.84 } }, eio(sg(t, T.niega4 + 0.3, T.niega4 + 0.6)))); }
    if (pa === "Q4f") { Object.assign(pr, F_); cara(pr, { ojos: { abiertos: 0.95 }, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: -0.02, ancho: 0.86 } }); }
    SPK(pr, [T.g2, "g2"], [T.g2b, "g2"], [T.g2c, "g2"]); APOYA(pr);
    return pr;
  }
  if (pa === "P2" || pa === "Q4h") {
    const pr = parado(GUS, t, CAM_G, { x: CAM_G[0], z: CAM_G[2] }, 0.0, V3(-0.35, 1.4, 1.0), {}), s = mira(pr, V3(-0.3, 1.42, 1.1), 0.7), e = mira(pr, V3(0.0, 1.15, 0.3), 0.7); pr.inclina = 0.05;
    Object.assign(pr, pa === "P2" ? mirarMix(e, s, eio(sg(t, T.p2 + 0.02, T.p2 + 0.22))) : s);
    cara(pr, pa === "P2" ? { ojos: { abiertos: 0.92, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0.0, asim: 0.35 }, boca: { sonrisa: 0.35, ancho: 0.98 } } : pa === "Q4g" ? { ojos: { abiertos: 1 }, cejas: { alto: 0.5, ang: 0.25, asim: 0.2 }, boca: { sonrisa: 0.05, ancho: 0.9 } } : { ojos: { abiertos: 1 }, cejas: { alto: 0.6, ang: 0.3 }, boca: { sonrisa: 0.05, ancho: 0.88 } }); if (pa === "Q4h") { pr.inclina = 0.14; pr.cabeza.ladea = -0.07; }
    SPK(pr, [T.g4, "g4"], [T.g11, "g11"], [T.g13, "g13"]); APOYA(pr); return pr;
  }
  if (pa === "Q4g") { // se inclina, le da dos golpecitos a la tapa; nada; lo mira: "¿Y el agujero?"
    const pr = parado({ x: 0.5, z: -0.59 }, t, CAM_T, { x: CAM_T[0], z: CAM_T[2] }, 0.0, V3(-0.35, 1.4, 1.0), {}), s = mira(pr, V3(-0.3, 1.42, 1.1), 0.7), e = mira(pr, V3(VT.x + 0.05, 1.2, 0.1), 0.7), v = eio(sg(t, T.toc2 + 0.2, T.toc2 + 0.42));
    Object.assign(pr, mirarMix(e, s, v)); pr.inclina = lerp(0.17, 0.08, v); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.5, ang: 0.25, asim: 0.25 }, boca: { sonrisa: 0.0, ancho: 0.88 } }); APOYA(pr);
    const d = (t0) => { const u = (t - t0) / 0.2; return u <= -0.5 || u >= 1 ? 0 : u < 0 ? Math.pow(1 + u * 2, 2) : Math.pow(1 - u, 1.6); }, k = Math.max(d(T.toc), d(T.toc2)), q = 1 - eio(sg(t, T.toc2 + 0.16, T.toc2 + 0.4)); pr.toc = q; pr.golpe = k; pr.torso = 0.45 * q; pr.cabeza.giro -= 0.4 * q; const A_ = manoMundo(gustavo, pr, V3(VT.x + 0.17, MOS.h + 0.352 + 0.075 + 0.085 * (1 - k), VT.z - 0.05)), B_ = manoMundo(gustavo, pr, V3(VT.x + 0.08, MOS.h + 0.16, -0.44)); { const C_ = pr.manoD, w = 1 - q; const U_ = [A_[0], A_[1] + 0.09, A_[2] - 0.05]; pr.manoD = w < 0.3 ? lerpV(A_, U_, w / 0.3) : ((u) => U_.map((v, i) => (1 - u) ** 2 * v + 2 * u * (1 - u) * B_[i] + u * u * C_[i]))((w - 0.3) / 0.7); }   // sube y vuelve por atrás de la valija, sin cruzar la cara ni la manija
    pr.codoD = [-0.9, -0.1, -0.3]; SPK(pr, [T.g11, "g11"]); return pr; }
  if (pa === "C") { const pr = parado(GUS_C, t, CAM_C, { x: CAM_C[0], z: CAM_C[2] }, 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.45); pr.manoD = LADO_D; pr.manoI = LADO_I; SPK(pr, [T.g15, "g15"]); return pr; }
  return null;
}
