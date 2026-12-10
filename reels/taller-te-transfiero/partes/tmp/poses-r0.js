// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const manoMundo = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const cabezaW = (per, y = 1.55) => V3(per === walter ? WAL_A.x : per === hugo ? HUG_A.x : OSC_A.x, y, per === walter ? WAL_A.z : per === hugo ? HUG_A.z : OSC_A.z);
// el punto donde se encuentran las manos de Óscar y del otro (la llave, la factura)
function puntoLlave() { return V3(lerp(WAL_A.x, OSC_A.x, 0.5), 0.84, lerp(WAL_A.z, OSC_A.z, 0.5) + 0.28); }
// Óscar frente al otro (Walter o Hugo): giro de teatro hacia la cámara A
const giroDos = (x, z, wx, wz, k = 0.42) => cheat(x, z, wx, wz, CAM_A, k);
function poseOscar(t, pa) {
  const pr = BASE(OSC_A.x, OSC_A.z, 0, t);
  pr.giro = giroDos(OSC_A.x, OSC_A.z, WAL_A.x, WAL_A.z, 0.45);
  const otro = V3(WAL_A.x, 1.55, WAL_A.z);
  Object.assign(pr, mirar(pr.x, pr.z, pr.giro, otro, 1.55, 0.8));
  Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.15 }, cejas: { alto: 0.15, ang: 0.05 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 1.0 } });
  const parte1 = !pa.startsWith("Q") && pa !== "C";
  if (pa === "P1" || pa === "P1k" || pa === "P1r" || pa === "Q1" || pa === "Q1b" || pa === "Q1k" || pa === "Q1r" || pa === "Q1t" || pa === "Q1w" || pa === "Q1p") {
    const q = pa.startsWith("Q");
    // la orden de papel en la izquierda (parte 1); la llave en la derecha hasta que la suelta
    pr.manoI = [0.2, 0.22, 0.3]; pr.codoI = [0.9, -0.6, -0.1];
    const tA = q ? T.da : T.agarra, tS = q ? T.da + 0.2 : T.suelta;
    const M0 = puntoLlave();
    let ext = q ? eio(sg(t, T.da - 0.45, T.da)) : eio(sg(t, T.o2 + 0.3, T.w3));   // el brazo se estira con la llave
    let tir = q ? 0 : Math.max(0, Math.sin(Math.PI * sg(t, T.agarra + 0.1, T.suelta))) * 0.05;   // el tironcito lo arrastra un poco
    const after = eio(sg(t, tS, tS + 0.3));
    const pM = M0.clone().add(V3(0.06, 0.02, -0.02)).add(V3(-tir, 0, 0));
    const reposo = [-0.18, 0.2, 0.3];
    const hacia = manoMundo(oscar, pr, pM);
    pr.manoD = lerpV(lerpV(reposo, hacia, ext), [-0.29, -0.08, 0.05], after); pr.codoD = [-0.9, -0.5, -0.1];
    if (q && t < T.da - 0.45) pr.manoD = [-0.29, -0.08, 0.05];
    if (q) { pr.manoI = [0.29, -0.08, 0.05]; pr.codoI = null; Object.assign(pr, { ojos: { ...pr.ojos, feliz: 0.4 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 }, cejas: { alto: 0.25, ang: 0 } }); }
    // en el tironcito: mira la llave, no a Walter; la sonrisa se le congela
    if (!q && t >= T.agarra && t < T.suelta + 0.1) { Object.assign(pr, mirar(pr.x, pr.z, pr.giro, M0, 1.55, 0.9)); pr.boca = { sonrisa: 0.05, abierta: 0, ancho: 0.9 }; pr.cejas = { alto: 0.0, ang: 0.3, asim: 0.3 }; }
    if (!q && t >= T.suelta + 0.1) { pr.boca = { sonrisa: 0.3, abierta: 0, ancho: 1.05 }; pr.cejas = { alto: 0.3, ang: 0.35 }; pr.ojos = { ...pr.ojos, feliz: 0.35, abiertos: 0.85 }; }
    if (pa === "Q1t" || (q && t >= T.q1t - 0.2 && t < T.q1b + 0.1)) { pr.giro = giroA(pr.x, pr.z, tabletBanco.position.x, tabletBanco.position.z); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, tabletBanco.position.clone().setY(1.1), 1.55, 0.9)); }
    bocaVoz(pr, t, T.o2, ENV.o2, 0.6); bocaVoz(pr, t, T.o4, ENV.o4, 0.6); bocaVoz(pr, t, T.o13, ENV.o13, 0.6); bocaVoz(pr, t, T.o4b, ENV.o4b, 0.6);
  } else if (pa === "P3o" || pa === "P3i") {
    pr.giro = giroA(pr.x, pr.z, CAM_O[0], CAM_O[2]) - 0.25;
    Object.assign(pr, BRAZOS.celular); pr.cabeza = { giro: 0.0, asiente: 0.16, ladea: 0.04 }; pr.ojos = { x: 0, y: -0.75, abiertos: 0.8, feliz: 0 };
    pr.cejas = { alto: -0.05, ang: 0.1, asim: 0.25 }; pr.boca = { sonrisa: -0.15, abierta: 0, ancho: 0.9 };
    bocaVoz(pr, t, T.o8, ENV.o8, 0.4); pr.boca.sonrisa = -0.15; pr.ojos = { ...pr.ojos, abiertos: 0.7, feliz: 0 };
  } else if (pa === "P4" || pa === "P4h" || pa === "P4o" || pa === "Q4") {
    const q = pa === "Q4";
    pr.giro = giroDos(OSC_A.x, OSC_A.z, HUG_A.x, HUG_A.z, 0.45);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(HUG_A.x, 1.6, HUG_A.z), 1.55, 0.8));
    // agarra la factura que le da Hugo
    const f = eio(sg(t, q ? T.h9b + 0.1 : T.h9 + 0.1, q ? T.h9b + 0.45 : T.h9 + 0.45));
    pr.manoI = lerpV([0.29, -0.08, 0.05], [0.18, 0.26, 0.32], f); pr.codoI = f > 0.05 ? [0.9, -0.6, -0.1] : null;
    if (!q) {
      // mira la pizarra (gira la cabeza para atrás a la derecha) y vuelve a Hugo
      const u = eio(sg(t, T.mira, T.mira + 0.3)) * (1 - eio(sg(t, T.mira + 0.62, T.mira + 0.85)));
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(HUG_A.x, 1.6, HUG_A.z), 1.55, 0.8), mirar(pr.x, pr.z, pr.giro, V3(PIZ.x, PIZ.y, PIZ.z), 1.55, 1.25), u));
      pr.torso = -0.35 * u;
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.9, feliz: 0.05 }, cejas: { alto: 0.1, ang: 0.15 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 } });
      if (pa === "P4o") { pr.giro = giroA(pr.x, pr.z, CAM_O2[0], CAM_O2[2]) - 0.22; Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(HUG_A.x, 1.6, HUG_A.z), 1.55, 0.3)); pr.ojos = { ...pr.ojos, abiertos: 0.85, feliz: 0.25 }; pr.boca = { sonrisa: 0.3, abierta: 0, ancho: 1.02 }; pr.cejas = { alto: 0.35, ang: 0.0 }; }
      bocaVoz(pr, t, T.o10, ENV.o10, 0.6);
    } else {
      // el celular en la derecha; toca "Confirmar" mientras dice "Te transfiero."
      pr.manoD = [-0.1, 0.3, 0.33]; pr.codoD = [-0.8, -0.6, -0.2];
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.45 }, cejas: { alto: 0.25, ang: 0 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } });
      bocaVoz(pr, t, T.o10b, ENV.o10, 0.6);
    }
  } else if (pa === "Q3t") {
    pr.giro = giroA(pr.x, pr.z, CAM_Q3[0], CAM_Q3[2]) - 0.1; pr.cabeza = { giro: 0.06, asiente: 0.04, ladea: 0.04 };
    Object.assign(pr, { ojos: { x: 0, y: 0, abiertos: 0.95, feliz: 0.45 }, cejas: { alto: 0.3, ang: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } });
    bocaVoz(pr, t, T.o15, ENV.o15, 0.55);
    pr.manoI = [0.15, 0.12, 0.36]; pr.manoD = [-0.15, 0.12, 0.36]; pr.codoI = [0.6, -0.8, -0.3]; pr.codoD = [-0.6, -0.8, -0.3];
  } else if (pa === "C") {
    pr.giro = giroA(pr.x, pr.z, CAM_C[0], CAM_C[2]) - 0.08;
    Object.assign(pr, { ...CARA.sonrisa, ojos: { abiertos: 0.95, feliz: 0.3, x: 0, y: 0.05 }, cejas: { alto: 0.4, ang: 0.2, asim: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } });
    pr.cabeza = { giro: 0.05, asiente: 0.0, ladea: 0.04 };
    pr.manoI = [0.26, 0.06, 0.22]; pr.codoI = [1, -0.6, -0.1]; pr.manoD = [-0.22, 0.12, 0.2]; pr.codoD = [-0.9, -0.6, -0.2];
    bocaVoz(pr, t, T.o17, ENV.o17, 0.55);
  }
  return pr;
}
function poseWalter(t, pa) {
  const pr = BASE(WAL_A.x, WAL_A.z, 0, t);
  pr.giro = giroDos(WAL_A.x, WAL_A.z, OSC_A.x, OSC_A.z, 0.5);
  Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.06 } });
  Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_A.x, 1.6, OSC_A.z), 1.55, 0.8));
  const q = pa.startsWith("Q");
  const M0 = puntoLlave();
  // la mano derecha va a la llave (el cartón) y tira
  const tA = q ? T.da : T.agarra;
  const va = eio(sg(t, tA - 0.4, tA));
  const tir = q ? 0 : 0.07 * eio(sg(t, T.agarra + 0.05, T.agarra + 0.25)) + 0.012 * Math.sin((t - T.agarra) * 30) * sg(t, T.agarra + 0.2, T.agarra + 0.3) * (1 - sg(t, T.suelta - 0.1, T.suelta));
  const pM = M0.clone().add(V3(-0.04 - tir, -0.04, 0.0));
  pr.manoD = lerpV([-0.29, -0.08, 0.05], manoMundo(walter, pr, pM), va); pr.codoD = va > 0.05 ? [-0.9, -0.5, 0] : null;
  { const tR = q ? T.da + 0.2 : T.suelta + 0.05, r = eio(sg(t, tR, tR + 0.35)); if (r > 0) pr.manoD = lerpV(pr.manoD, [-0.2, 0.18, 0.22], r); }   // con la llave, la mano vuelve al cuerpo
  // en el tironcito: levanta las cejas, mira a Óscar, sin enojo
  if (!q && t >= T.agarra + 0.15 && t < T.suelta) { pr.cejas = { alto: 0.75, ang: 0.15, asim: 0.4 }; pr.boca = { sonrisa: 0.35, abierta: 0.05, ancho: 1.0 }; }
  // después se va: la llave en la mano, gira hacia el auto y camina
  const tVa = q ? T.o4b + LEN.o4b - 0.25 : T.o4 + LEN.o4 - 0.3;
  if (t >= tVa) { const u = eio(sg(t, tVa, tVa + 0.35)); pr.giro = lerp(pr.giro, giroA(WAL_A.x, WAL_A.z, CAR_P.x + 0.9, CAR_P.z - 0.5), u); pr.paso = sg(t, tVa + 0.15, tVa + 0.3); const k = sg(t, tVa + 0.2, tVa + 2.0); pr.x = lerp(WAL_A.x, CAR_P.x + 0.95, k); pr.z = lerp(WAL_A.z, CAR_P.z + 0.2, k); pr.manoD = lerpV(pr.manoD, [-0.25, 0.05, 0.12], u); Object.assign(pr, { cabeza: { giro: 0.2 * (1 - u), asiente: 0.02, ladea: 0.02 } }); pr.manoI = lerpV([0.29, -0.08, 0.05], [0.25, 0.75, 0.1], eio(sg(t, tVa + 0.1, tVa + 0.4)) * (1 - eio(sg(t, tVa + 0.8, tVa + 1.1)))); pr.codoI = [1, 0.3, 0]; }
  // Q1: el celular vibra en el bolsillo; lo saca en "Te llegó al celular." y paga
  if (q && pa !== "Q1k" && t >= T.o13 - 0.1 && t < T.da - 0.4) { const u = eio(sg(t, T.o13 - 0.1, T.o13 + 0.25)); pr.manoI = lerpV([0.29, -0.08, 0.05], [0.08, 0.3, 0.32], u); pr.codoI = [0.6, -0.8, -0.3]; pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.06, 0.28, 0.32], u); Object.assign(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, { cabeza: { giro: 0, asiente: 0.38, ladea: 0.04 }, ojos: { x: 0, y: -0.7 } }, u)); }
  bocaVoz(pr, t, q ? T.w1b : T.w1, ENV.w1, 0.7); bocaVoz(pr, t, T.w3, ENV.w3, 0.7);
  return pr;
}
function poseHugo(t, pa) {
  const pr = BASE(HUG_A.x, HUG_A.z, 0, t);
  pr.giro = giroDos(HUG_A.x, HUG_A.z, OSC_A.x, OSC_A.z, 0.75);
  Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.2, ang: 0.05 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 1.0 } });
  Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_A.x, 1.6, OSC_A.z), 1.6, 0.8));
  // la carpeta bajo el brazo izquierdo
  const q = pa.startsWith("Q");
  if (pa === "P4") {
    // entra caminando desde el portón
    const k = eo(sg(t, T.p4, T.p4h - 0.05)); pr.x = lerp(1.55, HUG_A.x, k); pr.z = lerp(-4.6, HUG_A.z, k); pr.paso = 1 - sg(t, T.p4h - 0.25, T.p4h - 0.05);
    pr.giro = giroA(1.55, -4.6, HUG_A.x, HUG_A.z);
  }
  // le da la factura a Óscar en "son sesenta y cuatro mil"
  const t9 = q ? T.h9b : T.h9;
  const f = eio(sg(t, t9 - 0.2, t9 + 0.2)) * (1 - eio(sg(t, t9 + 0.45, t9 + 0.7)));
  if (pa === "P4h" || pa === "Q4") pr.manoD = lerpV([-0.29, -0.08, 0.05], manoMundo(hugo, pr, puntoLlave().add(V3(0.08, 0.1, 0))), f), pr.codoD = f > 0.05 ? [-0.9, -0.5, 0] : null;
  // P4: la libreta (izquierda) y la birome (derecha) a la altura del pecho
  const conLib = (pa === "P4u" || pa === "P4l" || pa === "P4i") || (q && t >= T.q4l - 0.4);
  if (conLib || pa === "Q4l") { pr.manoI = [0.1, 0.32, 0.32]; pr.codoI = [0.8, -0.7, -0.2]; pr.manoD = [-0.08, 0.36, 0.34]; pr.codoD = [-0.8, -0.7, -0.2]; }
  if (pa === "P4l") { pr.giro = giroA(pr.x, pr.z, CAM_H[0], CAM_H[2]) + 0.3; pr.cabeza = { giro: 0.1, asiente: 0.3, ladea: 0.03 }; pr.ojos = { x: 0, y: -0.6 }; const u = eio(sg(t, T.p4l, T.p4l + 0.35)); pr.manoD = lerpV([-0.06, 0.3, 0.2], [-0.08, 0.36, 0.34], u); pr.manoI = lerpV([0.24, 0.1, 0.12], [0.1, 0.32, 0.32], u); Object.assign(pr, { ojos: { ...pr.ojos, feliz: 0.1, abiertos: 0.85 }, cejas: { alto: 0.05, ang: 0.25 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } }); }
  if (pa === "P4u") { pr.giro = giroA(pr.x, pr.z, CAM_H[0], CAM_H[2]) + 0.3; pr.cabeza = { giro: 0.2, asiente: 0.05, ladea: 0.05 }; pr.ojos = { x: 0.35, y: 0 }; Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.7, feliz: 0.25, tension: 0.1 }, cejas: { alto: 0.15, ang: 0.3, asim: 0.4 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 0.95 } }); }
  if (pa === "Q4h") {
    pr.giro = giroA(pr.x, pr.z, CAM_H[0], CAM_H[2]) + 0.3;
    // el celular en la derecha: lo mira, mira a Óscar
    pr.manoD = [-0.06, 0.32, 0.33]; pr.codoD = [-0.8, -0.7, -0.2];
    const u = eio(sg(t, T.h16 + 0.15, T.h16 + 0.4));
    Object.assign(pr, mirarMix({ cabeza: { giro: 0, asiente: 0.35, ladea: 0.03 }, ojos: { x: 0, y: -0.6 } }, mirar(pr.x, pr.z, pr.giro, V3(OSC_A.x, 1.6, OSC_A.z), 1.6, 0.8), u));
    Object.assign(pr, { ...CARA.sorpresa, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.85, ang: 0.15 }, boca: { sonrisa: lerp(0.2, 0.7, u), abierta: 0.05, ancho: 1.05 } });
  }
  if (pa === "Q4" && t >= T.transf + 0.3) { Object.assign(pr, { cejas: { alto: 0.7, ang: 0.1 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.0 } }); }
  bocaVoz(pr, t, t9, ENV.h9, 0.65); bocaVoz(pr, t, T.h11, ENV.h11, 0.6); bocaVoz(pr, t, T.h16, ENV.h16, 0.65);
  return pr;
}
function poseMaxi(t, pa) {
  const pr = BASE(MAX_M.x, MAX_M.z, 0, t);
  Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 1.0 } });
  if (pa === "P3" || pa === "Q3") {
    // con el mate, al lado de la pizarra, le pregunta a Óscar (fuera de cuadro, adelante a la izquierda)
    pr.giro = cheat(pr.x, pr.z, OSC_A.x, OSC_A.z, CAM_M, 0.55);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_A.x, 1.5, OSC_A.z), 1.5, 0.8));
    pr.manoI = [0.14, 0.3, 0.3]; pr.codoI = [0.9, -0.7, -0.2];
    pr.cejas = { alto: 0.6, ang: 0.3, asim: 0.3 };
    bocaVoz(pr, t, pa === "P3" ? T.m7 : T.m7b, ENV.m7, 0.65);
  } else {
    // escribe (P2b/d/f) o borra (Q3b) en la pizarra: parado delante, un poco a la derecha del renglón
    const esc = escrituraEn(t);
    const w = pizW(esc.u, esc.v);
    const escribe = esc.activo;
    pr.x = escribe ? Math.min(5.85, w.x + 0.42) : 5.95; pr.z = PIZ.z + (escribe ? 0.5 : 0.7);
    pr.giro = -Math.PI + 0.75;
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, w, 1.5, 0.9));
    pr.manoD = manoMundo(maxi, pr, w.clone().add(V3(0, 0, 0.05))); pr.codoD = [-0.6, -0.6, -0.3];
    pr.cejas = { alto: 0.3, ang: 0.15 }; pr.boca = { sonrisa: pa === "Q3b" ? 0.5 : 0.0, abierta: 0, ancho: 0.95 };
  }
  return pr;
}
// dónde escribe Maxi (u, v del lienzo de la pizarra) en cada momento
function escrituraEn(t) {
  const RV = (i) => (318 + i * 136 - 50) / 1008;
  if (t >= T.q3b) { const u = sg(t, T.q3b + 0.1, T.q3b + 0.75); return { u: lerp(0.08, 0.92, u), v: 0.5 + 0.25 * Math.sin(u * 12), activo: u > 0 && u < 1 }; }
  const tw = [T.wr0, T.wr1, T.wr2, T.wr3];
  let i = 0; for (let k = 0; k < 4; k++) if (t >= tw[k] - 0.2) i = k;
  if (t >= T.tot - 0.1) { const u = sg(t, T.tot, T.tot + 0.5); return { u: lerp(0.58, 0.93, u), v: 0.92, activo: t < T.tot + 0.6 }; }
  const u = sg(t, tw[i], tw[i] + 0.45);
  return { u: lerp(0.1, 0.92, u), v: RV(i), activo: t >= tw[i] - 0.2 && t < tw[i] + 0.55 };
}
// ================= RENDER =================
const pizEstado = (t) => {
  if (t >= T.q3b) return [4, 0, 1, sg(t, T.q3b + 0.1, T.q3b + 0.75)];
  if (t >= P2) return [4, 0, 1, 0];
  const tw = [T.wr0, T.wr1, T.wr2, T.wr3]; let n = 0, frac = 0;
  for (let i = 0; i < 4; i++) { if (t >= tw[i] + 0.45) n = i + 1; else if (t >= tw[i]) { frac = sg(t, tw[i], tw[i] + 0.45); break; } else break; }
  if (n >= 4) frac = 0;
  return [n, frac, sg(t, T.tot, T.tot + 0.5), 0];
};
