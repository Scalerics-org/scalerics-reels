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
const LADO = { walter: 1, susana: -1 };
const MANOS_M = (pr) => { pr.manoI = [0.24, 0.41, 0.33]; pr.manoD = [-0.24, 0.41, 0.33]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr; };
// sentado en su lugar, el cuerpo corrido `teatro` hacia la cámara de la punta
function sentado(k, t, m, extra, teatro = 0.75, lim = 0.9) {
  const a = ASI[k], s = LADO[k], pr = BASE(a.x, a.z, a.g + s * teatro, t);
  pr.y = -0.08; pr.sentado = 1; pr.inclina = 0.04; Object.assign(pr, mira(pr, m, lim, 1.2)); cara(pr, extra); return MANOS_M(pr);
}
const mm = (pr, a, b, t, t0, t1, lim = 0.9, alto = 1.2) => ponMira(pr, mirarMix(mira(pr, a, lim, alto), mira(pr, b, lim, alto), eio(sg(t, t0, t1))));
// la mano en alto para llamar al mozo (la de adentro: entre las dos cabezas se ve), con un saludo corto
const llama = (pr, k, t, u = 1) => { const w = 0.03 * Math.sin(t * 9 + (k === "walter" ? 1 : 0)); if (k === "walter") { pr.manoD = lerpV([-0.24, 0.41, 0.33], [-0.42 + w, 0.88, 0.2], u); pr.codoD = [-1, -0.2, 0.1]; } else { pr.manoI = lerpV([0.24, 0.41, 0.33], [0.42 + w, 0.88, 0.2], u); pr.codoI = [1, -0.2, 0.1]; } return pr; };
const PALMAS = { susana: crearManoAbierta(susana.cfg.piel, true), walter: crearManoAbierta(walter.cfg.piel), fabian: crearManoAbierta(fabian.cfg.piel), lucho: crearManoAbierta(lucho.cfg.piel, true) }; for (const k in PALMAS) scene.add(PALMAS[k]);   // la palma abierta que llama al mozo
const CARTA_W = V3(0, 0.8, 1.3), RAUL_MW = V3(RAUL_M.x, 1.5, RAUL_M.z);
const ayudar = { ojos: { abiertos: 0.95, feliz: 0.05 }, cejas: { alto: 0.55, ang: 0.45 }, boca: { sonrisa: 0.2, ancho: 0.95 } };
function poseMesa(k, t, pa) {
  if (pa === "P1" || pa === "Q4") {
    const q = pa === "Q4", ti = q ? T.w1b : T.w1, baja = q ? 1 - eio(sg(t, T.f2b + 0.1, T.f2b + 0.4)) : 1;
    const pr = sentado(k, t, V3(0, 1.5, 0.4), ayudar, 0.95);
    if (k === "walter") { mm(pr, V3(-0.2, 1.4, 1.2), V3(0.0, 1.75, 3.2), t, ti - 0.1, ti + 0.12); if (t > ti + LEN.w1) mm(pr, V3(0.0, 1.75, 3.2), q ? V3(-0.3, 1.5, 0.3) : V3(0.2, 1.5, 0.2), t, ti + LEN.w1 + 0.02, ti + LEN.w1 + 0.28); SPK(pr, [ti, "w1", 0.75]); }
    else mm(pr, V3(0.3, 1.5, 1.6), V3(0.4, 1.5, 0.3), t, ti + LEN.w1, ti + LEN.w1 + 0.3);
    if (q && t > T.f2b) cara(pr, E_.bien);
    return llama(pr, k, t, baja);
  }
  if (pa === "P4" || pa === "P4p") {
    const pr = sentado(k, t, RAUL_MW, E_.amable, 0.8);
    if (pa === "P4") { if (k === "susana") mm(pr, V3(0.2, 1.3, 1.4), RAUL_MW, t, T.p4 + 0.1, T.p4 + 0.4); }
    else { ponMira(pr, mira(pr, k === "walter" ? V3(-0.4, 1.25, 1.2) : V3(0.5, 1.2, 1.3), 0.9, 1.2)); cara(pr, E_.neutra); if (k === "walter") ponMira(pr, mira(pr, RAUL_MW, 0.9, 1.2)); }
    return pr;
  }
  if (pa === "P4s") { // Susana, bajito y cómplice; Walter mira a Raúl y no dice nada
    const pr = sentado(k, t, RAUL_MW, E_.amable, k === "susana" ? 0.72 : 0.7);
    if (k === "susana") { const u = eio(sg(t, T.p4s, T.p4s + 0.25)); mm(pr, RAUL_MW, V3(0.25, 1.62, 1.5), t, T.p4s - 0.16, T.p4s + 0.06, 0.9, 1.2); pr.inclina = 0.04 + 0.06 * u; pr.cabeza.ladea = -0.06 * u; pr.manoI = [0.2, 0.41, 0.37]; pr.codoI = [1, -0.3, -0.2]; cara(pr, { ojos: { abiertos: 0.9, feliz: 0.25 }, cejas: { alto: 0.55, ang: 0.3 }, boca: { sonrisa: 0.3, ancho: 0.92 } }); SPK(pr, [T.s9, "s9", 0.6]); }
    return pr;
  }
  if (pa === "Q4w" && k === "walter") {
    const pr = sentado(k, t, V3(0, 1.5, 3), E_.feliz, 1.25), a = mirarMix(mira(pr, V3(-0.9, 1.5, 1.6), 0.9, 1.2), mira(pr, V3(0.5, 1.6, 3.4), 0.9, 1.2), 0);
    const iz = { cabeza: { giro: -0.5 - pr.giro, asiente: -0.06, ladea: 0.02 }, ojos: { x: -0.7, y: 0.2 } }, de = { cabeza: { giro: 0.5 - pr.giro, asiente: -0.06, ladea: -0.02 }, ojos: { x: 0.7, y: 0.2 } }, fr = mira(pr, VC(CAM_4W), 0.9, 1.25);
    const t0 = T.q4w; let m = mirarMix(iz, de, eio(sg(t, t0 + 0.16, t0 + 0.34))); m = mirarMix(m, fr, eio(sg(t, T.w16 - 0.12, T.w16 + 0.06))); ponMira(pr, m); if (t < T.w16 - 0.05) cara(pr, { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.8, ang: 0.2 }, boca: { sonrisa: 0.5, ancho: 1 } });
    SPK(pr, [T.w16, "w16", 0.75]); return pr;
  }
  return null;
}
// ================= FABIÁN Y LUCHO =================
// el paso con la bandeja: la izquierda (la de atrás, de paso) la lleva a la altura del hombro
const conBandeja = (pr) => { pr.manoI = [0.4, 0.36, 0.2]; pr.codoI = [0.8, -0.8, -0.1]; pr.manoD = [-0.27, 0.06, 0.1]; pr.codoD = [-0.9, -0.5, -0.4]; return pr; };
const camina = (pr, vel = 9.5) => { pr.paso = 0.8; pr.pasoVel = vel; return pr; };
function poseFabian(t, pa) {
  if (pa === "P1") { // cruza de izquierda a derecha, ya en cuadro en el segundo 0
    const pr = BASE(lerp(-0.34, 0.6, sg(t, 0, T.p1r)), ZP, 0.78, t); camina(pr); cara(pr, E_.amable); conBandeja(pr);
    mm(pr, V3(1.4, 1.4, 0.8), V3(0.6, 1.45, 2.4), t, T.f2 - 0.2, T.f2, 0.9, 1.42); if (t > T.f2 - 0.15) cara(pr, E_.feliz); SPK(pr, [T.f2, "f2", 0.8]); if (LIMPIO) { pr.giro = 0.5; pr.x = 0.02; ponMira(pr, mira(pr, V3(-0.1, 1.9, 3.4), 0.9, 1.42)); cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.4 }, boca: { sonrisa: -0.05, abierta: 0.25, ancho: 0.7 } }); } return pr;   /* la portada: de frente, apurado */
  }
  if (pa === "P1f") {
    const pr = BASE(lerp(0.38, 0.8, sg(t, T.p1f, T.p2)), ZP, 0.75, t); camina(pr, 6); conBandeja(pr); cara(pr, E_.bien); mm(pr, V3(1.6, 1.5, 0.9), V3(-0.1, 1.55, 2.2), t, T.p1f, T.p1f + 0.18, 0.9, 1.42); SPK(pr, [T.f4, "f4", 0.7]); return pr;
  }
  if (pa === "Q2d" || pa === "Q3f") { // detrás del mostrador, repasando una copa
    const q = pa === "Q3f", cam = q ? CAM_3F : CAM_2D, pr = parado(FAB_C, t, cam, { x: q ? 0 : -0.4, z: 0.8 }, q ? 0.9 : 0.5, V3(0, 1, -1.8), E_.neutra, 1.42), f = Math.sin(t * 7) * (q ? 0 : 1);
    pr.manoI = [0.19, 0.36, 0.36]; pr.manoD = [-0.03 + 0.02 * f, 0.5 + 0.02 * Math.cos(t * 7) * (q ? 0 : 1), 0.4]; pr.codoI = CODO_I; pr.codoD = CODO_D;
    const cel = V3(ATR.x, 1.1, ATR.z), rau = V3(RAUL_G.x, 1.5, RAUL_G.z + 0.2), copa = V3(0.26, 1.05, -1.9);
    if (!q) { mm(pr, copa, rau, t, T.f13 - 0.3, T.f13 - 0.05, 1.1, 1.42); pr.cabeza.asiente = Math.min(pr.cabeza.asiente, 0.14); pr.manoD[1] -= 0.09; pr.manoI[1] -= 0.03; if (t > T.f13 - 0.2) cara(pr, E_.bien); SPK(pr, [T.f13, "f13", 0.65]); }
    else { mm(pr, cel, rau, t, T.q3f + 0.02, T.q3f + 0.2, 0.5, 1.42); cara(pr, t < T.f14 - 0.08 ? E_.neutra : E_.amable); SPK(pr, [T.f14, "f14", 0.65]); }
    return pr;
  }
  if (pa === "Q4" || pa === "Q4w") return (pa === "Q4" && t < T.f2b - 0.62) ? null : llegaMozo(FAB_4, -1.9, T.f2b, "f2", t, pa, 1);
  if (pa === "Q5" || pa === "Q5s") { // el mismo paso y la misma bandeja de P1; contesta sin mirar
    const q = pa === "Q5s", k = sg(t, T.q5 - 0.1, T.alza + 0.25), pr = BASE(lerp(0.6, 0.38, k), lerp(-1.75, -0.6, k), lerp(0.1, 0.3, k), t); conBandeja(pr); cara(pr, E_.amable);
    if (!q) { camina(pr, 5.6); pr.paso = 0.8 * (1 - sg(t, T.alza + 0.05, T.alza + 0.3)); mm(pr, V3(1.5, 1.4, 0.9), V3(0.9, 1.4, 1.6), t, T.f18 - 0.15, T.f18 + 0.05, 0.9, 1.42); SPK(pr, [T.f18, "f18", 0.65]); }
    else { const u = eio(sg(t, T.gira, T.gira + 0.26)), sig = eio(sg(t, T.gira + 0.18, T.gira + 0.36)); pr.giro = lerp(0.3, 0.1, u); ponMira(pr, mirarMix({ cabeza: { giro: 0.2, asiente: 0, ladea: 0 }, ojos: { x: 0.2, y: 0 } }, { cabeza: { giro: -0.7, asiente: 0.12, ladea: 0.02 }, ojos: { x: -0.5, y: -0.2 } }, u)); if (sig > 0) cara(pr, { ojos: { feliz: 0.35 * sig }, cejas: { alto: 0.5, ang: 0.1 }, boca: { sonrisa: 0.35 + 0.5 * sig, ancho: 1.05 } }); }
    return pr;
  }
  return null;
}
// los dos mozos llegan, uno de cada lado, y contestan
function llegaMozo(P, desde, tv, voz_, t, pa, lado) {
  const u = pa === "Q4w" ? 1 : eo(sg(t, tv - 0.62, tv + 0.06)), pr = BASE(lerp(desde, P.x, u), P.z, lado * lerp(1.1, 0.35, u), t); cara(pr, E_.feliz); pr.paso = pa === "Q4w" ? 0 : 0.9 * (1 - sg(t, tv - 0.08, tv + 0.12)); pr.pasoVel = 16;
  ponMira(pr, mira(pr, V3(ASI.walter.x, 1.25, ASI.walter.z), 0.9, 1.42)); pr.manoI = [0.2, 0.34, 0.3]; pr.manoD = [-0.2, 0.34, 0.3]; pr.codoI = CODO_I; pr.codoD = CODO_D; pr.inclina = 0.06;
  const h = eio(sg(t, tv - 0.1, tv + 0.08)); if (pa === "Q4" && h > 0) { if (lado > 0) pr.manoD = lerpV(pr.manoD, [-0.5, 0.76, 0.24], h * (1 - eio(sg(t, tv + 0.35, tv + 0.6)))); else pr.manoI = lerpV(pr.manoI, [0.5, 0.76, 0.24], h * (1 - eio(sg(t, tv + 0.35, tv + 0.6)))); }
  SPK(pr, [tv, voz_, 0.8]); return pr;
}
const poseLucho = (t, pa) => (pa === "Q4" || pa === "Q4w" ? (pa === "Q4" && t < T.l15 - 0.62 ? null : llegaMozo(LUC_4, 2.35, T.l15, "l15", t, pa, -1)) : null);
// ================= RAÚL =================
// (r1) el puño, por encima de la parrilla y a la vista, agarra la pinza; la punta sostiene la tira
const PIN_H = (t, k = 1) => V3(-1.13 + 0.012 * Math.sin(t * 3.4) * k, 1.24 + 0.03 * Math.sin(t * 3.4) * k, -2.2);
const PINZA_M = (pr, t, k = 1) => { pr.manoD = manoMundo(raul, pr, PIN_H(t, k)); pr.codoD = [-1, -0.3, -0.1]; pr.manoI = [0.24, 0.24, 0.28]; pr.codoI = [1, -0.3, -0.3]; return pr; };
const PINZA_V = (pr, t, k = 1) => { const g = Math.sin(t * 3.4) * k; pr.manoD = [-0.2 + 0.03 * g, 0.31 + 0.015 * Math.sin(t * 6.8) * k, 0.4]; pr.codoD = [-0.9, -0.3, -0.2]; pr.manoI = [0.24, 0.24, 0.28]; pr.codoI = [1, -0.3, -0.3]; return pr; };
function poseRaul(t, pa) {
  if (["P1", "P1r", "P3b", "Q2d", "Q3r", "Q3f", "Q4"].includes(pa)) { // detrás de las brasas
    const cam = pa === "P1" || pa === "Q4" ? CAM_0 : pa === "P1r" ? CAM_1R : pa === "Q2d" ? CAM_2D : CAM_G, pr = parado(RAUL_G, t, cam, { x: RAUL_G.x, z: 0 }, 0.35, V3(-0.9, 0.95, -1.95), E_.neutra, 1.42);
    const carne = V3(-0.86, 0.9, -1.92), salonW = V3(0.6, 1.5, 0.4), cel = V3(ATR.x, 1.08, ATR.z); PINZA_M(pr, t);
    if (pa === "P1") mm(pr, carne, salonW, t, T.p1r - 0.4, T.p1r - 0.12, 0.9, 1.42);
    if (pa === "P1r") { mm(pr, V3(0.9, 1.5, 0.2), V3(-0.4, 1.6, 0.2), t, T.p1r + 0.02, T.p1r + 0.26, 0.9, 1.42); cara(pr, E_.duda); PINZA_M(pr, t, 0); SPK(pr, [T.r3, "r3", 0.65]); }
    if (pa === "P3b" || pa === "Q3r") { // la cabeza y los ojos en las brasas: no levanta la vista
      ponMira(pr, mira(pr, carne, 0.9, 1.42)); pr.cabeza.asiente = 0.3; pr.ojos.y = -0.55; pr.ojos.x = 0; cara(pr, { ojos: { abiertos: 0.82, feliz: 0.05 }, cejas: { alto: 0.12, ang: -0.05 }, boca: { sonrisa: 0.08, ancho: 0.95 } }); SPK(pr, [T.r8, "r8", 0.6], [T.r8b, "r8", 0.6]);
      const n = pa === "P3b" ? T.r8 : T.r8b; pr.cabeza.asiente += 0.06 * Math.sin(Math.PI * 2 * sg(t, n, n + 0.6));
    }
    if (pa === "Q2d") { mm(pr, cel, V3(0.24, 1.5, -2.3), t, T.f13 + 0.1, T.f13 + 0.35, 1.1, 1.42); cara(pr, t < T.f13 + 0.3 ? E_.pena : E_.neutra); PINZA_M(pr, t, 0); SPK(pr, [T.r12, "r12", 0.65]); }
    if (pa === "Q3f") PINZA_M(pr, t);
    if (pa === "Q4") { mm(pr, carne, V3(0.4, 1.4, 0.8), t, T.f2b, T.f2b + 0.3, 0.9, 1.42); cara(pr, E_.bien); }
    return pr;
  }
  if (pa === "P2r") { // delante de la heladera, el celular de frente en altavoz
    const pr = parado(RAUL_H, t, CAM_2R, { x: CAM_2R[0], z: CAM_2R[2] }, 0.2, V3(1.3, 1.15, -0.6), E_.duda, 1.42); pr.manoI = [0.35, 0.36, 0.38]; pr.codoI = [1, -0.6, -0.1]; pr.manoD = [-0.27, 0.04, 0.08]; pr.codoD = [-1, -0.3, -0.35]; mm(pr, V3(1.75, 1.05, -0.6), V3(0.9, 1.35, -0.6), t, T.g5t + 0.75, T.g5t + 1.0, 0.9, 1.42); return pr;
  }
  if (pa === "P3r") { // leyó su nombre: quieto, a cámara
    const pr = parado(RAUL_S, t, CAM_3R, { x: CAM_3R[0], z: CAM_3R[2] }, 0, V3(1.62, 1.22, -2.4), E_.helado, 1.42); mm(pr, V3(1.5, 1.2, -1.2), VC(CAM_3R), t, T.p3r + 0.12, T.p3r + 0.3, 0.9, 1.42); cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.65, ang: 0.45 }, boca: { sonrisa: 0, abierta: 0.16 * eio(sg(t, T.p3r + 0.24, T.p3r + 0.34)), ancho: 0.42 } }); pr.manoI = [0.15, 0.3, 0.38]; pr.codoI = [1, -0.6, -0.1]; pr.manoD = [-0.27, 0.04, 0.08]; pr.codoD = [-1, -0.3, -0.35]; return pr;
  }
  if (["P4", "P4s", "P4r", "P4p"].includes(pa)) { // de mozo: la bandeja en la izquierda, la libreta en la derecha
    const cam = pa === "P4s" ? CAM_4S : CAM_4, pr = parado(RAUL_M, t, cam, { x: 0, z: 2 }, 0.8, V3(-0.12, 1.2, 1.0), { ojos: { abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.2, ang: 0.4 }, boca: { sonrisa: 0, ancho: 0.4 } }, 1.42);
    pr.manoI = [0.42, 0.36, 0.16]; pr.codoI = [0.8, -0.8, -0.1]; pr.manoD = [-0.09, 0.27, 0.38]; pr.codoD = [-0.9, -0.8, 0.1];
    const lib = V3(-0.12, 1.2, 1.0), sus = V3(ASI.susana.x, 1.25, ASI.susana.z);
    if (pa === "P4") mm(pr, lib, sus, t, T.p4 + 0.2, T.p4 + 0.45, 0.9, 1.42); if (pa === "P4s") ponMira(pr, mira(pr, sus, 0.9, 1.42));
    if (pa === "P4r") { mm(pr, sus, V3(-0.05, 1.1, 1.3), t, T.p4r + 0.22, T.p4r + 0.46, 0.9, 1.42); cara(pr, { ojos: { abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.18, ang: 0.5 }, boca: { sonrisa: 0, ancho: 0.4 } }); SPK(pr, [T.r10, "r10", 0.5]); }
    if (pa === "P4p") { mm(pr, lib, V3(0, 2.1, 4.2), t, T.camR - 0.1, T.camR + 0.08, 0.9, 1.42); if (t > T.camR) cara(pr, { ojos: { abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.3, ang: 0.5, asim: 0.35 }, boca: { sonrisa: -0.22, ancho: 0.86 } }); }
    return pr;
  }
  if (pa === "Q5" || pa === "Q5r" || pa === "Q5s") { // sin pinza: el celular en la mano; se lo muestra
    const q = pa !== "Q5", u = q ? 1 : eio(sg(t, T.alza, T.alza + 0.26)), pr = parado(RAUL_5, t, CAM_5, { x: 0.6, z: 0.6 }, 0.55, V3(0.4, 1.45, -0.4), E_.amable, 1.42);
    mm(pr, V3(0.0, 1.05, -0.5), V3(0.5, 1.45, -0.4), t, T.r17 - 0.12, T.r17 + 0.1, 0.9, 1.42); pr.manoI = lerpV([0.17, 0.36, 0.34], q ? [0.3, 0.5, 0.42] : [0.34, 0.52, 0.4], u); pr.codoI = [1, -0.6, -0.1]; pr.manoD = [-0.28, 0.02, 0.08]; pr.codoD = [-1, -0.2, -0.35];
    if (u > 0) cara(pr, u > 0.5 ? E_.orgullo : E_.bien); SPK(pr, [T.r17, "r17", 0.65], [T.r19, "r19", 0.65]); return pr;
  }
  if (pa === "C") {
    const pr = parado(RAUL_C, t, CAM_C, { x: CAM_C[0], z: CAM_C[2] }, 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.05 } }, 1.42);
    pr.manoD = [-0.13, 0.16, 0.3]; pr.codoD = [-0.3, -1, -0.2]; pr.manoI = [0.13, 0.16, 0.3]; pr.codoI = [0.3, -1, -0.2]; SPK(pr, [T.r20, "r20", 0.6]); return pr;
  }
  return null;
}
