// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const manoMundo = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); return p; };
const CODO_I = [0.9, -0.6, -0.1], CODO_D = [-0.9, -0.6, -0.1];
const LADO_I = [0.29, -0.06, 0.08], LADO_D = [-0.29, -0.06, 0.08];
const VC = (c) => V3(c[0], c[1], c[2]);
function parado(pos, t, cam, a, k, m, extra = {}, alto = 1.35, lim = 0.9) { const pr = BASE(pos.x, pos.z, 0, t); pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, m, alto, lim)); return cara(pr, extra); }
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = { ...cejas }; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
const mira = (pr, w, lim = 0.8, alto = 1.35) => mirar(pr.x, pr.z, pr.giro, w, alto, lim);
const CARA_DE = (p, y = 1.45) => V3(p.x, y, p.z);
const E_NEUTRA = { ojos: { feliz: 0 }, cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.08, ancho: 0.95 } };
const E_BIEN = { ojos: { feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.6, ancho: 1.04 } };
const E_TENSO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.5, ang: 0.45 }, boca: { sonrisa: -0.1, ancho: 0.8 } };
const E_ALEGRE = { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.65, ang: 0.05 }, boca: { sonrisa: 0.9, ancho: 1.12 } };
const E_SERIA = { ojos: { abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.12, ang: -0.1 }, boca: { sonrisa: 0.0, ancho: 0.88 } };
const E_CONGELADO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.9, ang: 0.35 }, boca: { sonrisa: -0.15, ancho: 0.78 } };
// ================= LOS BRAZOS (lo que se juega todo el reel): el cuerpo y las manos son un bloque =================
// medida: palmas enfrentadas a `cm` centímetros, los dedos hacia adelante y arriba, la palma apenas abierta hacia la cámara
const MEDIDA = (cm = 82, y = 0.4) => { const x = cm / 200 + 0.022; return { manoI: [x, y, 0.36], manoD: [-x, y, 0.36], codoI: [0.8, -0.8, -0.2], codoD: [-0.8, -0.8, -0.2], palma: 0 }; };
const ARRIBA = { manoI: [0.4, 0.9, 0.16], manoD: [-0.4, 0.9, 0.16], codoI: [1, -0.1, 0.1], codoD: [-1, -0.1, 0.1], palma: 1 };
const brazos = (pr, a) => Object.assign(pr, a);
const mezB = (a, b, u) => ({ manoI: lerpV(a.manoI, b.manoI, u), manoD: lerpV(a.manoD, b.manoD, u), codoI: lerpV(a.codoI, b.codoI, u), codoD: lerpV(a.codoD, b.codoD, u), palma: lerp(a.palma, b.palma, u) });
const TABLA_I = { manoI: [0.5, 0.0, 0.06], codoI: [1, 0.1, 0.1] };
const COSTADO = { manoI: [0.3, -0.05, 0.08], manoD: [-0.3, -0.05, 0.08], codoI: [0.7, -0.5, -0.6], codoD: [-0.7, -0.5, -0.6], palma: null };
const BOLSILLO = { manoI: [0.235, -0.07, 0.12], manoD: [-0.235, -0.07, 0.12], codoI: [1, -0.1, -0.5], codoD: [-1, -0.1, -0.5], palma: null };
// las palmas abiertas del personaje k (w, s, c): p = 0 enfrentadas · 1 en alto, hacia adelante
function ponerPalmas(k, per, pr, kEsc = 1.2) {
  per.raiz.updateMatrixWorld(true); const dir = (x, y, z) => V3(x, y, z).transformDirection(per.cuerpo.matrixWorld);
  for (const i of [0, 1]) { const p = pr["palma" + i] ?? pr.palma; if (p == null) continue; const s = i === 0 ? -1 : 1;   // s: hacia el medio
    ponerMano(PAL[k + i], per, i, dir(lerp(0, -s * 0.18, p), lerp(0.74, 1, p), lerp(0.67, 0.12, p)), dir(lerp(s, s * 0.15, p), 0, lerp(0.3, 1, p)), kEsc); }
}
// ---- WALTER ----
function poseWalter(t, pa) {
  if (pa === "P1" || pa === "Q4" || pa === "Q3" || pa === "Q3w" || pa === "Q3e") {
    const pr = BASE(W0.x, W0.z, 0, t);
    if (pa === "P1") { // entra de costadito y se endereza
      const u = eio(sg(t, -0.5, 1.15)); pr.z = lerp(-0.62, 0, u); pr.giro = lerp(0.5, 0, u); pr.x = lerp(-0.05, 0, u); pr.paso = 0.35 * (1 - sg(t, 0.95, 1.15)); pr.pasoVel = 11; brazos(pr, MEDIDA()); Object.assign(pr, mira(pr, VC(CAM_M), 0.7, 1.6)); cara(pr, E_TENSO); return SPK(pr, [T.w1, "w1", 0.42]);
    }
    if (pa === "Q4") { const u = eio(sg(t, T.q4 - 0.3, T.q4 + 0.55)); pr.z = lerp(-0.5, 0, u); pr.paso = 0.4 * (1 - sg(t, T.q4 + 0.4, T.q4 + 0.55)); brazos(pr, MEDIDA()); Object.assign(pr, mira(pr, VC(CAM_M), 0.7, 1.6)); return cara(pr, E_ALEGRE); }
    if (pa === "Q3e") { brazos(pr, MEDIDA()); const m = mira(pr, V3(0, 1.15, 0.5), 0.6, 1.5), c = mira(pr, VC(CAM_M), 0.7, 1.6); m.cabeza.asiente *= 0.7; Object.assign(pr, mirarMix(m, c, eio(sg(t, T.w6b - 0.12, T.w6b + 0.12)))); cara(pr, E_BIEN); return SPK(pr, [T.w6b, "w6"]); }
    const u = pa === "Q3" ? eio(sg(t, T.q3 - 0.3, T.q3 + 0.6)) : 1; pr.z = lerp(-0.6, 0, u); pr.paso = pa === "Q3" ? 0.6 * (1 - sg(t, T.q3 + 0.45, T.q3 + 0.6)) : 0; brazos(pr, BOLSILLO); Object.assign(pr, mira(pr, VC(CAM_M), 0.7, 1.6)); cara(pr, E_BIEN); return SPK(pr, [T.w15, "w15"]);
  }
  if (pa === "P1w") { // los ojos bajan al aire que hay entre las manos
    const pr = parado(W0, t, CAM_W, { x: CAM_W[0], z: CAM_W[2] }, 0, VC(CAM_W), E_TENSO, 1.6), u = eio(sg(t, T.p1w + 0.05, T.p1w + 0.3)); brazos(pr, MEDIDA()); pr.cabeza.asiente = lerp(pr.cabeza.asiente, 0.2, u); pr.ojos.y = lerp(pr.ojos.y, -0.85, u); pr.ojos.x = lerp(pr.ojos.x, -0.05, u); return SPK(pr, [T.w3, "w3", 0.5]);
  }
  if (pa === "Q4w") { const pr = parado(W0, t, CAM_W, { x: CAM_W[0], z: CAM_W[2] }, 0, VC(CAM_W), E_ALEGRE, 1.6); brazos(pr, MEDIDA()); pr.cabeza.ladea = 0.05 * eio(sg(t, T.w17, T.w17 + 0.4)); return SPK(pr, [T.w17, "w17"]); }
  if (pa === "P1d") { const pr = BASE(WD.x, WD.z, -0.12, t); brazos(pr, MEDIDA()); const a = mira(pr, CARA_DE(GD, 1.5), 0.6), c = mira(pr, VC(CAM_D), 0.6); Object.assign(pr, mirarMix(a, c, 0.35)); return cara(pr, E_TENSO); }
  if (pa === "P2" || pa === "P2u" || pa === "P2b" || pa === "Q3s") {
    const pr = BASE(W2.x, W2.z, 0, t), c = mira(pr, VC(CAM_2), 0.6);
    if (pa === "P2") { const u = eio(sg(t, T.s4 + 0.12, T.s4 + 0.4)); brazos(pr, MEDIDA()); const b = { cabeza: { giro: 0.5, asiente: 0.02, ladea: 0 }, ojos: { x: 0.9, y: 0 } }; Object.assign(pr, mirarMix(c, b, u)); return cara(pr, E_TENSO); }
    if (pa === "P2u") { // los dos brazos para arriba · la pausa: se mira una mano, se mira la otra
      const u = bk(sg(t, T.p2u, T.p2u + 0.22)), q = 1 - eio(sg(t, fin_("w5") + 0.06, fin_("w5") + 0.24)); brazos(pr, mezB(MEDIDA(), ARRIBA, u)); pr.giro = 0.3 * Math.min(1, u) * q; const s = { cabeza: { giro: 0.45, asiente: -0.04, ladea: 0.05 }, ojos: { x: 0.8, y: 0 } };
      const mI = { cabeza: { giro: 0.42, asiente: -0.14, ladea: 0 }, ojos: { x: 0.85, y: 0.7 } }, mD = { cabeza: { giro: -0.42, asiente: -0.14, ladea: 0 }, ojos: { x: -0.85, y: 0.7 } }, v = eio(sg(t, fin_("w5") + 0.06, fin_("w5") + 0.22)), w = eio(sg(t, fin_("w5") + 0.36, fin_("w5") + 0.52));
      const b0 = { cabeza: { giro: 0.5, asiente: 0.02, ladea: 0 }, ojos: { x: 0.9, y: 0 } }; Object.assign(pr, mirarMix(mirarMix(mirarMix(b0, s, sg(t, T.p2u, T.p2u + 0.15)), mI, v), mD, w)); cara(pr, t < fin_("w5") + 0.05 ? E_ALEGRE : E_CONGELADO); return SPK(pr, [T.w5, "w5", 0.8]); }
    if (pa === "P2b") { // muy ancho, muy angosto, algo en el medio
      const a = T.p2b, k = [[a, 0], [a + 0.2, 100], [a + 0.36, 100], [a + 0.5, 60], [a + 0.62, 60], [a + 0.74, 84], [99, 84]]; let i = 0; while (k[i + 1][0] <= t) i++; const cm = i === 0 ? 100 : lerp(k[i][1], k[i + 1][1], eio(sg(t, k[i][0], k[i + 1][0]))); brazos(pr, i === 0 ? mezB(ARRIBA, MEDIDA(100), eio(sg(t, a, a + 0.2))) : MEDIDA(cm));
      const m = mira(pr, V3(W2.x, 1.1, 0.7), 0.5, 1.5); m.cabeza.asiente = 0.16; m.ojos.y = -0.7; const mD = { cabeza: { giro: -0.42, asiente: -0.14, ladea: 0 }, ojos: { x: -0.85, y: 0.7 } }; Object.assign(pr, mirarMix(mirarMix(mD, m, eio(sg(t, a, a + 0.18))), c, eio(sg(t, T.w6 - 0.1, T.w6 + 0.1)))); cara(pr, t < T.w6 - 0.05 ? { ojos: { abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.1, ang: 0.4 }, boca: { sonrisa: -0.1, ancho: 0.8 } } : { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.5, ang: 0.3, asim: 0.3 }, boca: { sonrisa: 0.3, ancho: 0.95 } }); return SPK(pr, [T.w6, "w6"]); }
    // Q3s: la saluda con los dos brazos bien arriba, sin perder nada
    const u = bk(sg(t, T.s4b + 0.72, T.s4b + 1.0)), v = eio(sg(t, T.s4b + 0.35, T.s4b + 0.65)), ag = 0.05 * Math.sin((t - T.s4b) * 11) * Math.min(1, u); brazos(pr, u > 0 ? mezB({ ...BOLSILLO, palma: 1 }, ARRIBA, u) : BOLSILLO); pr.manoI = [pr.manoI[0] + ag, pr.manoI[1], pr.manoI[2]]; pr.manoD = [pr.manoD[0] + ag, pr.manoD[1], pr.manoD[2]]; pr.giro = 0.3 * v; Object.assign(pr, mirarMix(c, { cabeza: { giro: 0.5, asiente: -0.02, ladea: 0.05 }, ojos: { x: 0.55, y: 0 } }, v)); return cara(pr, E_ALEGRE);
  }
  if (pa === "P2i") { const pr = BASE(W2.x, W2.z, 0, t); brazos(pr, MEDIDA(84)); const m = mira(pr, V3(W2.x, 1.1, 0.8), 0.5, 1.5); m.cabeza.asiente = 0.14; m.ojos.y = -0.8; Object.assign(pr, m); return cara(pr, E_SERIA); }
  if (pa === "P3w" || pa === "P3x") { // el estante abajo del brazo y dos dedos en el aire, separados apenas
    const pr = parado(W3_, t, CAM_3, { x: CAM_3[0], z: CAM_3[2] }, 0, VC(CAM_3), E_NEUTRA, 1.55); brazos(pr, { ...TABLA_I, manoD: [-0.33, 0.26, 0.42], codoD: [-0.9, -0.8, -0.2], palma: null, pinza: 1, tabla: 1 }); const h = mira(pr, V3(-0.36, 1.28, 0.6), 0.2, 1.6), k = pa === "P3w" ? T.w8 : T.w9; Object.assign(pr, mirarMix(h, mira(pr, VC(CAM_3), 0.7, 1.6), eio(sg(t, k, k + 0.25)))); cara(pr, { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.4, ang: 0.2 }, boca: { sonrisa: 0.15, ancho: 0.95 } }); return SPK(pr, [T.w8, "w8"], [T.w9, "w9"]);
  }
  if (pa === "P3d") { const pr = parado(W3D, t, CAM_3D, G3D, 0.85, CARA_DE(G3D, 1.5), E_NEUTRA, 1.45, 0.75); brazos(pr, { ...TABLA_I, manoD: [-0.3, 0.3, 0.42], codoD: [-0.9, -0.8, -0.2], palma: null, pinza: 1, tabla: 1 }); return cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.5, ang: 0.5 }, boca: { sonrisa: 0.05, ancho: 0.9 } }); }
  if (pa === "P4f") { // estatua: solo los ojos
    const pr = BASE(WF.x, WF.z, 0, t); brazos(pr, MEDIDA()); pr.respira = 0; Object.assign(pr, mira(pr, VC(CAM_F), 0.5, 1.6)); pr.cabeza.asiente = 0.02; cara(pr, E_TENSO); pr.ojos.x = ojosP4(t, 0); pr.ojos.y = 0; return pr; }
  if (pa === "Q1") { // de espaldas a la cocina, los brazos metidos en el hueco · se mira las manos y las baja
    const pr = BASE(WQ1.x, WQ1.z, Math.PI, t), a = T.q1, u = eio(sg(t, a + 0.95, a + 1.2)); brazos(pr, mezB({ ...MEDIDA(82), palma: 0 }, { ...MEDIDA(60, 0.1), palma: 0 }, u)); const c = { cabeza: { giro: 0, asiente: 0.02, ladea: 0 }, ojos: { x: 0, y: 0 } }, mI = { cabeza: { giro: 0.3, asiente: 0.12, ladea: 0 }, ojos: { x: 0.8, y: -0.6 } }, mD = { cabeza: { giro: -0.3, asiente: 0.12, ladea: 0 }, ojos: { x: -0.8, y: -0.6 } };
    Object.assign(pr, mirarMix(mirarMix(mirarMix(c, mI, eio(sg(t, a + 0.2, a + 0.36))), mD, eio(sg(t, a + 0.55, a + 0.71))), c, eio(sg(t, a + 0.92, a + 1.06)))); return cara(pr, t < a + 0.92 ? { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.3, ang: 0.4 }, boca: { sonrisa: 0, ancho: 0.85 } } : { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.7, ang: 0.1 }, boca: { sonrisa: 0.35, ancho: 1 } }); }
  if (pa === "Q1b") { const pr = BASE(WQB.x, WQB.z, 0.55, t), n = V3(XL - 0.2, 1.03, 0.1), a = mira(pr, n, 0.6, 1.5), c = mira(pr, VC(CAM_HB), 0.8, 1.6); Object.assign(pr, mirarMix(a, c, lerp(0.35, 0.9, eio(sg(t, T.w13 + 0.35, T.w13 + 0.65))))); cara(pr, E_BIEN); pr.manoI = manoMundo(walter, pr, V3(XL - GAP - 0.03, 0.96, 0.2)); pr.codoI = [0.6, -0.9, 0]; pr.manoD = LADO_D; pr.palma = null; return SPK(pr, [T.w13, "w13"]); }
  if (pa === "Q4a") { const pr = BASE(WA.x, WA.z, 0, t); brazos(pr, MEDIDA()); Object.assign(pr, mirarMix(mira(pr, VC(CAM_A), 0.6, 1.6), mira(pr, CARA_DE(GA, 1.3), 0.6), 0.35 * eio(sg(t, T.saca + 0.3, T.saca + 0.6)))); return cara(pr, { ojos: { abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.55, ang: 0.35 }, boca: { sonrisa: 0.45, ancho: 1 } }); }
  return null;
}
const fin_ = (k) => T[k] + LEN[k];
// los tres se miran entre ellos, solo con los ojos (j: 0 Walter, 1 Susana, 2 Graciela)
function ojosP4(t, j) { const a = T.p4f, k = [[0, -0.9, 0.9], [0.9, 0.9, -0.9], [-0.9, 0.9, -0.9]], u1 = eio(sg(t, a + 0.42, a + 0.5)), u2 = eio(sg(t, a + 0.95, a + 1.03)); const K = [[0, -0.9, 0.9], [0.9, 0, 0.9], [-0.9, 0, -0.9]][j]; void k; return lerp(lerp(K[0], K[1], u1), K[2], u2); }
// ---- SUSANA ----
function poseSusana(t, pa) {
  if (pa === "P2" || pa === "P2u" || pa === "P2b" || pa === "Q3s") {
    const a = pa === "Q3s" ? T.q3s : T.p2, u = eio(sg(t, a - 0.1, a + 0.42)), pr = BASE(lerp(0.62, S2.x, u), lerp(-0.56, S2.z, u), 0, t); pr.paso = 0.7 * (1 - sg(t, a + 0.3, a + 0.42)); pr.giro = -0.35; const w = mira(pr, CARA_DE(W2, 1.55), 0.8), c = mira(pr, VC(CAM_2), 0.6); Object.assign(pr, mirarMix(w, c, 0.45)); brazos(pr, COSTADO);
    if (pa === "P2" || pa === "Q3s") { const v = bk(sg(t, a + 0.3, a + 0.55)) * (pa === "P2" ? 1 : 1); pr.manoI = lerpV(LADO_I, [0.47 + 0.02 * Math.sin(t * 15), 0.8, 0.16], v); pr.codoI = [1, -0.6, 0]; if (v > 0.35) pr.palma0 = 1; cara(pr, E_ALEGRE); }
    else if (pa === "P2u") { const v = eio(sg(t, fin_("w5"), fin_("w5") + 0.25)); pr.manoI = lerpV([0.47 + 0.02 * Math.sin(t * 15) * (1 - v), 0.8, 0.16], LADO_I, v); pr.codoI = [1, -0.6, 0]; if (v < 0.5) pr.palma0 = 1; cara(pr, v < 0.4 ? E_ALEGRE : { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.1 }, boca: { sonrisa: 0.15, ancho: 0.9 } }); }
    else cara(pr, E_SERIA);
    return SPK(pr, [T.s4, "s4"], [T.s4b, "s4"]);
  }
  if (pa === "P2s") { const pr = parado(S2, t, CAM_S, { x: -0.3, z: 0.4 }, 0.62, V3(-0.1, 1.2, 0.5), E_SERIA, 1.45); const c = mira(pr, VC(CAM_S), 0.7, 1.45); Object.assign(pr, mirarMix(pr, c, 0.45 + 0.4 * eio(sg(t, T.s7 + 0.3, T.s7 + 0.6)))); pr.cabeza.ladea = 0.16 * eio(sg(t, T.p2s, T.p2s + 0.35)); pr.manoD = [-0.08, 0.42, 0.3]; pr.codoD = [-1, -0.7, 0]; pr.manoI = [0.1, 0.14, 0.27]; pr.codoI = CODO_I; cara(pr, { ojos: { abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.25, ang: -0.1, asim: 0.5 }, boca: { sonrisa: 0.02, ancho: 0.9 } }); return SPK(pr, [T.s7, "s7"]); }
  if (pa === "P4f") { const pr = BASE(SF.x, SF.z, 0.18, t); pr.respira = 0; Object.assign(pr, mira(pr, VC(CAM_F), 0.5, 1.5)); pr.cabeza.asiente = 0; cara(pr, E_TENSO); pr.ojos.x = ojosP4(t, 1); pr.ojos.y = 0; Object.assign(pr, { manoI: [-0.02, 0.2, 0.36], codoI: [1, -0.5, 0.1], manoD: [-0.34, 0.66, 0.3], codoD: [-1, -0.6, 0], altura: 1 }); return pr; }
  return null;
}
// ---- GRACIELA ----
function poseGraciela(t, pa) {
  if (pa === "P4f") { const pr = BASE(GF.x, GF.z, -0.18, t); pr.respira = 0; Object.assign(pr, mira(pr, VC(CAM_F), 0.5, 1.5)); pr.cabeza.asiente = 0; cara(pr, E_TENSO); pr.ojos.x = ojosP4(t, 2); pr.ojos.y = 0; brazos(pr, { ...MEDIDA(42, 0.32), manoI: [0.235, 0.32, 0.45], manoD: [-0.235, 0.32, 0.45] }); return pr; }
  return null;
}
// dónde va la caja de la cinta: a la altura de las palmas de Walter, por fuera de la derecha
const cajaCinta = (pa) => { const x = (pa === "Q4a" ? WA : W2).x; return V3(x - (pa === "Q4a" ? 0.41 : 0.42) - 0.165, walter.cuerpo.localToWorld(V3(0, 0.468, 0)).y, 0.47); };
// ---- GUSTAVO ----
// el dedo sobre el número (Q2g): la tablet cuelga atrás y él, delante, estira el brazo entero; la yema cae en la esquina del recuadro
const K_TAB = 1.72, DEDO_D = V3(0.7, 0.7, -0.15).normalize(), DEDO_N = V3(0, 0, 1);
const ponTabPared = () => { TABLET.position.copy(TAB_PARED); TABLET.rotation.set(0, 0, 0); TABLET.scale.setScalar(K_TAB); TABLET.userData.pivote.rotation.x = 0; TABLET.updateMatrixWorld(true); };
const CODO_2G = [-0.35, -1, 0.1];
// la muñeca en línea: el dedo sigue la dirección del antebrazo (se resuelve iterando codo → yema)
const muneca2g = (pr, q) => { ponTabPared(); const y = TABLET.userData.pivote.localToWorld(V3(-0.121, TABLET.userData.tam[1] * 0.45, 0.0065)).addScaledVector(DEDO_N, 0.03), c = new THREE.Vector3(); DEDO_D.set(0.7, 0.7, -0.15).normalize(); let w;
  for (let i = 0; i < 14; i++) { w = y.clone().addScaledVector(DEDO_D, -0.236 - 0.06 * (1 - q)); gustavo.poner({ ...pr, codoI: CODO_2G, manoI: LADO_I }); const m = aCuerpo(gustavo, w); gustavo.poner({ ...pr, codoI: CODO_2G, manoI: m }); gustavo.raiz.updateMatrixWorld(true); gustavo.brazos[0].codo.getWorldPosition(c); DEDO_D.lerp(y.clone().sub(c).normalize(), 0.5).normalize(); }
  return w; };
const CEN_G = { x: CAM_G[0], z: CAM_G[2] };
function poseGustavo(t, pa) {
  if (pa === "P1g") { const pr = parado(GM, t, CAM_G, CEN_G, 0, VC(CAM_G), {}, 1.5); pr.inclina = 0.1; pr.manoI = [0.27, 0.2, 0.36]; pr.manoD = [-0.27, 0.2, 0.36]; pr.codoI = CODO_I; pr.codoD = CODO_D; cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.55, ang: 0.4 }, boca: { sonrisa: 0.0, ancho: 0.85 } }); return SPK(pr, [T.g2, "g2", 0.45]); }
  if (pa === "P1d" || pa === "P2" || pa === "P2u" || pa === "P2b") { // se acerca despacito, en puntas de pie, con la cinta adelante · y ahí se queda mientras entra Susana
    const P = pa === "P1d", cam = P ? CAM_D : CAM_23, W_ = P ? WD : W2, u = P ? eio(sg(t, T.p1d - 0.1, T.p1d + 0.78)) : 1, X = W_.x + (GD.x - WD.x), pr = BASE(lerp(X - 0.14, X, u), GD.z, 0.75, t); pr.y = 0.03; if (P) { pr.paso = 0.35; pr.pasoVel = 7; } pr.inclina = 0.1;
    const a = mira(pr, V3(W_.x - 0.4, 1.15, 0.36), 0.7, 1.5), c = mira(pr, VC(cam), 0.8, 1.5), s = mira(pr, CARA_DE(S2, 1.45), 0.7, 1.5), al = mira(pr, V3(W_.x - 0.1, 1.95, 0.2), 0.7, 1.5); Object.assign(pr, mirarMix(a, c, 0.4)); if (!P) { const v = eio(sg(t, T.s4 + 0.05, T.s4 + 0.3)), w = eio(sg(t, T.p2u + 0.02, T.p2u + 0.24)), z = eio(sg(t, T.p2b + 0.05, T.p2b + 0.3)); Object.assign(pr, mirarMix(mirarMix(mirarMix(mirarMix(a, c, 0.4), mirarMix(s, c, 0.4), v), mirarMix(al, c, 0.35), w), mirarMix(a, c, 0.4), z)); }
    const susto = t > T.p2u && t < T.p2b + 0.1; cara(pr, susto ? { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.95, ang: 0.4 }, boca: { sonrisa: -0.15, ancho: 0.72 } } : { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.6, ang: 0.3 }, boca: { sonrisa: 0, ancho: 0.75 } }); pr.manoI = [0.14, 0.42, 0.42]; pr.codoI = [1, -0.6, 0]; pr.manoD = [-0.26, 0.24, 0.28]; pr.codoD = CODO_D; pr.cintaI = 1; return pr; }
  if (pa === "P3d") { const pr = parado(G3D, t, CAM_3D, W3D, 0.5, CARA_DE(W3D, 1.5), {}, 1.5); const tb = mira(pr, V3(-0.05, 1.0, 0.2), 0.7, 1.5), de = mira(pr, V3(W3D.x - 0.1, 1.5, 0.3), 0.8, 1.5), c = mira(pr, VC(CAM_3D), 0.8, 1.55), v = eio(sg(t, T.p3d + 0.22, T.p3d + 0.36)), w = eio(sg(t, T.g10 + 0.7, T.g10 + 0.9)); Object.assign(pr, mirarMix(mirarMix(tb, de, v), c, 0.25 + 0.65 * w)); pr.manoI = [0.29, 0.02, 0.1]; pr.manoD = [-0.29, 0.02, 0.1]; cara(pr, { ojos: { abiertos: 0.88, feliz: 0 }, cejas: { alto: 0.1, ang: 0.1, asim: 0.3 }, boca: { sonrisa: -0.15, ancho: 0.9 } }); return SPK(pr, [T.g10, "g10", 0.55]); }
  if (pa === "P4" || pa === "P4g") { // ordena la madera, de costado a la puerta · se da vuelta y los ve
    const v = pa === "P4g" ? eio(sg(t, T.p4g + 0.02, T.p4g + 0.26)) : 0, pr = BASE(GM.x, GM.z, lerp(0.7, 0, v), t); const m = { cabeza: { giro: 0.1, asiente: 0.06, ladea: 0 }, ojos: { x: 0.3, y: -0.2 } }, c = mira(pr, VC(CAM_G), 0.7, 1.55); Object.assign(pr, mirarMix(m, c, v)); if (pa === "P4") Object.assign(pr, mirarMix(m, { cabeza: { giro: -0.35, asiente: 0.02, ladea: 0 }, ojos: { x: -0.2, y: 0 } }, 0.35)); cara(pr, v > 0.6 ? { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.45, ang: 0.45 }, boca: { sonrisa: -0.35, ancho: 0.82 } } : { ojos: { abiertos: 0.95, feliz: 0.05 }, cejas: { alto: 0.2, ang: 0 }, boca: { sonrisa: 0.15, ancho: 0.95 } });
    const w = pa === "P4" ? 0.05 * Math.sin((t - T.p4) * 3.2) : 0; pr.manoI = lerpV([0.2, 0.3 + w, 0.42], [0.27, 0.2, 0.34], v); pr.manoD = lerpV([-0.12, 0.3 + w, 0.42], [-0.27, 0.2, 0.34], v); pr.codoI = CODO_I; pr.codoD = CODO_D; pr.tablon = 1; return SPK(pr, [T.g11, "g11"]); }
  if (pa === "Q2g") { const pr = BASE(GQ2.x, GQ2.z, 0.12, t); const a = mira(pr, V3(TAB_PARED.x + 0.3, 1.4, 0.2), 0.75, 1.5), c = mira(pr, VC(CAM_T), 0.7, 1.55), u = eio(sg(t, T.g14 + 0.35, T.g14 + 0.65)); Object.assign(pr, mirarMix(a, c, lerp(0.2, 1, u))); cara(pr, { ojos: { abiertos: 0.92, feliz: 0.15 }, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: 0.35, ancho: 1 } }); const q = eio(sg(t, T.q2g, T.g14 + 0.1)); pr.codoI = CODO_2G; pr.manoI = manoMundo(gustavo, pr, muneca2g(pr, q)); pr.manoD = LADO_D; pr.indice = 0; return SPK(pr, [T.g14, "g14"]); }
  if (pa === "Q3o") { // le alcanza el estante, con las dos manos
    const pr = parado(GM, t, CAM_G, CEN_G, 0, VC(CAM_G), {}, 1.5), u = eo(sg(t, T.q3o - 0.1, T.q3o + 0.3)); cara(pr, E_BIEN); pr.manoI = [0.37, lerp(0.2, 0.46, u), 0.38]; pr.manoD = [-0.37, lerp(0.2, 0.46, u), 0.38]; pr.codoI = [0.9, -0.7, -0.1]; pr.codoD = [-0.9, -0.7, -0.1]; pr.ofrece = 1; return pr; }
  if (pa === "Q3g") { // abre la boca para hablar, se acuerda y la cierra: el dedo en los labios
    const pr = parado(GM, t, CAM_G, CEN_G, 0, VC(CAM_G), {}, 1.5), u = eio(sg(t, T.q3g + 0.2, T.q3g + 0.38)); pr.manoI = [0.27, 0.2, 0.34]; pr.codoI = CODO_I; pr.manoD = lerpV([-0.27, 0.2, 0.36], [-0.015, 0.6, 0.42], u); pr.codoD = [-1, -0.7, 0]; pr.indice = u > 0.25 ? 1 : null; cara(pr, u < 0.4 ? { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.4, ang: 0 }, boca: { sonrisa: 0.3, abierta: 0.55 * (1 - sg(t, T.q3g + 0.16, T.q3g + 0.24)), ancho: 0.95 } } : { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.35 }, boca: { sonrisa: 0, ancho: 0.7 } }); return pr; }
  if (pa === "Q4g" || pa === "Q4p") { // la cinta ya está en la mano, por reflejo · mira los brazos, mira la cinta, y pregunta en serio
    const pr = parado(GM, t, CAM_G, CEN_G, 0, VC(CAM_G), {}, 1.5); pr.manoD = [-0.17, 0.4, 0.42]; pr.codoD = [-1, -0.7, 0]; pr.manoI = [0.27, 0.2, 0.34]; pr.codoI = CODO_I; pr.cinta = 1; const c = mira(pr, VC(CAM_G), 0.7, 1.55);
    if (pa === "Q4g") cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.05, ancho: 0.92 } });
    else { const b = { cabeza: { giro: -0.16, asiente: 0.24, ladea: 0 }, ojos: { x: -0.35, y: -0.85 } }, u = eio(sg(t, T.q4p + 0.3, T.q4p + 0.42)), v = eio(sg(t, T.g18 - 0.16, T.g18 - 0.04)); Object.assign(pr, mirarMix(mirarMix(c, b, u), c, v)); cara(pr, { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.2, ang: 0.05, asim: v > 0.5 ? 0.5 : 0 }, boca: { sonrisa: -0.05, ancho: 0.9 } }); }
    return SPK(pr, [T.g16, "g16"], [T.g18, "g18"]); }
  if (pa === "Q4a" || pa === "P2i") { // la caja en su mano, pegada por fuera a la palma de Walter; la hoja sale de la caja
    const W_ = pa === "Q4a" ? WA : W2, cam = pa === "Q4a" ? CAM_A : CAM_84, t0 = pa === "Q4a" ? T.saca : T.p2i, pr = BASE(W_.x - (pa === "Q4a" ? 0.98 : 1.22), pa === "Q4a" ? 0.12 : 0.2, 0.72, t); pr.inclina = 0.1; const a = mira(pr, V3(W_.x - 0.3, 1.2, 0.42), 0.6, 1.4), c = mira(pr, VC(cam), 0.8, 1.45); Object.assign(pr, mirarMix(a, c, 0.4)); cara(pr, { ojos: { abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.1, ang: -0.1 }, boca: { sonrisa: 0, ancho: 0.88 } });
    const p = cajaCinta(pa); pr.manoI = manoMundo(gustavo, pr, p.clone().add(V3(-0.05, -0.13, -0.05))); pr.codoI = [0.5, -1, 0]; pr.manoD = LADO_D; pr.cintaI = 1; pr._saca = eio(sg(t, t0 + 0.02, t0 + 0.32)); return pr; }
  if (pa === "C") { const pr = parado({ x: XG + 0.175, z: -0.78 }, t, CAM_C, { x: CAM_C[0], z: CAM_C[2] }, 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.45); pr.manoD = LADO_D; pr.manoI = [0.27, 0.2, 0.34]; pr.codoI = CODO_I; return SPK(pr, [T.g19, "g19"]); }
  return null;
}
