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
let perAct = null; const aCuerpoDe = (pr, w) => manoMundo(perAct, pr, w);
const mm = (pr, a, b, t, t0, t1, lim = 0.9, alto = 1.42) => ponMira(pr, mirarMix(mira(pr, a, lim, alto), mira(pr, b, lim, alto), eio(sg(t, t0, t1))));
const mano = (pr, i, w, u = 1, codo) => { const l = aCuerpoDe(pr, w), n = i ? "manoD" : "manoI"; pr[n] = u >= 1 ? l : lerpV(pr[n], l, u); if (codo) pr[i ? "codoD" : "codoI"] = codo; return pr; };
const CODO_ = (i) => (i ? CODO_D : CODO_I);
const fin_ = (k, v) => T[k] + LEN[v ?? k];
const mastica = (pr, t, u = 1) => { pr.boca = { ...pr.boca, abierta: u * (0.12 + 0.12 * Math.sin(t * 15)), sonrisa: 0.05, ancho: 0.8 + 0.08 * Math.sin(t * 15) * u }; return pr; };
const GUSTO = { ojos: { abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.7, ang: 0.15 }, boca: { sonrisa: 0.85, ancho: 1.05 } };
const DESINFLA = { ojos: { abiertos: 0.86, feliz: 0 }, cejas: { alto: 0.3, ang: 0.6 }, boca: { sonrisa: -0.3, ancho: 0.85 } };
const SERIO = { ojos: { abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.1, ang: 0.02 }, boca: { sonrisa: 0.0, ancho: 0.9 } };
const ATENTO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.8, ang: 0.15, asim: 0.5 }, boca: { sonrisa: -0.02, ancho: 0.72 } };   // escuchando
// =====================================================================================================
// LA OREJA: baja toda la figura y ladea la cabeza hasta que la oreja queda en `punto`, sin tocar. Sirve para el bol, el entrecot y Raúl.
// lado +1: la oreja izquierda del personaje (hacia +x) · -1: la derecha. u: 0 parado, 1 escuchando
// =====================================================================================================
const OREJA = (per, lado) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(lado * 0.345, 0.262, 0.01)); };
// la oreja de abajo crece apenas en el gesto, para que se vea en el celular
const EAR = [0.47, -0.66, 0.62], COR = [0.8, 0.58, 0];
const OREJAS = new Map(); for (const per of [fabian, raulP]) OREJAS.set(per, [1, -1].map((s) => per.cabeza.children.find((o) => o.isMesh && Math.abs(o.scale.y - 0.075) < 1e-4 && Math.abs(o.scale.z - 0.035) < 1e-4 && Math.sign(o.position.x) === s)));
for (const [per, L] of OREJAS) for (const o of L) { const a = new THREE.Color(per.cfg.piel), h = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 12), mat(a.multiplyScalar(0.55).getHex(), 0.7)); h.scale.set(0.6, 0.64, 0.5); h.position.set(0, 0.02, 0.62); o.add(h); }   // el hueco de la oreja
const orejaGrande = (per, lado, u) => OREJAS.get(per).forEach((o, i) => { const k = (i ? -1 : 1) === lado ? 1 + 0.5 * eio(u) : 1; o.scale.set(0.05 * k, 0.075 * k, 0.035 * k); });
function escucha(per, base, punto, u, lado = 1, { inclina = 0.45, cuerpo = 0.2 } = {}) {
  orejaGrande(per, lado, cl(u)); teatro(base); if (u <= 0) return base;
  per.poner(base); per.raiz.updateMatrixWorld(true); const HB = [base.manoI, base.manoD].map((h) => per.cuerpo.localToWorld(V3(...h)));   // dónde están las manos, en el mundo: se quedan apoyadas
  const P = { ...base, inclina, ladea: -lado * cuerpo, cabeza: { giro: 0, asiente: 0, ladea: 0 }, giro: 0 };
  { // la cabeza se orienta en el mundo: la oreja de abajo mira al bol y a la cámara; la coronilla, al costado
    const e = V3(lado * EAR[0], EAR[1], EAR[2]).normalize(), up = V3(lado * COR[0], COR[1], COR[2]); up.addScaledVector(e, -up.dot(e)).normalize(); const x = e.clone().multiplyScalar(lado), z = new THREE.Vector3().crossVectors(x, up);
    per.poner(P); per.raiz.updateMatrixWorld(true); const q = per.cuerpo.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, up, z))), a = new THREE.Euler().setFromQuaternion(q, "YXZ"); P.cabeza = { giro: a.y, asiente: a.x, ladea: a.z }; }
  per.poner(P); const o = OREJA(per, lado); P.x += punto.x - o.x; P.y += punto.y - o.y; P.z += punto.z - o.z;
  // la mano de afuera, apoyada en el borde de la mesada; la otra, abierta detrás de la oreja de arriba (06-render la cambia por la mano abierta)
  perAct = per; const af = lado > 0 ? 1 : 0;
  mano(P, af, V3(P.x - lado * 0.3, MH + 0.07, MZ0 + 0.1), 1, af ? [-1, 0.1, -0.5] : [1, 0.1, -0.5]);
  const HT = []; HT[af] = V3(P.x - lado * 0.3, MH + 0.07, MZ0 + 0.1); HT[1 - af] = HB[1 - af]; mano(P, 1 - af, HT[1 - af], 1, lado > 0 ? [1, -0.3, -0.5] : [-1, -0.3, -0.5]);
  P.libre = 1; const Q_ = { ...P, ...Object.fromEntries(["ojos", "cejas", "boca"].map((k) => [k, P[k]])) };
  if (u >= 1) return cara(Q_, { ...ATENTO, ojos: { ...ATENTO.ojos, x: -lado * 0.35, y: 0.75 } });
  const k = eio(u), R = { ...base, libre: 1 }; for (const c of ["x", "y", "z", "inclina", "giro"]) R[c] = lerp(base[c] ?? 0, Q_[c], k); R.ladea = lerp(base.ladea ?? 0, Q_.ladea, k);
  R.cabeza = (() => { const q = (c) => new THREE.Quaternion().setFromEuler(new THREE.Euler(c.asiente, c.giro, c.ladea ?? 0, "YXZ")), e = new THREE.Euler().setFromQuaternion(q(base.cabeza).slerp(q(Q_.cabeza), k), "YXZ"); return { giro: e.y, asiente: e.x, ladea: e.z }; })(); R.codoI = lerpV(base.codoI ?? CODO_I, Q_.codoI, k); R.codoD = lerpV(base.codoD ?? CODO_D, Q_.codoD, k); for (const i of [0, 1]) mano(R, i, HB[i].clone().lerp(HT[i], k));
  R.ojos = { ...base.ojos, abiertos: 1, feliz: 0, x: lerp(base.ojos.x, -lado * 0.35, k), y: lerp(base.ojos.y, 0.75, k) }; if (u > 0.5) { R.cejas = ATENTO.cejas; R.boca = { abierta: 0, ...ATENTO.boca }; } return R;
}
const PUNTO_BOL = (lado = 1) => V3(KX - lado * (lado > 0 ? 0.155 : 0.2), BOCA_BOL() + 0.05, BOLZ - 0.02);
const BOCA_P1 = MH + 0.002 + BH;   // la misma altura que la oreja de P1: la misma pose
const PUNTO_CAR = () => V3(PLX - 0.13, BOCA_P1 + 0.02, BOLZ - 0.02);
const PLX = KX - 0.03;
// detrás de la mesada, mirando a `m`; las manos apoyadas
function enMesada(per, p, t, m, extra, giro = 0, lim = 0.9) {
  const pr = BASE(p.x, p.z, giro, t); Object.assign(pr, mira(pr, m, lim, 1.42)); cara(pr, extra); perAct = per;
  const d = p.x > KX + 0.2 ? [0.27, 0.13] : p.x < KX - 0.2 ? [0.09, 0.25] : [0.27, 0.27];   // la mano del lado del bol, sin tocarlo
  mano(pr, 0, V3(p.x + d[0], MH + 0.07, MZ0 + 0.05), 1, [1, -0.2, -0.5]); mano(pr, 1, V3(p.x - d[1], MH + 0.07, MZ0 + 0.05), 1, [-1, -0.2, -0.5]); return pr;
}
const CF = () => V3(FK.x, 1.4, FK.z + 0.1), CR = () => V3(RK.x, 1.4, RK.z + 0.1), BOLV = () => V3(KX, BOCA_BOL(), BOLZ), CAMV = () => V3(KX, 1.75, 3.3);
// ================= FABIÁN =================
// (teatro) la cara siempre a la vista: el giro total y la bajada de la cabeza tienen tope; lo que falta lo hacen los ojos
function teatro(pr, m = 0.62) { if (!pr || pr.libre) return pr; const tot = pr.giro + pr.cabeza.giro, c = cl(tot, -m, m), d = tot - c; pr.cabeza.giro -= d; if (Math.abs(d) > 0.01) pr.ojos.x = cl(pr.ojos.x + d * 0.8, -0.78, 0.78); if (pr.cabeza.asiente > 0.16) { pr.ojos.y = Math.max(-0.85, pr.ojos.y - (pr.cabeza.asiente - 0.16)); pr.cabeza.asiente = 0.16; } return pr; }
function poseFabian(t, pa) {
  perAct = fabian;
  if (pa === "P1") {
    const pr = enMesada(fabian, FK, t, CR(), E_.amable, 0.25); mm(pr, CR(), BOLV(), t, T.baja - 0.16, T.baja + 0.04);
    const f2 = T.f3 + LEN.f3; SPK(pr, [T.f1, "f1", 0.65]); if (t < 0.12) pr.boca = { ...pr.boca, abierta: 0.35 };
    const q = escucha(fabian, pr, PUNTO_BOL(), sg(t, T.baja, T.baja + BJ)); if (t > T.f3 - 0.1) { q.ojos = { ...q.ojos, x: lerp(-0.35, 0.55, eio(sg(t, T.f3 - 0.08, T.f3 + 0.08))), y: lerp(0.75, 0.35, eio(sg(t, T.f3 - 0.08, T.f3 + 0.08))) }; q.cejas = { alto: 0.45, ang: 0.35 }; }
    void f2; SPK(q, [T.f3, "f3", 0.6], [T.f4, "f4", 0.6]); return q;
  }
  if (pa === "P2b") { // el mentón al ras de la mesada, los ojos en el bol
    const pr = BASE(KX - 0.34, -0.36, 0.12, t); pr.y = -0.285; pr.inclina = 0.1; pr.cabeza = { giro: 0.34, asiente: -0.02, ladea: -0.06 }; cara(pr, { ojos: { abiertos: 1, feliz: 0, x: 0.75, y: -0.1 }, cejas: { alto: 0.7, ang: 0.45 }, boca: { sonrisa: 0, ancho: 0.75 } });
    mano(pr, 1, V3(KX - 0.64, MH + 0.065, MZ0 + 0.09), 1, [-1, -0.2, -0.3]); mano(pr, 0, V3(KX - 0.1, MH + 0.05, MZ0 - 0.1), 1, [1, -0.2, -0.3]); SPK(pr, [T.f6, "f6", 0.5]); return pr;
  }
  if (pa === "P3" || pa === "P3r" || pa === "Q2w") {
    const W = V3(WAL.x, 1.3, WAL.z + 0.1), pr = BASE(FAB_M.x, FAB_M.z, 0.4, t); ponMira(pr, mira(pr, W, 0.9, 1.42)); cara(pr, E_.amable); pr.manoI = [0.13, 0.22, 0.3]; pr.manoD = [-0.13, 0.22, 0.3]; pr.codoI = [1, -0.4, -0.3]; pr.codoD = [-1, -0.4, -0.3];
    if (pa === "P3") { if (t > T.w7 + 0.3) cara(pr, E_.pena); SPK(pr, [T.f8, "f8", 0.65]); }
    if (pa === "P3r") { const u = eio(sg(t, T.p3r + 0.02, T.p3r + 0.3)); cara(pr, DESINFLA); pr.y = -0.035 * u; pr.inclina = 0.03 + 0.1 * u; mm(pr, W, V3(-0.15, 0.7, 2.2), t, T.p3r, T.p3r + 0.3); }
    if (pa === "Q2w") { cara(pr, E_.bien); mm(pr, W, CAMV_W, t, T.f19 - 0.08, T.f19 + 0.12); if (t > fin_("f19") + 0.1) mm(pr, CAMV_W, W, t, fin_("f19") + 0.1, fin_("f19") + 0.35); SPK(pr, [T.f19, "f19", 0.6]); }
    return pr;
  }
  if (pa === "P4") { const pr = enMesada(fabian, FK, t, CR(), { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.8, ang: 0.25 }, boca: { sonrisa: 0, ancho: 0.8 } }, 0.25); SPK(pr, [T.f10, "f10", 0.65]); return pr; }
  if (pa === "P5" || pa === "P5p" || pa === "Q3" || pa === "Q3r") {
    const car = V3(PLX, MH + 0.1, BOLZ), pr = enMesada(fabian, FK, t, car, E_.duda, 0.05), b = pa === "P5" ? T.f12 : T.f12b; mm(pr, car, CR(), t, b + 0.15, b + 0.4); SPK(pr, [b, "f12", 0.65]);
    if (pa === "P5") { if (t > T.baja2 - 0.2) mm(pr, CR(), car, t, T.baja2 - 0.18, T.baja2 + 0.04); return escucha(fabian, pr, PUNTO_CAR(), sg(t, T.baja2, T.baja2 + BJ)); }
    if (pa === "P5p") { const q = escucha(fabian, pr, PUNTO_CAR(), 1); q.ojos.x = lerp(-0.35, 0.5, eio(sg(t, T.rot2, T.rot2 + 0.2))); return q; }
    if (pa === "Q3") { if (t > T.baja3 - 0.2) mm(pr, CR(), car, t, T.baja3 - 0.18, T.baja3 + 0.04); return escucha(fabian, pr, PUNTO_CAR(), 0.62 * sg(t, T.baja3, T.baja3 + 0.55)); }
    { const u = 0.56 * (1 - eio(sg(t, T.sube3 - 0.12, T.sube3 + 0.2))); const p0 = enMesada(fabian, FK, t, CR(), E_.neutra, 0.05); if (t > T.sube3 + 0.02) mm(p0, CR(), CAMV(), t, T.sube3, T.sube3 + 0.16); const q = escucha(fabian, p0, PUNTO_CAR(), u); if (t < T.sube3) { q.ojos.x = 0.65; q.ojos.y = 0.2; } return q; }
  }
  if (pa === "Q1") {
    const pr = enMesada(fabian, FK, t, CR(), E_.amable, 0.25), V = V3(KX - 0.02, 0.92, 0.4), b = T.g12 - 0.5; SPK(pr, [T.f1b, "f1", 0.65]); mm(pr, CR(), BOLV(), t, b - 0.2, b);
    const h = T.g12 + 0.1, u = 0.5 * sg(t, b, b + 0.42) * (1 - eio(sg(t, T.f15 + 0.2, T.f15 + 0.55))); let q = escucha(fabian, pr, PUNTO_BOL(), u);
    if (t > h) { const k = eio(sg(t, h, h + 0.14)); const m0 = mira(q, V, 0.9, 1.42 + q.y); q.ojos = { ...q.ojos, x: lerp(q.ojos.x, 0.55, k), y: lerp(q.ojos.y, -0.7, k), abiertos: 1 }; q.cejas = { alto: 0.95, ang: 0.3 }; q.boca = { abierta: 0.1, ancho: 0.7, sonrisa: 0.05 }; void m0; }
    if (t > T.f15 + 0.15) { q.ojos.x = lerp(0.55, 0.45, 1); } if (t > T.r16 - 0.1) { mm(q, V, CR(), t, T.r16 - 0.08, T.r16 + 0.14); q.boca = { abierta: 0, sonrisa: 0.25, ancho: 0.95 }; }
    SPK(q, [T.f15, "f15", 0.6]); return q;
  }
  if (pa === "Q2") { const TB = V3(TABX, 1.0, 0.2), pr = enMesada(fabian, FK, t, TB, E_.bien, 0.25), e = 1 - eio(sg(t, T.q2g + 0.08, T.q2g + 0.34)); mm(pr, BOLV(), TB, t, T.q2g - 0.05, T.q2g + 0.2); pr.inclina = lerp(0.03, 0.16, e); mano(pr, 0, V3(KX - 0.03 + 0.012 * Math.sin(t * 17), BOCA_BOL() + 0.2 + 0.008 * Math.sin(t * 23), BOLZ - 0.1), e, [0.7, -0.2, -0.6]); pr.manoI[1] += 0.17 * Math.sin(Math.PI * e); return pr; }
  if (pa === "Q4") {
    const pr = enMesada(fabian, FK, t, V3(KX + 0.9, 1.45, -0.5), { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.7, ang: 0.2 }, boca: { sonrisa: 0.15, ancho: 0.9 } }, 0.25); mm(pr, V3(KX + 0.9, 1.45, -0.5), CR(), t, T.q4 + 0.2, T.q4 + 0.6); mm2(pr, CR(), BOLV(), t, T.baja4 - 0.14, T.baja4 + 0.04); SPK(pr, [T.f10b, "f10", 0.65]);
    const sube = T.seva + 0.02, u = sg(t, T.baja4, T.baja4 + BJ) * (1 - sg(t, sube, sube + 0.34)); if (t > sube) { ponMira(pr, mira(pr, V3(KX + 0.9, 1.45, -0.5), 0.9, 1.42)); cara(pr, E_.bien); const w = eio(sg(t, sube + 0.55, sube + 0.75)); pr.manoI = lerpV(pr.manoI, [0.38 + 0.03 * Math.sin(t * 17), 0.6, 0.24], w); pr.codoI = [1, -0.6, -0.1]; }
    const q = escucha(fabian, pr, PUNTO_BOL(), u); if (u >= 1 && t > T.f23 - 0.1) { const k = eio(sg(t, T.f23 - 0.08, T.f23 + 0.08)), v = eio(sg(t, T.baja5 + 0.1, T.baja5 + 0.3)); q.ojos = { ...q.ojos, x: lerp(-0.35, 0.7, k), y: lerp(lerp(0.75, 0.35, k), 0.05, v) }; q.cejas = { alto: 0.4, ang: 0.3 }; } SPK(q, [T.f23, "f23", 0.6]); return q;
  }
  return null;
}
const mm2 = (pr, a, b, t, t0, t1) => { if (t >= t0) mm(pr, a, b, t, t0, t1); };
const CAMV_W = V3(-0.1, 1.7, 4.0), TABX = KX + 0.42;
// ================= RAÚL =================
// la mano que echa orégano: el puño boca abajo a 20 cm del bol
const PUNO = (t) => V3(KX + 0.0 + 0.012 * Math.sin(t * 17), BOCA_BOL() + 0.2 + 0.008 * Math.sin(t * 23), BOLZ - 0.1);
const echando = (pr, t, u = 1) => { pr.inclina = lerp(pr.inclina, 0.16, u); mano(pr, 1, PUNO(t), u, [-0.7, -0.2, -0.6]); pr.manoD[1] += 0.17 * Math.sin(Math.PI * cl(u)); return pr; };
function poseRaul(t, pa) {
  const per = ["P4", "P5", "P5r", "P5p", "Q4"].includes(pa) ? raulP : raul; perAct = per;
  if (pa === "P1") { const pr = enMesada(raul, RK, t, CF(), SERIO, -0.25); mm2(pr, CF(), V3(KX - 0.3, 1.2, 0.1), t, T.baja + 0.02, T.baja + 0.3); pr.inclina = lerp(0.03, -0.07, eio(sg(t, T.baja, T.baja + 0.3))); SPK(pr, [T.r2, "r2", 0.6], [T.r5, "r5", 0.6]); return pr; }
  if (pa === "P4") { const pr = enMesada(raulP, RK, t, BOLV(), SERIO, -0.25); echando(pr, t); mm2(pr, BOLV(), CF(), t, T.r11 + LEN.r11 - 0.02, T.r11 + LEN.r11 + 0.18); pr.cabeza.asiente = Math.min(pr.cabeza.asiente, 0.2); SPK(pr, [T.r11, "r11", 0.6]); return pr; }
  if (pa === "P5" || pa === "P5p") { const pr = enMesada(raulP, RK, t, BOLV(), SERIO, -0.3); const F_ = pa === "P5p" ? V3(KX - 0.35, 1.2, 0) : CF(); if (pa === "P5p") ponMira(pr, mira(pr, F_, 0.9, 1.42)); else mm2(pr, BOLV(), CF(), t, T.r2b - 0.12, T.r2b + 0.06); SPK(pr, [T.r2b, "r2", 0.6]); return pr; }
  if (pa === "P5r") { const pr = enMesada(raulP, RK, t, V3(KX - 0.5, 1.15, 0.1), SERIO, -0.25); pr.cabeza.ladea = 0.08; cara(pr, { ojos: { abiertos: 0.86, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0.3 }, boca: { sonrisa: 0.05, ancho: 0.92 } }); SPK(pr, [T.r13, "r13", 0.6]); return pr; }
  if (pa === "Q1") {
    const pr = enMesada(raul, RK, t, CF(), SERIO, -0.25), e = eio(sg(t, T.echa - 0.25, T.echa + 0.05)) * (1 - eio(sg(t, T.g12 + 0.15, T.g12 + 0.45))); mm(pr, CF(), BOLV(), t, T.r2c - 0.1, T.r2c + 0.08); if (e > 0) echando(pr, t, e);
    if (t > T.r16 - 0.1) { mm(pr, BOLV(), CF(), t, T.r16 - 0.08, T.r16 + 0.14); cara(pr, E_.orgullo); } SPK(pr, [T.r2c, "r2", 0.6], [T.r16, "r16", 0.6]); return pr;
  }
  if (pa === "Q3" || pa === "Q3r") { const pr = enMesada(raul, RK, t, CF(), pa === "Q3" ? SERIO : E_.orgullo, -0.25); if (pa === "Q3") mm2(pr, CF(), V3(TABX, 1.0, 0.25), t, T.q3i - 0.3, T.q3i - 0.08); SPK(pr, [T.r20, "r20", 0.6]); return pr; }
  if (pa === "Q4") {
    const e = eo(sg(t, T.q4 - 0.1, T.q4 + 0.62)), s = Math.pow(sg(t, T.seva + 0.66, T.seva + 1.16), 1.5), X = lerp(lerp(KX + 1.05, RK.x, e), KX + 1.45, s), g = lerp(lerp(-0.9, -0.25, e), 1.1, eio(sg(t, T.seva + 0.66, T.seva + 0.86)));
    const pr = BASE(X, RK.z, g, t); cara(pr, { ojos: { abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: 0.15, ancho: 0.95 } }); pr.paso = 0.7 * Math.max(1 - sg(t, T.q4 + 0.35, T.q4 + 0.62), sg(t, T.seva + 0.7, T.seva + 0.8)); pr.pasoVel = 10; ponMira(pr, mira(pr, CF(), 0.9, 1.42));
    const ap = eio(sg(t, T.r21 - 0.2, T.r21 + 0.15)) * (1 - sg(t, T.seva + 0.6, T.seva + 0.75)); perAct = raulP; if (ap > 0) { mano(pr, 0, V3(X + 0.27, MH + 0.07, MZ0 + 0.07), ap, [1, -0.2, -0.5]); mano(pr, 1, V3(X - 0.13, MH + 0.07, MZ0 + 0.05), ap, [-1, -0.2, -0.5]); }
    mm2(pr, CF(), V3(RK.x - 0.3, 1.75, 1.5), t, T.r21 - 0.08, T.r21 + 0.1); mm2(pr, V3(RK.x - 0.3, 1.75, 1.5), BOLV(), t, T.r22 - 0.14, T.r22 + 0.06); mm2(pr, BOLV(), V3(KX - 0.35, 1.2, 0), t, T.baja4 + 0.05, T.baja4 + 0.3);
    SPK(pr, [T.r21, "r21", 0.6], [T.r22, "r22", 0.6]); const q = escucha(raulP, pr, PUNTO_BOL(-1), sg(t, T.baja5, T.baja5 + BJ) * (1 - sg(t, T.seva, T.seva + 0.26)), -1);
    if (t > T.r24 - 0.1 && t < T.seva + 0.1) { q.ojos = { ...q.ojos, x: -0.55, y: 0.25 }; q.cejas = { alto: 0.5, ang: 0.35 }; } SPK(q, [T.r24, "r24", 0.55]);
    if (t > T.seva && t < T.seva + 0.75) { const k = eio(sg(t, T.seva, T.seva + 0.24)); q.cabeza = { giro: lerp(q.cabeza.giro, 0.15, k), asiente: lerp(q.cabeza.asiente, 0.0, k), ladea: lerp(q.cabeza.ladea, 0.02, k) }; q.boca = { ...q.boca, sonrisa: 0.45 * k }; }
    if (t > T.seva + 0.75) { ponMira(q, { cabeza: { giro: 0, asiente: 0.02 }, ojos: { x: 0, y: 0 } }); } return q;
  }
  if (pa === "C") { const pr = enMesada(raul, { x: KX + 0.1, z: -0.5 }, t, V3(KX + 0.1, 1.6, 3), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.05 } }, 0); SPK(pr, [T.r25, "r25", 0.6]); return pr; }
  return null;
}
// ================= WALTER =================
function poseWalter(t, pa) {
  perAct = walter; const pr = BASE(WAL.x, WAL.z, -0.02, t), BO = V3(WAL.x - 0.05, 0.95, 1.1), FR = V3(WAL.x - 0.1, 1.5, 3.2), FA = V3(FAB_M.x, 1.42, FAB_M.z + 0.1); pr.y = -0.06; pr.sentado = 1; pr.inclina = 0.04; ponMira(pr, mira(pr, BO, 0.9, 1.3)); cara(pr, E_.neutra);
  pr.manoI = [0.27, 0.27, 0.34]; pr.codoI = CODO_I; const t0 = pa === "P3" ? T.p3 : pa === "Q2w" ? T.q2w : -9, bj = eio(sg(t, t0 + 0.05, t0 + 0.34)); // arranca con el tenedor bajando de la boca
  const TEN_ = () => mano(pr, 1, V3(lerp(WAL.x + 0.1, WAL.x - 0.33, bj), lerp(0.84, 0.93, bj), lerp(0.74, 0.84, bj)), 1, CODO_D);
  if (pa === "P3") { const q = T.w7 - 0.1; if (t < q) mastica(pr, t); else { cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.6, ang: 0.4 }, boca: { sonrisa: -0.1, ancho: 0.82 } }); } mm(pr, BO, FR, t, q, q + 0.2); mm2(pr, FR, FA, t, T.f8 - 0.05, T.f8 + 0.2); SPK(pr, [T.w7, "w7", 0.65]); return TEN_(0); }
  if (pa === "P3w") { const A = V3(WAL.x + 0.35, 1.75, 2.0); cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.45, ang: 0.3, asim: 0.4 }, boca: { sonrisa: -0.05, ancho: 0.75 } }); ponMira(pr, mira(pr, A, 0.9, 1.3)); mm2(pr, A, FR, t, T.w9 - 0.14, T.w9 + 0.06); if (t > T.w9 - 0.05) cara(pr, { ojos: { abiertos: 1, feliz: 0.15 }, cejas: { alto: 0.7, ang: 0.55 }, boca: { sonrisa: 0.25, ancho: 0.95 } }); SPK(pr, [T.w9, "w9", 0.65]); return TEN_(0); }
  if (pa === "P3r") { ponMira(pr, mira(pr, FA, 0.9, 1.3)); cara(pr, E_.pena); return TEN_(0); }
  if (pa === "Q2w") { const q = T.w17 - 0.1, PA = V3(-1.5, 1.62, 0.95); if (t < q) mastica(pr, t); else cara(pr, GUSTO); mm(pr, BO, FR, t, q, q + 0.16); mm2(pr, FR, PA, t, T.w18 - 0.12, T.w18 + 0.08); if (t > T.w18 - 0.05) cara(pr, E_.feliz); mm2(pr, PA, FA, t, T.f19 - 0.05, T.f19 + 0.15); mm2(pr, FA, BO, t, fin_("f19") + 0.1, fin_("f19") + 0.35);
    if (t > fin_("f19") + 0.3) { cara(pr, GUSTO); } SPK(pr, [T.w17, "w17", 0.65], [T.w18, "w18", 0.7]); return TEN_(0); }
  return null;
}
