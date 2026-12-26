// ================= POSES =================
const manoMundo = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const CODO_I = [0.9, -0.6, -0.1], CODO_D = [-0.9, -0.6, -0.1];
const VC = (c) => V3(c[0], c[1], c[2]);
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
function parado(pos, t, cam, a, k, m, extra = {}, alto = 1.35, lim = 0.9) {
  const pr = BASE(pos.x, pos.z, 0, t); pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, m, alto, lim)); return cara(pr, extra);
}
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const mira = (pr, w, lim = 0.9, alto = 1.35) => mirar(pr.x, pr.z, pr.giro, w, alto, lim);
const ponMira = (pr, m) => { pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, x: m.ojos.x, y: m.ojos.y }; return pr; };
const E_ = {
  neutra: { cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.1, ancho: 0.95 } },
  bien: { ojos: { feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.6, ancho: 1.04 } },
  amable: { ojos: { feliz: 0.2 }, cejas: { alto: 0.35, ang: 0.15 }, boca: { sonrisa: 0.35, ancho: 1.0 } },
  pena: { ojos: { abiertos: 0.88, feliz: 0 }, cejas: { alto: 0.45, ang: 0.75 }, boca: { sonrisa: -0.15, ancho: 0.88 } },
  duda: { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.55, ang: 0.4 }, boca: { sonrisa: -0.05, ancho: 0.88 } },
  ilusion: { ojos: { abiertos: 1, feliz: 0.15 }, cejas: { alto: 0.75, ang: 0.45 }, boca: { sonrisa: 0.45, ancho: 0.95 } },
  cansado: { ojos: { abiertos: 0.72, feliz: 0 }, cejas: { alto: 0.25, ang: 0.6 }, boca: { sonrisa: -0.25, ancho: 0.9 } },
  orgullo: { ojos: { abiertos: 0.9, feliz: 0.35 }, cejas: { alto: 0.55, ang: -0.05 }, boca: { sonrisa: 0.75, ancho: 1.08 } },
  helado: { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.35 }, boca: { sonrisa: 0.12, ancho: 0.8 } },
  feliz: { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.85, ang: 0.1 }, boca: { sonrisa: 0.85, ancho: 1.08 } },
};
const LADO = { walter: -1, graciela: 0, leandro: 1, susana: 0, perez: 1 }, SITIO = { susana: "graciela", perez: "leandro" };
const MANOS_M = (pr) => { pr.manoI = [0.24, 0.33, 0.33]; pr.manoD = [-0.24, 0.33, 0.33]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr; };
// sentado en su lugar, el cuerpo corrido `teatro` hacia la cámara de la punta
function sentado(k, t, m, extra, teatro = 0.75, lim = 0.9) {
  const a = ASI[SITIO[k] ?? k], s = LADO[k], pr = BASE(a.x, a.z, a.g + s * teatro, t);
  pr.y = -0.08; pr.sentado = 1; pr.inclina = 0.04; Object.assign(pr, mira(pr, m, lim, 1.2)); cara(pr, extra); return MANOS_M(pr);
}
const enCel = (pr) => { pr.manoI = [0.07, 0.36, 0.33]; pr.manoD = [-0.07, 0.36, 0.33]; pr.codoI = [0.7, -0.8, -0.2]; pr.codoD = [-0.7, -0.8, -0.2]; return pr; };
const FAB_W = V3(FAB_1.x, 1.5, FAB_1.z), CARTA_W = V3(0.05, 0.75, 1.4), RAUL_W = V3(-0.1, 1.55, 3.6), cabW = (k) => { const a = ASI[k]; return V3(a.x * 0.85, 1.2, a.z + 0.1); };
const mm = (pr, a, b, t, t0, t1, lim = 0.9, alto = 1.2) => ponMira(pr, mirarMix(mira(pr, a, lim, alto), mira(pr, b, lim, alto), eio(sg(t, t0, t1))));
function poseMesa(k, t, pa) {
  if (pa === "P1" || pa === "Q1") {
    const q = pa === "Q1", ti = q ? T.w1b : T.w1;
    if (k === "walter") {
      const pr = sentado(k, t, CARTA_W, E_.bien, 0.85); mm(pr, V3(-0.1, 1.2, 2.0), V3(-0.05, 1.45, 2.3), t, ti - 0.16, ti + 0.14);   // pide mirando casi a cámara
      if (q) { pr.manoD = [-0.1, 0.36, 0.36]; pr.manoI = [0.1, 0.36, 0.36]; } else pr.manoI = lerpV([0.24, 0.33, 0.33], [0.1, 0.44, 0.4], eio(sg(t, -0.2, 0.2)));
      SPK(pr, [ti, "w1", 0.75]); return pr;
    }
    const pr = sentado(k, t, k === "graciela" ? V3(-0.5, 1.1, 1.5) : V3(0.3, 1.0, 2.9), E_.amable, k === "leandro" ? 1.15 : 0.8); return pr;
  }
  if (pa === "P1g") {
    const pr = sentado(k, t, CARTA_W, E_.amable, 0.8);
    if (k === "graciela") { mm(pr, V3(-0.05, 1.0, 1.9), V3(0.25, 1.4, 2.6), t, T.p1g - 0.1, T.g3 + 0.1); SPK(pr, [T.g3, "g3", 0.75]); if (t > T.f4) mm(pr, V3(0.25, 1.4, 2.6), V3(0.9, 1.5, 1.6), t, T.f4, T.f4 + 0.25), cara(pr, E_.duda); }
    else if (k === "walter") { mm(pr, V3(-0.1, 1.12, 1.95), V3(-0.1, 1.35, 2.2), t, T.f4 + 0.1, T.f4 + 0.4); cara(pr, E_.duda); }
    else { mm(pr, V3(0.3, 1.05, 2.9), V3(0.25, 1.0, 2.6), t, T.f4 + 0.1, T.f4 + 0.4); cara(pr, E_.neutra); }
    return pr;
  }
  if (pa === "P3") { // Leandro
    const pr = sentado(k, t, V3(0.2, 1.5, 1.6), E_.ilusion, 0.8); mm(pr, V3(0.0, 1.35, 2.0), V3(0.1, 1.55, 1.7), t, T.l5 - 0.1, T.l5 + 0.15); SPK(pr, [T.l5, "l5", 0.75]);
    if (t > T.f6 + 0.25) cara(pr, E_.pena); return pr;
  }
  if (pa === "P4w" || pa === "P4v" || pa === "Q5" || pa === "Q5w") {
    const pr = sentado("walter", t, V3(0.35, 1.62, 1.9), E_.amable, 0.42, 0.9), cam = V3(0.35, 1.62, 1.9);
    if (pa === "P4w") { const u = eio(sg(t, T.cierraC, T.cierraC + 0.24)); mm(pr, V3(0.05, 1.0, 1.95), cam, t, T.cierraC + 0.14, T.w7 + 0.05); pr.manoI = lerpV([0.3, 0.4, 0.42], [0.2, 0.3, 0.4], u); }
    if (pa === "P4v") { cara(pr, { ojos: { abiertos: 0.9, feliz: 0.05 }, cejas: { alto: 0.4, ang: 0.45 }, boca: { sonrisa: 0.1, ancho: 0.92 } }); pr.inclina = 0.09; }
    if (pa === "Q5") cara(pr, E_.bien);
    if (pa === "Q5w") { const no = sg(t, T.w21 - 0.02, T.w21 + 0.42); cara(pr, E_.bien); pr.cabeza.giro += 0.13 * Math.sin(no * Math.PI * 3) * (1 - no); if (t > T.w21 + CORTE.w21 - 0.1) { pr.manoD = lerpV([-0.24, 0.33, 0.33], [-0.18, 0.48, 0.44], eio(sg(t, T.w21 + CORTE.w21 - 0.1, T.w21 + CORTE.w21 + 0.15))); } }
    SPK(pr, [T.w7, "w7", 0.7], [T.w7b, "w7", 0.7], [T.w9, "w9", 0.55], [T.w21, "w21", 0.65]); return pr;
  }
  if (pa === "P4m") { // se miran y Leandro pregunta
    const pr = sentado(k, t, V3(0, 1.2, 1.5), E_.duda, 0.8), u0 = T.p4m + 0.08, u1 = T.p4m + 0.3;
    if (k === "walter") mm(pr, V3(0.2, 1.2, 2.3), V3(0.5, 1.25, 2.6), t, u0, u1);
    if (k === "graciela") mm(pr, V3(-0.8, 1.2, 1.4), V3(0.8, 1.2, 1.3), t, u0 + 0.05, u1 + 0.08);
    if (k === "leandro") { mm(pr, V3(-0.1, 1.2, 2.0), V3(0.05, 1.5, 3.2), t, T.l11 - 0.18, T.l11 + 0.06); if (t > T.l11 - 0.15) cara(pr, E_.ilusion); SPK(pr, [T.l11, "l11", 0.75]); }
    return pr;
  }
  if (pa === "P5g") { // los tres a Raúl (al lado de la cámara); a coro
    const pr = sentado(k, t, RAUL_W, { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.4, ang: 0.7 }, boca: { sonrisa: 0.02, ancho: 0.92 } }, 0.85);
    SPK(pr, [T.coro, "coro", 0.72]); if (t > T.coro) { pr.cabeza.asiente += 0.05 * Math.sin(Math.PI * sg(t, T.coro, T.coro + 0.8)); } if (k === "graciela") pr.cabeza.ladea = 0.07; return pr;
  }
  return null;
}
// la portada: Walter y Graciela lo miran a él, que mira el reloj
function posePortada(k, t) {
  const pr = sentado(k, t, V3(0.1, 1.3, 2.0), E_.duda, k === "walter" ? 1.0 : 0); if (k === "graciela") pr.giro = 0.15;
  pr.cabeza = { giro: k === "walter" ? 0.12 : 0.45, asiente: -0.08, ladea: 0.03 }; pr.ojos = { ...pr.ojos, x: 0.85, y: 0.35 }; return pr;
}
function poseFabian(t, pa) {
  const LIB = (pr) => { pr.manoI = [0.2, 0.36, 0.34]; pr.codoI = CODO_I; pr.manoD = [-0.17, 0.4, 0.33]; pr.codoD = CODO_D; return pr; };
  if (["P1", "P1g", "P6", "Q1", "P4m", "P5g"].includes(pa)) {
    const cam = pa === "P4m" || pa === "P5g" ? CAM_M : CAM_0, pr = parado(FAB_1, t, cam, { x: -0.3, z: 1.6 }, 0.6, V3(-0.5, 1.3, 1.6), E_.amable, 1.42);
    if (pa === "P1") { LIB(pr); }
    if (pa === "P1g") { LIB(pr); mm(pr, V3(-0.4, 1.3, 1.6), V3(-0.05, 1.2, 1.5), t, T.g3, T.g3 + 0.2, 0.9, 1.42); if (t > T.g3 + 0.3) cara(pr, E_.pena); SPK(pr, [T.f4, "f4", 0.65]); }
    if (pa === "P4m") { LIB(pr); cara(pr, E_.pena); ponMira(pr, mira(pr, V3(0.35, 1.25, 1.6), 0.9, 1.42)); }
    if (pa === "P5g") { LIB(pr); ponMira(pr, mira(pr, V3(0, 1.55, 3.6), 0.9, 1.42)); cara(pr, E_.helado); const u = eio(sg(t, T.cierraO, T.cierraO + 0.12)); if (u > 0) { cara(pr, { ojos: { abiertos: 1 - u, feliz: 0 }, cejas: { alto: 0.3, ang: 0.7 }, boca: { sonrisa: -0.35, ancho: 0.85 } }); pr.cabeza.asiente += 0.1 * u; } }
    if (pa === "P6") { cara(pr, E_.cansado); const m = mirarMix(mira(pr, CARTA_W, 0.9, 1.42), mira(pr, VC(CAM_0), 0.9, 1.42), eio(sg(t, T.camF - 0.1, T.camF + 0.08))); ponMira(pr, m); if (t > T.camF - 0.05) cara(pr, { ojos: { abiertos: 0.75, feliz: 0 }, cejas: { alto: 0.2, ang: 0.45, asim: 0.4 }, boca: { sonrisa: -0.3, ancho: 0.86 } }); LIB(pr); }
    if (pa === "Q1") { enCel(pr); ponMira(pr, mira(pr, V3(-0.6, 1.25, 1.5), 0.9, 1.42)); }
    return pr;
  }
  if (pa === "P3") { const pr = parado(FAB_1, t, CAM_L, { x: 0.4, z: 1.8 }, 0.5, V3(0.65, 1.2, 1.5), E_.amable, 1.42); LIB(pr); if (t > T.f6 - 0.1) cara(pr, E_.pena); SPK(pr, [T.f6, "f6", 0.65]); return pr; }
  if (["P1f", "P4g", "P4x", "Q1f", "Q5f"].includes(pa)) {
    const pr = parado(FAB_1, t, CAM_F, { x: CAM_F[0], z: CAM_F[2] }, 0, VC(CAM_F), E_.amable, 1.42), mesa = V3(-0.35, 1.45, 1.75), cel = V3(0.1, 1.1, 0.9); LIB(pr);
    if (pa === "P1f") { ponMira(pr, mira(pr, mesa)); SPK(pr, [T.f2, "f2", 0.65]); }
    if (pa === "P4g") { mm(pr, V3(0.9, 1.7, 0.8), mesa, t, T.p4g + 0.04, T.p4g + 0.26, 0.9, 1.42); cara(pr, t < T.f10 + CORTE.f10 - 0.1 ? E_.duda : E_.pena); SPK(pr, [T.f10, "f10", 0.65]); }
    if (pa === "P4x") { cara(pr, E_.cansado); mm(pr, mesa, V3(-0.2, 1.15, 1.6), t, T.f12 - 0.3, T.f12 - 0.05, 0.9, 1.42); SPK(pr, [T.f12, "f12", 0.5]); }
    if (pa === "Q1f") {
      enCel(pr); const a = eio(sg(t, T.baja, T.baja + 0.16)), b = eio(sg(t, T.f16 - 0.16, T.f16 + 0.04)), c = eio(sg(t, T.vac, T.vac + 0.14)), d = eio(sg(t, T.f17 - 0.12, T.f17 + 0.05));
      ponMira(pr, mirarMix(mira(pr, mesa, 0.9, 1.42), mira(pr, cel, 0.9, 1.42), a * (1 - b) + c * (1 - d))); cara(pr, t < T.baja ? E_.pena : t < T.f16 - 0.1 ? E_.duda : E_.feliz); if (t > T.f17 - 0.1) pr.y = 0.03 * Math.sin(Math.PI * sg(t, T.f17, T.f17 + 0.3)); SPK(pr, [T.f16, "f16", 0.75], [T.f17, "f17", 0.8]);
    }
    if (pa === "Q5f") { enCel(pr); mm(pr, cel, mesa, t, T.f20 + 0.3, T.f20 + CORTE.f20, 0.9, 1.42); cara(pr, E_.amable); SPK(pr, [T.f20, "f20", 0.65]); }
    return pr;
  }
  if (pa === "P4f" || pa === "Q5r") { // la pausa: gira los ojos y la cabeza al reloj, y contesta
    const q = pa === "Q5r", t0 = q ? T.mira2 : T.mira, tf = q ? T.f22 : T.f8, pr = parado(FAB_1, t, CAM_R, { x: CAM_R[0], z: CAM_R[2] }, 0, VC(CAM_W), E_.neutra, 1.42);
    const a = mira(pr, V3(-0.3, 1.5, 1.9), 0.9, 1.42), b = { cabeza: { giro: LIMPIO ? 0.3 : 0.62, asiente: -0.1, ladea: 0.02 }, ojos: { x: 0.95, y: 0.3 } };
    const oj = eio(sg(t, t0, t0 + 0.1)), cb = eio(sg(t, t0 + 0.08, t0 + 0.34)), v = eio(sg(t, tf - 0.2, tf + 0.02)) * (q ? 1 : 0.75); // en P4 no termina de volver
    pr.cabeza = { giro: lerp(a.cabeza.giro, b.cabeza.giro, cb * (1 - v)), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, cb * (1 - v)), ladea: 0.02 }; pr.ojos = { ...pr.ojos, x: lerp(a.ojos.x, b.ojos.x, oj * (1 - v)), y: lerp(a.ojos.y, b.ojos.y, oj * (1 - v)) };
    if (q) { enCel(pr); cara(pr, t < t0 + 0.35 ? E_.neutra : { ojos: { abiertos: 0.95, feliz: 0.35 }, cejas: { alto: 0.5, ang: 0.35 }, boca: { sonrisa: 0.7, ancho: 1.05 } }); SPK(pr, [T.f22, "f22", 0.65]); }
    else { LIB(pr); cara(pr, t < tf - 0.1 ? { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.35, ang: 0.35 }, boca: { sonrisa: -0.05, ancho: 0.9 } } : E_.cansado); SPK(pr, [T.f8, "f8", 0.6]); if (t > T.f8 + LEN.f8) pr.y = -0.02 * eio(sg(t, T.f8 + LEN.f8, T.f8 + LEN.f8 + 0.3)); }
    return pr;
  }
  return null;
}
function poseRaul(t, pa) {
  if (pa === "P5" || pa === "Q3" || pa === "P5r" || pa === "Q3r") {
    const q = pa[0] === "Q", cerca = pa === "P5r" || pa === "Q3r", t0 = q ? T.q3 : T.p5, th = q ? T.r13b : T.r13, k = cerca ? 1 : eo(sg(t, t0 - 0.22, t0 + 0.42));
    const pr = parado({ x: lerp(1.5, RAUL_5.x, k), z: RAUL_5.z }, t, CAM_5, { x: CAM_5[0], z: CAM_5[2] }, 0, V3(0.1, 1.42, 0.6), E_.orgullo, 1.42);
    if (!cerca) { pr.giro -= 0.55 * (1 - k); pr.paso = 1 - sg(t, t0 + 0.2, t0 + 0.4); pr.pasoVel = 12; pr.inclina = -0.05 * k; }
    pr.manoD = [-0.35, 0.36, 0.3]; pr.codoD = [-1, -0.6, 0]; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35];
    const g = Math.sin(Math.PI * sg(t, th + 0.7, th + 1.7)); if (!cerca) pr.manoI = lerpV(pr.manoI, [0.4, 0.4, 0.34], cl(g * 1.4)), pr.codoI = [1, -0.4, -0.2];
    if (pa === "P5r") { cara(pr, E_.helado); ponMira(pr, mira(pr, V3(0.1, 1.5, 0.9))); const u = eio(sg(t, T.p5r + 0.16, T.p5r + 0.3)); if (u > 0.5) pr.boca = { sonrisa: -0.1, abierta: 0, ancho: 0.8 }; }
    if (pa === "Q3r") { // baja la vista al celular, la sube, y sigue con el mismo orgullo
      const abajo = mira(pr, V3(0.22, 1.12, 2.3)), arriba = mira(pr, V3(0.1, 1.45, 0.8)), v = eio(sg(t, T.sube2, T.sube2 + 0.22)); ponMira(pr, mirarMix(abajo, arriba, v)); cara(pr, t < T.sube2 + 0.12 ? { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.35, ang: 0.3 }, boca: { sonrisa: -0.1, ancho: 0.85 } } : E_.orgullo); pr.manoI = lerpV([0.16, 0.42, 0.36], [0.22, 0.1, 0.24], v); pr.codoI = [1, -0.5, -0.1]; if (t > T.sube2 + 0.1) pr.inclina = -0.05; SPK(pr, [T.r19, "r19", 0.65]);
    }
    if (cerca) { pr.manoD = [-0.36, 0.1, 0.26]; }
    SPK(pr, [T.r13, "r13", 0.65], [T.r13b, "r13", 0.65]); return pr;
  }
  if (pa === "P6") {
    const pr = parado(RAUL_6, t, CAM_0, { x: 0, z: 1.8 }, 0.7, CARTA_W, E_.helado, 1.42); cara(pr, { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.5, ang: 0.65 }, boca: { sonrisa: -0.3, ancho: 0.86 } });
    pr.manoD = [-0.33, 0.12, 0.2]; pr.codoD = [-1, -0.4, 0]; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; return pr;
  }
  if (pa === "C") {
    const pr = parado(RAUL_C, t, CAM_C, { x: CAM_C[0], z: CAM_C[2] }, 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.05 } }, 1.42);
    pr.manoD = [-0.33, 0.58, 0.3]; pr.codoD = [-1, -0.7, 0]; pr.manoI = [0.27, 0.06, 0.08]; pr.codoI = [1, -0.1, -0.35]; SPK(pr, [T.r23, "r23", 0.6]); return pr;
  }
  return null;
}
function poseMesa7(k, t, pa) {
  if (pa !== "Q3s") return null;
  const cam = VC(CAM_S), raulV = V3(0.15, 1.6, 2.6);
  if (k === "susana") { const pr = sentado("susana", t, raulV, E_.amable, 0); pr.giro = 0.12; const cel = V3(0.0, 0.98, 1.6), u = eio(sg(t, T.gira, T.gira + 0.24)); ponMira(pr, mirarMix(mira(pr, cel, 0.9, 1.2), mira(pr, raulV, 0.9, 1.2), u)); pr.manoD = lerpV([-0.05, 0.38, 0.36], [-0.2, 0.46, 0.46], u); pr.codoD = [-1, -0.6, 0]; pr.manoI = [0.24, 0.33, 0.33]; pr.codoI = CODO_I; SPK(pr, [T.s18, "s18", 0.7]); return pr; }
  const pr = sentado("perez", t, V3(0.1, 1.1, 1.1), E_.amable, 1.0); mm(pr, V3(-0.1, 1.1, 1.7), V3(0.25, 1.5, 3.2), t, T.s18 + 0.2, T.s18 + 0.5); return pr;
}
