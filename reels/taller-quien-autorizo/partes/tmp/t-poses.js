// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const manoMundo = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const AUTO_ARRIBA = V3(LX, 1.75, LZ);
const OREJA_I = [0.36, 0.8, 0.06], CODO_OREJA_I = [0.55, -0.8, 0.35];   // (final) el codo para abajo y adelante: no pasa delante de la cara de Maxi   // el celular en la oreja (mano izquierda, del lado de cámara)
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
function poseOscar(t, pa) {
  const q = pa.startsWith("Q") || pa === "C";
  if (["P1", "P1n", "P1e", "Q1", "Q1o", "Q1f"].includes(pa)) {
    const pr = BASE(OSC_1.x, OSC_1.z, 0, t);
    const fr = FRENO_W();
    pr.giro = cheat(OSC_1.x, OSC_1.z, fr.x, fr.z, CAM_P1, 0.45);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, fr, 1.2, 0.9));
    Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.92, feliz: 0.05 }, cejas: { alto: 0.05, ang: 0.25, asim: 0.2 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.95 } });
    pr.manoI = [0.2, 0.22, 0.3]; pr.codoI = [0.9, -0.6, -0.1];   // la orden de papel
    if (pa === "P1n") {
      // marca y se lleva el celular a la oreja (en el plano ya está en la oreja): mira a Maxi, sin enojo
      // (final) la misma pose de P3u: de frente a cámara, la cabeza apenas hacia Maxi, el celular en la oreja izquierda
      // (del lado de cámara), el codo para abajo y adelante: la mano entera dentro del cuadro
      pr.giro = cheat(OSC_1.x, OSC_1.z, MAX_1.x, MAX_1.z, CAM_ON, 1.0);
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(MAX_1.x, 1.15, MAX_1.z), 1.2, 0.25));
      pr.manoI = OREJA_I; pr.codoI = CODO_OREJA_I; pr.manoD = [-0.29, -0.08, 0.05]; pr.codoD = null;
      const baja = eio(sg(t, T.o2 + LEN.o2 - 0.1, T.o2 + LEN.o2 + 0.35)); if (baja > 0) { pr.manoI = lerpV(OREJA_I, [0.16, 0.28, 0.3], baja); pr.codoI = [0.9, -0.6, -0.1]; }
      Object.assign(pr, { ...SECO, ojos: { ...SECO.ojos, x: pr.ojos.x, y: pr.ojos.y, abiertos: 0.8 }, cejas: { alto: 0.1, ang: 0.3, asim: 0.2 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.92 } });
    }
    if (pa === "Q1o") {
      pr.giro = cheat(OSC_1.x, OSC_1.z, MAX_1.x, MAX_1.z, CAM_ON, 0.85);
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(MAX_1.x, 1.15, MAX_1.z), 1.2, 0.5));
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.35 }, cejas: { alto: 0.3, ang: 0.05 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.02 } });
      const u = Math.sin(Math.PI * sg(t, T.o13 + 0.1, T.o13 + LEN.o13 - 0.1));
      pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.36, 0.3, 0.3], u); pr.codoD = [-1, -0.4, -0.1];   // la mano acompaña ("sacale, cargalo, bajalo")
    }
    if (pa === "P1e") {
      pr.giro = giroA(OSC_1.x, OSC_1.z, CAM_OE[0], CAM_OE[2]) - 0.15; pr.cabeza = { giro: 0.3, asiente: -0.34, ladea: 0.05 }; pr.ojos = { x: 0.3, y: 0.6 }; pr.manoI = [0.29, -0.08, 0.05]; pr.codoI = null; pr.ojos = { x: pr.ojos.x, y: 0.5, abiertos: 0.85, feliz: 0 };
      Object.assign(pr, { cejas: { alto: 0.25, ang: 0.35, asim: 0.1 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.9 } });
    }
    SPK(pr, [T.o2, "o2", 0.55], [T.o5, "o5", 0.55], [T.o13, "o13", 0.6]);
    return pr;
  }
  if (["P3a", "P3o", "P3w", "P3p", "P3l", "P3u", "Q4", "Q4o", "Q4i", "Q4c", "C", "P3", "P3c", "Q4w"].includes(pa)) {
    const pr = BASE(OSC_3.x, OSC_3.z, 0, t);
    const cam = pa === "P3o" || pa === "Q4o" || pa === "Q4c" ? CAM_O3 : CAM_D;
    pr.giro = cheat(OSC_3.x, OSC_3.z, WAL_3.x, WAL_3.z, cam, cam === CAM_O3 ? 0.8 : 0.4);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(WAL_3.x, 1.15, WAL_3.z), 1.2, 0.8));
    if (!q) Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.85, feliz: 0.05 }, cejas: { alto: 0.05, ang: 0.3, asim: 0.15 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.95 } });
    else Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.35 }, cejas: { alto: 0.3, ang: 0.05 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.04 } });
    if (pa === "P3p") {
      // la pausa: gira hacia Maxi (cuerpo y cabeza), sin decir nada  (r1: se miran entre ellos, no a cámara)
      pr.giro = cheat(OSC_3.x, OSC_3.z, MAX_3.x, MAX_3.z, CAM_OM, 0.55);
      const u = eio(sg(t, T.p3p + 0.08, T.p3p + 0.3));
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(WAL_3.x, 1.15, WAL_3.z), 1.2, 0.8), mirar(pr.x, pr.z, pr.giro, V3(MAX_3.x, 1.15, MAX_3.z), 1.2, 0.55), u));
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.8, feliz: 0 }, cejas: { alto: 0.35, ang: 0.4, asim: 0.4 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.85 } });
    }
    if (pa === "P3l" || pa === "P3u") {
      // marca en el celular (izquierda, del lado de cámara) y se lo lleva a la oreja; mira a Walter, cejas que suben apenas
      const u = eio(sg(t, T.p3l + 0.35, T.p3l + 0.6)), baja = eio(sg(t, T.p3u + 0.6, T.p3u + 1.0));
      pr.manoI = lerpV(lerpV([0.1, 0.32, 0.32], OREJA_I, u), [0.18, 0.22, 0.28], baja); pr.codoI = u > 0.5 && baja < 0.5 ? CODO_OREJA_I : [0.8, -0.7, -0.2];
      if (t < T.p3l + 0.35) { pr.cabeza = { giro: 0, asiente: 0.3, ladea: 0.03 }; pr.ojos = { ...pr.ojos, y: -0.6 }; }
      pr.cejas = { alto: 0.15 + 0.3 * sg(t, T.corta - 0.1, T.corta + 0.2), ang: 0.2, asim: 0.3 }; pr.boca = { sonrisa: 0.0, abierta: 0, ancho: 0.9 };
    }
    if (pa === "Q4o" || pa === "Q4i" || pa === "Q4c" || (pa === "Q4" && t >= T.q4o - 0.3)) {
      // la tablet en las dos manos; en "Vos." la gira hacia Walter
      Object.assign(pr, BRAZOS.ofrece(pa === "Q4i" ? 0.4 : 0.24, 0.32, 0.34));   // (final) en el inserto las manos quedan afuera de la pantalla
    }
    if (pa === "C") {
      pr.giro = giroA(pr.x, pr.z, CAM_C[0], CAM_C[2]) - 0.08;
      Object.assign(pr, { ...CARA.sonrisa, ojos: { abiertos: 0.95, feliz: 0.3, x: 0, y: 0.05 }, cejas: { alto: 0.4, ang: 0.2, asim: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } });
      pr.cabeza = { giro: 0.05, asiente: 0.0, ladea: 0.04 };
      pr.manoI = [0.3, 0.08, 0.1]; pr.codoI = [1, -0.4, -0.2]; pr.manoD = [-0.29, -0.06, 0.06];
    }
    SPK(pr, [T.o8, "o8", 0.6], [T.o17, "o17", 0.6], [T.o19, "o19", 0.6], [T.o20, "o20", 0.55]);
    return pr;
  }
  return null;
}
function poseMaxi(t, pa) {
  if (["P1", "P1p", "P1m", "Q1", "Q1p", "Q1f", "Q1o"].includes(pa)) {
    const pr = BASE(MAX_1.x, MAX_1.z, 0, t);
    const fr = FRENO_W();
    pr.giro = cheat(MAX_1.x, MAX_1.z, fr.x, fr.z, CAM_P1, 0.6);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, fr, 1.2, 0.9));
    Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.05 }, cejas: { alto: 0.35, ang: 0.25 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.95 } });
    // la linterna en la izquierda (del lado de cámara), apuntando a la pinza
    pr.manoI = manoMundo(maxi, pr, fr.clone().lerp(V3(pr.x, 0.95, pr.z), 0.62)); pr.codoI = [0.9, -0.6, -0.2];
    // en "en el hierro" mira a Óscar
    const t1 = pa.startsWith("Q") ? T.m1b : T.m1, u = eio(sg(t, t1 - 0.1, t1 + 0.2)) * (1 - 0.6 * eio(sg(t, t1 + LEN.m1 - 0.9, t1 + LEN.m1 - 0.6)));   // "Jefe": mira a Óscar (afuera, a la derecha de cámara); en "en el hierro" vuelve a la rueda
    Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, fr, 1.2, 0.9), mirar(pr.x, pr.z, pr.giro, V3(OSC_1.x, 1.2, OSC_1.z), 1.2, 1.0), u));
    if (pa === "P1m") {
      // se encoge de hombros: las dos manos arriba, palmas afuera, cabeza ladeada, mira a Óscar
      pr.giro = cheat(MAX_1.x, MAX_1.z, OSC_1.x, OSC_1.z, CAM_MX, 0.55);
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_1.x, 1.2, OSC_1.z), 1.2, 0.6));
      const u2 = Math.sin(Math.PI * sg(t, T.m3 - 0.05, T.m3 + 1.1));
      pr.manoI = lerpV([0.24, 0.12, 0.3], [0.42, 0.3, 0.2], u2); pr.codoI = [1, -0.5, -0.2];
      pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.42, 0.3, 0.2], u2); pr.codoD = [-1, -0.5, -0.2];
      pr.cabeza = { ...pr.cabeza, ladea: 0.14 * u2 }; pr.inclina = 0.02;
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.7, ang: 0.15, asim: 0.3 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.0 } });
    }
    if (pa === "Q1f" || (pa === "Q1o" && t > T.q1f - 0.4)) {
      // levanta la tablet con las dos manos hacia la rueda (saca la foto)
      pr.giro = giroA(MAX_1.x, MAX_1.z, fr.x, fr.z) + 0.35;
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, fr, 1.2, 0.9));
      // (final) la tablet a la derecha de la cabeza (los brazos estirados hacia adelante y a la derecha), las manos en los bordes
      pr.manoI = [-0.16, 0.5, 0.44]; pr.manoD = [-0.46, 0.5, 0.4]; pr.codoI = [0.4, -0.8, -0.2]; pr.codoD = [-1, -0.6, -0.2]; pr.dedoI = 0; pr.dedoD = 0;   // (r2) las manos a los costados de la tablet: el obturador a la vista
    }
    SPK(pr, [T.m1, "m1", 0.65], [T.m1b, "m1", 0.65], [T.m3, "m3", 0.65]);
    return pr;
  }
  if (pa === "P2g" || pa === "Q2") {
    const pr = BASE(MAX_G.x, MAX_G.z, 0, t);
    pr.giro = cheat(MAX_G.x, MAX_G.z, GRA_V.x, GRA_V.z, pa === "Q2" ? CAM_Q2 : CAM_GRA, 0.5);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(GRA_V.x, 1.25, GRA_V.z), 1.2, 0.8));
    if (pa === "P2g") {
      // el pulgar para atrás, al elevador
      const u = eio(sg(t, T.m6 - 0.25, T.m6 + 0.05));
      pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.36, 0.42, -0.12], u); pr.codoD = [-1, 0.2, 0.3];
      Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.85, feliz: 0.1 }, cejas: { alto: 0.45, ang: 0.5 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } });
    } else {
      // la seña para que entre (la mano izquierda, de afuera hacia adentro)
      const w = Math.sin(Math.max(0, t - T.m14) * 11) * 0.12 * sg(t, T.m14 - 0.2, T.m14);
      pr.manoI = [0.42, 0.42 + w, 0.2 - w]; pr.codoI = [1, -0.5, -0.2];
      Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.4 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.06 } });
    }
    SPK(pr, [T.m6, "m6", 0.65], [T.m14, "m14", 0.65]);
    return pr;
  }
  if (["P3a", "P3o", "P3w", "P3p", "P3l", "P3u", "Q4", "Q4w", "Q4c", "C"].includes(pa)) {
    const pr = BASE(MAX_3.x, MAX_3.z, 0, t);
    pr.giro = cheat(MAX_3.x, MAX_3.z, WAL_3.x, WAL_3.z, CAM_D, 0.35);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(WAL_3.x, 1.15, WAL_3.z), 1.2, 0.8));
    Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.3, ang: 0.15 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 } });
    pr.manoI = [0.2, 0.12, 0.22]; pr.manoD = [-0.2, 0.12, 0.22]; pr.codoI = [0.8, -0.6, -0.2]; pr.codoD = [-0.8, -0.6, -0.2];   // los brazos cruzados adelante (trapo)
    if (pa === "P3p") {
      const u = eio(sg(t, T.p3p + 0.12, T.p3p + 0.34));
      pr.giro = lerp(pr.giro, cheat(MAX_3.x, MAX_3.z, OSC_3.x, OSC_3.z, CAM_OM, 0.45), u);
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(WAL_3.x, 1.15, WAL_3.z), 1.2, 0.8), mirar(pr.x, pr.z, pr.giro, V3(OSC_3.x, 1.18, OSC_3.z), 1.2, 1.0), u));
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.75, ang: 0.2, asim: 0.5 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.85 } });
    }
    if (pa.startsWith("Q") || pa === "C") Object.assign(pr, { ojos: { ...pr.ojos, feliz: 0.35 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.04 } });
    return pr;
  }
  return null;
}
function poseWalter(t, pa) {
  if (pa === "FL") {
    const pr = BASE(WAL_B.x, WAL_B.z, 0, t);
    pr.giro = giroA(WAL_B.x, WAL_B.z, CAM_FL[0], CAM_FL[2]) + 0.12;
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(CAM_FL[0], 1.25, CAM_FL[2]), 1.2, 0.6));
    Object.assign(pr, { ...CARA.incredula, ojos: { ...pr.ojos, abiertos: 0.78, feliz: 0 }, cejas: { alto: 0.3, ang: -0.2, asim: 0.85 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.85 } });
    const u = eio(sg(t, T.fl + 0.05, T.fl + 0.35));
    pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.26, 0.52, 0.36], u); pr.codoD = [-1, -0.5, 0];
    SPK(pr, [T.w4, "w4", 0.7]);
    return pr;
  }
  if (pa === "P3") {
    // entra desde la vereda, mira para arriba a su auto
    const k = eo(sg(t, T.p3, T.p3 + 0.75));
    const pr = BASE(lerp(1.3, 0.62, k), lerp(-5.75, -3.05, k), 0, t); pr.y = lerp(0.12, 0, sg(k, 0.2, 0.35));
    pr.giro = giroA(1.3, -5.75, 0.62, -3.05); pr.paso = 1 - sg(t, T.p3 + 0.6, T.p3 + 0.78);
    const u = eio(sg(t, T.p3 + 0.5, T.p3 + 0.85));   // (r2) el giro dura ≥ 10 cuadros
    pr.giro = lerp(pr.giro, giroA(0.62, -3.05, CAM_ENTRA[0], CAM_ENTRA[2]) - 0.25, u);
    Object.assign(pr, mirarMix({ cabeza: { giro: 0, asiente: 0.02, ladea: 0.02 }, ojos: { x: 0, y: 0 } }, mirar(pr.x, pr.z, pr.giro, AUTO_ARRIBA, 1.2, 0.45), u));   // (r2) mira el auto con la cabeza (lim 0,45), de 3/4
    Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.5, ang: 0.1 }, boca: { sonrisa: 0.65, abierta: 0, ancho: 1.06 } });
    SPK(pr, [T.w7, "w7", 0.7]);
    return pr;
  }
  if (["P3a", "P3o", "P3w", "P3p", "P3c", "P3l", "P3i", "P3u", "Q4", "Q4o", "Q4w", "Q4c"].includes(pa)) {
    const pr = BASE(WAL_3.x, WAL_3.z, 0, t);
    const cam = pa === "P3c" ? CAM_WC : pa === "Q4w" ? CAM_W3 : CAM_D;
    // (r2) Walter de 3/4 de frente: el cuerpo casi a cámara y la cabeza apenas hacia Óscar (lim 0,3: con 0,8 volvía al perfil)
    pr.giro = cheat(WAL_3.x, WAL_3.z, OSC_3.x, OSC_3.z, cam, 0.8);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_3.x, 1.18, OSC_3.z), 1.2, 0.3));
    Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.06 } });
    if (pa === "P3a") { const u = 1 - eio(sg(t, T.p3a + 0.4, T.p3a + 0.7)); Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(OSC_3.x, 1.18, OSC_3.z), 1.2, 0.8), mirar(pr.x, pr.z, pr.giro, AUTO_ARRIBA, 1.2, 1.0), u)); }
    if (pa === "P3w") {
      // abre las manos, extrañado de buena fe
      const u = eio(sg(t, T.w9 - 0.1, T.w9 + 0.25));
      pr.manoI = lerpV([0.29, -0.08, 0.05], [0.42, 0.22, 0.26], u); pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.42, 0.22, 0.26], u); pr.codoI = [1, -0.5, -0.2]; pr.codoD = [-1, -0.5, -0.2];
      Object.assign(pr, { ...CARA.sorpresa, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.05 }, cejas: { alto: 0.8, ang: 0.2 }, boca: { sonrisa: 0.2, abierta: 0.05, ancho: 0.95 } });
    }
    if (pa === "P3p") { pr.manoI = [0.42, 0.22, 0.26]; pr.manoD = [-0.42, 0.22, 0.26]; pr.codoI = [1, -0.5, -0.2]; pr.codoD = [-1, -0.5, -0.2]; Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.15 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } }); }
    if (pa === "P3c") {
      // la mano en el pecho, convencido
      const u = eio(sg(t, T.w10 - 0.15, T.w10 + 0.2));
      pr.manoD = lerpV([-0.42, 0.22, 0.26], [-0.1, 0.34, 0.44], u); pr.codoD = [-0.9, -0.6, -0.1]; pr.manoI = [0.36, 0.12, 0.2]; pr.codoI = [1, -0.5, -0.2];   // (r1) apoyada delante de la solapa
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.85, ang: 0.45 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 1.0 } });
    }
    if (pa === "P3l" || pa === "P3i" || pa === "P3u") {
      // el celular le vibra en la derecha: lo mira de reojo, corta sin mirar a Óscar, lo guarda
      const sube = eio(sg(t, T.vibW - 0.05, T.vibW + 0.2)), guarda = eio(sg(t, T.p3u + 0.25, T.p3u + 0.6));
      pr.manoD = lerpV(lerpV([-0.29, -0.08, 0.05], [-0.12, 0.3, 0.3], sube), [-0.31, -0.02, 0.0], guarda); pr.codoD = [-0.9, -0.6, -0.2];
      const mira = sube * (1 - eio(sg(t, T.p3u + 0.1, T.p3u + 0.35)));
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(OSC_3.x, 1.18, OSC_3.z), 1.2, 0.8), { cabeza: { giro: -0.1, asiente: 0.35, ladea: 0.03 }, ojos: { x: 0, y: -0.7 } }, mira));
      Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.8, feliz: 0.05 }, cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } });
    }
    if (pa === "Q4w") {
      // dedo en alto: "¡Viste!"
      const u = eio(sg(t, T.w18 - 0.1, T.w18 + 0.2));
      pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.44, 0.84, 0.24], u); pr.codoD = [-1, -0.4, 0]; pr.dedoD = 0;
      Object.assign(pr, { ...CARA.feliz, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.55 }, cejas: { alto: 0.6, ang: 0.1 }, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.1 } });
    }
    SPK(pr, [T.w7, "w7", 0.7], [T.w9, "w9", 0.7], [T.w10, "w10", 0.75], [T.w11, "w11", 0.6], [T.w16, "w16", 0.7], [T.w18, "w18", 0.7]);
    return pr;
  }
  if (["Q3", "Q3w"].includes(pa)) {
    const pr = BASE(WAL_OF.x, WAL_OF.z, 0, t); pr.sentado = 1; pr.y = -0.1;   // (r1) sentado en la silla (asiento a 0,46)
    Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: -0.6, abiertos: 0.85, feliz: 0.1 }, cejas: { alto: 0.2, ang: 0.1 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 1.0 } });
    pr.cabeza = { giro: 0.05, asiente: 0.3, ladea: 0.02 };
    pr.manoI = [0.24, 0.1, 0.36]; pr.manoD = [-0.24, 0.1, 0.36]; pr.codoI = [0.8, -0.7, -0.2]; pr.codoD = [-0.8, -0.7, -0.2];   // los antebrazos en la mesa
    if (pa === "Q3w") {
      // (r2) sin la mano: susurra agachado sobre el celular de la mesa, cómplice, mirando de reojo a los otros
      const u = eio(sg(t, T.q3w, T.q3w + 0.25));
      pr.inclina = 0.16 * u; pr.manoD = [-0.12, 0.08, 0.42]; pr.codoD = [-0.8, -0.7, -0.2];
      pr.cabeza = { giro: 0.05, asiente: 0.32, ladea: 0.06 }; pr.ojos = { x: 0.4, y: 0.35, abiertos: 0.8, feliz: 0.55 };
      Object.assign(pr, { cejas: { alto: 0.45, ang: 0.0, asim: 0.4 }, boca: { sonrisa: 0.65, abierta: 0, ancho: 0.95 } });
    }
    SPK(pr, [T.w15, "w15", 0.3]);
    return pr;
  }
  return null;
}
