
// =====================================================================================================
// PLANOS (px, py, pz, mx, my, mz, fov) · k: 0 → 1 a lo largo del plano (push-in suave)
// =====================================================================================================
const L2 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const MA = { x: -0.5, z: 0.0 }, NA = { x: 0.48, z: 0.08 };     // Mauro y Nacho en el mostrador (lado de los socios)
const N12 = { x: 0.46, z: -0.74 };                              // Nacho frente a los lockers, a la derecha del 12
const MB = { x: -0.3, z: 1.32 };                                // Mauro detrás del mostrador (Q1)
const NQ = { x: 0.42, z: 0.12 };                                // Nacho en el QR (Q3)
const MC = { x: -0.42, z: -0.2 };                               // Mauro a cámara (C)
const PL = { x: MA.x + 0.02, z: 0.7 };                          // la planilla sobre el mostrador
const LEJOS = { x: 14, z: 9 };
const CA = (k) => L2([0.0, 2.0, 3.1, 0.0, 1.2, 0.0, 50], [0.0, 1.98, 2.95, 0.0, 1.2, 0.0, 49], k);            // el cuadro 0 (P1, Q5)
const CM = (k) => L2([0.4, 1.62, 1.75, -0.5, 1.5, 0.0, 42], [0.37, 1.62, 1.62, -0.5, 1.5, 0.0, 41], k);        // Mauro
const CB = (k) => L2([0.0, 1.8, 2.45, 0.0, 1.32, 0.0, 46], [0.0, 1.79, 2.33, 0.0, 1.32, 0.0, 45], k);          // los dos y el 12 entre ambos
const CN = (k) => L2([-0.35, 1.6, 1.75, 0.48, 1.47, 0.08, 42], [-0.32, 1.6, 1.62, 0.48, 1.47, 0.08, 41], k);   // Nacho
const CP2 = (k) => L2([0.0, 1.22, 0.56, 0.0, 1.13, -1.3, 72], [0.0, 1.22, 0.5, 0.0, 1.13, -1.3, 72], k);       // los lockers, de frente
const CPP = (k) => L2([PL.x, 1.68, 0.34, PL.x, 1.02, PL.z + 0.02, 50], [PL.x, 1.64, 0.36, PL.x, 1.02, PL.z + 0.02, 49], k);   // la planilla (punto de vista de Mauro)
const CP4a = (k) => L2([-0.75, 1.45, -0.02, 0.14, 1.14, -1.3, 52], [-0.7, 1.45, -0.1, 0.14, 1.14, -1.3, 50], eo(k));           // el locker 12 se abre
const CP4b = (k) => L2([-0.38, 1.46, 0.2, 0.22, 1.43, -0.55, 46], [-0.36, 1.46, 0.12, 0.22, 1.43, -0.55, 45], k);             // la banana
const CQ1 = (k) => L2([0.2, 1.52, -1.2, -0.25, 1.34, 1.3, 46], [0.18, 1.52, -1.08, -0.25, 1.34, 1.3, 45], k);                 // Mauro con el mate
const CQ2 = (k) => L2([40.3, 1.3, 2.35, 39.92, 0.98, -0.4, 44], [40.28, 1.3, 2.22, 39.92, 0.98, -0.4, 43], k);                // el living
const CQ2b = (k) => L2([40.12, 1.18, 1.6, 39.9, 1.0, -0.4, 40], [40.1, 1.18, 1.5, 39.9, 1.0, -0.4, 39], k);
const CQ3 = (k) => L2([0.7, 1.46, -1.65, 0.72, 1.22, 0.5, 46], [0.7, 1.46, -1.52, 0.72, 1.22, 0.5, 45], k);                   // el QR
const CC = (k) => L2([-0.2, 1.52, 1.95, -0.4, 1.28, 0.0, 40], [-0.2, 1.52, 1.86, -0.4, 1.28, 0.0, 39], k);                    // el cierre
const PLANOS = [];
function armarPlanos() {
  const P = (n, a, b, f) => PLANOS.push([n, a, f ? [[a, ...f(0)], [b, ...f(1)]] : null]);
  P("P1", 0, T.p1m, CA); P("P1m", T.p1m, T.p1n, CM); P("P1n", T.p1n, T.p2, CB);
  P("P2", T.p2, T.p3, CP2);
  P("P3", T.p3, T.p3n, CM); P("P3n", T.p3n, T.pp, CN);
  P("PP", T.pp, T.p4, CPP);
  P("P4a", T.p4, T.p4b, CP4a); P("P4b", T.p4b, T.p4c, CP4b); P("P4c", T.p4c, P1, CB);
  // ---- parte 2 ----
  P("Q1", P2, T.q1c, CQ1); PLANOS.push(["Q1c", T.q1c, null]);
  P("Q2", T.q2, T.q2b, CQ2); P("Q2b", T.q2b, T.q2c, CQ2b); PLANOS.push(["Q2c", T.q2c, null]);
  P("Q3", T.q3, T.q3c, CQ3); PLANOS.push(["Q3c", T.q3c, null]); P("Q3l", T.q3l, T.q4, CP4a);
  PLANOS.push(["Q4", T.q4, null]);
  P("Q5", T.q5, T.q5m, CA); P("Q5m", T.q5m, T.q5t, CM); PLANOS.push(["Q5t", T.q5t, null]); P("Q5n", T.q5n, T.c, CB);
  P("C", T.c, DUR, CC);
}
armarPlanos();

// =====================================================================================================
// POSES
// =====================================================================================================
const SONRIE = { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.25 } };
const RISA = { ...CARA.feliz, ojos: { abiertos: 0.95, tension: 0, feliz: 0.3 }, cejas: { alto: 0.75, ang: 0.3, asim: 0.4 }, boca: { sonrisa: 0.9, abierta: 0.1, ancho: 1.15 } };
const INCRED = { ...CARA.neutra, ojos: { abiertos: 0.9, tension: 0, feliz: 0 }, cejas: { alto: 0.35, ang: 0, asim: 0.9 }, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.8 } };
const CURIOSO = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0, feliz: 0 }, cejas: { alto: 0.75, ang: 0.35, asim: 0.3 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.8 } };
const RESIG = { ...CARA.neutra, ojos: { abiertos: 0.72, tension: 0.3, feliz: 0 }, cejas: { alto: 0.3, ang: 0.6, asim: 0 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.9 } };
const FELIZ = { ...CARA.feliz, ojos: { abiertos: 1, tension: 0, feliz: 0.28 }, boca: { sonrisa: 1, abierta: 0.12, ancho: 1.15 } };
const AMABLE = { ...CARA.sonrisa, ojos: { abiertos: 0.98, feliz: 0.28 }, cejas: { alto: 0.4, ang: 0.2, asim: 0 }, boca: { sonrisa: 0.65, abierta: 0, ancho: 1.05 } };
const VERG = { ...CARA.neutra, ojos: { abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.5, ang: 0.55, asim: 0 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 0.9 } };   // vergüenza simpática
const HONESTO = { ...CARA.neutra, ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.7, ang: 0.45, asim: 0 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.85 } };
const ASCO = { ...CARA.neutra, ojos: { abiertos: 0.9, feliz: 0.2 }, cejas: { alto: 0.35, ang: 0.1, asim: 0.9 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } };  // asco divertido
const DORMIDO = { ...CARA.neutra, ojos: { abiertos: 0.6, tension: 0.2, feliz: 0 }, cejas: { alto: 0.1, ang: 0.4, asim: 0 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.85 } };
const PICARO = { ...CARA.sonrisa, ojos: { abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.4, ang: 0, asim: 0.8 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.05 } };
const COSTADO_D = BRAZOS.costado.manoD, COSTADO_I = BRAZOS.costado.manoI;
const BOT = [-0.27, 0.2, 0.24];   // la mano derecha de Mauro con la botella, a la altura de la cintura
// dónde escribe la birome sobre la planilla (la tabla está girada 180°: el texto mira a Mauro)
const escribe = (t) => eio(sg(t, T.pp + 0.12, T.pp + 1.05));
const puntaBirome = (t) => { const u = escribe(t), px = 140 + 196 * u, v = (330 + 5 * 108 + Math.sin(u * 26) * 14) / PLA.H; return V3(PL.x - (px / PLA.W - 0.5) * TAB_W, Y + 0.016, PL.z - ((v - 0.5) * TAB_H + 0.01)); };
function poseMauro(t, pa) {
  const p2 = t >= P2;
  const gN = 0.8;
  if ((!p2 && t < T.pp) || (p2 && t >= T.q5 && t < T.c)) {
    // el mostrador: va a dar la clase (toalla al cuello, botella en la mano). P1/Q5: frena, se ríe: "¿Baja? ¿Vos?"
    const a = p2 ? T.q5 : 0, tn1 = p2 ? T.n1b : T.n1, tm2 = p2 ? T.m2b : T.m2;
    const p = poseEn(t, [
      [a, { x: MA.x, z: MA.z, giro: gN, ...aC(0.2, 0.0), ...SONRIE, manoI: COSTADO_I, manoD: BOT, dedoI: 0, dedoD: 0 }],
      [tn1 + 1.15, { ...aC(0.35, 0.0, 0.05), ...(p2 ? CARA.sorpresa : SONRIE) }, 0.3],
      [tm2, { ...aC(0.35, -0.04, 0.06), ...RISA }, 0.2],
      ...(p2 ? [
        [T.q5t - 0.05, { ...aC(0.3, 0.02), ...CURIOSO }, 0.25],
        [T.q5n + 0.1, { ...aC(0.35, 0.0, 0.04), ...CARA.sorpresa, boca: { sonrisa: 0.1, abierta: 0.15, ancho: 0.8 } }, 0.2],
        [T.n9 + CORTE.n9[0] + 0.55, { ...aC(0.3, -0.05, 0.08), ...FELIZ }, 0.35],
      ] : [
        [T.n3 + 0.6, { ...aC(0.35, 0.0, -0.04), ...INCRED }, 0.3],
        [T.p3, { ...aC(0.35, 0.03, 0.1), ...CURIOSO }, 0.2],
        [T.n5 + LEN.n5 * 0.85, { ...aC(0.3, 0.06), ...RESIG }, 0.4],
      ]),
    ]);
    p.t = t; bocaVoz(p, t, tm2, ENV.m2, 0.6); if (!p2) bocaVoz(p, t, T.m4, ENV.m4, 0.55); return p;
  }
  if (!p2 && t < T.p4c) {
    // la pausa (y P4a/P4b, donde no se lo ve): inclinado sobre la planilla, escribe "Nacho"
    const p = poseEn(t, [[0, { x: MA.x, z: 0.04, giro: 0, inclina: 0.14, ...aC(0, 0.5), ...RESIG, ...BRAZOS.apoyado }]]);
    manoA(mauro, p, puntaBirome(t).add(V3(0.0, 0.085, -0.035)), 1, "D"); manoA(mauro, p, V3(PL.x + 0.16, Y + 0.05, PL.z - 0.08), 1, "I");
    p.t = t; return p;
  }
  if (!p2) {
    // P4c: mira la banana por encima del hombro; vuelve a la planilla
    const p = poseEn(t, [
      [0, { x: MA.x, z: 0.04, giro: 0.9, inclina: 0.03, ...aC(0.75, -0.02, 0.0), ...INCRED, ojos: { abiertos: 0.95, x: 0.5 }, ...BRAZOS.apoyado }],
      [T.p4c + 0.42, { giro: 0.25, inclina: 0.1, ...aC(-0.1, 0.42, 0.04), ...RESIG, ojos: { abiertos: 0.8, y: -0.5 } }, 0.24],
    ]);
    manoA(mauro, p, V3(PL.x - 0.12, Y + 0.07, PL.z - 0.2), 1, "D"); manoA(mauro, p, V3(PL.x + 0.16, Y + 0.05, PL.z - 0.08), 1, "I");
    p.t = t; return p;
  }
  if (t < T.q2) {
    // Q1 · detrás del mostrador con el mate; vibra el celular, lo mira y lo levanta
    const p = poseEn(t, [
      [0, { x: MB.x, z: MB.z, giro: Math.PI - 0.1, ...aC(0.1, 0.02), ...SONRIE, manoI: [0.16, 0.36, 0.32], manoD: [-0.3, 0.3, 0.3], codoI: [0.7, -0.8, -0.2], dedoI: 0, dedoD: 0 }],
      [T.vibra + 0.3, { ...aC(-0.25, 0.38), ...CURIOSO, ojos: { abiertos: 1, y: -0.5 } }, 0.25],
    ]);
    const k = sg(t, T.vibra + 0.2, T.vibra + 0.5);
    manoA(mauro, p, celMauro(t).add(V3(0.0, 0.03, 0.05)), k, "D");
    p.t = t; return p;
  }
  if (t >= T.c) {
    // C · a cámara, de colega
    const p = poseEn(t, [[0, { x: MC.x, z: MC.z, giro: 0.1, ...aC(0.02, 0.02, 0.04), ...SONRIE, ...BRAZOS.costado }], [T.m10 + 0.6, { ...aC(0.05, 0.0, 0.0), ...AMABLE }, 0.4]]);
    p.ojos.x = 0.03; p.ojos.y = 0.05;
    p.t = t; bocaVoz(p, t, T.m10, ENV.m10, 0.6); return p;
  }
  const p = poseEn(t, [[0, { x: LEJOS.x, z: LEJOS.z, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p;
}
// el celular de Mauro (Q1): sobre el mostrador, vibra; después lo levanta
const CELM0 = V3(MB.x - 0.27, Y + 0.012, 0.86);
const celMauro = (t) => { const k = eio(sg(t, T.vibra + 0.3, T.vibra + 0.55)); return CELM0.clone().add(V3(0, 0.22 * k, 0.12 * k)); };
// encogerse de hombros (las dos manos se abren un instante) antes de "Iba a arrancar el lunes."
const encoge = (t) => sg(t, T.n5 - 0.42, T.n5 - 0.2) * (1 - sg(t, T.n5 + 0.25, T.n5 + 0.6));
const YSOFA = (per) => 0.57 - per.CADERA * (per.cfg.alto ?? 1);
// la banana en la mano de Nacho (P4b): el brazo estirado hacia Mauro
const BAN_MANO = V3(0.1, 1.5, -0.36);
function poseNacho(t, pa) {
  const p2 = t >= P2;
  if (!p2 && t < T.p4) {
    // el mostrador: apoyado con la mano izquierda, de camisa. Vergüenza simpática; se encoge de hombros antes del remate
    const sh = encoge(t);
    const p = poseEn(t, [
      [0, { x: NA.x, z: NA.z, giro: -0.8, ...aC(-0.25, 0.02, -0.04), ...VERG, ...BRAZOS.costado }],
      [T.n1 + LEN.n1 + 0.1, { ...aC(-0.32, 0.04), ...VERG, boca: { sonrisa: 0.5, abierta: 0, ancho: 0.95 } }, 0.3],
      [T.n3, { ...aC(-0.3, 0.0, 0.05), ...VERG, cejas: { alto: 0.3, ang: 0.3, asim: 0.4 } }, 0.25],
      [T.p3, { ...aC(-0.32, 0.04), ...VERG }, 0.2],
      [T.n5 - 0.2, { ...aC(-0.28, -0.02, 0.12), ...HONESTO }, 0.22],
    ]);
    p.manoD = COSTADO_D.map((v, i) => lerp(v, [-0.4, 0.24, 0.2][i], sh)); p.manoI = [0.4, 0.24, 0.2]; p.y = 0.012 * sh;
    manoA(nacho, p, V3(NA.x + 0.24, Y + 0.045, 0.52), 1 - sh, "I");
    p.t = t; bocaVoz(p, t, T.n1, ENV.n1, 0.55); bocaVoz(p, t, T.n3, ENV.n3, 0.55); bocaVoz(p, t, T.n5, ENV.n5, 0.5); return p;
  }
  if (!p2) {
    // P4 · frente a los lockers: abre el 12 con la izquierda (P4a); se da vuelta con la banana negra colgando de dos dedos
    const p = poseEn(t, [
      [0, { x: N12.x, z: N12.z, giro: Math.PI + 0.75, ...aC(0.2, 0.1), ...CARA.neutra, ...BRAZOS.costado }],
      [T.p4b - 0.02, { giro: -0.75, ...aC(-0.2, 0.0), ...ASCO }, 0.02],
      [T.n6 + CORTE.n6[0] + 0.1, { ...aC(-0.1, 0.03, 0.08), ...ASCO, boca: { sonrisa: 0.75, abierta: 0, ancho: 1.1 } }, 0.25],
      [T.p4c + 0.05, { giro: -0.2, ...aC(0.0, 0.0, 0.06), ...ASCO }, 0.05],
    ]);
    if (t < T.p4b) { PUERTAS[12].updateMatrixWorld(true); const k = sg(t, T.p4, T.abre + 0.05); manoA(nacho, p, PUERTAS[12].localToWorld(V3(LK.w - 0.06, -0.2, 0.08)), k * (1 - sg(t, T.abre + 0.25, T.abre + 0.5) * 0.6), "I"); }
    else { manoA(nacho, p, (t < T.p4c ? BAN_MANO : V3(0.28, 1.66, -0.52)).clone().add(V3(0, 0.02, 0)), 1, "D"); p.dedoD = 0.6; }
    p.t = t; bocaVoz(p, t, T.n6, ENV.n6, 0.55); return p;
  }
  if (t >= T.q2 && t < T.q3) {
    // Q2 · hundido en el sillón, el control en una mano y el celular en la otra; lee, se incorpora: "Dale. El martes."
    const y0 = YSOFA(nacho);
    const p = poseEn(t, [
      [0, { x: SOFA.x - 0.1, y: y0 - 0.03, z: SOFA.z + 0.14, giro: 0.12, sentado: 1, inclina: -0.3, ...aC(0.12, 0.4, 0.1), ...DORMIDO, ojos: { abiertos: 0.62, y: -0.3 }, manoI: [0.2, 0.2, 0.36], manoD: [-0.24, 0.12, 0.4], dedoI: 0, dedoD: 0 }],
      [T.noti + 0.4, { ...aC(0.2, 0.45, 0.06), ...DORMIDO, ojos: { abiertos: 0.75, y: -0.55 }, manoI: [0.13, 0.33, 0.36] }, 0.3],
      [T.q2b + 0.02, { y: y0, inclina: 0.08, giro: 0.05, ...aC(0.0, 0.3), ...CARA.esperanza, ojos: { abiertos: 1, y: -0.45 }, ...BRAZOS.celular }, 0.25],
      [T.n8 + CORTE.n8[0], { ...aC(0.02, 0.12), ...SONRIE }, 0.2],
    ]);
    p.t = t; bocaVoz(p, t, T.n5b, ENV.n5, 0.45); bocaVoz(p, t, T.n8, ENV.n8, 0.55);
    if (t < T.q2b) p.ojos.abiertos = Math.min(p.ojos.abiertos, 0.78);   // medio dormido, pero con los ojos a la vista
    return p;
  }
  const p = poseEn(t, [[0, { x: LEJOS.x + 1, z: LEJOS.z, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p;
}
// la banana negra en Q3l: de la mano de Nacho al tacho, en arco
const TACHO_P = V3(-0.5, 0, ZL + 0.42);
const Q3L_MANO = V3(0.08, 1.38, -0.62);
function poseNachoG(t, pa) {
  if (t >= T.q3 && t < T.q3l) {
    // Q3 · martes 19:00: de remera y con la mochila, acerca el celular al QR del mostrador
    const p = poseEn(t, [
      [0, { x: NQ.x, z: NQ.z, giro: 2.0, ...aC(0.15, 0.2), ...SONRIE, ojos: { abiertos: 1, y: -0.3, x: 0.2 }, ...BRAZOS.costado }],
      [T.bip + 0.2, { ...aC(0.1, 0.1), ...FELIZ }, 0.2],
    ]);
    QR.updateMatrixWorld(true); const q = QR.localToWorld(V3(0, 0.26, 0.2));
    manoA(nachoG, p, q.clone().lerp(V3(NQ.x + 0.2, 1.25, NQ.z), 1 - eo(sg(t, T.q3 + 0.05, T.bip - 0.05))), 1, "D");
    p.t = t; return p;
  }
  if (t >= T.q3l && t < T.q4) {
    // Q3l · el locker 12: la banana negra al tacho (con la derecha) y una amarilla al estante (con la izquierda)
    const p = poseEn(t, [
      [0, { x: N12.x, z: N12.z, giro: Math.PI + 0.9, ...aC(0.3, 0.05), ...ASCO, ...BRAZOS.costado }],
      [T.clonc, { ...aC(0.2, 0.12), ...SONRIE }, 0.25],
    ]);
    const kd = 1 - sg(t, T.tira + 0.12, T.tira + 0.4);
    manoA(nachoG, p, Q3L_MANO.clone().add(V3(-0.12 * sg(t, T.tira - 0.1, T.tira + 0.1), 0.03, 0)), kd, "D");
    manoA(nachoG, p, V3(L12.x + 0.02, 1.33, ZL + 0.04), sg(t, T.deja - 0.35, T.deja) * (1 - sg(t, T.deja + 0.15, T.deja + 0.4) * 0.5), "I");
    p.t = t; return p;
  }
  if (t >= T.q5 && t < T.c) {
    // Q5 · el mismo lugar del cuadro 0, ahora transpirado y con la toalla al hombro: pícaro
    const p = poseEn(t, [
      [0, { x: NA.x, z: NA.z, giro: -0.8, ...aC(-0.25, 0.02, -0.04), ...PICARO, ...BRAZOS.costado }],
      [T.n1b + LEN.n1 + 0.1, { ...aC(-0.32, 0.04), ...PICARO, boca: { sonrisa: 0.85, abierta: 0, ancho: 1.1 } }, 0.3],
      [T.q5n, { ...aC(-0.3, 0.0, 0.05), ...PICARO }, 0.2],
      [T.n9 + CORTE.n9[0], { ...aC(-0.3, -0.04, 0.08), ...FELIZ, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.1 } }, 0.2],
      [T.muerde, { ...aC(-0.15, 0.1, 0.0), ...SONRIE, boca: { sonrisa: 0.3, abierta: 0.75, ancho: 0.9 } }, 0.22],
      [T.muerde + 0.14, { ...aC(-0.15, 0.06), boca: { sonrisa: 0.5, abierta: 0, ancho: 1.0 }, ojos: { abiertos: 0.95, feliz: 0.45 } }, 0.1],
    ]);
    manoA(nachoG, p, V3(NA.x + 0.24, Y + 0.045, 0.52), 1, "I");
    const km = sg(t, T.muerde - 0.4, T.muerde - 0.05);
    if (km > 0) { nachoG.raiz.updateMatrixWorld(true); manoA(nachoG, p, nachoG.cabeza.localToWorld(V3(-0.02, -0.02, 0.5)), km, "D"); }
    p.t = t; bocaVoz(p, t, T.n1b, ENV.n1, 0.55); bocaVoz(p, t, T.n9, ENV.n9, 0.55); return p;
  }
  const p = poseEn(t, [[0, { x: LEJOS.x + 2, z: LEJOS.z, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p;
}
// los de relleno: Graciela cruza hacia la sala en P1 (Majo en Q5); en el montaje, de espaldas frente a los lockers vecinos
const mesDe = (t) => T.mes.filter((m) => t >= m).length - 1;
const EN_LOCKER = [{ majo: 11 }, { sole: 13 }, { graciela: 11 }, { sole: 11, majo: 13 }];
function poseRelleno(per, nombre, t, pa) {
  const p2 = t >= P2;
  if (pa === "P2") {
    const i = mesDe(t), n = EN_LOCKER[i][nombre];
    if (n) {
      const [, c] = lkDe(n), u = sg(t, T.mes[i], T.mes[i] + 0.5);
      const p = poseEn(t, [[0, { x: lkX(c) + 0.03, z: ZL + 0.5, giro: Math.PI, inclina: 0.06, ...aC(0, 0.15), ...BRAZOS.costado }]]);
      manoA(per, p, V3(lkX(c) + (nombre === "majo" ? 0.06 : -0.04), 1.16 + 0.08 * Math.sin(u * 3), ZL + 0.02), eo(sg(t, T.mes[i] + 0.05, T.mes[i] + 0.3)), "D");
      p.t = t; return p;
    }
  }
  const cruza = nombre === "graciela" && !p2 && t < T.p1m ? t + 0.55 : nombre === "majo" && p2 && t >= T.q5 && t < T.q5m ? t - T.q5 + 0.55 : -1;
  if (cruza >= 0) {
    const p = poseEn(t, [[0, { x: -1.7 + cruza * 1.45, z: -0.78, giro: Math.PI / 2, paso: 1, ...aC(0, 0), ...CARA.sonrisa, ...BRAZOS.costado }]]);
    p.t = t; return p;
  }
  const p = poseEn(t, [[0, { x: LEJOS.x + (nombre === "majo" ? 3 : nombre === "sole" ? 4 : 5), z: LEJOS.z, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p;
}

// =====================================================================================================
// RENDER
// =====================================================================================================
const _a = new THREE.Vector3(), _q = new THREE.Quaternion();
const enManoDe = (obj, per, lado, off = V3(0, 0, 0), rot = null) => { const m = manoMundo(per, lado, _a); obj.position.copy(m).add(off); if (rot) obj.rotation.set(...rot); };
// la banana con el cabito en un punto del mundo
const CABITO = V3(-Math.sin(0.625) * 0.16 - 0.02, (1 - Math.cos(0.625)) * 0.16 - 0.012, 0);
function ponerBanana(b, punto, s, rx, ry, rz) { b.rotation.set(rx, ry, rz); b.scale.setScalar(s); b.position.copy(punto).sub(_a.copy(CABITO).multiplyScalar(s).applyEuler(b.rotation)); }
const RECEP_BG = new THREE.Color(0x0b1220);
function luces(lugar) {
  scene.background = RECEP_BG;
  if (lugar === "living") { scene.environmentIntensity = 0.45; cielo.intensity = 1.75; relleno.intensity = 0.5; relleno.position.set(40.5, 2.6, 6); relleno.target.position.set(40, 1, 0); relleno.target.updateMatrixWorld(); ponerLuz(40, 0.2); return; }
  scene.environmentIntensity = 0.35; cielo.intensity = 1.55; relleno.intensity = 0.65;
  const atras = lugar === "atras";   // la cámara del lado de los lockers (Q1, Q3): el relleno viene de ahí
  relleno.position.set(0.5, 2.6, atras ? -6 : 7); relleno.target.position.set(0, 1, 0.3); relleno.target.updateMatrixWorld();
  ponerLuz(0, atras ? 0.8 : -0.3);
}
const LUGAR = { Q2: "living", Q2b: "living", Q2c: "living", Q1: "atras", Q3: "atras" };
const L12_PISO = LK.y0 + LK.h + 0.014;   // el piso del locker 12
function ponerObjetos(t, pa) {
  const p2 = t >= P2;
  // ---- las puertas de los lockers ----
  const i = pa === "P2" ? mesDe(t) : -1;
  for (const n of [11, 13]) { const ab = i >= 0 && Object.values(EN_LOCKER[i]).includes(n); abrirPuerta(n, ab ? eo(sg(t, T.mes[i] + 0.02, T.mes[i] + 0.24)) : 0); }
  abrirPuerta(7, 0); abrirPuerta(17, 0);
  const abre12 = !p2 ? (t >= T.p4 ? eio(sg(t, T.abre + 0.1, T.abre + 0.52)) : 0) : (t >= T.q3l && t < T.q4) || t >= T.c ? 1 : 0;
  PUERTAS[12].rotation.y = -2.62 * abre12;
  PUERTAS[12].userData.candado.visible = abre12 < 0.02;
  // ---- adentro del 12: la mochila y la toalla hecha un bollo (parte 1); en Q3l solo la toalla; en el cierre, vacío ----
  MOCHILA12.visible = !p2; MOCHILA12.position.set(L12.x, L12_PISO + 0.19, ZL - 0.25); MOCHILA12.rotation.set(0, Math.PI, 0);
  BOLLO.visible = !p2 || (t >= T.q3l && t < T.q4);
  const yB = p2 ? L12_PISO + 0.05 : L12_PISO + 0.4; BOLLO.position.set(L12.x, yB, ZL - 0.22);
  // ---- la banana negra ----
  const enLocker = V3(L12.x - 0.11, yB + 0.075, ZL - 0.15);
  BAN_N.visible = !p2 || (t >= T.q3l && t < T.clonc + 0.03);
  if (!p2) {
    if (t < T.p4b) ponerBanana(BAN_N, enLocker, 1.35, -1.2, 0.25, 0.0);
    else { const m = manoMundo(nacho, "D", new THREE.Vector3()); ponerBanana(BAN_N, m.add(V3(0, -0.035, 0.02)), t < T.p4c ? 1.7 : 1.5, 0, 0.5, -Math.PI / 2 + 0.12 + Math.sin(t * 5) * 0.05); }
  } else if (BAN_N.visible) {
    const m = manoMundo(nachoG, "D", new THREE.Vector3()).add(V3(0, -0.035, 0.02));
    const u = sg(t, T.tira + 0.08, T.clonc);
    if (u <= 0) ponerBanana(BAN_N, m, 1.5, 0, 0.5, -Math.PI / 2 + 0.12);
    else { const a = Q3L_MANO.clone().add(V3(-0.12, 0, 0)), b = TACHO_P.clone().add(V3(0, 0.36, 0)); const q = a.lerp(b, u); q.y += Math.sin(u * Math.PI) * 0.32; ponerBanana(BAN_N, q, 1.5, u * 2.2, 0.5, -Math.PI / 2 + u * 3.4); }
  }
  // ---- la banana amarilla: en la mano izquierda de Nacho, y al estante del 12 (Q3l) ----
  BAN_A.visible = p2 && t >= T.q3l && t < T.q4;
  if (BAN_A.visible) {
    const fin = V3(L12.x - 0.11, yB + 0.075, ZL - 0.15);
    const u = eio(sg(t, T.deja - 0.3, T.deja));
    const ini = manoMundo(nachoG, "I", new THREE.Vector3()).add(V3(0.02, 0.02, 0.04));
    if (u >= 1) ponerBanana(BAN_A, fin, 1.45, -1.2, 0.25, 0.0); else ponerBanana(BAN_A, ini, 1.45, lerp(0, -1.2, u), lerp(0.5, 0.25, u), lerp(-Math.PI / 2, 0, u));
  }
  // ---- la banana pelada del final (Q5): de la mochila a la boca ----
  BAN_P.visible = p2 && t >= T.muerde - 0.42 && t < T.c;
  if (BAN_P.visible) { const m = manoMundo(nachoG, "D", new THREE.Vector3()); ponerBanana(BAN_P, m.add(V3(0, -0.03, 0.03)), 1.45, 0, nachoG.raiz.rotation.y + 0.4, Math.PI / 2 - 0.25); }
  // ---- la planilla, la birome y la botella ----
  TABLA.visible = !p2; TABLA.position.set(PL.x, Y, PL.z); TABLA.rotation.set(0, Math.PI, 0);
  dibujarPlanilla(!p2 && t >= T.pp ? escribe(t) : 0);
  BIROME.visible = !p2;
  if (!p2 && t >= T.pp && t < T.p4c) { const q = puntaBirome(t); BIROME.position.copy(q); BIROME.rotation.set(-0.55, 0, 0.35); }
  else { BIROME.position.set(PL.x - 0.2, Y + 0.008, PL.z + 0.02); BIROME.rotation.set(Math.PI / 2, 0, 0.3); }
  const conBotella = (!p2 && t < T.pp) || (p2 && t >= T.q5 && t < T.c);
  BOTELLA.visible = !p2 || conBotella;
  if (conBotella) { enManoDe(BOTELLA, mauro, "D", V3(0, -0.13, 0.02)); BOTELLA.rotation.set(0, 0, 0); } else { BOTELLA.position.set(MA.x - 0.42, Y, 0.62); BOTELLA.rotation.set(0, 0, 0); }
  // ---- el mostrador: la tablet, el QR, el mate y el termo ----
  TABLET.position.set(0.02, Y, 0.74); TABLET.rotation.y = 0; ponerTablet3D(t);
  QR.position.set(0.93, Y, 0.6); QR.rotation.y = Math.PI + 0.5;
  TERMO.position.set(-1.45, Y, 0.78);
  const mateMano = p2 && t < T.q2;
  if (mateMano) { enManoDe(MATE, mauro, "I", V3(0, -0.07, 0.0)); MATE.rotation.set(0, 1.2, 0); } else { MATE.position.set(-1.27, Y, 0.72); MATE.rotation.set(0, 0.6, 0); }
  // ---- los celulares ----
  CEL_M.visible = p2 && t < T.q2;
  if (CEL_M.visible) { const q = celMauro(t), k = sg(t, T.vibra + 0.3, T.vibra + 0.55), v = t >= T.vibra && t < T.vibra + 0.5 ? Math.sin((t - T.vibra) * 90) * 0.035 : 0; CEL_M.position.copy(q); CEL_M.rotation.set(lerp(-Math.PI / 2, -0.9, k), Math.PI, v, "YXZ"); }
  CEL_N.visible = p2 && ((t >= T.q2 && t < T.q3) || (t >= T.q3 && t < T.q3l));
  if (CEL_N.visible) {
    if (t < T.q3) {
      if (t < T.q2b) { enManoDe(CEL_N, nacho, "I", V3(0, 0.06, 0.02)); CEL_N.rotation.set(-0.5, 0.15, 0.1); }
      else { const a = manoMundo(nacho, "I", new THREE.Vector3()), b = manoMundo(nacho, "D", new THREE.Vector3()); CEL_N.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(0, 0.08, 0.05)); CEL_N.rotation.set(-0.5, 0.05, 0); }
    } else { enManoDe(CEL_N, nachoG, "D", V3(0, 0.03, 0)); QR.updateMatrixWorld(true); CEL_N.rotation.set(-0.2, QR.rotation.y + Math.PI, 0, "YXZ"); }
  }
  CONTROL.visible = p2 && t >= T.q2 && t < T.q3;
  if (CONTROL.visible) { enManoDe(CONTROL, nacho, "D", V3(0, 0.0, 0.05)); CONTROL.rotation.set(0.2, 0.3, 0); }
  TACHO.position.copy(TACHO_P);
  ponerReloj(...(p2 ? (t < T.q2 ? [11, 20] : t < T.q4 ? [19, 0] : t < T.c ? [18, 50] : [18, 52]) : [18, 50]));
  // ---- el vestuario de Nacho de gimnasio ----
  MOCH_G.visible = p2 && t < T.c && !(t >= T.q3l && t < T.q4); TOALLA_N.visible = p2 && t >= T.q5; for (const s of SUDOR) s.visible = p2 && t >= T.q5;
  // ---- el celular de la cuota (P2, desde abril) ----
  CUOTA.g.visible = false;
  if (pa === "P2" && i >= 1 && !LIMPIO) { CUOTA.g.visible = true; const kk = halfK(), s = 0.85 + 0.15 * bk(sg(t, T.mes[i], T.mes[i] + 0.2)); CUOTA.g.position.set(0, (960 - 1510) * kk * (1 - s), -1); CUOTA.g.scale.setScalar(kk * PXK * s); CUOTA.g.rotation.z = 0.035; }
}

function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const p2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lugar = LUGAR[pa] ?? "recepcion";
  luces(lugar);
  // ---- cámara ----
  if (pl[2]) ponerCam(catmull(pl[2], t), t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (VER === "portada") ponerCam([0.0, 1.9, 2.75, 0.0, 1.12, 0.0, 48], t);   // el fondo de la portada: los dos arriba, el 12 con candado entre ambos
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  nacho.raiz.visible = !p2 || (t >= T.q2 && t < T.q3);
  nachoG.raiz.visible = p2 && ((t >= T.q3 && t < T.q4) || (t >= T.q5 && t < T.c));
  mauro.raiz.visible = !(pa === "P2" || pa === "P4a" || pa === "P4b" || lugar === "living" || pa === "Q3" || pa === "Q3l");
  mauro.cabeza.visible = pa !== "PP";
  { const ps = poseMauro(t, pa); mauro.poner(ps); }
  if (nacho.raiz.visible) nacho.poner(poseNacho(t, pa));
  if (nachoG.raiz.visible) nachoG.poner(poseNachoG(t, pa));
  for (const [per, nombre] of [[graciela, "graciela"], [majo, "majo"], [sole, "sole"]]) per.poner(poseRelleno(per, nombre, t, pa));
  ponerObjetos(t, pa);
  // ---- insertos ----
  dibujarInterfaz(t, pa);
  for (const k in INS) INS[k].g.visible = k === pa;
  if (INS[pa]) {
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t); camera.updateMatrixWorld(true);
    const k = sg(t, pl[1], pl[1] + 1.4), kk = halfK();
    INS[pa].g.position.set(0, 0, -1); INS[pa].g.scale.setScalar(kk * PXK * lerp(1.0, 1.035, eo(k)));
  }
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);

  // ---- tarjetas ----
  for (const k in GL) GL[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const boca = (per) => bocaPx(per);
    // globo por etapas: "a", "b"… hasta cada CORTE, después la entera (crece sin achicarse)
    const etapas = (k, ti, cx, cy, obj, orden = 1) => {
      if (t < ti - 0.04) return; const cs = CORTE[k] || []; let i = 0; while (i < cs.length && t >= ti + cs[i]) i++;
      const g = GL[i === cs.length ? k : k + "ab"[i]], t0 = i === 0 ? ti - 0.04 : ti + cs[i - 1];
      ponerGlobo(g, cx, cy, i === 0 ? ent(t0) : 0.94 + 0.06 * bk(sg(t, t0, t0 + 0.18)), obj, orden);
    };
    const nac = p2 && pa !== "Q2" && pa !== "Q2b" ? nachoG : nacho;
    if (pa === "P1" || pa === "Q5") etapas("n1", pa === "P1" ? T.n1 : T.n1b, 700, 540, boca(nac), 1);
    if (pa === "P1m" || pa === "Q5m") etapas("m2", pa === "P1m" ? T.m2 : T.m2b, 540, 400, boca(mauro), 1);
    if (pa === "P1n") etapas("n3", T.n3, 720, 400, boca(nacho), 1);
    if (pa === "Q5n") etapas("n9", T.n9, 720, 400, boca(nachoG), 1);
    if (pa === "P2" && t >= T.rot3) { ponerGlobo(GL.rot3, 540, 330, ent(T.rot3), null, 1); const [cx2, cy2] = objPx(PUERTAS[12], V3(LK.w - 0.07, -0.2, 0.03)); ponerGuia(GUIAS[0], 540, 400, cx2, cy2 - 40, eo(sg(t, T.rot3, T.rot3 + 0.22))); }
    if (pa === "P3") etapas("m4", T.m4, 540, 400, boca(mauro), 1);
    if (pa === "P3n") etapas("n5", T.n5, 540, 400, boca(nacho), 1);
    if (pa === "PP") { if (t >= T.rotB) ponerGlobo(GL.rotB, 540, 330, ent(T.rotB), null, 1); if (t >= T.rotA) ponerGlobo(GL.rotA, 540, 1660, ent(T.rotA), null, 1); }
    if (pa === "P4b") etapas("n6", T.n6, 540, 1560, boca(nacho), 1);
    if (pa === "Q1c") { if (t >= T.rotQ1 && t < T.rotQ1b) ponerGlobo(GL.rotQ1, 540, 1800, ent(T.rotQ1), null, 1); if (t >= T.rotQ1b) ponerGlobo(GL.rotQ1b, 540, 1800, ent(T.rotQ1b), null, 1); }
    if (pa === "Q2") { if (t >= T.noti) ponerGlobo(GL.noti, 540, 400, ent(T.noti), null, 1); etapas("n5", T.n5b, 560, 1560, boca(nacho), 2); }
    if (pa === "Q2b") etapas("n8", T.n8, 540, 420, boca(nacho), 1);
    if (pa === "Q3c" && t >= T.rotQ3) ponerGlobo(GL.rotQ3, 540, 1800, ent(T.rotQ3), null, 1);
    if (pa === "Q4" && t >= T.rotQ4) ponerGlobo(GL.rotQ4, 540, 1810, ent(T.rotQ4), null, 1);
  }
  renderer.render(scene, camera);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, mauro: bocaPx(mauro).map(Math.round), nacho: bocaPx(t >= P2 && nachoG.raiz.visible ? nachoG : nacho).map(Math.round) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
