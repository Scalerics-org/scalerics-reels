// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const manoMundo = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const CODO_I = [0.9, -0.6, -0.1], CODO_D = [-0.9, -0.6, -0.1];
// una pose parada en `pos`, girada hacia `a` (con teatro hacia la cámara) y mirando `m` (mundo)
function parado(pos, t, cam, a, k, m, extra = {}, alto = 1.3, lim = 0.9) {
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
const arribaAuto = (pr, u) => { pr.cabeza = { giro: pr.cabeza.giro * (1 - u) + 0.1 * u, asiente: lerp(pr.cabeza.asiente, -0.42, u), ladea: 0.02 }; pr.ojos = { ...pr.ojos, x: pr.ojos.x * (1 - u), y: lerp(pr.ojos.y, 0.75, u) }; };
function poseOscar(t, pa) {
  if (pa === "Q2r") {
    // vuelve a lo suyo: el destornillador en la derecha, la izquierda apoyada en la columna del elevador, mira el auto
    const pr = parado(OSC_2R, t, CAM_Q2R, { x: CAM_Q2R[0], z: CAM_Q2R[2] }, 0, V3(-2.4, 1.4, 1), E_BIEN, 1.35);
    arribaAuto(pr, 0.85); pr.manoI = manoMundo(oscar, pr, V3(COL[1] - 0.12, 1.24, LZ + 0.25)); pr.codoI = [0.8, -0.8, 0.1];
    pr.manoD = [-0.36, 0.62 + 0.015 * Math.sin(t * 9), 0.3]; pr.codoD = [-1, -0.6, 0]; return pr;
  }
  if (pa === "P1" || pa === "Q2") {
    // debajo del auto, trabajando: la izquierda arriba en la panza, la derecha estirada hacia la cámara con la palma abierta
    const pr = parado(OSC_1, t, CAM_0, { x: CAM_0[0], z: CAM_0[2] }, 0, V3(-2.5, 1.35, 1.2), E_NEUTRA, 1.35);
    pr.giro += 0.1;
    const t0 = pa === "P1" ? T.o1 : T.o1b;
    // mira el auto y gira la cabeza hacia el que tenga la llave
    if (pa !== "Q2r") arribaAuto(pr, 0.55 * (1 - eio(sg(t, t0 + 0.1, t0 + 0.4))));
    else { arribaAuto(pr, eio(sg(t, T.q2r + 0.1, T.q2r + 0.45))); Object.assign(pr, cara(pr, E_BIEN)); }
    pr.manoD = pa === "Q2r" ? [-0.27, 0.84 + 0.02 * Math.sin(t * 9), 0.2] : [-0.3, 0.9 + 0.012 * Math.sin(t * 9), 0.16]; pr.codoD = [-1, -0.2, 0.2];
    const u = pa === "Q2r" ? 1 - eio(sg(t, T.q2r + 0.02, T.q2r + 0.4)) : 1;
    pr.manoI = lerpV([0.27, 0.92, 0.2], [0.27, 0.2, 0.56], u); pr.manoI[0] += 0.2 * Math.sin(Math.PI * u); pr.codoI = lerpV([1, -0.2, 0.2], [0.8, -0.8, 0], u);
    if (LIMPIO) { pr.manoI = [0.4, 0.52, 0.42]; pr.codoI = [0.8, -0.8, 0]; }   // la portada: la palma más arriba
    if (pa !== "Q2r") { const b = Math.sin(Math.PI * 2 * sg(t, t0 + 0.45, t0 + 0.95)); pr.manoI[1] += 0.035 * b; }   // "dame"
    SPK(pr, [t0, "o1", 0.7]); return pr;
  }
  if (pa === "P1m") {
    const pr = parado(OSC_1M, t, CAM_1M, MAX_1M, 0.95, V3(MAX_1M.x, 1.35, MAX_1M.z), E_NEUTRA);
    pr.manoI = [0.29, -0.06, 0.08]; pr.manoD = [-0.29, -0.06, 0.08]; return pr;
  }
  if (pa === "P1o") {
    // baja la vista y lo dice seco
    const pr = parado(OSC_1, t, CAM_1O, MAX_1, 0.8, V3(MAX_1.x, 1.35, MAX_1.z), E_SECO);
    const u = eio(sg(t, T.p1o + 0.02, T.p1o + 0.24)), v = eio(sg(t, T.o3 + 0.35, T.o3 + 0.6));
    Object.assign(pr, mirarMix(mirarMix(mirar(pr.x, pr.z, pr.giro, V3(MAX_1.x, 1.35, MAX_1.z), 1.3, 0.6), mirar(pr.x, pr.z, pr.giro, V3(-2.3, 1.05, -0.2), 1.35, 0.6), u), mirar(pr.x, pr.z, pr.giro, VC(CAM_1O), 1.35, 0.6), v));
    cara(pr, E_SECO);
    pr.manoI = [0.29, -0.06, 0.08]; pr.manoD = [-0.29, -0.06, 0.08]; SPK(pr, [T.o3, "o3", 0.5]); return pr;
  }
  if (pa === "P2b") {
    // las manos en la cintura, mira el auto trabado; al final mira el reloj
    const pr = parado(OSC_2, t, CAM_2B, { x: RELOJ.position.x, z: 0.6 }, 0.6, V3(-1.9, 1.4, 1), { ojos: { abiertos: 0.8 }, cejas: { alto: 0.3, ang: 0.45 }, boca: { sonrisa: -0.35, ancho: 0.9 } });
    const u = eio(sg(t, T.p2b + 0.35, T.p2b + 0.65)); const a = { cabeza: { ...pr.cabeza }, ojos: { ...pr.ojos } };
    const b = mirar(pr.x, pr.z, pr.giro, V3(RELOJ.position.x, 2.2, RELOJ.position.z + 1.6), 1.35, 0.5);
    arribaAuto(a, 0.9); const mx = mirarMix(a, b, u); pr.cabeza = mx.cabeza; pr.ojos = { ...pr.ojos, ...mx.ojos };
    pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; pr.manoD = [-0.27, 0.06, 0.06]; pr.codoD = [-1, -0.1, -0.35]; return pr;
  }
  if (pa === "P2r") {
    const pr = parado({ x: -2.95, z: -1.5 }, t, CAM_2R, { x: -2.4, z: 2 }, 0.8, V3(-2.6, 2.4, -0.6), { ojos: { abiertos: 0.7 }, cejas: { alto: 0.25, ang: 0.6 }, boca: { sonrisa: -0.45, ancho: 0.92 } });
    arribaAuto(pr, 0.75); pr.manoI = [-0.1, 0.22, 0.25]; pr.manoD = [0.1, 0.17, 0.27]; pr.codoI = [0.9, -0.7, 0.2]; pr.codoD = [-0.9, -0.7, 0.2]; return pr;
  }
  if (pa === "P3o" || pa === "Q3o") {
    const w = V3(1.4, 1.35, -1.75);
    const pr = parado(OSC_3, t, CAM_3O, w, 0.6, w, pa === "P3o" ? E_NEUTRA : { ...E_BIEN, cejas: { alto: 0.3, ang: 0.05, asim: 0.5 }, boca: { sonrisa: 0.75, ancho: 1.06 } }, 1.3);
    pr.manoI = [0.29, -0.08, 0.05]; pr.manoD = [-0.22, 0.18, 0.3]; pr.codoD = CODO_D;
    if (pa === "P3o") { pr.manoD = [-0.27, 0.06, 0.06]; pr.codoD = [-1, -0.1, -0.35]; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; }
    else { pr.manoI = [0.2, 0.34, 0.4]; pr.codoI = CODO_I; pr.manoD = [-0.29, -0.08, 0.05]; pr.codoD = null; }
    SPK(pr, [T.o8, "o8", 0.65], [T.o18, "o18", 0.6]); return pr;
  }
  if (["P3h", "P3c", "P3n", "P3x"].includes(pa)) {
    const cam = pa === "P3h" ? CAM_3H : pa === "P3n" ? CAM_3N : CAM_3C;
    const motor = V3(0.5, 0.95, -0.55);
    const pr = parado(pa === "P3n" ? { x: OSC_H.x - 0.12, z: OSC_H.z } : OSC_H, t, cam, { x: OSC_H.x + 0.1, z: -2 }, 0.3, motor, E_ABAJO, 1.35);
    pr.inclina = pa === "P3h" ? 0.16 : 0.05;
    if (pa === "P3h") {
      pr.manoI = [0.3, 0.05, 0.3]; pr.manoD = [-0.3, 0.05, 0.3]; pr.codoI = CODO_I; pr.codoD = CODO_D;
      // la pausa: los ojos van del motor a Maxi
      const v = eio(sg(t, T.p3i - 0.42, T.p3i - 0.18)); Object.assign(pr, { ojos: { ...pr.ojos, x: lerp(pr.ojos.x, 0.65, v), y: lerp(pr.ojos.y, -0.1, v) } });
    }
    const nueva = [0.3, 0.6, 0.36];
    if (pa === "P3c") { const m = mirar(pr.x, pr.z, pr.giro, motor, 1.35, 0.6), h = mirar(pr.x, pr.z, pr.giro, V3(MAX_H.x, 1.4, MAX_H.z - 0.6), 1.35, 0.7); Object.assign(pr, mirarMix(m, h, eio(sg(t, T.p3c + 0.02, T.o11)))); cara(pr, E_SECO); pr.manoI = nueva; pr.codoI = CODO_I; SPK(pr, [T.o11, "o11", 0.6]); }
    if (pa === "P3n") { Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(WAL_N.x, 1.4, WAL_N.z - 0.55), 1.35, 0.8)); cara(pr, E_SECO); pr.manoI = [0.12, 0.34, 0.45]; pr.codoI = CODO_I; }
    if (pa === "P3x") { const u = eio(sg(t, T.p3x, T.p3x + 0.16)); Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(WAL_N.x, 1.4, 0.4), 1.35, 0.8), mirar(pr.x, pr.z, pr.giro, VC(CAM_3C), 1.35, 0.8), u)); cara(pr, { ojos: { abiertos: 0.62, feliz: 0 }, cejas: { alto: 0.05, ang: 0.1, asim: 0.55 }, boca: { sonrisa: -0.3, ancho: 0.86 } }); pr.manoI = nueva; pr.codoI = CODO_I; }
    return pr;
  }
  if (pa === "Q5" ) return null;
  if (pa === "Q5p" || pa === "Q5o") {
    const w = V3(1.4, 1.35, Z_SALE);
    const pr = parado(OSC_5, t, pa === "Q5p" ? CAM_5P : CAM_5O, { x: w.x, z: w.z }, 0.6, w, E_NEUTRA, 1.35);
    if (pa === "Q5p") { const u = eio(sg(t, T.q5p + 0.16, T.q5p + 0.42)); Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, w, 1.35, 0.6), mirar(pr.x, pr.z, pr.giro, V3(MAX_5.x, 1.4, MAX_5.z - 0.35), 1.35, 0.8), u)); cara(pr, { ...E_SECO, ojos: { abiertos: 0.85 } }); }
    else { cara(pr, { ojos: { abiertos: 0.75, feliz: 0.35 }, cejas: { alto: 0.3, ang: 0.35 }, boca: { sonrisa: 0.55, ancho: 1.02 } }); pr.manoI = [0.38 + 0.04 * Math.sin(t * 13), 0.56, 0.26]; pr.codoI = [1, -0.7, 0]; }
    SPK(pr, [T.o21, "o21", 0.6]); return pr;
  }
  if (pa === "C") {
    const pr = parado(OSC_C, t, CAM_C, { x: CAM_C[0], z: CAM_C[2] }, 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.4);
    pr.manoI = [0.46, 0.42, 0.22]; pr.codoI = [1, -0.7, 0]; pr.manoD = [-0.29, -0.06, 0.08];   // (r1) sin la llave en la mano: muestra el panel completo
    SPK(pr, [T.o22, "o22", 0.6]); return pr;
  }
  return null;
}
function poseMaxi(t, pa) {
  if (pa === "P1m") {
    // mira el panel y se vuelve a Óscar encogiéndose de hombros
    const pr = parado(MAX_1M, t, CAM_1M, OSC_1M, 0.62, V3(OSC_1M.x, 1.35, OSC_1M.z), { cejas: { alto: 0.55, ang: 0.25 }, boca: { sonrisa: 0.25, ancho: 0.98 } }, 1.35);
    const u = Math.sin(Math.PI * sg(t, T.m2 + 0.05, T.m2 + 0.95)); pr.manoI = lerpV([0.29, -0.08, 0.05], [0.42, 0.22, 0.24], u); pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.42, 0.22, 0.24], u); pr.codoI = CODO_I; pr.codoD = CODO_D;
    SPK(pr, [T.m2, "m2", 0.65]); return pr;
  }
  if (pa === "P2m") {
    const k = eo(sg(t, T.p2m - 0.35, T.p2m + 0.4));
    const pr = parado({ x: lerp(1.5, MAX_2.x, k), z: lerp(-3.6, MAX_2.z, k) }, t, CAM_2M, { x: CAM_2M[0], z: CAM_2M[2] }, 0, V3(0.2, 1.4, -0.2), { ojos: { feliz: 0.2 }, cejas: { alto: 0.5, ang: 0.2 }, boca: { sonrisa: 0.35, ancho: 1.0 } }, 1.35, 0.5);
    pr.paso = 1 - sg(t, T.p2m + 0.25, T.p2m + 0.4);
    pr.manoD = [-0.36, 0.36, 0.34]; pr.codoD = [-1, -0.7, 0]; SPK(pr, [T.m6, "m6", 0.65]); return pr;
  }
  if (["P3h", "P3m", "P3n"].includes(pa)) {
    const cam = pa === "P3h" ? CAM_3H : pa === "P3m" ? CAM_3M : CAM_3N, motor = V3(0.55, 0.95, -0.55);
    const pr = parado(pa === "P3n" ? { x: MAX_H.x + 0.12, z: MAX_H.z } : MAX_H, t, cam, { x: MAX_H.x - 0.1, z: -2 }, 0.3, motor, E_ABAJO, 1.35); pr.inclina = pa === "P3h" ? 0.16 : 0.05;
    pr.manoI = [0.29, -0.02, 0.2]; pr.manoD = [-0.29, -0.02, 0.2]; pr.codoI = CODO_I; pr.codoD = CODO_D;
    if (pa === "P3h") { const v = eio(sg(t, T.p3i - 0.34, T.p3i - 0.12)); Object.assign(pr, { ojos: { ...pr.ojos, x: lerp(pr.ojos.x, -0.6, v), y: lerp(pr.ojos.y, -0.1, v) } }); }
    if (pa === "P3m") { const u = eio(sg(t, T.m10 + 0.5, T.m10 + 0.85)); Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, motor, 1.35, 0.7), mirar(pr.x, pr.z, pr.giro, V3(OSC_H.x, 1.4, OSC_H.z - 0.7), 1.35, 0.7), u)); cara(pr, E_ABAJO); const v = eio(sg(t, T.m10 + 0.35, T.m10 + 0.7)); pr.manoD = lerpV(pr.manoD, [-0.2, 0.12, 0.5], v); pr.dedoD = v; }
    if (pa === "P3n") { Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(WAL_N.x, 1.4, WAL_N.z - 0.55), 1.35, 0.8)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.75, ang: 0.2 }, boca: { sonrisa: 0.0, ancho: 0.8 } }); }
    SPK(pr, [T.m10, "m10", 0.65]); return pr;
  }
  if (pa === "Q1") {
    // descuelga la 10 con la derecha y le pasa el lector (izquierda)
    const s = SLOT[10], pr = parado(MAX_Q1, t, CAM_Q1, { x: s.x, z: s.z + 0.3 }, 0.55, V3(s.x + 0.1, 1.25, s.z + 1.0), E_BIEN, 1.35);
    const sac = eio(sg(t, T.saca, T.saca + 0.4)), ida = eio(sg(t, T.q1 - 0.1, T.saca - 0.02));
    const enP = V3(s.x + 0.03, s.y, s.z + 0.07), fr = V3(-2.18, 1.32, -3.8);
    const dest = enP.clone().lerp(fr, sac); pr.manoI = lerpV([0.25, 0.2, 0.35], manoMundo(maxi, pr, dest), ida); pr.codoI = [0.7, -0.8, 0.2];
    const le = eio(sg(t, T.scan - 0.42, T.scan - 0.08)); pr.manoD = lerpV([-0.28, 0.05, 0.25], manoMundo(maxi, pr, V3(-2.62, 0.98, -3.5)), le); pr.codoD = CODO_D;
    return pr;
  }
  if (pa === "Q2m") {
    const pr = parado(MAX_Q2, t, CAM_Q2M, { x: MAX_Q2.x + 0.1, z: -2 }, 0.42, V3(CAM_Q2M[0] - 0.6, 1.45, CAM_Q2M[2] - 0.7), { ojos: { feliz: 0.35 }, cejas: { alto: 0.4, ang: 0.0 }, boca: { sonrisa: 0.75, ancho: 1.08 } }, 1.35, 1.0);
    const u = eio(sg(t, T.q2m - 0.35, T.q2m + 0.02)); pr.manoI = lerpV([0.28, 0.1, 0.4], [0.56, 0.3, 0.12], u); pr.codoI = [1, -0.6, 0]; pr.manoD = [-0.28, 0.05, 0.38]; pr.codoD = CODO_D;
    SPK(pr, [T.m14, "m14", 0.65]); return pr;
  }
  if (pa === "Q3m") {
    const k = eo(sg(t, T.q3m - 0.12, T.q3m + 0.24));
    const pr = parado({ x: lerp(MAX_Q3.x + 0.14, MAX_Q3.x, k), z: MAX_Q3.z }, t, CAM_Q3M, { x: CAM_Q3M[0], z: CAM_Q3M[2] }, 0, V3(1.0, 1.4, -1.9), { ojos: { abiertos: 1 }, cejas: { alto: 0.7, ang: 0.35 }, boca: { sonrisa: 0.15, ancho: 1.0 } }, 1.35);
    pr.paso = 1 - k; pr.manoD = [-0.3, 0.42, 0.46]; pr.codoD = [-1, -0.7, 0]; pr.manoI = [0.3, 0.1, 0.2]; pr.codoI = CODO_I; SPK(pr, [T.m16, "m16", 0.7]); return pr;
  }
  if (pa === "Q5p") {
    const w = V3(1.4, 1.35, Z_SALE), pr = parado(MAX_5, t, CAM_5P, { x: w.x, z: w.z }, 0.6, w, { cejas: { alto: 0.5, ang: 0.2 }, boca: { sonrisa: 0.05, ancho: 0.85 } }, 1.35);
    const u = eio(sg(t, T.q5p + 0.2, T.q5p + 0.46)); const mx = mirarMix(mirar(pr.x, pr.z, pr.giro, w, 1.35, 0.6), mirar(pr.x, pr.z, pr.giro, V3(OSC_5.x, 1.4, OSC_5.z - 0.35), 1.35, 0.8), u); pr.cabeza = mx.cabeza; pr.ojos = { ...pr.ojos, ...mx.ojos }; return pr;
  }
  return null;
}
// Walter: asomado por la ventanilla de su auto (escala 0,8), al volante, o de pie entre los dos (P3n)
const ESC_W = 0.8;
function poseWalter(t, pa, zAuto) {
  if (["P3w", "P3v", "Q3w", "Q5v", "Q5w"].includes(pa)) {
    const pr = BASE(CARW.x + 0.62, zAuto + 0.02, 0, t); pr.sentado = 1; pr.y = 0.2;
    const cam = pa.startsWith("Q5") ? CAM_5V : CAM_3W, o = pa.startsWith("Q5") ? V3(OSC_5.x + 0.9, 1.4, OSC_5.z) : V3(OSC_3.x + 0.1, 1.45, OSC_3.z);
    pr.giro = giroA(pr.x, pr.z, cam[0], cam[2]) + 0.12; pr.inclina = 0.3;
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, o, 1.35, 0.6)); pr.cabeza.asiente -= 0.26;
    pr.manoD = manoMundo(walter, pr, V3(CARW.x + 1.0, 1.06, zAuto + 0.3)); pr.codoD = [-1, 0.1, -0.4]; pr.manoI = manoMundo(walter, pr, V3(CARW.x + 1.0, 1.06, zAuto - 0.22)); pr.codoI = [1, 0.1, -0.4];   // las manos en el borde de la ventanilla
    if (pa === "P3w") cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.6, ang: 0.55 }, boca: { sonrisa: 0.1, ancho: 0.95 } });
    if (pa === "P3v") cara(pr, { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.55, ang: 0.15 }, boca: { sonrisa: 0.4, ancho: 1.0 } });
    if (pa === "Q3w") cara(pr, { ojos: { abiertos: 0.95 }, cejas: { alto: 0.5, ang: 0.65 }, boca: { sonrisa: -0.15, ancho: 0.95 } });
    if (pa === "Q5v" || pa === "Q5w") {
      cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.65, ang: pa === "Q5w" ? 0.95 : 0.5 }, boca: { sonrisa: pa === "Q5w" ? -0.35 : -0.05, ancho: 0.9 } });
      if (pa === "Q5w") pr.y -= 0.06;
      if (pa === "Q5v") { pr.cabeza.giro = 0.12; const u = eio(sg(t, T.q5v - 0.3, T.q5v - 0.02)); pr.manoI = lerpV(pr.manoI, [0.35, 0.74, 0.16], u); pr.codoI = [1, -0.7, 0.4]; pr.cabeza.ladea = 0.14 * u; }   // la mano en la oreja
    }
    SPK(pr, [T.w7, "w7", 0.7], [T.w9, "w9", 0.7], [T.w17, "w17", 0.7], [T.w19, "w19", 0.65], [T.w20, "w20", 0.65]); return pr;
  }
  if (["P3", "Q3", "Q3a", "Q3m", "Q5", "Q5s"].includes(pa)) {
    const pr = BASE(CARW.x + 0.4, zAuto + 0.12, 0, t); pr.sentado = 1; pr.y = 0.16; pr.giro = 0;
    cara(pr, { cejas: { alto: 0.5, ang: 0.4 }, boca: { sonrisa: 0.1 } }); pr.manoI = [0.15, 0.3, 0.42]; pr.manoD = [-0.15, 0.3, 0.42]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr;
  }
  if (pa === "P3n") {
    const k = bk(sg(t, T.p3n + 0.02, T.p3n + 0.3));
    const pr = parado(WAL_N, t, CAM_3N, { x: CAM_3N[0], z: CAM_3N[2] }, 0, V3(0.35, 1.2, -0.6), { ojos: { abiertos: 1 }, cejas: { alto: 0.85, ang: 0.35 }, boca: { sonrisa: 0.3, ancho: 0.98 } }, 1.4, 0.6);
    pr.y = lerp(-0.5, 0.17, k); SPK(pr, [T.w12, "w12", 0.7]); return pr;
  }
  return null;
}
