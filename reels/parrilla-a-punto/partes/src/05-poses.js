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
const PLW = (k, y = 0.85) => V3(PLATO_XZ[k][0], y, PLATO_XZ[k][1]);   // el plato de cada uno
const FAB_W = V3(FAB_M.x, 1.45, FAB_M.z), OTRO = { walter: "susana", susana: "walter" };
const cabW = (k) => V3(ASI[k].x, 1.25, ASI[k].z);
const mano = (pr, i, w, u = 1, codo) => { const l = aCuerpoDe(pr, w), n = i ? "manoD" : "manoI"; pr[n] = u >= 1 ? l : lerpV(pr[n], l, u); if (codo) pr[i ? "codoD" : "codoI"] = codo; return pr; };
let perAct = null; const aCuerpoDe = (pr, w) => manoMundo(perAct, pr, w);
// la mano de adentro (la que levanta el tenedor): derecha de Walter, izquierda de Susana
const DENTRO = { walter: 1, susana: 0 };
const mastica = (pr, t, u = 1) => { pr.boca = { ...pr.boca, abierta: u * (0.12 + 0.12 * Math.sin(t * 15)), sonrisa: 0.05, ancho: 0.8 + 0.08 * Math.sin(t * 15) * u }; return pr; };
const HAMBRE = { ojos: { abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.55, ang: 0.15 }, boca: { sonrisa: 0.5, ancho: 1.0 } };
const GUSTO = { ojos: { abiertos: 0.95, feliz: 0.25 }, cejas: { alto: 0.5, ang: 0.15 }, boca: { sonrisa: 0.85, ancho: 1.05 } };
const COMPLICE = { ojos: { abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.7, ang: 0.05, asim: 0.5 }, boca: { sonrisa: 0.6, ancho: 1.0 } };
const REOJO = { ojos: { abiertos: 0.95, feliz: 0, tension: 0.1 }, cejas: { alto: 0.45, ang: 0.25, asim: 0.7 }, boca: { sonrisa: -0.12, ancho: 0.8 } };
const PENA = { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.4, ang: 0.6 }, boca: { sonrisa: -0.12, ancho: 0.88 } };
const DESINFLA = { ojos: { abiertos: 0.86, feliz: 0 }, cejas: { alto: 0.3, ang: 0.6 }, boca: { sonrisa: -0.3, ancho: 0.85 } };
// (teatro) la cara siempre a la vista: el giro total y la bajada de la cabeza tienen tope; lo que falta lo hacen los ojos
function poseMesa(k, t, pa) {
  const pr = poseMesa0(k, t, pa); if (!pr) return pr; const s = LADO[k], tot = pr.giro + pr.cabeza.giro, m = pa === "Q3b" ? (planoActual === "Q3m" || planoActual === "Q3s" ? 0.72 : 0.55) : pa === "P4p" ? 0.6 : 0.62, c = cl(tot, -m, m), d = tot - c; pr.cabeza.giro -= d; if (Math.abs(d) > 0.02) pr.ojos.x = cl(pr.ojos.x + d * 0.8, -0.75, 0.75);
  pr.cabeza.ladea = (pr.cabeza.ladea ?? 0) - s * 0.12;
  if (planoActual === "Q3m" || planoActual === "Q3s") pr.cabeza.asiente = Math.min(pr.cabeza.asiente, 0.03);
  if (pr.cabeza.asiente > 0.16) { pr.ojos.y = Math.max(-0.85, pr.ojos.y - (pr.cabeza.asiente - 0.16)); pr.cabeza.asiente = 0.16; } return pr;
}
// (r1) las dos manos por fuera del plato: la de adentro atrás, la de afuera adelante; los antebrazos nunca cruzan el plato
const APOYO = (pr, k) => mano(mano(pr, DENTRO[k], V3(LADO[k] * 0.4, 0.86, 1.02), 1, CODO_(DENTRO[k])), 1 - DENTRO[k], V3(LADO[k] * 0.5, 0.88, 1.66), 1, CODO_(1 - DENTRO[k]));
const COME = (pr, k, t) => mano(mano(pr, DENTRO[k], V3(LADO[k] * 0.4, 0.86, 1.02), 1, CODO_(DENTRO[k])), 1 - DENTRO[k], V3(LADO[k] * 0.485, 1.01 + 0.01 * Math.sin(t * 7), 1.565), 1, CODO_(1 - DENTRO[k]));
function poseMesa0(k, t, pa) {
  const w = k === "walter", s = LADO[k], i = DENTRO[k], ot = OTRO[k]; perAct = PJ[k];
  if (pa === "P1") { // el tenedor en alto, el corte enorme adelante; miran su corte y después a Fabián
    const pr = sentado(k, t, V3(s * 0.25, 1.15, 1.9), PENA, 0.8), tv = w ? T.w1 : T.s2, kv = w ? "w1" : "s2";
    pr.cabeza.ladea = s * 0.04; mm(pr, V3(s * 0.25, 1.2, 1.95), V3(s * 0.05, 1.5, 3.2), t, tv + 0.24, tv + 0.5); if (t > tv + LEN[kv]) mm(pr, V3(s * 0.05, 1.5, 3.2), V3(-s * 0.1, 1.4, 1.75), t, tv + LEN[kv] + 0.02, tv + LEN[kv] + 0.3);
    if (t > T.f3) cara(pr, E_.duda); SPK(pr, [tv, kv, 0.7]); if (w && t < 0.14) pr.boca = { ...pr.boca, abierta: Math.max(pr.boca.abierta, 0.4) }; return mano(pr, i, V3(s * 0.285, 0.755 + 0.004 * Math.sin(t * 3 + (w ? 0 : 1)), 1.8), 1, [s, -0.5, 0.2]);
  }
  if (pa === "P3") {
    const pr = sentado(k, t, PLW(k), PENA, 0.85), tv = w ? T.w8 : T.s9, kv = w ? "w8" : "s9", h = 0.02 * Math.sin(t * 22) * (t < tv ? 1 : 0);
    mm(pr, PLW(k), V3(0, 1.5, 3.4), t, tv - 0.05, tv + 0.2); if (t > tv + LEN[kv]) mm(pr, V3(0, 1.5, 3.4), PLW(k), t, tv + LEN[kv], tv + LEN[kv] + 0.25); SPK(pr, [tv, kv, 0.7]);
    return COME(pr, k, t < tv ? t : 0);
  }
  if (pa === "P3c") { // mastican, se frenan, se miran, a coro
    const pr = sentado(k, t, PLW(k), E_.neutra, 0.85), q = T.p3c + 0.34;
    if (t < q) mastica(pr, t + (w ? 0 : 0.2)); else { cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.5, ang: 0.35 }, boca: { sonrisa: -0.1, ancho: 0.75 } }); mm(pr, PLW(k), V3(-s * 0.35, 1.3, 1.6), t, q, q + 0.22); mm2(pr, V3(-s * 0.35, 1.3, 1.6), V3(0, 1.7, 3.4), t, T.coro - 0.14, T.coro + 0.04); if (t > T.coro) cara(pr, DESINFLA); }
    SPK(pr, [T.coro, "coro", 0.7]); return COME(pr, k, t < q ? t : 0);
  }
  if (pa === "P4p") { // se quieren ir: Walter mira la puerta, Susana con la cartera
    const pr = sentado(k, t, w ? V3(2.0, 1.4, -1.5) : V3(-0.2, 1.1, 1.5), DESINFLA, w ? 0.55 : 0.8); if (w) mm(pr, V3(0.9, 1.35, 0.2), V3(-0.6, 1.3, 1.6), t, T.p4p + 1.1, T.p4p + 1.4); else mm(pr, V3(0.1, 1.0, 1.4), V3(0.6, 1.3, 1.6), t, T.p4p + 0.9, T.p4p + 1.2);
    if (!w) { pr.manoI = [0.12, 0.44, 0.36]; pr.manoD = [-0.12, 0.44, 0.36]; return pr; } return APOYO(pr, k);
  }
  if (pa === "Q1") { const pr = sentado(k, t, PLW(k, 1.0), HAMBRE, 0.85); pr.manoI = [0.1 - s * 0.02, 0.42, 0.42]; pr.manoD = [-0.1 - s * 0.02, 0.42, 0.42]; return pr; }
  if (pa === "Q3") { const pr = sentado(k, t, FAB_W, HAMBRE, 0.75); mm(pr, V3(s * 0.05, 1.3, 0.8), PLW(k), t, T.q3 + 0.24, T.q3 + 0.5); return APOYO(pr, k); }
  if (pa === "Q3b") { // prueban contentos · cada uno mira el plato del OTRO, lo carga, y vuelve feliz al suyo
    const pr = sentado(k, t, PLW(k), HAMBRE, 0.85), tv = w ? T.w18 : T.s19, kv = w ? "w18" : "s19", tz = w ? T.w20 : T.s21, kz = w ? "w20" : "s21", m0 = w ? T.mir : T.mis, fz = tz + LEN[kz], CP = V3(s * 0.05, 1.6, 3.4), cab = cabW(ot);
    if (t < tv - 0.04) mastica(pr, t + (w ? 0 : 0.25), 0.7); else cara(pr, GUSTO);
    mm(pr, PLW(k), CP, t, tv - 0.1, tv + 0.1); SPK(pr, [tv, kv, 0.7]);
    if (t >= m0) { mm(pr, PLW(k), PLW(ot, 0.9), t, m0 + 0.02, m0 + 0.22, 1.2); pr.inclina = 0.04 + 0.05 * eio(sg(t, m0, m0 + 0.25)); cara(pr, COMPLICE); if (t < m0 + 0.6 || t < fz - 0.3) { const u = eio(sg(t, m0 + 0.02, m0 + 0.22)); pr.ojos.x = lerp(0, -s * (w ? 0.7 : 1.3), u); pr.ojos.y = -0.35; } SPK(pr, [tz, kz, 0.6]);
      if (t > fz - 0.02) { mm(pr, PLW(ot, 0.9), PLW(k), t, fz, fz + 0.24); cara(pr, GUSTO); } }
    if (t >= T.q3f) { ponMira(pr, mira(pr, PLW(k), 0.9, 1.2)); cara(pr, GUSTO); mastica(pr, t + (w ? 0 : 0.2), 0.8); pr.boca.sonrisa = 0.6; }
    return COME(pr, k, t < tv || t > T.q3f ? t : 0);
  }
  return null;
}
const CODO_ = (i) => (i ? CODO_D : CODO_I);
const mm2 = (pr, a, b, t, t0, t1) => { if (t >= t0) mm(pr, a, b, t, t0, t1); };
// ================= FABIÁN =================
const dosPlatos = (pr, ui = 0, ud = 0) => { pr.manoI = [0.2 + 0.03 * ui, 0.33 + 0.035 * ui, 0.17]; pr.manoD = [-0.2 - 0.09 * ud, 0.33 + 0.035 * ud, 0.17]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr; };
const sacude = (t, a, b) => Math.sin(Math.PI * sg(t, a, b));
function poseFabian(t, pa) {
  perAct = fabian;
  if (pa === "P1") { // compara: uno, el otro, el primero; no entiende
    const pr = BASE(FAB_M.x, FAB_M.z, 0, t), A = V3(0.34, 1.12, 1.8), B = V3(-0.34, 1.12, 1.8), f = V3(0, 1.75, 4.0); cara(pr, E_.amable); pr.manoI = [0.2, 0.2, 0.26]; pr.manoD = [-0.2, 0.2, 0.26]; pr.codoI = [1, -0.4, -0.3]; pr.codoD = [-1, -0.4, -0.3];
    const a = fin_("s2"); mm(pr, A, B, t, T.s2 - 0.05, T.s2 + 0.18, 0.6, 1.42); if (t > a - 0.06) mm(pr, B, A, t, a - 0.02, a + 0.14, 0.6, 1.42); if (t > a + 0.24) mm(pr, A, B, t, a + 0.24, a + 0.4, 0.6, 1.42); if (t > T.f3 - 0.14) mm(pr, B, f, t, T.f3 - 0.12, T.f3 + 0.06, 0.6, 1.42);
    if (t > a) cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.65, ang: 0.4, asim: 0.4 }, boca: { sonrisa: -0.05, ancho: 0.75 } }); if (LIMPIO) { ponMira(pr, mira(pr, f, 0.6, 1.42)); } SPK(pr, [T.f3, "f3", 0.65]); return pr;
  }
  if (pa === "P2") {
    const pr = parado(FAB_C, t, CAM_2D, { x: -0.5, z: 0.6 }, 0.7, V3(-0.6, 1.5, -2.0), E_.neutra, 1.42), R = V3(RAUL_G.x, 1.45, RAUL_G.z + 0.3), u1 = eio(sg(t, T.f6 - 0.04, T.f6 + 0.2)) * (1 - eio(sg(t, T.menos - 0.14, T.menos + 0.06))), u2 = eio(sg(t, T.menos - 0.1, T.menos + 0.12));
    dosPlatos(pr, u1, u2); mm(pr, R, V3(0.1, 1.2, -1.9), t, T.f6 - 0.1, T.f6 + 0.12, 0.9, 1.42); if (t > T.menos - 0.16) mm(pr, V3(0.1, 1.2, -1.9), V3(-0.75, 1.2, -1.9), t, T.menos - 0.14, T.menos + 0.08, 0.9, 1.42); if (t > T.f6 + LEN.f6 - 0.25) mm(pr, V3(-0.75, 1.2, -1.9), R, t, T.f6 + LEN.f6 - 0.22, T.f6 + LEN.f6, 0.9, 1.42);
    pr.cabeza.asiente = cl(pr.cabeza.asiente, -0.2, -0.04); if (t > T.f6 - 0.1) { const u = eio(sg(t, T.f6 - 0.1, T.f6 + 0.14)); pr.cabeza.asiente = lerp(pr.cabeza.asiente, -0.08, u); pr.ojos.y = lerp(pr.ojos.y, -0.6, u * (1 - eio(sg(t, T.f6 + LEN.f6 - 0.22, T.f6 + LEN.f6)))); }   // (final) la cabeza levantada, los ojos bajan: la boca libre
    if (t > T.f6) cara(pr, E_.pena); SPK(pr, [T.f4, "f4", 0.65], [T.f6, "f6", 0.65]); return pr;
  }
  if (pa === "P3" || pa === "P3c") { const pr = BASE(FAB_M.x, FAB_M.z, 0, t); cara(pr, E_.pena); pr.manoI = [0.14, 0.24, 0.32]; pr.manoD = [-0.14, 0.24, 0.32]; pr.codoI = [1, -0.4, -0.3]; pr.codoD = [-1, -0.4, -0.3];
    if (pa === "P3") { mm(pr, cabW("walter"), cabW("susana"), t, T.s9 - 0.05, T.s9 + 0.18, 0.9, 1.42); if (t > T.s9 + 0.9) { mm(pr, cabW("susana"), V3(0, 0.95, 1.5), t, T.s9 + 0.95, T.s9 + 1.2, 0.9, 1.42); } }
    else { const m = T.p3c + 0.34; mm(pr, cabW("walter"), cabW("susana"), t, m - 0.1, m + 0.12, 0.9, 1.42); if (t > T.coro) mm(pr, cabW("susana"), V3(0, 1.8, 4), t, T.coro + 0.1, T.coro + 0.32, 0.9, 1.42); cara(pr, t < T.coro + 0.1 ? E_.ilusion : DESINFLA); } return pr; }
  if (pa === "P4") {
    const pr = parado(FAB_C, t, CAM_4B, { x: -0.5, z: 0.6 }, 0.7, V3(-0.6, 1.5, -2.0), DESINFLA, 1.42), R = V3(RAUL_G.x, 1.45, RAUL_G.z + 0.3), S = V3(1.3, 1.3, 0.4), a = T.r11 + LEN.r11; pr.manoI = [0.15, 0.27, 0.17]; pr.manoD = [-0.15, 0.27, 0.17]; pr.codoI = [1, -0.4, -0.3]; pr.codoD = [-1, -0.4, -0.3];
    mm(pr, R, S, t, a + 0.02, a + 0.2, 0.9, 1.42); if (t > T.f12 - 0.16) mm(pr, S, R, t, T.f12 - 0.14, T.f12 + 0.04, 0.9, 1.42); SPK(pr, [T.f12, "f12", 0.6]); return pr;
  }
  if (pa === "Q2") { const pr = parado(FAB_C, t, CAM_2Q, { x: -0.5, z: 0.6 }, 0.8, V3(-0.6, 1.5, -2.0), E_.bien, 1.42); mm(pr, V3(0.2, 1.5, 1), V3(RAUL_G.x, 1.45, RAUL_G.z + 0.3), t, T.q2 + 0.02, T.q2 + 0.24, 0.9, 1.42); const u = eio(sg(t, T.f16 + 0.5, T.f16 + 0.7)); pr.manoI = [0.15, 0.27, 0.17]; pr.manoD = lerpV([-0.15, 0.27, 0.17], [-0.3, 0.44, 0.24], u * (1 - eio(sg(t, T.f16 + 1.35, T.f16 + 1.6)))); pr.codoI = [1, -0.4, -0.3]; pr.codoD = [-1, -0.5, -0.2]; SPK(pr, [T.f16, "f16", 0.65]); return pr; }
  if (pa === "Q3") { // apoya cada plato sin preguntar
    const pr = BASE(FAB_M.x, FAB_M.z + 0.1, 0, t); cara(pr, E_.bien); pr.inclina = 0.12 * (1 - eio(sg(t, T.q3 + 0.55, T.q3 + 0.85))); mm(pr, V3(0, 0.95, 1.4), V3(0, 1.7, 4), t, T.q3 + 0.5, T.q3 + 0.75, 0.9, 1.42);
    const u = eio(sg(t, T.q3 + 0.5, T.q3 + 0.8)); for (const [i, k] of [[0, "walter"], [1, "susana"]]) { const p = platoQ3(k, t); mano(pr, i, V3(p.x * 1.25, p.y + 0.06, p.z - 0.2), 1, CODO_(i)); if (u > 0) { const n = i ? "manoD" : "manoI"; pr[n] = lerpV(pr[n], [i ? -0.16 : 0.16, 0.24, 0.32], u); } } return pr;
  }
  if (pa === "Q3b") { const pr = BASE(FAB_M.x, FAB_M.z, 0, t); cara(pr, E_.bien); pr.manoI = [0.14, 0.24, 0.32]; pr.manoD = [-0.14, 0.24, 0.32]; pr.codoI = [1, -0.4, -0.3]; pr.codoD = [-1, -0.4, -0.3]; const W = cabW("walter"), S = cabW("susana"), f = V3(0, 1.8, 4), z = T.s21 + LEN.s21;
    mm(pr, W, S, t, T.s19 - 0.08, T.s19 + 0.14, 0.9, 1.42); if (t > T.mir) { ponMira(pr, mira(pr, W, 0.9, 1.42)); cara(pr, COMPLICE); } if (t > T.mis - 0.05) mm(pr, W, S, t, T.mis - 0.04, T.mis + 0.2, 0.9, 1.42); if (t >= T.q3f) { mm(pr, S, f, t, T.q3f, T.q3f + 0.16, 0.9, 1.42); cara(pr, E_.feliz); SPK(pr, [T.f22, "f22", 0.65]); } return pr; }
  if (pa === "Q5") { // llega caminando y se frena
    const u = eo(sg(t, T.q5 - 0.3, T.f23 + 0.75)), pr = BASE(lerp(1.15, FAB_5.x, u), lerp(-0.7, FAB_5.z, u), lerp(-0.9, -0.35, u), t); pr.paso = 0.8 * (1 - sg(t, T.f23 + 0.4, T.f23 + 0.75)); pr.pasoVel = 9; cara(pr, E_.bien); const R = V3(RAUL_5.x, 1.42, RAUL_5.z); ponMira(pr, mira(pr, R, 0.9, 1.42)); pr.manoI = [0.27, 0.02, 0.1]; pr.manoD = [-0.27, 0.02, 0.1];
    if (t > T.f25 - 0.14) { mm(pr, R, V3(-0.15, 1.6, 1.2), t, T.f25 - 0.12, T.f25 + 0.1, 0.9, 1.42); cara(pr, { ojos: { feliz: 0.25 }, cejas: { alto: 0.75, ang: 0.15, asim: 0.4 }, boca: { sonrisa: 0.45, ancho: 1 } }); } SPK(pr, [T.f23, "f23", 0.65], [T.f25, "f25", 0.7]); return pr;
  }
  if (pa === "Q5r") { const pr = parado(FAB_5, t, CAM_5R, { x: 0.1, z: 1 }, 0.4, V3(0.4, 1.35, -0.4), { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.85, ang: 0.3 }, boca: { sonrisa: 0, abierta: 0.12, ancho: 0.55 } }, 1.42); pr.manoD = [-0.27, 0.3, 0.38]; pr.codoD = CODO_D; pr.manoI = [0.27, 0.02, 0.1]; mm(pr, V3(0.25, 1.35, -0.4), V3(RAUL_5.x + 0.1, 1.45, RAUL_5.z + 0.3), t, T.r26 - 0.06, T.r26 + 0.16, 0.9, 1.42); if (t > T.r26 + 0.95) mm(pr, V3(RAUL_5.x + 0.1, 1.45, RAUL_5.z + 0.3), VC(CAM_5R), t, T.r26 + 0.98, T.r26 + 1.16, 0.9, 1.42); return pr; }
  return null;
}
const fin_ = (k) => T[k] + LEN[k];
function platoQ3(k, t) { const d = k === "walter" ? 0.1 : 0, u = eio(sg(t, T.q3 - 0.06 + d, T.q3 + 0.34 + d)), [x, z] = PLATO_XZ[k]; return V3(lerp(x * 0.97, x, u), TY + lerp(0.13, 0, u), lerp(z - 0.22, z, u)); }
// ================= RAÚL =================
const PIN_H = (t, k = 1) => V3(-1.33 + 0.012 * Math.sin(t * 3.4) * k, 1.24 + 0.03 * Math.sin(t * 3.4) * k, -2.2);
const PINZA_M = (pr, t, k = 1) => { pr.manoD = manoMundo(raul, pr, PIN_H(t, k)); pr.codoD = [-1, -0.3, -0.1]; pr.manoI = [0.24, 0.24, 0.28]; pr.codoI = [1, -0.3, -0.3]; return pr; };
const PINZA_G = V3(-1.4, 1.3, -2.12);   // P2g: el puño alto, el corte cuelga adelante
function poseRaul(t, pa) {
  if (["P2", "P2g", "P4", "Q2", "Q2r"].includes(pa)) { // detrás de las brasas
    const cam = pa === "P2g" ? CAM_G : pa === "Q2r" ? CAM_GR : pa === "P4" ? CAM_4B : pa === "Q2" ? CAM_2Q : CAM_2D, pr = parado(RAUL_G, t, cam, { x: RAUL_G.x, z: 0 }, 0.4, V3(-0.9, 0.95, -1.95), E_.neutra, 1.42), carne = V3(-1.0, 0.9, -1.85), F = V3(FAB_C.x, 1.45, FAB_C.z + 0.35), cel = V3(ATR.x, 1.08, ATR.z), SAL_ = V3(1.0, 1.4, 0.6);
    if (pa !== "P2g") PINZA_M(pr, t);
    if (pa === "P2") { mm(pr, carne, F, t, T.f4 + 0.2, T.f4 + 0.42, 0.9, 1.42); if (t > T.r5 - 0.1) cara(pr, E_.duda); if (t > T.f6) mm(pr, F, V3(FAB_C.x + 0.25, 1.2, -2.0), t, T.f6 + 0.02, T.f6 + 0.2, 0.9, 1.42); if (t > T.menos - 0.1) mm(pr, V3(FAB_C.x + 0.25, 1.2, -2.0), V3(FAB_C.x - 0.3, 1.2, -2.0), t, T.menos - 0.1, T.menos + 0.1, 0.9, 1.42); SPK(pr, [T.r5, "r5", 0.65]); }
    if (pa === "P2g") { // en serio: lo da vuelta, lo mira de los dos lados
      const C = V3(-0.98, 1.12, -1.85); pr.codoD = [-1, -0.2, -0.1]; pr.manoI = [0.24, 0.24, 0.28]; pr.codoI = [1, -0.3, -0.3]; perAct = raul; pr.manoD = manoMundo(raul, pr, PINZA_G);
      ponMira(pr, mira(pr, C, 0.9, 1.42)); cara(pr, { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.3, ang: 0.35, asim: 0.5 }, boca: { sonrisa: -0.1, ancho: 0.85 } }); mm(pr, C, V3(-0.2, 1.75, 0.6), t, T.r7 - 0.1, T.r7 + 0.14, 0.9, 1.42); if (t > T.r7 + LEN.r7 - 0.2) mm(pr, V3(-0.2, 1.75, 0.6), C, t, T.r7 + LEN.r7 - 0.16, T.r7 + LEN.r7 + 0.06, 0.9, 1.42); SPK(pr, [T.r7, "r7", 0.6]);
    }
    if (pa === "P4") { mm(pr, carne, F, t, T.p4 - 0.1, T.p4 + 0.1, 0.9, 1.42); cara(pr, E_.ilusion); if (t > T.f12 + 0.35) cara(pr, DESINFLA); SPK(pr, [T.r11, "r11", 0.65]); }
    if (pa === "Q2") { mm(pr, carne, F, t, T.f16 + 0.1, T.f16 + 0.34, 0.9, 1.42); if (t > T.q2i - 0.42) { mm(pr, F, cel, t, T.q2i - 0.4, T.q2i - 0.18, 1.1, 1.42); } cara(pr, E_.neutra); }
    if (pa === "Q2r") { const a = V3(-0.82, 0.95, -1.75), b = V3(-1.28, 0.95, -1.75); mm(pr, b, a, t, T.q2r + 0.1, T.q2r + 0.26, 0.9, 1.42); if (t > T.r17 - 0.08) mm(pr, a, V3(-0.6, 1.9, 0.6), t, T.r17 - 0.06, T.r17 + 0.16, 0.9, 1.42); cara(pr, t > T.r17 - 0.05 ? E_.orgullo : E_.amable); SPK(pr, [T.r17, "r17", 0.65]); }
    return pr;
  }
  if (pa === "Q5") { perAct = raul;
    const pr = parado(RAUL_5, t, CAM_5, { x: 0.3, z: 1.2 }, 0.5, V3(-0.4, 1.0, -0.4), { ojos: { abiertos: 0.82, feliz: 0.2 }, cejas: { alto: 0.2, ang: 0.35 }, boca: { sonrisa: 0.15, ancho: 0.95 } }, 1.42), F = V3(FAB_5.x, 1.42, FAB_5.z);
    mm(pr, V3(-0.5, 1.0, -0.4), F, t, T.f23 + 0.45, T.f23 + 0.7, 0.9, 1.42); if (t > T.r24 - 0.1) { mm(pr, F, VC(CAM_5), t, T.r24 - 0.08, T.r24 + 0.14, 0.9, 1.42); cara(pr, E_.bien); } if (t > T.f25) mm(pr, VC(CAM_5), F, t, T.f25, T.f25 + 0.2, 0.9, 1.42);
    pr.manoD = [-0.22, 0.3, 0.36]; pr.codoD = [-1, -0.3, -0.2]; pr.manoI = [0.27, 0.02, 0.1]; pr.codoI = [1, -0.2, -0.35]; SPK(pr, [T.r24, "r24", 0.6]); return pr;
  }
  if (pa === "Q5r") { const pr = parado(RAUL_5, t, CAM_5R, { x: 0.1, z: 1.4 }, 0.6, VC(CAM_5R), E_.feliz, 1.42), u = eio(sg(t, T.r26 + 0.45, T.r26 + 0.7)); pr.manoI = [0.24, 0.02, 0.12]; pr.manoD = [-0.25, 0.02, 0.12]; pr.inclina = 0.03 - 0.05 * u; mm(pr, V3(FAB_5.x, 1.42, FAB_5.z), VC(CAM_5R), t, T.r26 - 0.1, T.r26 + 0.1, 0.9, 1.42); SPK(pr, [T.r26, "r26", 0.65]); return pr; }
  if (pa === "C") {
    const pr = parado(RAUL_C, t, CAM_C, { x: CAM_C[0], z: CAM_C[2] }, 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.05 } }, 1.42);
    pr.manoD = [-0.13, 0.16, 0.3]; pr.codoD = [-0.3, -1, -0.2]; pr.manoI = [0.13, 0.16, 0.3]; pr.codoI = [0.3, -1, -0.2]; SPK(pr, [T.r27, "r27", 0.6]); return pr;
  }
  return null;
}
