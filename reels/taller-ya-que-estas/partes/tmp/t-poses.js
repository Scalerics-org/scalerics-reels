// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const manoMundo = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const CODO_I = [0.9, -0.6, -0.1], CODO_D = [-0.9, -0.6, -0.1];
// una pose parada en `pos`, girada hacia `a` (con teatro hacia la cámara) y mirando `m` (mundo)
function parado(pos, t, cam, a, k, m, extra = {}, alto = 1.3, lim = 0.34) {
  const pr = BASE(pos.x, pos.z, 0, t);
  pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k);
  Object.assign(pr, mirar(pr.x, pr.z, pr.giro, m, alto, lim));
  return cara(pr, extra);
}
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
const VC = (c) => V3(c[0], c[1], c[2]);
const E_NEUTRA = { cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.1, ancho: 0.95 } };
const E_BIEN = { ojos: { feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.6, ancho: 1.04 } };
const E_SECO = { ojos: { abiertos: 0.68, feliz: 0 }, cejas: { alto: 0.0, ang: 0.1, asim: 0.35 }, boca: { sonrisa: -0.15, ancho: 0.88 } };
const E_ABAJO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.6, ang: 0.25 }, boca: { sonrisa: -0.05, ancho: 0.82 } };
const E_CANSADO = { ojos: { abiertos: 0.78, feliz: 0.1 }, cejas: { alto: 0.05, ang: 0.35 }, boca: { sonrisa: 0.1, ancho: 0.92 } };
const E_CURIOSO = { ojos: { abiertos: 1 }, cejas: { alto: 0.6, ang: 0.15, asim: 0.4 }, boca: { sonrisa: 0.0, ancho: 0.85 } };
const E_FELIZ = { ojos: { feliz: 0.45 }, cejas: { alto: 0.45, ang: 0.0 }, boca: { sonrisa: 0.8, ancho: 1.08 } };
const CINTURA = (pr) => { pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; pr.manoD = [-0.27, 0.06, 0.06]; pr.codoD = [-1, -0.1, -0.35]; };
const W2 = (p, y = 1.4) => V3(p.x, y, p.z);
const mirarA = (pr, m, lim = 0.4, alto = 1.35) => mirar(pr.x, pr.z, pr.giro, m, alto, lim);
const AC = (c) => ({ x: c[0], z: c[2] });
function poseOscar(t, pa) {
  if (pa === "P1" || pa === "Q1") {
    const pr = parado(OSC_1, t, CAM_0, WAL_1, 0.72, W2(WAL_1), pa === "P1" ? E_NEUTRA : E_BIEN); CINTURA(pr); return pr;
  }
  if (pa === "P1o") {
    const pr = parado(OSC_1, t, CAM_1O, WAL_1, 0.72, W2(WAL_1), { ojos: { feliz: 0.3 }, cejas: { alto: 0.25, ang: 0.05, asim: 0.3 }, boca: { sonrisa: 0.45, ancho: 1.0 } });
    CINTURA(pr); const u = Math.sin(Math.PI * sg(t, T.o3 - 0.05, T.o3 + 0.95)); pr.manoD = lerpV(pr.manoD, [-0.42, 0.34, 0.3], u); pr.codoD = lerpV(pr.codoD, [-1, -0.6, 0], u); SPK(pr, [T.o3, "o3", 0.65]); return pr;   // el gesto de "no es nada"
  }
  if (pa === "nunca") {
    // el susto: salta con el bocinazo (parte 1); en la parte 2 ya lo espera
    const t0 = pa === "P2b" ? T.boc : T.boc2, k = pa === "P2b" ? 1 : 0.35, u = sg(t, t0, t0 + 0.4);
    const pr = parado(OSC_B, t, CAM_2B, AP(0.2, 1.2), 0.72, AW(0.4, 1.2, 0.6), t > t0 && pa === "P2b" ? { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.95, ang: 0.3 }, boca: { sonrisa: -0.1, abierta: 0.35, ancho: 0.8 } } : E_NEUTRA);
    pr.y = 0.13 * k * Math.sin(Math.PI * u); const m = k * Math.sin(Math.PI * cl(u * 0.5 + (u >= 1 ? 0.5 : 0) * 0) ) * (1 - sg(t, t0 + 0.45, t0 + 0.75));
    pr.manoI = lerpV([0.29, -0.06, 0.08], [0.36, 0.42, 0.22], m); pr.manoD = lerpV([-0.29, -0.06, 0.08], [-0.36, 0.42, 0.22], m); pr.codoI = CODO_I; pr.codoD = CODO_D; return pr;
  }
  if (pa === "P2d" || pa === "Q3d") {
    const pr = parado(OSC_D, t, CAM_2D, AP(0.9, 0), 0.72, AW(0.9, 1.35, 0.0), pa === "P2d" ? E_CANSADO : E_BIEN, 1.35); CINTURA(pr); return pr;
  }
  if (pa === "P2o" || pa === "Q3o") {
    // ni lo mira: los ojos al frente, seco
    const k = pa === "P2o" ? "o9" : "o18", pr = parado(OSC_E, t, CAM_2O, AC(CAM_2O), 0, VC(CAM_2O), pa === "P2o" ? E_SECO : { ojos: { abiertos: 0.85, feliz: 0.2 }, cejas: { alto: 0.15, ang: 0.05, asim: 0.4 }, boca: { sonrisa: 0.4, ancho: 1.0 } }, 1.4);
    pr.giro += 0.12; CINTURA(pr); SPK(pr, [T[k], k, 0.55]); return pr;
  }
  if (pa === "P3") { const pr = parado(OSC_3, t, CAM_3, WAL_3, 0.72, W2(WAL_3), E_NEUTRA); CINTURA(pr); return pr; }
  if (pa === "P3o") {
    const pr = parado(OSC_3, t, CAM_3O, WAL_3, 0.72, W2(WAL_3), E_CANSADO); CINTURA(pr);
    const u = Math.sin(Math.PI * sg(t, T.o11 + CORTE.o11 - 0.1, T.o11 + CORTE.o11 + 1.0)); pr.manoD = lerpV(pr.manoD, [-0.42, 0.34, 0.3], u); pr.codoD = lerpV(pr.codoD, [-1, -0.6, 0], u);
    SPK(pr, [T.o11, "o11", 0.6]); return pr;
  }
  if (pa === "P3m") { const pr = parado(OSC_3, t, CAM_3M, MAX_3, 0.72, W2(MAX_3), E_NEUTRA); CINTURA(pr); return pr; }
  if (pa === "P3x") {
    const pr = parado(OSC_3, t, CAM_3O, WAL_3, 0.75, W2(WAL_3), { ojos: { abiertos: 0.7, feliz: 0 }, cejas: { alto: 0.05, ang: 0.45 }, boca: { sonrisa: -0.35, ancho: 0.86 } });
    const u = eio(sg(t, T.p3x + 0.04, T.p3x + 0.26)); const mx = mirarMix(mirarA(pr, W2(WAL_3)), mirarA(pr, VC(CAM_3O)), u); pr.cabeza = mx.cabeza; pr.ojos = { ...pr.ojos, ...mx.ojos }; CINTURA(pr); return pr;
  }
  if (pa === "Q1o") {
    const pr = parado(OSC_1, t, CAM_Q1O, MAX_1, 0.72, W2(MAX_1), E_BIEN); CINTURA(pr); SPK(pr, [T.o15, "o15", 0.65]); return pr;
  }
  if (pa === "Q5") { const pr = parado(OSC_5, t, CAM_5, WAL_5, 0.72, W2(WAL_5B), E_BIEN); return pr; }
  if (pa === "Q5o" || pa === "Q5p") {
    const pr = parado(OSC_5, t, CAM_5O, WAL_5B, 0.72, W2(WAL_5B), pa === "Q5o" ? { ojos: { abiertos: 0.85, feliz: 0.25 }, cejas: { alto: 0.2, ang: 0.0, asim: 0.5 }, boca: { sonrisa: 0.4, ancho: 1.0 } } : { ojos: { abiertos: 0.75, feliz: 0.1 }, cejas: { alto: 0.05, ang: 0.0, asim: 0.55 }, boca: { sonrisa: 0.25, ancho: 0.95 } });
    CINTURA(pr); SPK(pr, [T.o21, "o21", 0.6], [T.o22, "o22", 0.6]); return pr;
  }
  if (pa === "C") {
    const pr = parado(OSC_C, t, CAM_C, AC(CAM_C), 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.4);
    pr.manoD = [-0.28, 0.46, 0.32]; pr.codoD = [-1, -0.7, 0]; SPK(pr, [T.o24, "o24", 0.6]); return pr;
  }
  return null;
}
function poseMaxi(t, pa) {
  if (pa === "P2d" || pa === "Q3d") {
    const t0 = pa === "P2d" ? T.m8 : T.m8b, pr = parado(MAX_D, t, CAM_2D, AP(0.9, 0), 0.72, AW(0.9, 1.35, 0), E_CURIOSO, 1.35);
    pr.inclina = 0.1; const u = eio(sg(t, t0 - 0.25, t0)); const mx = mirarMix(mirarA(pr, AW(0.9, 1.35, 0)), mirarA(pr, W2(OSC_D)), u); pr.cabeza = mx.cabeza; pr.ojos = { ...pr.ojos, ...mx.ojos };
    SPK(pr, [t0, "m8", 0.7]); return pr;
  }
  if (pa === "P3") return parado(MAX_3, t, CAM_3, OSC_3, 0.72, W2(OSC_3), E_NEUTRA);
  if (pa === "P3m") {
    // mira el carrito, y de ahí a Óscar
    const bid = CARRO.localToWorld(V3(0.2, CAR_H + 0.15, 0)), pr = parado(MAX_3, t, CAM_3M, AC(CAM_3M), 0, bid, E_ABAJO);
    pr.giro += 0.12; const u = eio(sg(t, T.m12 + 0.5, T.m12 + 0.8)); const mx = mirarMix(mirarA(pr, bid), mirarA(pr, W2(OSC_3), 0.75), u); pr.cabeza = mx.cabeza; pr.ojos = { ...pr.ojos, ...mx.ojos }; cara(pr, E_ABAJO);
    SPK(pr, [T.m12, "m12", 0.65]); return pr;
  }
  if (pa === "Q1o") { const pr = parado(MAX_1, t, CAM_Q1O, OSC_1, 0.72, W2(OSC_1), E_BIEN); return pr; }
  return null;
}
// ---- Walter: de pie, al volante, asomado, detrás del vidrio, y la caída del asiento ----
const ESC_W = 0.84;
const EJE_A = V3(Math.cos(CARW.giro), 0, -Math.sin(CARW.giro));   // hacia afuera
function poseWalter(t, pa) {
  if (pa === "P1" || pa === "Q1") {
    const t0 = pa === "P1" ? T.w2 : T.w2b;
    const pr = parado(WAL_1, t, CAM_0, OSC_1, 0.86, W2(OSC_1), { cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.45, ancho: 1.02 } });
    if (pa === "P1") { const g = Math.sin(Math.PI * sg(t, T.giro, T.w2 + 0.2)); pr.giro -= 1.15 * g; pr.paso = 0.7 * g; }
    if (LIMPIO) t = t0 + 0.75;
    const u = eio(sg(t, t0 - 0.02, t0 + 0.28)); pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.34, 0.6, 0.24], u); pr.codoD = lerpV([-0.6, -0.8, -0.2], [-1, -0.7, 0], u); pr.dedoD = u;
    SPK(pr, [T.w1, "w1", 0.7], [T.w2, "w2", 0.7], [T.w2b, "w2", 0.7]); return pr;
  }
  if (["P2a", "Q3a", "P2c", "Q3c"].includes(pa)) {
    // asomado por la ventanilla, las dos manos en el borde
    const cam = pa === "P2a" || pa === "Q3a" ? CAM_2A : CAM_2C, p0 = cam === CAM_2A ? AP(0.62, -0.12) : AP(0.53, 0.02), pr = BASE(p0.x, p0.z, 0, t); pr.sentado = 1; pr.y = 0.17;
    pr.giro = giroA(pr.x, pr.z, cam[0], cam[2]) + (cam === CAM_2A ? -0.1 : -0.05); pr.inclina = 0.2;
    Object.assign(pr, mirarA(pr, AW(2.4, 1.45, cam === CAM_2A ? 1.4 : -0.4), 0.6)); pr.cabeza.asiente -= 0.24;
    const caida = pa === "P2c" ? T.crac : T.crac2, suelta = pa === "P2c" || pa === "Q3c" ? sg(t, caida, caida + 0.08) : 0;
    const mD = manoMundo(walter, pr, AW(0.98, 1.05, cam === CAM_2A ? 0.12 : 0.27)), mI = manoMundo(walter, pr, AW(0.98, 1.05, cam === CAM_2A ? -0.32 : -0.2));
    pr.manoD = lerpV(mD, [-0.3, 0.52, 0.2], suelta); pr.codoD = [-0.5, -0.3, -0.9]; pr.manoI = lerpV(mI, [0.3, 0.52, 0.2], suelta); pr.codoI = [0.4, -0.3, -0.9];
    cara(pr, suelta > 0 ? { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.95, ang: 0.3 }, boca: { sonrisa: 0, abierta: 0.4, ancho: 0.8 } } : E_FELIZ);
    SPK(pr, [T.w4, "w4", 0.7], [T.w5, "w5", 0.7]); return pr;
  }
  if (["P2b", "Q3b"].includes(pa)) {
    const p0 = AP(0.44, 0.0), pr = BASE(p0.x, p0.z, CARW.giro, t); pr.sentado = 1; pr.y = 0.17; cara(pr, E_FELIZ);
    pr.manoI = [0.15, 0.3, 0.42]; pr.manoD = [-0.15, 0.3, 0.42]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr;
  }
  if (["P2d", "Q3d", "P2o", "Q3o"].includes(pa)) {
    // detrás del vidrio cerrado: habla y no se oye
    const cam = pa.endsWith("d") ? CAM_2D : CAM_2O, t0 = pa[0] === "P" ? T.w7 : T.w7b, p0 = AP(0.5, -0.02), pr = BASE(p0.x, p0.z, 0, t); pr.sentado = 1; pr.y = 0.2; pr.giro = giroA(pr.x, pr.z, cam[0], cam[2]);
    Object.assign(pr, mirarA(pr, VC(cam), 0.6)); pr.cabeza.asiente = 0.02 + 0.05 * Math.sin(t * 7); cara(pr, E_FELIZ); pr.manoI = [0.2, 0.1, 0.25]; pr.manoD = [-0.2, 0.1, 0.25]; pr.codoI = CODO_I; pr.codoD = CODO_D;
    SPK(pr, [t0, "w7", 1.0]); return pr;
  }
  if (pa === "P3") { const pr = parado(WAL_3, t, CAM_3, OSC_3, 0.72, W2(OSC_3), E_FELIZ); SPK(pr, [T.w10, "w10", 0.7]); return pr; }
  if (pa === "P3w") {
    const pr = parado(WAL_3, t, CAM_3W, OSC_3, 0.72, W2(OSC_3), { ojos: { abiertos: 1 }, cejas: { alto: 0.7, ang: 0.35 }, boca: { sonrisa: 0.25, ancho: 0.98 } }); SPK(pr, [T.w13, "w13", 0.7]); return pr;
  }
  if (pa === "Q5") {
    // saluda y se va para la puerta de su auto
    const g = eio(sg(t, T.seva - 0.05, T.seva + 0.3)), k = sg(t, T.seva + 0.1, T.q5o + 1.1), pos = { x: lerp(WAL_5.x, WAL_5B.x, k), z: lerp(WAL_5.z, WAL_5B.z, k) };
    const pr = parado(pos, t, CAM_5, OSC_5, 0.72, W2(OSC_5), E_FELIZ); const g1 = giroA(WAL_5.x, WAL_5.z, WAL_5B.x, WAL_5B.z);
    pr.giro = pr.giro + ang(g1 + 0.35 - pr.giro) * g; pr.paso = 0.8 * g; pr.cabeza.giro *= 1 - 0.5 * g;
    const u = eio(sg(t, T.w20 + 0.55, T.w20 + 0.8)) * (1 - eio(sg(t, T.seva + 0.02, T.seva + 0.26))); pr.manoI = lerpV([0.29, -0.08, 0.05], [0.5, 0.56, 0.14], u); pr.codoI = lerpV([0.6, -0.8, -0.2], [1, -0.7, 0], u); SPK(pr, [T.w20, "w20", 0.7]); return pr;
  }
  if (pa === "Q5e") {
    // de espaldas, frente a la puerta: frena y se da vuelta
    const u = eio(sg(t, T.q5e + 0.26, T.q5e + 0.62)), pr = BASE(WAL_5B.x, WAL_5B.z, 0, t), g0 = giroA(WAL_5B.x, WAL_5B.z, AP(0, 0.25).x, AP(0, 0.25).z), g1 = giroA(WAL_5B.x, WAL_5B.z, CAM_5E[0], CAM_5E[2]) + 0.15;
    pr.giro = g0 + ang(g1 - g0) * u; pr.paso = 0.4 * Math.sin(Math.PI * sg(t, T.q5e + 0.26, T.q5e + 0.62)); cara(pr, E_CURIOSO); Object.assign(pr, { cabeza: { giro: 0.35 * Math.sin(Math.PI * u) * Math.sign(ang(g1 - g0)), asiente: 0, ladea: 0.02 } }); return pr;
  }
  if (pa === "Q5w") { const pr = parado(WAL_5B, t, CAM_5W, OSC_5, 0.95, W2(OSC_5), E_FELIZ, 1.3, 0.22); pr.cabeza.asiente += -0.08 * Math.abs(Math.sin((t - T.w23) * 9)) * (1 - sg(t, T.w23 + 0.9, T.w23 + 1.2)); SPK(pr, [T.w23, "w23", 0.8]); return pr; }
  return null;
}
// la caída: el respaldo se vence y Walter rota hacia atrás (hacia la cola del auto) y baja. u: 0 sentado, 1 acostado
function caerWalter(u) {
  if (u <= 0) return;
  const cad = AW(0.4, 0.6, -0.05), q = new THREE.Quaternion().setFromAxisAngle(EJE_A, -1.42 * u), r = walter.raiz;
  r.position.sub(cad).applyQuaternion(q).add(cad).add(EJE_A.clone().multiplyScalar(-0.3 * Math.min(1, u * 3.5))); r.position.y -= 0.5 * u; r.quaternion.premultiply(q); r.updateMatrixWorld(true);
}
