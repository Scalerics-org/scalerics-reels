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
  pr.y = -0.08; pr.ladea = s * 0.17; pr.sentado = 1; pr.inclina = 0.04; Object.assign(pr, mira(pr, m, lim, 1.2)); cara(pr, extra); return MANOS_M(pr);
}
const mm = (pr, a, b, t, t0, t1, lim = 0.9, alto = 1.2) => ponMira(pr, mirarMix(mira(pr, a, lim, alto), mira(pr, b, lim, alto), eio(sg(t, t0, t1))));
const cabW = (k) => V3(ASI[k].x, 1.25, ASI[k].z);
const mano = (pr, i, w, u = 1, codo) => { const l = aCuerpoDe(pr, w), n = i ? "manoD" : "manoI"; pr[n] = u >= 1 ? l : lerpV(pr[n], l, u); if (codo) pr[i ? "codoD" : "codoI"] = codo; return pr; };
let perAct = null; const aCuerpoDe = (pr, w) => manoMundo(perAct, pr, w);
const fin_ = (k) => T[k] + LEN[k], CODO_ = (i) => (i ? CODO_D : CODO_I);
const mastica = (pr, t, u = 1) => { pr.boca = { ...pr.boca, abierta: u * (0.1 + 0.1 * Math.sin(t * 15)), sonrisa: 0.05, ancho: 0.8 + 0.08 * Math.sin(t * 15) * u }; return pr; };
const QUIETO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.45, ang: 0.3 }, boca: { sonrisa: -0.02, ancho: 0.85 } };
const TEME = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.6, ang: 0.7 }, boca: { sonrisa: -0.15, ancho: 0.8 } };
const PIENSA = { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.35, ang: 0.3, asim: 0.6 }, boca: { sonrisa: -0.08, ancho: 0.78 } };
const SERIO = { ojos: { abiertos: 0.95, feliz: 0.05 }, cejas: { alto: 0.3, ang: 0.12 }, boca: { sonrisa: 0.12, ancho: 0.95 } };
const COSTADO = (pr) => { pr.manoI = [0.28, 0.0, 0.08]; pr.manoD = [-0.28, 0.0, 0.08]; return pr; };
// ================= LA VEREDA =================
// parado en la vereda, de tres cuartos: `mira` = lado hacia el que está Fabián (+1 derecha de pantalla), la cara siempre a la vista (giro total con tope)
function vere(k, p, t, mira_, e, { cu = 0.6, ca = -0.08, sube = -0.12, ox = 0.55, oy = 0.35 } = {}) {
  const pr = BASE(p.x, p.z, mira_ * cu, t); COSTADO(pr); pr.cabeza = { giro: mira_ * ca, asiente: sube, ladea: 0.02 }; cara(pr, e); pr.ojos.x = mira_ * ox; pr.ojos.y = oy; return pr;
}
const haciaF = { walter: 1, susana: -1, graciela: -1, hector: -1, leandro: -1 };
const entraPop = (pr, t, t0) => { const u = sg(t, t0, t0 + 0.16); pr.aplasta = 0.1 * Math.sin(Math.PI * u) * (1 - u) * 2; return pr; };
function poseVereda(k, t, pa) {
  const per = PJ[k], p = PX(k), m = haciaF[k]; perAct = per;
  const esta = { walter: pa !== "Q2", susana: pa !== "Q2", graciela: ["P2", "P3", "P5"].includes(pa), hector: ["P2", "P3", "P5"].includes(pa), leandro: pa === "P3" || pa === "P5" }[k]; if (!esta) return null;
  const pr = vere(k, p, t, m, SERIO);
  if (k === "walter") {
    if (pa === "P1" || pa === "Q1") { const t0 = pa === "P1" ? T.w1 : T.w1b; cara(pr, E_.bien); SPK(pr, [t0, "w1", 0.7]); if (pa === "P1" && t < 0.12) pr.boca.abierta = Math.max(pr.boca.abierta, 0.35); if (pa === "Q1" && t > T.f14 + 0.3) { pr.cabeza.giro = lerp(pr.cabeza.giro, 0.1, eio(sg(t, T.f14 + 0.3, T.f14 + 0.55))); pr.ojos.y = -0.1; } }
    if (pa === "P2") cara(pr, SERIO);
    if (pa === "P3") { cara(pr, t > T.w4 - 0.1 ? { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.75, ang: 0.15, asim: 0.4 }, boca: { sonrisa: 0.15, ancho: 0.9 } } : SERIO); SPK(pr, [T.w4, "w4", 0.7]); }
    if (pa === "P5") { pr.x += 0.06; pr.giro = 0.3; pr.cabeza = { giro: -0.12, asiente: -0.02, ladea: 0.1 }; pr.ojos.x = 0.15; pr.ojos.y = 0.1; cara(pr, { ojos: { abiertos: 1, feliz: 0.15, x: 0.2, y: 0.1 }, cejas: { alto: 0.45, ang: 0.1 }, boca: { sonrisa: 0.3, ancho: 1, abierta: 0.14 + 0.14 * Math.sin(t * 13) } }); pr.manoD = [-0.4, 0.64, 0.05]; pr.codoD = [-0.35, -1, 0.1]; }
    return pr;
  }
  if (k === "susana") {
    if (pa === "P2") { const u = eio(sg(t, T.p2 + 0.15, T.p2 + 0.4)) * (1 - eio(sg(t, T.f2b + 0.3, T.f2b + 0.55))); pr.manoI = lerpV(pr.manoI, [0.1, 0.36, 0.36], u); pr.codoI = CODO_I; pr.cabeza.asiente = lerp(-0.12, 0.22, u); pr.cabeza.giro = lerp(pr.cabeza.giro, 0.35, u); pr.ojos.y = lerp(0.35, -0.5, u); pr.ojos.x = lerp(pr.ojos.x, 0.1, u); }
    if (pa === "P5") { pr.giro = 0.5; pr.cabeza.giro = 0.0; pr.ojos.x = 0.5; pr.ojos.y = 0.05; pr.cabeza.asiente = -0.04; cara(pr, { ...E_.duda, ojos: { abiertos: 1, feliz: 0, x: 0.55, y: 0.05 } }); }
    if (pa === "Q1") { cara(pr, E_.bien); const u = eio(sg(t, T.f14 + 0.16, T.f14 + 0.42)); pr.cabeza.giro = lerp(pr.cabeza.giro, 1.0, u); pr.ojos.x = lerp(-0.55, 0.5, u); pr.ojos.y = lerp(0.35, -0.2, u); pr.cabeza.asiente = lerp(-0.12, 0.04, u); } return pr;
  }
  if (pa === "P5") { // se van caminando por la derecha, uno atrás del otro: nadie se cruza con nadie
    const v = 0.72, d = t - T.p5; pr.paso = 0.85; pr.pasoVel = 10.5; pr.t = t;
    if (k === "leandro") { pr.x += v * 1.1 * d; pr.giro = 1.25; pr.cabeza = { giro: -0.45, asiente: 0.02, ladea: 0 }; cara(pr, E_.pena); pr.ojos.x = -0.2; const s = 0.16 * Math.sin(t * 10.5); pr.manoI = [0.27, 0.02, 0.06 + s]; pr.manoD = [-0.27, 0.02, 0.06 - s]; return pr; }
    pr.x += v * d; pr.giro = 1.1;
    if (k === "hector") { pr.cabeza = { giro: -0.3, asiente: 0.0, ladea: 0 }; cara(pr, E_.amable); pr.ojos.x = 0; pr.manoD = [-0.2, 0.22, 0.2]; pr.codoD = [-1, -0.3, 0]; return pr; }
    pr.cabeza = { giro: -0.75, asiente: 0.0, ladea: 0.05 }; cara(pr, E_.bien); pr.ojos.x = -0.35; pr.ojos.y = 0; const w = Math.sin(t * 13); pr.manoD = [-0.46, 0.8 - 0.03 * Math.abs(w), -0.22 + 0.08 * w]; pr.codoD = [-1, -0.3, -0.6]; pr.manoI = [0.22, 0.2, 0.22]; return pr;   // Graciela saluda con la mano libre
  }
  if (pa === "P2") { entraPop(pr, t, T.p2); if (k === "graciela") { cara(pr, E_.bien); SPK(pr, [T.g3, "g3", 0.7]); } else cara(pr, E_.amable); }
  if (pa === "P3") { if (k === "leandro") { entraPop(pr, t, T.p3); cara(pr, E_.bien); pr.manoI = [0.33, 0.5, 0.26]; pr.codoI = [0.8, -0.9, 0]; pr.boca.abierta = t < T.w4 ? 0.16 + 0.12 * Math.sin(t * 15) : 0; } else cara(pr, k === "hector" ? E_.duda : SERIO); }
  return pr;
}
// ---- delante de la vidriera (P6, P7, Q4) ----
const alzar = (m, u) => lerpV(lerpV(m, [-0.66, 0.5, 0.12], Math.min(1, u * 2)), [-0.36, 0.98, 0.08], Math.max(0, u * 2 - 1));   // (r1) el brazo sube por afuera: no pasa por la cara
const DER = V3(XC - 0.2, 1.6, 0.9);
function pose7(k, t, pa) {
  const per = PJ[k], p = S7[k], w = k === "walter"; perAct = per; const q4 = pa === "Q4";
  const pr = vere(k, p, t, 1, w ? E_.bien : E_.amable, { cu: 0.55, ca: 0.05, sube: -0.03, ox: 0.5, oy: 0.1 });
  if (pa === "P6") {
    if (w) { cara(pr, E_.bien); const u = eo(sg(t, T.w9 - 0.06, T.w9 + 0.12)); pr.manoD = alzar(pr.manoD, u); pr.codoD = [-1, 0.1, 0.1]; pr.ojos.x = 0.5; if (t > T.w9 - 0.1) cara(pr, { ...E_.feliz, ojos: { ...E_.feliz.ojos, x: 0.5 } }); SPK(pr, [T.w9, "w9", 0.9]); }
    else if (t > T.sa8) cara(pr, { ...HAMBRE, ojos: { ...HAMBRE.ojos, x: 0.5 } });
    return pr;
  }
  if (q4) {
    if (w) { const u = eo(sg(t, T.w9b - 0.16, T.w9b + 0.04)); pr.manoD = alzar(pr.manoD, u); pr.codoD = [-1, 0.1, 0.1]; cara(pr, { ...E_.feliz, ojos: { ...E_.feliz.ojos, x: 0.5 } }); SPK(pr, [T.w9b, "w9", 0.9]); }
    else cara(pr, { ...E_.feliz, ojos: { ...E_.feliz.ojos, x: 0.5 } }); return pr;
  }
  // P7: la caja abierta la tiene Susana; Walter, la porción en la derecha. Comen porque tenían hambre: nadie se ríe
  const mir = eio(sg(t, T.abre + 0.1, T.abre + 0.32)); pr.ojos.x = lerp(0.1, 0.5, mir); pr.ojos.y = lerp(-0.5, 0.12, mir); pr.cabeza.asiente = lerp(0.16, -0.02, mir); cara(pr, { ...QUIETO, ojos: { ...QUIETO.ojos, x: pr.ojos.x, y: pr.ojos.y } });
  const come = pa === "P7" || (pa === "P7w" && (!w || t < T.w12 - 0.16)); if (come) mastica(pr, t + (w ? 0 : 0.17), w ? 1 : 0.9);
  if (!w) { pr.manoI = [0.2, 0.19, 0.32]; pr.manoD = [-0.2, 0.19, 0.32]; pr.codoI = CODO_I; pr.codoD = CODO_D; pr.giro = pa === "P7w" ? 0.22 : 0.36; return pr; }
  pr.manoD = [-0.16, 0.36, 0.36]; pr.codoD = [-1, -0.5, 0]; pr.manoI = [0.27, 0.02, 0.1];
  if (pa === "P7") { const b = Math.max(Math.sin(Math.PI * sg(t, T.masca - 0.1, T.masca + 0.34)), 0); pr.manoD = lerpV(pr.manoD, [-0.1, 0.56, 0.42], b); if (b > 0.5) pr.boca.abierta = 0.3; }
  if (pa === "P7w") { pr.giro = 0.5; pr.cabeza.giro = 0.05; if (t > T.w12 - 0.16) cara(pr, { ...E_.pena, ojos: { ...E_.pena.ojos, x: 0.45, y: 0.1 } }); SPK(pr, [T.w12, "w12", 0.6]); }
  return pr;
}
function poseSabri(t) { const u = eo(sg(t, T.p6 - 0.5, T.p6 + 0.42)), p = S7.sabri, pr = BASE(lerp(p.x + 1.9, p.x, u), p.z, lerp(-1.15, -0.5, eio(sg(t, T.p6 + 0.1, T.p6 + 0.45))), t); pr.paso = 0.9 * (1 - sg(t, T.p6 + 0.25, T.p6 + 0.45)); pr.pasoVel = 11; pr.cabeza = { giro: 0.12, asiente: -0.02, ladea: 0.02 }; cara(pr, E_.bien); pr.ojos.x = -0.5; pr.manoI = [0.2, 0.24, 0.34]; pr.manoD = [-0.2, 0.24, 0.34]; pr.codoI = CODO_I; pr.codoD = CODO_D; SPK(pr, [T.sa8, "sa8", 0.7]); return pr; }
// ---- el banco: sentados de verdad (rodilla a 90°, los pies en el piso) ----
function poseBanco(k, t) {
  const w = k === "walter", per = PJ[k], pr = BASE(BANCO.x + (w ? -0.42 : 0.38), BANCO.z + 0.02, w ? 0.12 : -0.14, t), alto = per.cfg.alto ?? 1; perAct = per; pr.y = 0.31 - per.CADERA * alto; pr.sentado = 1; pr.inclina = -0.06; cara(pr, E_.bien); pr.respira = 1;
  const a = T.q3b + 0.06, s = T.w19 - 0.1;
  if (w) { pr.manoD = [-0.1, 0.3, 0.38]; pr.codoD = CODO_D; pr.manoI = [0.24, 0.1, 0.3]; pr.codoI = CODO_I; const b = eio(sg(t, a, a + 0.2)); pr.cabeza = { giro: lerp(0.3, -0.2, b), asiente: lerp(0, 0.24, b), ladea: 0 }; pr.ojos.y = lerp(0, -0.5, b); pr.ojos.x = lerp(0.3, -0.1, b);
    if (t > s) { // se para de un salto
      const u = eo(sg(t, s, s + 0.26)), sal = Math.sin(Math.PI * sg(t, s + 0.06, s + 0.44)); pr.sentado = 1 - u; pr.y = lerp(0.31 - per.CADERA * alto, 0, u) + 0.1 * sal; pr.z = lerp(BANCO.z + 0.02, BANCO.z + 0.52, u); pr.inclina = lerp(0.12, 0.0, u); pr.cabeza = { giro: lerp(-0.2, 0, u), asiente: lerp(0.24, -0.06, u), ladea: 0 }; cara(pr, E_.feliz); pr.ojos.x = 0; pr.ojos.y = 0; pr.manoD = lerpV(lerpV(pr.manoD, [-0.44, 0.34, 0.24], eo(sg(t, s, s + 0.12))), [-0.44, 0.74, 0.14], eio(sg(t, s + 0.08, s + 0.3))); pr.codoD = [-1, -0.4, 0]; pr.manoI = lerpV(pr.manoI, [0.3, 0.1, 0.16], u); }
    SPK(pr, [T.w19, "w19", 0.9]); return pr; }
  pr.manoI = [0.14, 0.1, 0.3]; pr.manoD = [-0.14, 0.1, 0.3]; pr.codoI = CODO_I; pr.codoD = CODO_D; const b = eio(sg(t, a + 0.06, a + 0.26)); pr.cabeza = { giro: -0.35 * b, asiente: 0.06 * b, ladea: 0 }; pr.ojos.x = -0.4 * b; pr.ojos.y = -0.2 * b; if (t > s + 0.1) { cara(pr, { ...E_.feliz, ojos: { ...E_.feliz.ojos, x: -0.45, y: 0.3 } }); pr.cabeza.asiente = -0.12; } return pr;
}
const HAMBRE = { ojos: { abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.55, ang: 0.15 }, boca: { sonrisa: 0.5, ancho: 1.0 } };
// (r1) Q2: entran caminando desde atrás del marco (lado: -1 izquierda, +1 derecha), por detrás de la hoja abierta, 0,4 s
const entraQ2 = (t, a, l) => { const k = sg(t, a, a + 0.4), ux = eo(sg(k, 0, 0.75)), uz = eio(sg(k, 0.3, 1)); return [l * lerp(1.45, l < 0 ? 0.42 : 0.3, ux), lerp(-1.3, l < 0 ? 0.26 : 0.2, uz), lerp(-l * 1.2, l < 0 ? 0 : -0.15, uz), k]; };
// ================= FABIÁN =================
const MARCO = (pr, t) => { pr.manoD = manoMundo(fabian, pr, V3(XC - VA + 0.07, 1.2, 0.13)); pr.codoD = [-0.5, -1, -0.2]; return pr; };   // la mano en el marco
function poseFabian(t, pa) {
  perAct = fabian; const p = PX("fabian");
  const enPuerta = (e) => { const pr = BASE(p.x, p.z, 0.08, t); pr.y = UMB; pr.inclina = 0.1; COSTADO(pr); cara(pr, e); pr.cabeza = { giro: 0, asiente: 0.08, ladea: 0.02 }; return MARCO(pr, t); };
  // mira a alguien de la vereda: (giro de cabeza, ojos)
  const a = (pr, gi, ox, u = 1) => { pr.cabeza.giro = lerp(pr.cabeza.giro, gi, u); pr.ojos.x = lerp(pr.ojos.x, ox, u); pr.ojos.y = -0.35; return pr; };
  if (pa === "P1") { const pr = enPuerta(E_.amable); a(pr, -0.28, -0.45); SPK(pr, [T.f2, "f2", 0.7]); return pr; }
  if (pa === "P2") { const pr = enPuerta(E_.amable); a(pr, -0.28, -0.4); a(pr, 0.34, 0.5, eio(sg(t, T.g3 + 0.1, T.g3 + 0.36))); SPK(pr, [T.f2b, "f2", 0.7]); return pr; }
  if (pa === "P3") { const pr = enPuerta(E_.amable); a(pr, 0.34, 0.5); a(pr, -0.28, -0.45, eio(sg(t, T.w4 + 0.1, T.w4 + 0.34))); if (t > T.w4 + 0.7) cara(pr, { ...PIENSA, ojos: { ...PIENSA.ojos, x: pr.ojos.x, y: pr.ojos.y } }); return pr; }
  if (pa === "P3f") { const pr = enPuerta(PIENSA); pr.cabeza = { giro: -0.12, asiente: 0.0, ladea: 0.05 }; const u = eio(sg(t, T.f5 - 0.14, T.f5 + 0.04)); pr.ojos.x = lerp(0.35, -0.3, u); pr.ojos.y = lerp(0.75, -0.1, u); if (u > 0.5) cara(pr, { ...SERIO, ojos: { ...SERIO.ojos, x: pr.ojos.x, y: pr.ojos.y } }); SPK(pr, [T.f5, "f5", 0.65]); return pr; }
  if (pa === "P5") { const pr = enPuerta(E_.pena); a(pr, 0.3, 0.5); return pr; }
  if (pa === "P4") { const pr = parado(FAB_C, t, CAM_2D, { x: -0.5, z: 0.6 }, 0.7, V3(RAUL_G.x, 1.45, RAUL_G.z + 0.3), E_.duda, 1.42); { const tot = pr.giro + pr.cabeza.giro, c = Math.max(tot, -0.62); pr.cabeza.giro += c - tot; pr.ojos.x = -0.6; }   /* (r1) de tres cuartos: se le ve la boca */ pr.manoI = [0.15, 0.27, 0.17]; pr.manoD = [-0.15, 0.27, 0.17]; pr.codoI = [1, -0.4, -0.3]; pr.codoD = [-1, -0.4, -0.3]; SPK(pr, [T.f6, "f6", 0.65]); return pr; }
  if (["P7", "P7f", "P7g", "Q4"].includes(pa)) { // sale de golpe, orgulloso
    const q4 = pa === "Q4", ab = q4 ? T.abre4 : T.abre, kv = q4 ? T.f10b : T.f10, u = eio(sg(t, ab + 0.08, ab + 0.44)), s = S7.fabian   /* (r1) espera atrás: sale cuando las hojas ya pasaron */, pr = BASE(lerp(XC + 0.02, s.x, u), lerp(-1.45, s.z, u), lerp(0, -0.42, u), t); pr.y = UMB * (1 - sg(pr.z, 0.36, 0.5)); pr.paso = 0.9 * Math.sin(Math.PI * sg(t, ab + 0.08, ab + 0.44)); pr.pasoVel = 15; COSTADO(pr); cara(pr, E_.orgullo); pr.cabeza = { giro: -0.1, asiente: -0.02, ladea: 0 }; pr.ojos.x = -0.45;
    const b = eo(sg(t, ab + 0.3, ab + 0.52)); pr.manoI = lerpV(pr.manoI, [0.42, 0.62, 0.16], b); pr.codoI = [1, -0.5, 0]; pr.manoD = lerpV(pr.manoD, [-0.38, 0.5, 0.26], b); pr.codoD = [-1, -0.5, 0]; SPK(pr, [kv, "f10", 0.9]);
    if (q4) return pr;
    if (pa === "P7" && t > T.masca) { const v = eio(sg(t, T.masca + 0.12, T.masca + 0.5)); pr.manoI = lerpV(pr.manoI, [0.28, 0.0, 0.08], v); pr.manoD = lerpV(pr.manoD, [-0.28, 0.0, 0.08], v); pr.ojos.y = lerp(0, -0.55, v); pr.cabeza.asiente = lerp(-0.02, 0.1, v); cara(pr, v < 0.4 ? { ...E_.helado, ojos: { ...E_.helado.ojos, x: -0.45, y: pr.ojos.y } } : { ...TEME, ojos: { ...TEME.ojos, x: -0.45, y: pr.ojos.y } }); }
    if (pa === "P7f") { pr.manoI = [0.25, -0.09, 0.0]; pr.manoD = [-0.25, -0.09, 0.0]; pr.codoI = [0.3, -0.2, -1]; pr.codoD = [-0.3, -0.2, -1]; const v = eio(sg(t, T.f11 - 0.06, T.f11 + 0.1)); pr.giro = -0.3; pr.cabeza = { giro: -0.05, asiente: lerp(0.16, 0.02, v), ladea: 0.03 }; cara(pr, { ...TEME, ojos: { ...TEME.ojos, x: -0.4, y: lerp(-0.75, 0.05, v) } }); SPK(pr, [T.f11, "f11", 0.6]); }
    if (pa === "P7g") { COSTADO(pr); const v = eio(sg(t, T.camara - 0.08, T.camara + 0.1)); cara(pr, { ...E_.cansado, ojos: { abiertos: 0.92, feliz: 0, x: lerp(-0.45, -0.05, v), y: lerp(-0.1, 0, v) } }); pr.cabeza = { giro: lerp(-0.1, 0.42 - 0.3, v), asiente: 0.02, ladea: 0.03 }; pr.giro = lerp(-0.42, -0.2, v); } return pr;
  }
  if (pa === "Q1" || pa === "Q1b") {
    const pr = enPuerta(E_.amable); a(pr, -0.28, -0.45);
    if (pa === "Q1") { const c = T.amaga; if (t > c && t < T.f14 - 0.06) { pr.boca = { ...pr.boca, abierta: 0.42 * Math.sin(Math.PI * sg(t, c + 0.02, c + 0.2)), sonrisa: 0.05 }; pr.cejas = { alto: 0.7, ang: 0.2 }; } const u = eio(sg(t, T.f14 - 0.16, T.f14 + 0.06)); if (t > T.f14 - 0.1) cara(pr, { ...E_.bien, ojos: { ...E_.bien.ojos, x: pr.ojos.x, y: pr.ojos.y } }); pr.manoI = lerpV([0.28, 0.0, 0.08], [0.66, 0.26, 0.2], u); pr.codoI = [0.3, -1, -0.2]; if (u > 0) { pr.cabeza.giro = lerp(pr.cabeza.giro, 0.3, u); pr.ojos.x = lerp(-0.45, 0.5, u * (1 - eio(sg(t, T.f14 + 0.4, T.f14 + 0.6)))); } SPK(pr, [T.f14, "f14", 0.65]); }
    else { cara(pr, { ...E_.bien, ojos: { ...E_.bien.ojos, x: -0.45, y: -0.35 } }); SPK(pr, [T.f16, "f16", 0.65]); } return pr;
  }
  if (pa === "Q2") { const [x, z, g, k] = entraQ2(t, T.f18 - 0.42, 1); if (k <= 0) return null; const pr = BASE(XC + x, z, g, t); pr.y = UMB; pr.paso = 0.8 * Math.sin(Math.PI * k); pr.pasoVel = 14; COSTADO(pr); cara(pr, E_.bien); pr.cabeza = { giro: -0.2, asiente: 0.04, ladea: 0.02 }; pr.ojos.x = -0.5; if (t > fin_("f18") - 0.2) { pr.cabeza.giro = -0.05; pr.ojos.x = 0; } pr.manoI = [0.12, 0.3, 0.27]; pr.manoD = [-0.15, 0.2, 0.27]; pr.codoI = CODO_I; pr.codoD = CODO_D; SPK(pr, [T.f18, "f18", 0.65]); return pr; }
  return null;
}
// ================= RAÚL =================
const PIN_H = (t) => V3(-1.33 + 0.012 * Math.sin(t * 3.4), 1.24 + 0.03 * Math.sin(t * 3.4), -2.2);
function poseRaul(t, pa) {
  perAct = raul;
  if (pa === "P4" || pa === "P4r") {
    const cam = pa === "P4" ? CAM_2D : CAM_R, pr = parado(RAUL_G, t, cam, { x: RAUL_G.x, z: 0 }, 0.4, V3(-0.9, 0.95, -1.95), E_.neutra, 1.42); pr.manoD = manoMundo(raul, pr, PIN_H(t)); pr.codoD = [-1, -0.3, -0.1]; pr.manoI = [0.24, 0.24, 0.28]; pr.codoI = [1, -0.3, -0.3];
    if (pa === "P4") { const carne = V3(-1.0, 0.9, -1.85), F_ = V3(FAB_C.x, 1.45, FAB_C.z + 0.35), SALA = V3(0.9, 1.35, 1.0); mm(pr, carne, F_, t, T.f6 + 0.15, T.f6 + 0.4, 0.9, 1.42); if (t > T.f6 + 0.9) mm(pr, F_, SALA, t, T.f6 + 0.95, T.f6 + 1.25, 0.9, 1.42); cara(pr, t > T.f6 + 0.3 ? E_.duda : E_.neutra); if (pr.cabeza.asiente > 0.2) { pr.ojos.y = -0.8; pr.cabeza.asiente = 0.2; } }
    else { const S_ = V3(0.5, 1.4, 1.0); ponMira(pr, mira(pr, S_, 0.9, 1.42)); cara(pr, PIENSA); const u = eio(sg(t, T.r7 - 0.02, T.r7 + 0.2)); void u; if (t > T.r7 + 0.5) mm(pr, S_, V3(FAB_C.x, 1.45, FAB_C.z + 0.5), t, T.r7 + 0.5, T.r7 + 0.75, 0.9, 1.42); SPK(pr, [T.r7, "r7", 0.65]); }
    return pr;
  }
  if (pa === "Q2") { // la vereda vacía un instante; se asoma, mira a un lado y al otro: no hay nadie
    const [x, z, gi, k] = entraQ2(t, T.q2 + 0.06, -1); if (k <= 0) return null; const pr = BASE(XC + x, z, gi, t); pr.y = UMB; pr.paso = 0.8 * Math.sin(Math.PI * k); pr.pasoVel = 14; COSTADO(pr); pr.inclina = 0.08; const g = lerp(0, -0.62, eio(sg(t, T.q2 + 0.34, T.q2 + 0.5))) + 1.2 * eio(sg(t, T.r17 + 0.02, T.r17 + 0.3)), v = eio(sg(t, T.r17 + 0.45, T.r17 + 0.65)); pr.cabeza = { giro: lerp(g, 0.05, v), asiente: 0.04, ladea: 0 }; cara(pr, TEME); pr.ojos.x = lerp(cl(g, -0.5, 0.5), 0, v); pr.ojos.y = -0.1; if (t > T.f18 - 0.1) { const q = eio(sg(t, T.f18 - 0.1, T.f18 + 0.12)); pr.cabeza.giro = lerp(0.05, 0.42, q); pr.ojos.x = lerp(0, 0.5, q); cara(pr, { ...E_.duda, ojos: { ...E_.duda.ojos, x: pr.ojos.x } }); }
    pr.manoD = [-0.24, 0.24, 0.3]; pr.codoD = CODO_D; SPK(pr, [T.r17, "r17", 0.65]); return pr;
  }
  if (pa === "Q5" || pa === "Q5r") {
    const pr = BASE(RAUL_5.x, RAUL_5.z, 0.1, t), W = cabW("walter"); COSTADO(pr); cara(pr, { ojos: { abiertos: 0.84, feliz: 0.15 }, cejas: { alto: 0.2, ang: 0.35 }, boca: { sonrisa: 0.12, ancho: 0.95 } });
    ponMira(pr, mira(pr, W, 0.55, 1.42)); pr.cabeza.asiente = Math.min(pr.cabeza.asiente, 0.12);
    if (pa === "Q5r") { const S_ = V3(-1.6, 1.15, -0.9); const a = T.q5r - 0.04, b = T.r22 - 0.36; mm(pr, W, S_, t, a, a + 0.37, 0.72, 1.42); if (t > b) mm(pr, S_, W, t, b, b + 0.34, 0.6, 1.42); pr.cabeza.asiente = cl(pr.cabeza.asiente, -0.05, 0.1); cara(pr, { ojos: { abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.35, ang: 0.1, asim: 0.6 }, boca: { sonrisa: -0.05, ancho: 0.88 } }); SPK(pr, [T.r22, "r22", 0.6]); } else SPK(pr, [T.r20, "r20", 0.65]);
    pr.manoI = [0.27, 0.02, 0.1]; pr.manoD = [-0.27, 0.02, 0.1]; return pr;
  }
  if (pa === "C") { const pr = parado(RAUL_C, t, CAM_C, { x: CAM_C[0], z: CAM_C[2] }, 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.05 } }, 1.42); pr.manoD = [-0.13, 0.16, 0.3]; pr.codoD = [-0.3, -1, -0.2]; pr.manoI = [0.13, 0.16, 0.3]; pr.codoI = [0.3, -1, -0.2]; SPK(pr, [T.r24, "r24", 0.6]); return pr; }
  return null;
}
// ================= LA MESA 4: Pérez y, al final, Walter en el mismo lugar con el mismo pocillo =================
const tope = (pr, m, s) => { const tot = pr.giro + pr.cabeza.giro, c = cl(tot, -m, m), d = tot - c; pr.cabeza.giro -= d; pr.ojos.x = cl(pr.ojos.x + d * 0.8, -0.75, 0.75); pr.cabeza.ladea = -s * 0.1; if (pr.cabeza.asiente > 0.14) pr.cabeza.asiente = 0.14; return pr; };
const TAZA_ALTA = V3(0.3, 1.16, 1.72), TAZA_BAJA = V3(0.34, 0.9, 1.62);
function poseMesa4(k, t, pa) {
  const per = PJ[k], lug = k === "susana" ? "susana" : "walter", s = LADO[lug]; perAct = per;
  const pr = sentado(lug, t, V3(0, 1.5, 0.2), E_.bien, 0.8);
  const alza = (a, b, m = lug === "walter" ? 0 : 1) => { const u = eio(sg(t, a, b)); const h = TAZA_BAJA.clone().lerp(TAZA_ALTA, u); h.x *= s; return mano(mano(pr, m, V3(h.x + s * 0.05, h.y - 0.02, h.z - 0.07), 1, [s * 0.9, -0.6, 0.1]), 1 - m, V3(s * 0.33, 0.96, 1.14), 1, CODO_(1 - m)); };
  if (k === "perez") { ponMira(pr, mira(pr, V3(-0.6, 1.5, 0.4), 0.9, 1.2)); cara(pr, { ojos: { feliz: 0.45 }, cejas: { alto: 0.5, ang: 0.05 }, boca: { sonrisa: 0.8, ancho: 1.05 } }); alza(T.p4z + 0.02, T.p4z + 0.34); return tope(pr, 0.5, s); }
  if (k === "walter") {
    if (pa === "Q5") { cara(pr, { ojos: { feliz: 0.35 }, cejas: { alto: 0.4, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.04 } }); alza(T.w21 - 0.1, T.w21 + 0.2); SPK(pr, [T.w21, "w21", 0.7]); return tope(pr, 0.6, s); }
    ponMira(pr, mira(pr, V3(-0.35, 1.55, 0.6), 0.9, 1.2)); const u = eio(sg(t, T.w23 - 0.16, T.w23 + 0.04)); alza(-1, 0); tope(pr, 0.42, s); cara(pr, { ...(u < 0.5 ? PIENSA : SERIO), ojos: { abiertos: 0.97, feliz: 0.05, x: lerp(0.35, -0.45, u), y: lerp(0.75, 0.15, u) } }); SPK(pr, [T.w23, "w23", 0.65]); return pr;
  }
  if (pa === "Q5w") return null;
  cara(pr, { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.5, ancho: 1 } }); if (t > T.w21 - 0.1) mm(pr, V3(0, 1.5, 0.2), cabW("walter"), t, T.w21 - 0.06, T.w21 + 0.16); alza(90, 91); return tope(pr, 0.6, s);
}
