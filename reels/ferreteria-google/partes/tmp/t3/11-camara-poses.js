// =====================================================================================================
// CÁMARA
// =====================================================================================================
const _m = new THREE.Vector3();
let planoActual = "P1";
function catmull(CAM, t) {
  let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++;
  const a = CAM[i], b = CAM[i + 1] || a;
  const u = sg(t, a[0], b[0]);
  const p1 = a.slice(1, 8), p2 = b.slice(1, 8);
  const p0 = i > 0 ? CAM[i - 1].slice(1, 8) : p1;
  const p3 = i + 2 < CAM.length ? CAM[i + 2].slice(1, 8) : p2;
  const u2 = u * u, u3 = u2 * u;
  return [...p1.map((_, j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3)), a[8] ?? 0];
}
function ponerCam(v, t) {
  const mano = Math.sin(t * 0.9) * 0.002;
  camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + Math.sin(t * 0.67) * 0.0015, v[2]);
  camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.lookAt(_m.set(v[3], v[4], v[5]));
}
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
const L2 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
// ---- dónde está cada uno ----
// EL BAÑO: Rulo sentado en el balde dado vuelta, a la izquierda del mueble, mirando hacia +x (hacia Susana); Susana de pie
// del otro lado del mueble (delante del inodoro), mirando a Rulo
const RB = { x: XB - 0.38, z: ZB + 0.72, giro: 1.15 };
const SB = { x: XB + 1.02, z: ZB + 0.95, giro: -1.25 };
// EL LOCAL
const G0 = { x: -0.42, z: -0.6 };
const RU0 = { x: 0.62, z: 0.78 };
const E_A = { x: 2.9, z: -2.7 }, E_B = { x: 2.55, z: -1.0 }, E_C = { x: 1.6, z: 0.85 };   // Rulo ENTRA por el portón
const BOLSA_POS = V3(0.2, Y + 0.002, 0.04), TAB_POS = V3(-0.25, Y, -0.04), TAB_C = V3(-1.25, Y, 0.0);
// LA OBRA
const TT = { x: XT - 0.42, z: ZT + 0.72, giro: 0.55 };   // Tito, al lado del balde
const RT = { x: XT + 0.78, z: ZT + 1.0, giro: -0.6 };    // Rulo con el celular
const BALDE_T_POS = V3(GOTEO.x, 0, GOTEO.z + 0.02);
// encuadres (px, py, pz, mx, my, mz, fov) · k: 0 → 1 a lo largo del plano (push-in suave)
const CB1 = (k) => L2([XB + 0.35, 1.22, 1.75, XB + 0.3, 0.78, -0.45, 52], [XB + 0.3, 1.18, 1.45, XB + 0.22, 0.8, -0.45, 49], k);       // P1: el baño, Rulo con la mano en el caño, Susana con el balde
const CB2 = (k) => L2([XB - 0.55, 1.2, 0.95, XB + 0.85, 1.15, -0.2, 46], [XB - 0.52, 1.2, 0.85, XB + 0.85, 1.15, -0.2, 44], k);        // P1s: Susana, por encima del hombro de Rulo
const CB3 = (k) => L2([XB + 0.55, 0.98, 0.75, XB - 0.4, 0.9, -0.3, 44], [XB + 0.45, 0.96, 0.55, XB - 0.4, 0.92, -0.3, 40], k);         // P2: primer plano de Rulo (la nariz, el chorro a la cara)
const CA = (k) => L2([-0.38, 1.93, 4.55, -0.38, 1.42, -0.2, 47], [-0.38, 1.85, 3.9, -0.38, 1.42, -0.2, 46], k);                    // P3: el local abierto, Gustavo solo
const CE = (k) => L2([-1.6, 1.75, 4.2, 1.0, 1.3, -1.2, 58], [-1.5, 1.73, 3.95, 0.9, 1.3, -1.0, 56], k);                            // Rulo entra por el portón (P4, Q3)
const CG = (k) => L2([0.05, 1.55, 1.55, -0.42, 1.45, -0.6, 40], [0.02, 1.55, 1.45, -0.42, 1.46, -0.6, 38], k);                     // Gustavo de frente
const CGb = (k) => L2([0.1, 1.5, 1.75, -0.3, 1.18, -0.4, 44], [0.08, 1.5, 1.6, -0.3, 1.2, -0.4, 42], k);                            // Gustavo y la bolsa (el tilt de "Linda bolsa.")
const CR_ = (k) => L2([-0.3, 1.62, -1.35, 0.5, 1.3, 0.5, 50], [-0.27, 1.6, -1.25, 0.5, 1.31, 0.5, 48], k);                         // Rulo desde el lado de Gustavo
const CRc = (k) => L2([-0.05, 1.58, -0.75, 0.62, 1.48, 0.78, 40], [-0.02, 1.57, -0.62, 0.62, 1.49, 0.78, 36], k);                   // primer plano de Rulo: "Avisale a la señora."
const CGc = (k) => L2([0.3, 1.33, 1.05, -0.42, 1.5, -0.6, 40], [0.26, 1.34, 0.9, -0.42, 1.51, -0.6, 36], k);                       // primer plano de Gustavo (la bolsa abajo): "¿Qué señora?"
const CQ = (k) => L2([0.45, 1.75, 1.55, -0.3, 1.15, -0.3, 46], [0.35, 1.7, 1.3, -0.28, 1.12, -0.2, 42], k);                        // Gustavo con la tablet (Q1)
const C2 = (k) => L2([1.0, 1.8, 3.6, -0.1, 1.3, 0.0, 54], [0.98, 1.78, 3.45, -0.1, 1.3, 0.0, 53], k);                              // Rulo y Gustavo, el mostrador al medio
const CT = (k) => L2([XT + 0.2, 1.45, ZT + 3.3, XT + 0.2, 1.02, ZT + 0.4, 50], [XT + 0.2, 1.42, ZT + 3.0, XT + 0.2, 1.02, ZT + 0.4, 48], k);   // la obra de Tito
const CL = (k) => L2([XL + 0.55, 1.3, 0.9, XL - 0.05, 0.85, -0.45, 46], [XL + 0.3, 1.05, 0.25, XL - 0.08, 0.72, -0.43, 42], k);      // el living: push-in al teléfono
const CC = (k) => L2([-0.07, 1.66, 2.1, -0.5, 1.12, -0.6, 40], [-0.09, 1.65, 2.0, -0.5, 1.13, -0.6, 39], k);                      // el cierre
const PLANOS = [];
function armarPlanos() {
  const P = (n, a, b, f) => PLANOS.push([n, a, f ? [[a, ...f(0)], [b, ...f(1)]] : null, f]);
  P("P1", 0, T.p1i, CB1); P("P1i", T.p1i, T.p1s); P("P1s", T.p1s, T.p2, CB2); P("P2", T.p2, T.p3, CB3);
  P("P3", T.p3, T.p4, CA); P("P4", T.p4, T.p4g, CE);
  // P4g: el tilt: de la cara de Gustavo a la bolsa y de vuelta a la cara
  PLANOS.push(["P4g", T.p4g, [[T.p4g, ...CG(0)], [T.p4g + 0.35, 0.04, 1.52, 1.45, -0.1, 1.08, -0.1, 42], [T.g5 - 0.05, 0.04, 1.52, 1.45, -0.2, 1.3, -0.4, 41], [T.p4r, ...CG(1)]]]);
  P("P4r", T.p4r, T.p4g2, CR_); P("P4g2", T.p4g2, T.p4rc, CG); P("P4rc", T.p4rc, T.p4gc, CRc); P("P4gc", T.p4gc, P1, CGc);
  // ---- parte 2 ----
  P("Q1", P2, T.q1i, CQ); P("Q1i", T.q1i, T.q2);
  P("Q2", T.q2, T.q2i, CT); P("Q2i", T.q2i, T.q3);
  P("Q3", T.q3, T.q3r, CE); P("Q3r", T.q3r, T.q3k, CR_); P("Q3k", T.q3k, T.q3b); P("Q3b", T.q3b, T.q3g, C2); P("Q3g", T.q3g, T.q4, CG);
  P("Q4", T.q4, T.c, CL);
  P("C", T.c, DUR, CC);
}
armarPlanos();

// =====================================================================================================
// POSES
// =====================================================================================================
const aC = (giro = 0, asiente = 0, ladea = 0.03) => ({ cabeza: { giro, asiente, ladea }, ojos: { x: giro * 0.6, y: -asiente * 0.8, abiertos: 0.95 } });
const SECO = { ...CARA.neutra, ojos: { abiertos: 0.85, tension: 0.2, feliz: 0 }, cejas: { alto: -0.05, ang: -0.1 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.8 } };
const MEDIA = { ...CARA.neutra, ojos: { abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.15, ang: 0, asim: 0.5 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.0 } };
const AMABLE = { ...CARA.sonrisa, ojos: { abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.4, ang: 0.25, asim: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } };
const DUDA = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0.15, feliz: 0 }, cejas: { alto: 0.1, ang: 0.45, asim: 0.2 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.85 } };
const OFENDIDO = { ...CARA.neutra, ojos: { abiertos: 0.9, tension: 0.25, feliz: 0 }, cejas: { alto: -0.2, ang: -0.35, asim: 0 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.8 } };
const FELIZ = { ...CARA.feliz, ojos: { abiertos: 1, tension: 0, feliz: 0.28 }, boca: { sonrisa: 1, abierta: 0, ancho: 1.15 } };
const TRANQUI = { ...CARA.neutra, ojos: { abiertos: 0.95, tension: 0, feliz: 0.22 }, cejas: { alto: 0.5, ang: 0.3, asim: 0 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 1.0 } };
const SABIDA = { ...CARA.neutra, ojos: { abiertos: 0.85, tension: 0.1, feliz: 0.1 }, cejas: { alto: 0.45, ang: -0.1, asim: 0.4 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.9 } };
const ORGULLO = { ...CARA.neutra, ojos: { abiertos: 0.9, tension: 0, feliz: 0.25 }, cejas: { alto: 0.55, ang: 0.05, asim: 0 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.05 } };
const MOJADO = { ...CARA.neutra, ojos: { abiertos: 0.12, tension: 0.6, feliz: 0 }, cejas: { alto: 0.3, ang: 0.7, asim: 0 }, boca: { sonrisa: -0.5, abierta: 0, ancho: 0.8 } };
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (!env) return;
  if (t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca.abierta = Math.max(p.boca.abierta, cl(e * 1.1 - 0.05) * k); }
  if (t >= t0 - 0.05 && t < t0 + env.length / 30 + 0.05) p.ojos.abiertos = Math.max(p.ojos.abiertos, 0.88);
};
const manoMundo = (per, lado, out = new THREE.Vector3()) => { per.raiz.updateMatrixWorld(true); return per.brazos[lado === "I" ? 0 : 1].mano.getWorldPosition(out); };
function aCuerpo(per, p, w) { per.poner(p); per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
const manoA = (per, p, w, k, lado = "D") => { if (k <= 0) return; const m = aCuerpo(per, p, w); const key = lado === "D" ? "manoD" : "manoI"; p[key] = p[key].map((v, i) => lerp(v, m[i], eio(Math.min(1, k)))); };
const giroHacia = (de, a) => Math.atan2(a.x - de.x, a.z - de.z);
function camino(pts, u) {
  const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z); L.push(d); tot += d; }
  let s = cl(u) * tot; for (let i = 0; i < L.length; i++) { if (s <= L[i] || i === L.length - 1) { const k = L[i] ? cl(s / L[i]) : 1; return { x: lerp(pts[i].x, pts[i + 1].x, k), z: lerp(pts[i].z, pts[i + 1].z, k), dir: Math.atan2(pts[i + 1].x - pts[i].x, pts[i + 1].z - pts[i].z) }; } s -= L[i]; }
}
const LEJOS = { x: 14, z: 7 };
const lejos = (t, dx = 0) => { const p = poseEn(t, [[0, { x: LEJOS.x + dx, z: LEJOS.z, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p; };
const SENTADO_Y = -0.17;
// ---- Gustavo ----
const MATE_MANO = { manoI: [0.16, 0.36, 0.3], codoI: [0.9, -0.6, -0.1] };   // el mate a la altura del pecho, en la izquierda
function poseGustavo(t, pa) {
  const hR = giroHacia(G0, RU0);
  const base = { x: G0.x, z: G0.z, giro: 0, ...aC(0, 0.05), ...CARA.neutra, ...BRAZOS.apoyado };
  if (pa === "P3") {
    // 7:45: abierto, solo, con el mate; mira al portón, después a cámara (a la nada)
    const p = poseEn(t, [[0, { ...base, giro: 0.1, ...aC(-0.45, 0.02), ...SECO, ...MATE_MANO }], [T.p3 + 0.75, { ...aC(0.0, 0.04), ...SECO, ojos: { abiertos: 0.82, tension: 0.2 } }, 0.35]]);
    p.t = t; return p;
  }
  if (t < P1) {
    // P4 · 8:30: Rulo entra mojado con la bolsa de la otra
    const hE = giroHacia(G0, E_C);
    const p = poseEn(t, [
      [0, { ...base, giro: hE * 0.5, ...aC(hE * 0.45, 0.02), ...CARA.neutra, cejas: { alto: 0.5, ang: 0.1 }, ...MATE_MANO }],
      [T.bolsa + 0.15, { giro: hR * 0.45, ...aC(hR * 0.4, 0.05), ...SECO }, 0.3],
      [T.p4g + 0.35, { ...aC(hR * 0.55, 0.38), ...SECO, ojos: { abiertos: 0.8, y: -0.8, x: hR * 0.4, tension: 0.2 } }, 0.32],   // mira la bolsa
      [T.g5 - 0.05, { ...aC(hR * 0.45, 0.04), ...SECO, cejas: { alto: 0.35, ang: -0.1, asim: 0.6 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.85 } }, 0.25],
      [T.g7 - 0.05, { ...aC(hR * 0.45, -0.03, 0.05), ...OFENDIDO }, 0.25],
      [T.g7 + LEN.g7 + 0.2, { ...aC(hR * 0.45, 0.02), ...SECO }, 0.3],
      [T.g9 - 0.1, { ...aC(hR * 0.35, 0.02, 0.06), ...DUDA, cejas: { alto: 0.6, ang: 0.5, asim: 0.3 }, ojos: { abiertos: 1, x: hR * 0.3 } }, 0.25],
    ]);
    p.t = t; bocaVoz(p, t, T.g5, ENV.g5, 0.55); bocaVoz(p, t, T.g7, ENV.g7, 0.55); bocaVoz(p, t, T.g9, ENV.g9, 0.55); return p;
  }
  if (t < T.q2) {
    // Q1 · esa tarde: corrige la ficha en la tablet (acostada en el mostrador), la toca con el índice
    const p = poseEn(t, [[0, { ...base, giro: -0.15, inclina: 0.06, ...aC(-0.1, 0.35), ...MEDIA, ojos: { abiertos: 0.85, y: -0.7, feliz: 0.2 } }], [T.g12 + 0.5, { ...aC(-0.1, 0.32), ...AMABLE, ojos: { abiertos: 0.85, y: -0.7, feliz: 0.3 } }, 0.3]]);
    const tap = (a) => sg(t, a - 0.18, a) * (1 - sg(t, a + 0.12, a + 0.3));
    const k = Math.max(tap(T.hor), tap(T.tel), tap(T.web), tap(T.guarda), 0.35);
    manoA(gustavo, p, TAB_POS.clone().add(V3(0.03, 0.06 + 0.05 * (1 - Math.max(tap(T.hor), tap(T.tel), tap(T.web), tap(T.guarda))), 0.06)), k, "D"); p.dedoD = 1;
    p.t = t; bocaVoz(p, t, T.g11, ENV.g11, 0.55); bocaVoz(p, t, T.g12, ENV.g12, 0.55); return p;
  }
  if (t < T.q4) {
    // Q3 · 7:55: la bolsa navy ya armada; la levanta, orgulloso: "Linda bolsa." · "Duerme hasta las diez."
    const p = poseEn(t, [
      [0, { ...base, giro: hR * 0.45, ...aC(hR * 0.4, 0.04), ...MEDIA }],
      [T.g16 - 0.05, { ...aC(hR * 0.4, -0.02, 0.04), ...ORGULLO }, 0.3],
      [T.r17 + 0.2, { ...aC(hR * 0.45, 0.02), ...FELIZ, boca: { sonrisa: 0.8, abierta: 0, ancho: 1.05 } }, 0.3],
      [T.r18 + 0.25, { ...aC(hR * 0.4, 0.04, 0.0), ...TRANQUI, cejas: { alto: 0.3, ang: 0.0, asim: 0.5 } }, 0.3],
      [T.g19 + 0.2, { ...aC(hR * 0.35, 0.02, 0.05), ...MEDIA }, 0.3],
    ]);
    const kb = sg(t, T.levanta - 0.25, T.levanta) * (1 - sg(t, T.q3k - 0.3, T.q3k));
    if (kb > 0) { p.manoD = lerp3(p.manoD, [-0.14, 0.62, 0.5], eio(kb)); p.codoD = [-1, -0.5, 0]; }
    p.t = t; bocaVoz(p, t, T.g16, ENV.g16, 0.6); bocaVoz(p, t, T.g19, ENV.g19, 0.55); return p;
  }
  // C · a cámara, de colega
  const p = poseEn(t, [[0, { ...base, giro: 0, ...aC(0.02, 0.02, 0.04), ...MEDIA }], [T.g20 + 0.6, { ...aC(0.04, 0.0, 0.0), ...AMABLE }, 0.4]]);
  p.ojos.x = 0.0; p.ojos.y = 0.05;
  p.t = t; bocaVoz(p, t, T.g20, ENV.g20, 0.6); return p;
}
const lerp3 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
// ---- Susana (el baño) ----
function poseSusana(t, pa) {
  if (t >= T.p3) return lejos(t);
  const hR = giroHacia(SB, RB);
  const p = poseEn(t, [
    [0, { x: SB.x, z: SB.z, giro: SB.giro, ...aC(-0.15, 0.12), ...SABIDA, ...BRAZOS.costado, manoD: [-0.3, 0.02, 0.12] }],
    [T.s2 - 0.05, { giro: hR * 0.85, ...aC(0.05, 0.05, 0.05), ...SABIDA, cejas: { alto: 0.6, ang: -0.1, asim: 0.5 } }, 0.25],
    [T.s2 + LEN.s2 + 0.2, { ...aC(0.1, 0.1), ...SABIDA }, 0.3],
    [T.cara + 0.05, { ...aC(0.1, 0.0), ...CARA.sorpresa, boca: { sonrisa: 0.0, abierta: 0.4, ancho: 0.7 } }, 0.12],
    [T.trapo + 0.3, { ...aC(0.05, 0.05), ...SABIDA, boca: { sonrisa: 0.35, abierta: 0, ancho: 0.95 } }, 0.3],
  ]);
  // le alcanza el trapo a Rulo
  const k = sg(t, T.trapo - 0.1, T.trapo + 0.3);
  if (k > 0) { manoA(susana, p, V3(RB.x + 0.42, 1.0, RB.z + 0.12), k, "I"); }
  p.t = t; bocaVoz(p, t, T.s2, ENV.s2, 0.5); return p;
}
// ---- Rulo ----
function poseRulo(t, pa) {
  if (t < T.p3) {
    // el baño: sentado en el balde, la izquierda tapando el caño, el celular en la derecha
    const hS = giroHacia(RB, SB) - RB.giro;
    const p = poseEn(t, [
      [0, { x: RB.x, y: SENTADO_Y, z: RB.z, giro: RB.giro, sentado: 1, inclina: 0.16, ...aC(-0.35, 0.25), ...CARA.neutra, ojos: { abiertos: 0.95, x: -0.4, y: -0.3 }, cejas: { alto: 0.55, ang: 0.4 }, ...BRAZOS.costado, manoD: [-0.12, 0.42, 0.38], codoD: [-0.8, -0.7, -0.1] }],
      [T.r1 + 1.2, { ...aC(-0.35, 0.22), ...CARA.neutra, cejas: { alto: 0.85, ang: 0.4 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.9 } }, 0.25],
      [T.s2 - 0.1, { ...aC(hS * 0.8, 0.0, 0.0), ...CARA.neutra, ojos: { abiertos: 1, x: 0.4 }, cejas: { alto: 0.6, ang: 0.3 } }, 0.3],
      [T.s2 + LEN.s2 + 0.05, { ...aC(hS * 0.6, 0.05), ...CARA.neutra, cejas: { alto: 0.9, ang: 0.45, asim: 0.3 }, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.85 } }, 0.25],
      // P2: acerca el celular a la nariz y toca "Llamar"; después lo sostiene adelante (altavoz)
      [T.nariz, { inclina: 0.24, ...aC(-0.2, 0.28), ...CARA.concentrada, ojos: { abiertos: 0.6, y: -0.9, x: -0.3 }, manoD: [-0.05, 0.56, 0.3] }, 0.35],
      [T.ring + 0.25, { inclina: 0.16, ...aC(-0.25, 0.12), ...CARA.neutra, ojos: { abiertos: 0.95, x: -0.3, y: -0.3 }, cejas: { alto: 0.5, ang: 0.4 }, manoD: [-0.12, 0.44, 0.4] }, 0.25],
      [T.v3 + CORTE.v3, { ...aC(-0.2, 0.1, -0.05), ...CARA.neutra, cejas: { alto: 0.85, ang: 0.6 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.85 } }, 0.3],
      [T.cara + 0.05, { inclina: 0.05, ...aC(-0.1, -0.25, -0.1), ...MOJADO }, 0.08],
      [T.cara + 0.9, { inclina: 0.1, ...aC(0.1, 0.0, -0.05), ...MOJADO, ojos: { abiertos: 0.45, tension: 0.4 } }, 0.35],
    ]);
    // la mano izquierda en el caño (se resbala en "tornillos")
    const res = sg(t, T.slip - 0.05, T.slip + 0.08) * (1 - sg(t, T.cara + 0.45, T.cara + 0.7));
    manoA(rulo, p, PIPE.clone().add(V3(-0.01 + 0.05 * res, 0.07 * res, 0.035 + 0.05 * res)), 1, "I");
    p.t = t; bocaVoz(p, t, T.r1, ENV.r1, 0.55); return p;
  }
  if (pa === "P3") return lejos(t, 2);
  if (t < P1) {
    // P4 · entra mojado con la bolsa roja en la derecha; la apoya: "Gustavo, ¿tenés teflón?" · "Abrías a las diez." · "Avisale a la señora."
    const hG = giroHacia(RU0, G0);
    const u = sg(t, T.p4 - 0.1, T.bolsa - 0.15), c = camino([E_A, E_B, E_C, RU0], u);
    const p = poseEn(t, [
      [0, { x: c.x, z: c.z, giro: c.dir, ...aC(0, 0.0), ...TRANQUI, ...BRAZOS.costado, manoD: [-0.3, -0.02, 0.06] }],
      [T.bolsa - 0.15, { giro: hG + 0.25, ...aC(-0.1, 0.02), ...TRANQUI }, 0.25],
      [T.bolsa + 0.25, { ...aC(-0.1, 0.0), ...TRANQUI, ...BRAZOS.apoyado, manoI: [0.29, -0.08, 0.04], codoI: null }, 0.25],
      [T.r6 - 0.05, { ...aC(-0.12, -0.02, 0.06), ...TRANQUI, cejas: { alto: 0.7, ang: 0.3 } }, 0.25],
      [T.g7 + 0.6, { ...aC(-0.1, 0.06), ...CARA.neutra, cejas: { alto: 0.95, ang: 0.4, asim: 0.4 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.85 } }, 0.3],
      [T.r8 - 0.05, { ...aC(-0.15, -0.02, 0.05), ...AMABLE, cejas: { alto: 0.6, ang: 0.3 } }, 0.25],
    ]);
    if (u > 0 && u < 1) { p.x = c.x; p.z = c.z; p.paso = 1; p.giro = c.dir; } else if (u >= 1) { p.x = RU0.x; p.z = RU0.z; }
    const k = sg(t, T.bolsa - 0.2, T.bolsa);
    if (k > 0 && k < 1) manoA(rulo, p, BOLSA_POS.clone().add(V3(0, BOLSA_R.userData.manija + 0.02, 0)), k, "D");
    p.t = t; bocaVoz(p, t, T.r4, ENV.r4, 0.55); bocaVoz(p, t, T.r6, ENV.r6, 0.55); bocaVoz(p, t, T.r8, ENV.r8, 0.55); return p;
  }
  if (t < T.q2 || t >= T.q4) return lejos(t, 2);
  if (t < T.q3) {
    // Q2 · la obra de Tito: el celular en las dos manos; "Gustavo. Abierto." contento
    const p = poseEn(t, [
      [0, { x: RT.x, z: RT.z, giro: RT.giro, ...aC(0.0, 0.32), ...CARA.neutra, ojos: { abiertos: 1, y: -0.7 }, ...BRAZOS.celular }],
      [T.t13 + 0.3, { ...aC(-0.45, 0.05), ...CARA.neutra, cejas: { alto: 0.5, ang: 0.2 } }, 0.3],
      [T.q2i, { ...aC(0.0, 0.32), ...CARA.neutra, ojos: { abiertos: 1, y: -0.7 } }, 0.25],
      [T.r14 - 0.05, { ...aC(-0.4, 0.0), ...FELIZ }, 0.25],
    ]);
    p.t = t; bocaVoz(p, t, T.r14, ENV.r14, 0.55); return p;
  }
  // Q3 · entra seco y contento, sin bolsa: "Y con teflón." · "¿Y la señora?"
  const hG = giroHacia(RU0, G0);
  const u = sg(t, T.q3 - 0.2, T.q3 + 0.75), c = camino([E_B, E_C, RU0], u);
  const p = poseEn(t, [
    [0, { x: c.x, z: c.z, giro: c.dir, ...aC(0, 0.0), ...FELIZ, ...BRAZOS.costado }],
    [T.q3 + 0.85, { giro: hG + 0.25, ...aC(-0.1, 0.02), ...FELIZ }, 0.25],
    [T.r17 - 0.05, { ...aC(-0.12, -0.02, 0.06), ...TRANQUI, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.05 } }, 0.25],
    [T.r18 - 0.05, { ...aC(-0.1, 0.0, 0.05), ...TRANQUI, cejas: { alto: 0.9, ang: 0.3, asim: 0.4 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1 } }, 0.25],
    [T.g19 + 0.4, { ...aC(-0.12, 0.02), ...FELIZ }, 0.3],
  ]);
  if (u > 0 && u < 1) { p.x = c.x; p.z = c.z; p.paso = 1; p.giro = c.dir; } else if (u >= 1) { p.x = RU0.x; p.z = RU0.z; }
  p.t = t; bocaVoz(p, t, T.r17, ENV.r17, 0.55); bocaVoz(p, t, T.r18, ENV.r18, 0.55); return p;
}
// ---- Tito (la obra) ----
function poseTito(t, pa) {
  if (!(pa === "Q2")) return lejos(t, 4);
  const hR = giroHacia(TT, RT) - TT.giro;
  const p = poseEn(t, [
    [0, { x: TT.x, z: TT.z, giro: TT.giro, ...aC(-0.3, 0.25), ...CARA.neutra, cejas: { alto: 0.4, ang: 0.4 }, ...BRAZOS.jarras }],
    [T.t13 - 0.05, { ...aC(hR * 0.8, 0.02), ...CARA.esperanza, cejas: { alto: 0.7, ang: 0.5 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.9 } }, 0.25],
  ]);
  p.t = t; bocaVoz(p, t, T.t13, ENV.t13, 0.6); return p;
}
