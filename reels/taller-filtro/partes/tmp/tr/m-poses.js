
// ================= POSES =================
function senalar(per, pr, objetivo, alcance = 0.5, hombro = 0.95) {
  per.poner({ ...pr }); per.raiz.updateMatrixWorld(true);
  const pc = per.raiz.position.clone().add(V3(0, hombro, 0)), d = objetivo.clone().sub(pc).normalize();
  return aCuerpo(per, pc.addScaledVector(d, alcance));
}
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const CAJA_MANO = V3(0, 0, 0);   // dónde queda la caja en las manos (se calcula en renderAt)
// ---------- Óscar ----------
function poseOscar(t, pa, cp) {
  const pr = BASE(OSC_U.x, OSC_U.z, 0, t);
  const MAXP = V3(MAX_E.x, 1.35, MAX_E.z), WALP = V3(WAL_S.x, 1.05, WAL_S.z);
  if (pa === "P1" || pa === "Q1" || pa === "P2o") {
    // debajo del auto, con el filtro viejo en la mano izquierda; la derecha arriba, en el motor
    pr.giro = cheat(pr.x, pr.z, WAL_S.x, WAL_S.z, cp, 0.55);
    pr.manoI = [0.16, 0.36, 0.32]; pr.codoI = [0.9, -0.6, -0.2]; pr.manoD = [-0.16, 0.98, 0.2]; pr.codoD = [-0.9, -0.2, -0.3];
    const q = pa === "Q1", t2 = q ? T.o2b : T.o2;
    Object.assign(pr, { ojos: { x: 0, y: 0, abiertos: 0.95, feliz: q ? 0.3 : 0.05 }, cejas: { alto: 0.2, ang: 0.1 }, boca: { sonrisa: q ? 0.4 : 0.1, abierta: 0, ancho: 0.95 } });
    if (pa === "P2o") {
      // asoma la cabeza hacia la estantería: "Imposible. De esos siempre hay."
      pr.giro = cheat(pr.x, pr.z, MAX_E.x, MAX_E.z, cp, 0.5); pr.inclina = 0.12;
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, MAXP, 1.5, 0.8));
      pr.manoD = [-0.25, 0.7, 0.25]; pr.manoI = [0.18, 0.36, 0.32];
      pr.ojos = { ...pr.ojos, abiertos: 1, feliz: 0 }; pr.cejas = { alto: 0.55, ang: -0.1, asim: 0.4 }; pr.boca = { sonrisa: 0.1, abierta: 0, ancho: 0.95 };
      bocaVoz(pr, t, T.o4, ENV.o4, 0.6);
    } else {
      // mira el motor; en "Veinte." mira a Walter; en "Maxi, alcanzame…" gira la cabeza a la estantería
      const u = eio(sg(t, t2 - 0.25, t2)), v = eio(sg(t, t2 + CORTE.o2 - 0.15, t2 + CORTE.o2 + 0.1));
      const motor = V3(pr.x - 0.2, 2.2, pr.z - 0.6);
      Object.assign(pr, mirarMix(mirarMix(mirar(pr.x, pr.z, pr.giro, motor, 1.5, 0.8), mirar(pr.x, pr.z, pr.giro, WALP, 1.5, 0.8), u), mirar(pr.x, pr.z, pr.giro, MAXP, 1.5, 0.9), v));
      bocaVoz(pr, t, t2, ENV.o2, 0.6);
    }
  } else if (pa === "P5w" || pa === "P5o" || pa === "Q4" || pa === "Q4o") {
    pr.x = OSC_O.x; pr.z = OSC_O.z; const q = pa.startsWith("Q");
    const wal = V3(WAL_W.x, 1.4, WAL_W.z);
    if (pa === "P5o" || pa === "Q4o") {
      pr.giro = cheat(pr.x, pr.z, WAL_W.x, WAL_W.z, cp, 0.8);
      Object.assign(pr, SECO); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, wal, 1.5, 0.15));
      if (!q) { pr.ojos = { ...pr.ojos, abiertos: 0.62, tension: 0.25 }; pr.cejas = { alto: -0.05, ang: 0.2, asim: 0.35 }; pr.boca = { sonrisa: -0.35, abierta: 0, ancho: 0.85 }; bocaVoz(pr, t, T.o8, ENV.o8, 0.45); pr.boca.sonrisa = -0.35; pr.ojos.abiertos = 0.64; }
      else { pr.ojos = { ...pr.ojos, abiertos: 0.82, tension: 0, feliz: 0.45 }; pr.cejas = { alto: 0.2, ang: 0, asim: 0.4 }; pr.boca = { sonrisa: 0.5, abierta: 0, ancho: 1.0 }; bocaVoz(pr, t, T.o16, ENV.o16, 0.5); pr.boca.sonrisa = 0.45; pr.ojos.abiertos = 0.82; }
    } else {
      pr.giro = cheat(pr.x, pr.z, WAL_W.x, WAL_W.z, cp, 0.45);
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, wal, 1.5, 0.8));
      if (!q) { Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.8, feliz: 0, tension: 0.15 }, cejas: { alto: 0.1, ang: 0.3, asim: 0.3 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.92 } }); }
      else {
        pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.4 }; pr.cejas = { alto: 0.25, ang: 0 }; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.05 };
        // le da la llave a Walter al principio de Q4
        const u = eio(sg(t, T.q4, T.q4 + 0.25)) * (1 - eio(sg(t, T.q4 + 0.55, T.q4 + 0.8)));
        pr.manoD = lerpV([-0.29, -0.08, 0.05], senalar(oscar, pr, wal, 0.55, 0.9), u);
        bocaVoz(pr, t, T.o15, ENV.o15, 0.5);
      }
    }
  } else if (pa === "P6" || pa === "Q5") {
    // P6: le saca a Maxi la caja vacía y la vuelve a poner en el hueco del estante · Q5: con la tablet
    pr.x = HUECO.pos.x + 1.25; pr.z = HUECO.pos.z + 0.55;
    const mx = V3(MAX_E.x + 0.3, 1.2, MAX_E.z + 1.0);
    if (pa === "P6") {
      const g0 = cheat(pr.x, pr.z, mx.x, mx.z, cp, 0.35), g1 = giroA(pr.x, pr.z, HUECO.pos.x, HUECO.pos.z) + 0.25;
      const u = eio(sg(t, T.saca + 0.15, T.pone - 0.1));
      pr.giro = lerp(g0, g1, u);
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, mx, 1.5, 0.8), mirar(pr.x, pr.z, pr.giro, V3(HUECO.pos.x, 1.3, HUECO.pos.z), 1.5, 0.8), u));
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.05, ang: 0.15 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.95 } });
      bocaVoz(pr, t, T.o9, ENV.o9, 0.55);
      // las manos a la caja (se ponen en renderAt cuando la tiene)
      pr.manoI = [0.18, 0.3, 0.3]; pr.manoD = [-0.18, 0.3, 0.3];
      if (t >= T.pone + 0.25) { const w = eio(sg(t, T.pone + 0.25, T.pone + 0.5)); pr.giro = lerp(g1, cheat(pr.x, pr.z, mx.x, mx.z, cp, 0.6), w); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, mx, 1.5, 0.8)); }
    } else {
      pr.giro = cheat(pr.x, pr.z, mx.x, mx.z, cp, 0.6);
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, mx, 1.5, 0.8));
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.4 }, cejas: { alto: 0.25, ang: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } });
      pr.manoI = [0.13, 0.36, 0.34]; pr.manoD = [-0.13, 0.36, 0.34]; pr.codoI = [0.6, -0.8, -0.3]; pr.codoD = [-0.6, -0.8, -0.3];
    }
  } else if (pa === "P6m") {
    pr.x = HUECO.pos.x + 1.25; pr.z = HUECO.pos.z + 0.55; pr.giro = cheat(pr.x, pr.z, MAX_E.x + 0.3, MAX_E.z + 1.0, cp, 0.4);
    Object.assign(pr, { ojos: { x: 0, y: 0, abiertos: 0.8, feliz: 0.1 }, cejas: { alto: 0.1, ang: 0.1 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } });
  } else if (pa === "C") {
    pr.x = OSC_C.x; pr.z = OSC_C.z; pr.giro = -0.05;
    Object.assign(pr, { ...CARA.sonrisa, ojos: { abiertos: 0.95, feliz: 0.3, x: 0, y: 0.05 }, cejas: { alto: 0.4, ang: 0.2, asim: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } });
    pr.cabeza = { giro: haciaCam(cp, pr.x, pr.z, pr.giro, 0.9), asiente: 0.0, ladea: 0.04 };
    pr.manoI = [0.3, 0.36, -0.05]; pr.codoI = [1, -0.3, -0.4]; pr.manoD = [-0.14, 0.24, 0.26]; pr.codoD = [-0.9, -0.6, -0.2];
    bocaVoz(pr, t, T.o18, ENV.o18, 0.55);
  }
  return pr;
}
// ---------- Walter ----------
function poseWalter(t, pa, cp) {
  const pr = BASE(WAL_S.x, WAL_S.z, WAL_S.giro, t);
  Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.45, ang: 0.1 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } });
  if (["P1", "Q1", "P4b", "P4c", "P2o"].includes(pa)) {
    // sentado en la silla de plástico, la llave en la derecha, el celular en la izquierda
    pr.y = 0.05; pr.sentado = 1; pr.inclina = 0.04;
    pr.manoD = [-0.16, 0.2, 0.36]; pr.codoD = [-1, -0.4, 0]; pr.manoI = [0.12, 0.3, 0.34]; pr.codoI = [0.8, -0.6, -0.2];
    const osc = V3(OSC_U.x, 1.25, OSC_U.z);
    if (pa === "P1" || pa === "Q1") {
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, osc, 1.05, 0.9));
      bocaVoz(pr, t, pa === "P1" ? T.w1 : T.w1b, ENV.w1, 0.7);
    } else {
      // P4: mira el reloj de pared; "Óscar, ¿ya van los veinte?"
      const u = eio(sg(t, T.p4b - 0.1, T.p4b + 0.3)), v = eio(sg(t, T.w6 + CORTE.w6 - 0.2, T.w6 + CORTE.w6 + 0.1));
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, RELOJ.position, 1.05, 1.0), mirar(pr.x, pr.z, pr.giro, osc, 1.05, 0.9), 0.85 * v * (pa === "P4c" ? 1 : 0.6)));
      pr.ojos = { ...pr.ojos, abiertos: 1, feliz: 0.15 }; pr.cejas = { alto: 0.6, ang: 0.25 }; pr.boca = { sonrisa: 0.35, abierta: 0, ancho: 1.0 };
      bocaVoz(pr, t, T.w6, ENV.w6, 0.7);
      if (pa === "P4c" && t >= T.bocina - 0.05) { const w = eio(sg(t, T.bocina, T.bocina + 0.25)); Object.assign(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, mirar(pr.x, pr.z, pr.giro, V3(sedan.position.x, 1.0, sedan.position.z), 1.05, 1.0), w)); pr.cejas = { alto: 0.75, ang: 0.3 }; }
    }
  } else if (pa === "P5w" || pa === "Q4") {
    // de pie con la llave: mira la pared de cajas, admirado (de buena fe), la mano abierta hacia el estante
    pr.x = WAL_W.x; pr.z = WAL_W.z; const q = pa === "Q4";
    pr.giro = cheat(pr.x, pr.z, OSC_O.x, OSC_O.z, cp, 0.45);
    pr.manoD = [-0.22, 0.34, 0.3]; pr.codoD = [-1, -0.5, 0];
    const t7 = q ? T.w7b : T.w7, est = V3(RFX, 1.7, -1.4);
    const u = eio(sg(t, t7 - 0.15, t7 + 0.2));
    Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(OSC_O.x, 1.4, OSC_O.z), 1.5, 0.8), mirar(pr.x, pr.z, pr.giro, est, 1.5, 0.9), u));
    pr.manoI = lerpV([0.29, -0.08, 0.05], senalar(walter, pr, est, 0.52, 0.95), u); pr.codoI = [1, -0.3, -0.1];
    Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0.45 }, cejas: { alto: lerp(0.4, 0.85, u), ang: 0.15 }, boca: { sonrisa: 0.85, abierta: 0, ancho: 1.12 } });
    bocaVoz(pr, t, t7, ENV.w7, 0.7);
    if (q) {
      // recibe la llave (Q4), "¿Ya? ¡Veinte minutos!"
      const r = eio(sg(t, T.q4 + 0.05, T.q4 + 0.3));
      pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.22, 0.34, 0.3], r);
      if (t < T.w7b - 0.15) { Object.assign(pr, { ...CARA.sorpresa, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.9, ang: 0.25 }, boca: { sonrisa: 0.9, abierta: 0.1, ancho: 1.15 } }); bocaVoz(pr, t, T.w14, ENV.w14, 0.75); }
    }
  }
  return pr;
}
// ---------- Maxi ----------
function poseMaxi(t, pa, cp) {
  const pr = BASE(MAX_E.x, MAX_E.z, -Math.PI / 2, t);
  Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 } });
  const osc = V3(OSC_U.x, 1.3, OSC_U.z);
  if (pa === "P2" || pa === "Q1m") {
    // saca la caja del estante (parte 1: sube de golpe, no pesa; parte 2: le baja la mano), se da vuelta hacia Óscar
    const q = pa === "Q1m", ts = q ? T.sube2 : T.sube;
    const g0 = -Math.PI / 2 + 0.25, g1 = cheat(pr.x, pr.z, osc.x, osc.z, cp, 0.7);
    pr.giro = lerp(g0, g1, eio(sg(t, ts + 0.15, ts + 0.5)));
    const hz = HUECO.pos.clone(); hz.y += 0.15;
    Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, hz, 1.35, 0.9), q ? mirar(pr.x, pr.z, pr.giro, osc, 1.35, 0.9) : { cabeza: { giro: 0, asiente: 0.32, ladea: 0.03 }, ojos: { x: 0, y: -0.6 } }, eio(sg(t, ts + 0.3, ts + 0.6))));
    pr.manoI = [0.17, 0.36, 0.34]; pr.manoD = [-0.17, 0.36, 0.34]; pr.codoI = [0.8, -0.7, -0.2]; pr.codoD = [-0.8, -0.7, -0.2];
    if (!q) {
      // abre la caja y la mira: vacía; la da vuelta
      if (t >= T.abre + 0.5) Object.assign(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, mirar(pr.x, pr.z, pr.giro, osc, 1.35, 0.9), eio(sg(t, T.abre + 0.5, T.abre + 0.8))));
      pr.cejas = { alto: 0.75, ang: 0.35, asim: 0.3 }; pr.boca = { sonrisa: -0.1, abierta: 0.05, ancho: 0.85 };
      bocaVoz(pr, t, T.m3, ENV.m3, 0.6);
    } else {
      pr.manoI = [0.17, 0.26, 0.34]; pr.manoD = [-0.17, 0.26, 0.34];
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.7, ang: 0.1 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.08 } });
      bocaVoz(pr, t, T.m10, ENV.m10, 0.6);
    }
  } else if (pa === "P2k") {
    // golpea con los nudillos las cajas de al lado, una por una
    pr.giro = -Math.PI / 2 + 0.55; pr.x = MAX_E.x - 0.05; pr.z = MAX_E.z + 0.6;
    const i = T.toc.filter((a) => t >= a - 0.12).length - 1;
    const obj = TOCADAS[Math.max(0, Math.min(2, i))].position.clone().add(V3(0.18, 0.15, 0));
    const golpe = i >= 0 ? Math.max(0, Math.sin(cl((t - T.toc[i] + 0.12) / 0.24) * Math.PI)) : 0;
    const m = senalar(maxi, pr, obj, 0.48 - 0.06 * (1 - golpe), 0.95); pr.manoD = m; pr.codoD = [-1, -0.3, -0.2];
    pr.manoI = [0.3, 0.26, 0.2]; pr.codoI = [1, -0.5, 0];
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, obj, 1.35, 0.9));
    pr.cejas = { alto: 0.6, ang: 0.35, asim: 0.4 }; pr.boca = { sonrisa: -0.2, abierta: 0, ancho: 0.85 };
  } else if (pa === "P3m") {
    // descuelga el casco del gancho y se lo pone
    pr.x = CAS_P.x; pr.z = CAS_P.z; pr.giro = cheat(pr.x, pr.z, CASCO_PARED.x, CASCO_PARED.z, cp, 0.4);
    const u = eio(sg(t, T.p3m + 0.05, T.p3m + 0.3)), v = eio(sg(t, T.p3m + 0.3, T.p3m + 0.6));
    const gancho = aCuerpo(maxi, CASCO_PARED);
    pr.manoD = lerpV(lerpV([-0.29, -0.08, 0.05], gancho, u), [-0.2, 0.92, 0.12], v); pr.manoI = lerpV([0.29, -0.08, 0.05], [0.2, 0.92, 0.12], v); pr.codoD = [-1, 0.2, 0]; pr.codoI = [1, 0.2, 0];
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, CASCO_PARED, 1.35, 0.9 * (1 - v)));
    pr.cejas = { alto: 0.2, ang: 0.1 }; pr.boca = { sonrisa: 0.0, abierta: 0, ancho: 0.9 };
  } else if (pa === "P4a") {
    // en la moto
    pr.sentado = 1;
    pr.manoI = [0.24, 0.42, 0.42]; pr.manoD = [-0.24, 0.42, 0.42]; pr.codoI = [1, -0.4, -0.2]; pr.codoD = [-1, -0.4, -0.2]; pr.inclina = 0.22;
    pr.cabeza = { giro: 0, asiente: -0.05, ladea: 0 }; pr.cejas = { alto: 0.2, ang: 0.3 }; pr.boca = { sonrisa: -0.1, abierta: 0, ancho: 0.9 };
  } else if (pa === "P5" || pa === "P5w") {
    // vuelve con el casco puesto y la bolsita de nylon en alto
    const k = sg(t, T.p5, T.p5w);
    if (pa === "P5") { pr.x = lerp(PCX - 0.6, MAX_P5.x, eo(k)); pr.z = lerp(ZF - 0.6, MAX_P5.z, eo(k)); pr.paso = 1 - sg(t, T.p5w - 0.25, T.p5w); pr.giro = giroA(PCX - 0.6, ZF - 0.6, MAX_P5.x, MAX_P5.z); }
    else { pr.x = MAX_P5.x; pr.z = MAX_P5.z; pr.giro = cheat(pr.x, pr.z, OSC_O.x, OSC_O.z, cp, 0.3); }
    pr.manoD = [-0.22, 0.62, 0.34]; pr.codoD = [-1, -0.2, -0.2];
    Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.3, ang: 0.2 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 1.0 } });
  } else if (pa === "P6" || pa === "P6m" || pa === "Q5") {
    // P6: camino al tacho con la caja vacía; Óscar se la saca · Q5: aplasta la última caja vacía y la tira
    pr.x = MAX_E.x + 0.35; pr.z = MAX_E.z + 1.05; pr.giro = cheat(pr.x, pr.z, TACHO_P.x, TACHO_P.z, cp, 0.4);
    pr.manoI = [0.17, 0.33, 0.34]; pr.manoD = [-0.17, 0.33, 0.34]; pr.codoI = [0.8, -0.7, -0.2]; pr.codoD = [-0.8, -0.7, -0.2];
    const ohp = V3(HUECO.pos.x + 1.25, 1.35, HUECO.pos.z + 0.55);
    if (pa === "P6") {
      if (t >= T.saca) { pr.manoI = [0.29, -0.08, 0.05]; pr.manoD = [-0.29, -0.08, 0.05]; pr.codoI = pr.codoD = null; }
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, t >= T.saca ? ohp : TACHO_P.clone().setY(0.6), 1.35, 0.9));
      pr.cejas = { alto: 0.5, ang: 0.3, asim: 0.3 }; pr.boca = { sonrisa: -0.05, abierta: 0, ancho: 0.9 };
    } else if (pa === "P6m") {
      pr.manoI = [0.29, -0.08, 0.05]; pr.manoD = [-0.29, -0.08, 0.05]; pr.codoI = pr.codoD = null;
      const u = eio(sg(t, T.p6m + 0.15, T.p6m + 0.35));
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, HUECO.pos.clone().setY(1.25), 1.35, 0.9), mirar(pr.x, pr.z, pr.giro, ohp, 1.35, 0.9), u));
      pr.cejas = { alto: 0.75, ang: 0.4, asim: 0.5 }; pr.boca = { sonrisa: -0.2, abierta: 0, ancho: 0.85 };
    } else {
      // aplasta (las manos se juntan) y tira
      const a = eio(sg(t, T.aplasta, T.aplasta + 0.25)), b = eio(sg(t, T.tira, T.tira + 0.25));
      pr.manoI = lerpV([0.17, 0.33, 0.34], [0.07, 0.36, 0.34], a); pr.manoD = lerpV([-0.17, 0.33, 0.34], [-0.07, 0.36, 0.34], a);
      if (b > 0) { const tt = aCuerpo(maxi, TACHO_P.clone().setY(0.75)); pr.manoI = lerpV(pr.manoI, tt, b); pr.manoD = lerpV(pr.manoD, [tt[0] - 0.1, tt[1], tt[2]], b); }
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, TACHO_P.clone().setY(0.6), 1.35, 0.9));
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.9, feliz: 0.4 }, cejas: { alto: 0.3, ang: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } });
    }
  }
  return pr;
}
