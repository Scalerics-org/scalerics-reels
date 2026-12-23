// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const manoMundo = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const OREJA_I = [0.36, 0.8, 0.06], CODO_OREJA_I = [0.55, -0.8, 0.35];   // el celular en la oreja (mano izquierda)
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const MATE_D = [-0.24, 0.14, 0.3], CODO_MATE_D = [-0.9, -0.6, -0.1];    // el mate en la mano derecha, a la altura de la panza
const MATE_I = [0.22, 0.16, 0.3], CODO_MATE_I = [0.9, -0.6, -0.1];
const Y_CAJA = CAJA_D.h + 0.035 - 0.56 * (ELENCO.oscar.alto ?? 1);      // sentado en la caja: la cadera apenas arriba de la tapa
const Y_BANQ = BANQ_ALTO + 0.02 - 0.56 * (ELENCO.oscar.alto ?? 1);
const OSC_DE = { x: 1.6, z: -2.95 };
const OSC_K = { x: 0.82, z: -1.95 };   // (r2) parado al lado de la caja, después de pararse
const P1_O = ["P1", "P1o", "P1m", "P1x", "P1p", "P1g"];
const SENT = ["P2a", "P2c", "P3", "P3h", "P3p", "P3m"];
function poseOscar(t, pa) {
  if (P1_O.includes(pa)) {
    const pr = BASE(OSC_1.x, OSC_1.z, 0, t);
    const cam = pa === "P1o" || pa === "P1x" ? CAM_O1 : pa === "P1p" ? CAM_PA : CAM_GEN;
    const aMaxi = (pa === "P1o" && t > T.o2 - 0.3) || pa === "P1m" || pa === "P1x" || pa === "P1p";
    const obj = aMaxi ? MAX_1 : WAL_P;
    pr.giro = cheat(OSC_1.x, OSC_1.z, obj.x, obj.z, cam, pa === "P1p" ? 0.3 : cam === CAM_GEN ? 0.75 : 0.5);
    if (pa === "P1o") { const u = eio(sg(t, T.o2 - 0.3, T.o2 + 0.05)); Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(WAL_P.x, 1.25, WAL_P.z), 1.2, 0.9), mirar(pr.x, pr.z, pr.giro, V3(MAX_1.x, 1.25, MAX_1.z), 1.2, 0.9), u)); }
    else Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(obj.x, 1.25, obj.z), 1.2, cam === CAM_GEN ? 0.4 : 0.9));
    Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.15, ang: 0.15 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 } });
    if (pa === "P1p") Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.45, ang: 0.4, asim: 0.4 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.85 } });
    if (pa === "P1g") Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.4 }, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.06 } });
    pr.manoI = MATE_I; pr.codoI = CODO_MATE_I;
    SPK(pr, [T.o2, "o2", 0.6], [T.o4, "o4", 0.6], [T.o5, "o5", 0.6]);
    return pr;
  }
  if (SENT.includes(pa) || pa === "P3s") {
    // sentado en la caja, de frente (apenas hacia el portón), con el mate
    const pr = BASE(CAJA_POS.x, CAJA_POS.z, 0, t);
    pr.sentado = 1; pr.y = Y_CAJA;
    const cam = pa === "P3" || pa === "P3p" ? CAM_O3 : CAM_GEN;
    pr.giro = cheat(CAJA_POS.x, CAJA_POS.z, WAL_P.x, WAL_P.z, cam, 0.75);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(WAL_P.x, 1.25, WAL_P.z), 0.95, 0.9));
    Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.85, feliz: 0.1 }, cejas: { alto: 0.1, ang: 0.15 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 } });
    pr.manoD = MATE_D; pr.codoD = CODO_MATE_D; pr.manoI = [0.24, 0.02, 0.3]; pr.codoI = [0.9, -0.6, -0.1];
    if (pa === "P2c") Object.assign(pr, { ...CARA.resignado, ojos: { ...pr.ojos, abiertos: 0.55, tension: 0.4, feliz: 0 }, cejas: { alto: 0.3, ang: 0.6 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.92 } });
    if (["P3", "P3h", "P3p", "P3m", "P3s"].includes(pa)) {
      // el celular en la oreja (izquierda); en la pausa lo baja apenas y levanta la vista hacia Maxi
      // de 3/4 con el lado izquierdo (el del celular) hacia la cámara
      pr.giro = pa === "P3" ? giroA(CAJA_POS.x, CAJA_POS.z, CAM_O3[0], CAM_O3[2]) - 0.75 : cheat(CAJA_POS.x, CAJA_POS.z, MAX_3.x, MAX_3.z, CAM_O3, 0.2);
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, pa === "P3" ? V3(CAM_O3[0] - 0.6, 0.9, CAM_O3[2]) : V3(1.2, 0.9, -1.2), 0.95, 0.6));
      pr.manoI = OREJA_I; pr.codoI = CODO_OREJA_I;
      Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.8, feliz: 0 }, cejas: { alto: 0.2, ang: 0.35 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.92 } });
      if (pa === "P3p" || pa === "P3m" || pa === "P3s") {
        const u = eio(sg(t, T.p3p + 0.08, T.p3p + 0.4));
        Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(1.2, 0.9, -1.2), 0.95, 0.6), mirar(pr.x, pr.z, pr.giro, pa === "P3p" ? V3(CAM_O3P[0], CAM_O3P[1], CAM_O3P[2]) : V3(MAX_3.x, 1.45, MAX_3.z), 0.95, 0.9), u));
        Object.assign(pr, { ...CARA.sorpresa, ojos: { ...pr.ojos, abiertos: 1, feliz: 0 }, cejas: { alto: 0.55 * u + 0.2, ang: 0.3 }, boca: { sonrisa: 0, abierta: 0.08 * u, ancho: 0.85 } });
        pr.manoI = lerpV(OREJA_I, [0.3, 0.45, 0.25], u);
      }
      if (pa === "P3m" || pa === "P3s") {
        // baja la vista a la caja con Maxi
        const v = eio(sg(t, T.m12 + 0.9, T.m12 + 1.3));
        Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(MAX_3.x, 1.45, MAX_3.z), 0.95, 0.9), { cabeza: { giro: 0.05, asiente: 0.55, ladea: 0.03 }, ojos: { x: 0, y: -0.85 } }, v));
        pr.manoI = [0.3, 0.3, 0.28];
      }
      if (pa === "P3s") {
        // (r2) se para de forma continua hacia adelante (los pies ya están fuera de la caja), sin inclinarse sobre la tapa, y
        // da un paso al costado izquierdo: termina parado al lado de la caja, que queda libre para el push-in
        const u = eio(sg(t, T.p3s + 0.02, T.p3s + 0.4)), v = eio(sg(t, T.p3s + 0.3, T.p3s + 0.68));
        pr.sentado = 1 - u; pr.y = lerp(Y_CAJA, 0, u); pr.inclina = -0.04 * Math.sin(Math.PI * u);
        pr.x = lerp(CAJA_POS.x, OSC_K.x, v); pr.z = lerp(CAJA_POS.z, -1.9, u) + (OSC_K.z + 1.9) * v; pr.paso = Math.sin(Math.PI * v) * 0.6;
        pr.giro = lerp(pr.giro, giroA(OSC_K.x, OSC_K.z, CAJA_POS.x, CAJA_POS.z), v);
        const ub = sg(u, 0.55, 1); pr.manoD = lerpV(MATE_D, [-0.29, -0.08, 0.05], ub); pr.manoI = lerpV([0.24, 0.12, 0.34], [0.29, -0.08, 0.05], ub); if (ub > 0.5) { pr.codoI = null; pr.codoD = null; }   // las manos sobre las rodillas hasta que ya está casi parado (no tocan la tapa)
        pr.cabeza = { giro: -0.2, asiente: 0.5, ladea: 0.04 }; pr.ojos = { ...pr.ojos, y: -0.8 };
        pr.manoI = [0.28, 0.0, 0.18];
      }
    }
    SPK(pr, [T.o7, "o7", 0.55], [T.o9, "o9", 0.4], [T.o10, "o10", 0.6]);
    return pr;
  }
  if (pa === "P3k" || pa === "P3w" || pa === "P3r") {
    // (r1) de pie detrás de la caja (entre la caja y Walter); en "Recién" se corre un paso y la tapa con el cuerpo, sonrisa
    // forzada con una ceja arriba
    const u = pa === "P3r" ? eio(sg(t, T.p3r, T.o13 + 0.2)) : 0;
    const x = pa !== "P3r" ? OSC_K.x : lerp(1.15, 1.5, u), z = pa !== "P3r" ? OSC_K.z : lerp(-2.95, -2.85, u);   // (r3) en P3w sigue al costado (fuera de la línea a Walter)   // (r2) P3k al lado de la caja; P3r ya detrás (cambió durante el plano de Walter)
    const pr = BASE(x, z, 0, t); pr.paso = Math.sin(Math.PI * u) * 0.5;
    pr.giro = pa === "P3k" ? giroA(x, z, CAJA_POS.x, CAJA_POS.z) : giroA(x, z, WAL_P.x, WAL_P.z) + 0.15;
    if (pa === "P3k") { pr.cabeza = { giro: 0, asiente: 0.55, ladea: 0.04 }; Object.assign(pr, { ...CARA.sorpresa }); }
    else {
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(WAL_P.x, 1.3, WAL_P.z), 1.2, 0.9));
      Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 0.9, feliz: 0.25 }, cejas: { alto: 0.55, ang: 0.0, asim: 0.85 }, boca: { sonrisa: 0.75, abierta: 0, ancho: 1.12 } });
      pr.manoI = [0.34, 0.04, -0.12]; pr.manoD = [-0.34, 0.04, -0.12]; pr.codoI = [1, -0.3, 0.3]; pr.codoD = [-1, -0.3, 0.3];   // las manos atrás, tapando
    }
    SPK(pr, [T.o13, "o13", 0.6]);
    return pr;
  }
  if (["Q1", "Q1d", "Q3"].includes(pa)) {
    // en la tablet del atril (la derecha toca la pantalla); en Q1d se da vuelta hacia Maxi y señala la tablet con el mate
    const pr = BASE(OSC_T.x, OSC_T.z, 0, t);
    const tab = V3(tabletBanco.position.x, 1.05, tabletBanco.position.z);
    pr.giro = cheat(OSC_T.x, OSC_T.z, tab.x, tab.z, pa === "Q1d" ? CAM_Q1D : pa === "Q1" ? CAM_Q1 : CAM_GEN, pa === "Q1" ? 0.15 : 0.45);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, tab, 1.2, pa === "Q1" ? 0.45 : 0.6));
    Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.3, ang: 0.05 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.0 } });
    pr.manoI = MATE_I; pr.codoI = CODO_MATE_I;
    pr.manoD = manoMundo(oscar, pr, tab.clone().add(V3(-0.06, -0.02, 0.12))); pr.codoD = [-0.9, -0.6, -0.1];
    if (pa === "Q1d") {
      pr.giro = cheat(OSC_T.x, OSC_T.z, MAX_Q.x, MAX_Q.z, CAM_Q1D, 0.5);
      const u = eio(sg(t, T.o17 + CORTE.o17 - 0.25, T.o17 + CORTE.o17));
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(MAX_Q.x, 1.3, MAX_Q.z), 1.2, 0.9), mirar(pr.x, pr.z, pr.giro, tab, 1.2, 0.9), u * 0.6));
      pr.manoD = [-0.29, -0.08, 0.05]; pr.codoD = null;
      pr.manoI = lerpV(MATE_I, manoMundo(oscar, { ...pr, manoI: MATE_I }, tab.clone().add(V3(-0.1, 0.12, 0.25))), u); pr.codoI = [0.9, -0.5, 0];
    }
    SPK(pr, [T.o15, "o15", 0.6], [T.o17, "o17", 0.6], [T.o20, "o20", 0.6]);
    return pr;
  }
  if (["Q4", "Q4d", "Q4a"].includes(pa)) {
    const pr = BASE(OSC_4.x, OSC_4.z, 0, t);
    const wp = posWalterQ4(t, pa);
    pr.giro = cheat(OSC_4.x, OSC_4.z, wp.x, wp.z, pa === "Q4d" ? CAM_Q4D : CAM_GEN, 0.5);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(wp.x, 1.3, wp.z), 1.2, 0.9));
    Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.4 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.06 } });
    pr.manoI = MATE_I; pr.codoI = CODO_MATE_I;
    if (pa === "Q4d") { const u = Math.sin(Math.PI * sg(t, T.llave - 0.2, T.llave + 0.6)); pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.18, 0.3, 0.46], u); pr.codoD = [-0.9, -0.6, 0]; }
    if (pa === "Q4a") { pr.giro = cheat(OSC_4.x, OSC_4.z, CARW.x, -4.5, CAM_GEN, 0.4); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(CARW.x, 0.9, -3.5), 1.2, 0.9)); }
    SPK(pr, [T.o22, "o22", 0.6]);
    return pr;
  }
  if (pa === "Q4b" || pa === "C" || pa === "Q4m") {
    // se sienta en el banquito nuevo, digno; en el cierre, a cámara
    const pr = BASE(CAJA_POS.x, CAJA_POS.z, 0, t);
    const u = pa === "Q4b" ? eio(sg(t, T.sienta - 0.1, T.sienta + 0.35)) : pa === "C" ? 1 : 0;
    pr.sentado = u; pr.y = lerp(0, Y_BANQ, u); pr.inclina = 0.2 * Math.sin(Math.PI * u);
    pr.z = lerp(CAJA_POS.z + 0.22, CAJA_POS.z + 0.02, u);
    const cam = pa === "C" ? CAM_C : CAM_Q4B;
    pr.giro = pa === "C" ? giroA(pr.x, pr.z, cam[0], cam[2]) - 0.05 : cheat(pr.x, pr.z, MAX_Q.x, MAX_Q.z, cam, 0.7);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, pa === "C" ? V3(cam[0], cam[1], cam[2]) : V3(0.8, 1.05, -1.4), lerp(1.2, 0.95, u), 0.9));   // (r1) mira a Maxi, no al techo
    Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.4 }, cejas: { alto: 0.4, ang: 0.05 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.06 } });
    if (pa === "Q4b" && t < T.sienta) Object.assign(pr, { cejas: { alto: 0.5, ang: -0.1, asim: 0.3 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 0.95 } });   // "Tirala." seco
    pr.manoD = pa === "C" ? [-0.2, 0.3, 0.32] : MATE_D; pr.codoD = CODO_MATE_D; pr.manoI = [0.26, 0.04, 0.32]; pr.codoI = [0.9, -0.6, -0.1];   // (r2) en el cierre el mate a la altura del pecho (arriba de la tarjeta)
    SPK(pr, [T.o25, "o25", 0.6], [T.o26, "o26", 0.55]);
    return pr;
  }
  return null;
}
function poseMaxi(t, pa) {
  if (["P1", "P1m", "P1p", "P1g"].includes(pa)) {
    // al fondo, atrás del auto, con el trapo; en su línea mira a Óscar
    const pr = BASE(MAX_1.x, MAX_1.z, 0, t);
    const cam = pa === "P1m" ? CAM_M1 : pa === "P1p" ? CAM_PA : CAM_GEN;
    pr.giro = cheat(MAX_1.x, MAX_1.z, OSC_1.x, OSC_1.z, cam, 0.5);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_1.x, 1.25, OSC_1.z), 1.2, 0.9));
    Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.45, ang: 0.3 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 } });
    if (pa === "P1p") Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.25, asim: 0.4 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.85 } });
    pr.manoD = [-0.22, 0.25, 0.3]; pr.codoD = [-0.9, -0.6, -0.1];   // el trapo
    SPK(pr, [T.m3, "m3", 0.65]);
    return pr;
  }
  if (["P3", "P3p", "P3m", "P3s", "P3k", "P3w", "P3r", "P3x"].includes(pa)) {
    const pr = BASE(MAX_3.x, MAX_3.z, 0, t);
    const cam = pa === "P3m" ? CAM_M3 : pa === "P3x" ? CAM_MX : pa === "P3r" ? CAM_P3R : CAM_GEN;
    pr.giro = cheat(MAX_3.x, MAX_3.z, CAJA_POS.x, CAJA_POS.z, cam, 0.5);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(CAJA_POS.x, 1.0, CAJA_POS.z), 1.2, 0.9));
    Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.05 }, cejas: { alto: 0.3, ang: 0.2 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.95 } });
    pr.manoD = [-0.22, 0.2, 0.28]; pr.codoD = [-0.9, -0.6, -0.1];
    if (pa === "P3m") {
      // baja la vista despacio a la caja (cabeza que baja + ojos abajo) y lo dice
      const u = eio(sg(t, T.p3m + 0.02, T.m12 - 0.02));
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(CAJA_POS.x, 1.0, CAJA_POS.z), 1.2, 0.9), { cabeza: { giro: 0.15, asiente: 0.62, ladea: 0.06 }, ojos: { x: 0.1, y: -0.95 } }, u));
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.6, ang: 0.35, asim: 0.3 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.85 } });
    }
    if (pa === "P3x") {
      // mira a cámara
      const u = eio(sg(t, T.p3x + 0.05, T.p3x + 0.3));
      pr.giro = lerp(pr.giro, giroA(MAX_3.x, MAX_3.z, CAM_MX[0], CAM_MX[2]), u * 0.6);
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(CAJA_POS.x, 1.0, CAJA_POS.z), 1.2, 0.9), mirar(pr.x, pr.z, pr.giro, V3(CAM_MX[0], CAM_MX[1], CAM_MX[2]), 1.25, 0.9), u));
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.2, asim: 0.5 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.8 } });
    }
    SPK(pr, [T.m12, "m12", 0.65]);
    return pr;
  }
  if (pa === "Q1d") {
    const pr = BASE(MAX_Q.x, MAX_Q.z, 0, t);
    pr.giro = cheat(MAX_Q.x, MAX_Q.z, OSC_T.x, OSC_T.z, CAM_Q1D, 0.65);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_T.x, 1.25, OSC_T.z), 1.2, 0.9));
    Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.5, ang: 0.2 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 1.0 } });
    if (t > T.o17 + CORTE.o17) Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, feliz: 0.45 }, boca: { sonrisa: 0.75, abierta: 0, ancho: 1.06 } });
    SPK(pr, [T.m16, "m16", 0.65]);
    return pr;
  }
  if (pa === "Q2") {
    // del lado de adelante del banco, con el lector; le pasa el lector a la etiqueta
    const pr = BASE(MAX_2.x, MAX_2.z, 0, t);
    const cj = V3(CAJA_BANCO.x, BANCO.alto + CAJA_D.h, CAJA_BANCO.z);
    pr.giro = cheat(MAX_2.x, MAX_2.z, cj.x, cj.z, CAM_Q2, 0.35);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, cj, 1.2, 0.9));
    Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.02 } });
    const u = eio(sg(t, T.scan - 0.35, T.scan - 0.05));
    pr.manoD = lerpV([-0.24, 0.1, 0.25], manoMundo(maxi, pr, cj.clone().add(V3(-0.12, 0.2, 0.25))), u); pr.codoD = [-0.9, -0.6, -0.1];
    return pr;
  }
  if (pa === "Q4m") {
    // cruza con la caja aplastada bajo el brazo
    const k = pa === "Q4m" ? eo(sg(t, T.q4m - 0.3, T.q4m + 0.6)) : 1;
    const pr = BASE(lerp(0.75, 1.05, k), lerp(-2.9, -1.75, k), 0, t); pr.paso = 1 - sg(t, T.q4m + 0.45, T.q4m + 0.65);
    pr.giro = pa === "Q4b" ? cheat(1.05, -1.75, CAJA_POS.x, CAJA_POS.z, CAM_Q4B, 0.4) : giroA(0.75, -2.9, CAM_Q4M[0], CAM_Q4M[2]) + 0.25;
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(CAJA_POS.x, 1.2, CAJA_POS.z), 1.2, 0.9));
    Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.55, ang: 0.3 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 1.0 } });
    pr.manoI = [0.4, 0.22, 0.3]; pr.manoD = [-0.4, 0.22, 0.3]; pr.codoI = [1, -0.6, -0.1]; pr.codoD = [-1, -0.6, -0.1];   // (r1) la caja aplastada en las dos manos, adelante
    SPK(pr, [T.m24, "m24", 0.65]);
    return pr;
  }
  return null;
}
// Walter: el lunes con la mochila; el jueves con lentes, sombrilla al hombro y heladerita; el miércoles (Q4) entra
function posWalterQ4(t, pa) {
  if (pa === "Q4") { const k = eo(sg(t, T.q4 - 0.2, T.w21 + 0.3)); return { x: lerp(WAL_P.x, WAL_4.x, k), z: lerp(WAL_P.z, WAL_4.z, k), k }; }
  return { x: WAL_4.x, z: WAL_4.z, k: 1 };
}
function poseWalter(t, pa) {
  if (["P1", "P1g", "P2a", "P2c", "P3w", "P3r"].includes(pa)) {
    let x = WAL_P.x, z = WAL_P.z;
    const pr = BASE(x, z, 0, t);
    pr.giro = cheat(x, z, OSC_1.x, OSC_1.z, CAM_GEN, 0.55);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_1.x, 1.0, OSC_1.z), 1.25, 0.9));
    Object.assign(pr, { ...CARA.esperanza, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.6, ang: 0.45 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.0 } });
    if (pa === "P1g") {
      // levanta el puño (pulgar arriba) y se va por la vereda
      const u = Math.sin(Math.PI * sg(t, T.pulgar - 0.1, T.pulgar + 0.55));
      pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.3, 0.55, 0.3], u); pr.codoD = [-1, -0.4, 0];
      Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, feliz: 0.45 }, boca: { sonrisa: 0.8, abierta: 0, ancho: 1.08 } });
      const s = eio(sg(t, T.pulgar + 0.45, T.pulgar + 1.3));
      if (s > 0) { pr.giro = lerp(pr.giro, Math.PI / 2, Math.min(1, s * 3)); pr.x = lerp(x, x + 1.6, s); pr.z = lerp(z, z - 0.6, s); pr.paso = 1; }
    }
    if (pa === "P2c" || pa === "P3w" || pa === "P3r") {
      // la sombrilla al hombro izquierdo (el derecho lo tapa el capó abierto), la heladerita en la derecha
      pr.manoI = [0.27, 0.42, 0.12]; pr.codoI = [1, -0.7, 0.1];
      pr.manoD = [-0.31, -0.1, 0.02]; pr.codoD = null;
      Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.45 }, cejas: { alto: 0.55, ang: 0.15 }, boca: { sonrisa: 0.8, abierta: 0, ancho: 1.08 } });
    }
    SPK(pr, [T.w1, "w1", 0.7], [T.w6, "w6", 0.7], [T.w8, "w8", 0.7], [T.w6b, "w6", 0.7]);
    return pr;
  }
  if (pa === "Q4" || pa === "Q4d") {
    const wp = posWalterQ4(t, pa);
    const pr = BASE(wp.x, wp.z, 0, t); pr.paso = pa === "Q4" ? 1 - sg(t, T.w21 + 0.1, T.w21 + 0.35) : 0;
    pr.giro = pa === "Q4" && wp.k < 0.9 ? lerp(giroA(WAL_P.x, WAL_P.z, WAL_4.x, WAL_4.z), cheat(WAL_4.x, WAL_4.z, OSC_4.x, OSC_4.z, CAM_GEN, 0.6), sg(wp.k, 0.6, 0.9)) : cheat(wp.x, wp.z, OSC_4.x, OSC_4.z, pa === "Q4d" ? CAM_Q4D : CAM_GEN, 0.65);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_4.x, 1.25, OSC_4.z), 1.25, 0.9));
    Object.assign(pr, { ...CARA.feliz, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.55 }, cejas: { alto: 0.6, ang: 0.1 }, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.1 } });
    pr.manoD = [-0.27, 0.42, 0.12]; pr.codoD = [-1, -0.7, 0.1];
    pr.manoI = [0.31, -0.1, 0.02]; pr.codoI = null;
    if (pa === "Q4d") {
      // agarra la llave (izquierda, la heladerita ya en el piso) y en "¡A La Paloma!" levanta la sombrilla
      const k = Math.sin(Math.PI * sg(t, T.llave - 0.1, T.llave + 0.7)); pr.manoI = lerpV([0.31, -0.1, 0.02], [0.2, 0.3, 0.45], k); pr.codoI = [0.9, -0.6, 0];
      const u = eio(sg(t, T.w23 - 0.15, T.w23 + 0.2)); pr.manoD = lerpV([-0.27, 0.42, 0.12], [-0.5, 0.85, 0.12], u); pr.codoD = [-1, -0.3, 0];
    }
    SPK(pr, [T.w21, "w21", 0.7], [T.w23, "w23", 0.75]);
    return pr;
  }
  if (pa === "Q2p" || pa === "Q2w") {
    const pr = BASE(WAL_OF.x, WAL_OF.z, 0, t); pr.sentado = 1; pr.y = -0.08;
    Object.assign(pr, { ...CARA.sorpresa, ojos: { x: 0, y: -0.5, abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.7, ang: 0.1 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.0 } });
    pr.cabeza = { giro: 0.05, asiente: 0.25, ladea: 0.02 };
    pr.manoI = [0.24, 0.12, 0.38]; pr.manoD = [-0.24, 0.12, 0.38]; pr.codoI = [0.8, -0.7, -0.2]; pr.codoD = [-0.8, -0.7, -0.2];
    if (pa === "Q2p") {
      const u = eio(sg(t, T.w19 - 0.12, T.w19 + 0.12));
      pr.manoD = lerpV([-0.24, 0.12, 0.38], [-0.34, 0.85, 0.2], u); pr.codoD = [-1, -0.3, 0];
      pr.cabeza = { giro: 0.0, asiente: lerp(0.25, -0.05, u), ladea: 0.06 * u }; pr.ojos = { x: 0, y: lerp(-0.5, 0.1, u), abiertos: 0.95, feliz: 0.6 };
      Object.assign(pr, { ...CARA.feliz, ojos: pr.ojos, cejas: { alto: 0.7, ang: 0.1 }, boca: { sonrisa: 1, abierta: 0.1, ancho: 1.15 } });
    }
    SPK(pr, [T.w19, "w19", 0.75]);
    return pr;
  }
  return null;
}
function poseHugo(t, pa) {
  if (pa === "P3h") {
    const pr = BASE(HUG_S.x, HUG_S.z, 0, t);
    pr.giro = giroA(HUG_S.x, HUG_S.z, CAM_HS[0], CAM_HS[2]) - 0.75;   // (r1) de 3/4 con el lado del celular a cámara
    Object.assign(pr, { ...CARA.neutra, ojos: { x: 0.2, y: 0, abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 1.0 } });
    pr.cabeza = { giro: 0.55, asiente: 0.02, ladea: 0.05 };
    pr.manoI = OREJA_I; pr.codoI = CODO_OREJA_I; pr.manoD = [-0.28, 0.32, 0.36]; pr.codoD = [-0.9, -0.6, -0.1];   // la otra mano en el mostrador
    SPK(pr, [T.h11, "h11", 0.65]);
    return pr;
  }
  if (pa === "Q2") {
    // entra por el portón con la caja y la apoya en el banco desde atrás
    const k = eo(sg(t, T.q2 - 0.5, T.apoya - 0.15));
    const x = lerp(2.4, CAJA_BANCO.x - 0.05, k), z = lerp(-4.5, -3.28, k);
    const pr = BASE(x, z, 0, t); pr.paso = 1 - sg(t, T.apoya - 0.3, T.apoya - 0.1);
    pr.giro = lerp(giroA(2.4, -4.5, CAJA_BANCO.x, -3.28), cheat(x, z, MAX_2.x, MAX_2.z, CAM_Q2, 0.5), sg(k, 0.6, 1));
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(MAX_2.x, 1.2, MAX_2.z), 1.25, 0.6));
    Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.04 } });
    const baja = eio(sg(t, T.apoya - 0.25, T.apoya)), suelta = eio(sg(t, T.apoya + 0.05, T.apoya + 0.35));
    pr.inclina = 0.22 * baja * (1 - suelta);
    const cj = cajaHugo(t);
    pr.manoI = manoMundo(hugo, pr, cj.clone().add(V3(0.4, 0.12, 0))); pr.manoD = manoMundo(hugo, pr, cj.clone().add(V3(-0.4, 0.12, 0))); pr.codoI = [0.9, -0.6, -0.1]; pr.codoD = [-0.9, -0.6, -0.1];
    // (r3) suelta la caja, da un paso a su izquierda (la caja deja de taparle el torso) y apoya las manos en el banco
    const paso = eio(sg(t, T.apoya + 0.1, T.apoya + 0.5)); pr.x -= 0.55 * paso; pr.paso = Math.max(pr.paso, Math.sin(Math.PI * paso) * 0.6);
    if (suelta > 0) { pr.manoI = lerpV(pr.manoI, [0.3, 0.3, 0.34], suelta); pr.manoD = lerpV(pr.manoD, [-0.3, 0.3, 0.34], suelta); pr.codoI = [0.9, -0.6, -0.1]; pr.codoD = [-0.9, -0.6, -0.1]; }
    SPK(pr, [T.h18, "h18", 0.65]);
    return pr;
  }
  return null;
}
// la caja que trae Hugo (Q2): en sus manos, a la altura de la panza; en T.apoya queda en el banco
function cajaHugo(t) {
  const k = eo(sg(t, T.q2 - 0.5, T.apoya - 0.15));
  const x = lerp(2.4, CAJA_BANCO.x - 0.05, k), z = lerp(-4.5, -3.28, k) + 0.42;
  const enBanco = V3(CAJA_BANCO.x, BANCO.alto, CAJA_BANCO.z);
  const u = eio(sg(t, T.apoya - 0.25, T.apoya));
  return V3(lerp(x, enBanco.x, u), lerp(0.98, enBanco.y, u), lerp(z, enBanco.z, u));   // (r2) a la altura del pecho, no de la cara
}
