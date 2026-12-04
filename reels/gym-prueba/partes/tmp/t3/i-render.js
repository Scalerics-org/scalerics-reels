
// =====================================================================================================
// LUGARES Y PLANOS (px, py, pz, mx, my, mz, fov[, arriba = +z]) · k: 0 → 1 a lo largo del plano
// =====================================================================================================
const L2 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const MB = { x: -1.08, z: 1.3 };                       // Mauro detrás de su mostrador (P1, P2, C2)
const FA = { x: -1.12, z: -0.02 };                     // Flor del lado de los socios (P2)
const PU = { mx: XC + 0.24, gx: XC - 0.3, z: 0.42 };   // Mauro y Graciela en la vereda, frente a su puerta (P4, Q5)
const FV = { x: XC - 0.7, z: ZV + 0.62 };              // Flor junto a la vidriera, adentro de lo de Vera (P4, Q5)
const VM = { x: XC + 1.72, z: VERA_MOS.z + 0.52 };     // Vera detrás de su mostrador (Q1, Q3)
const FM = { x: XC + 1.08, z: VERA_MOS.z - 0.62 };     // Flor frente al mostrador de Vera (Q1)
const VC = { x: XC + 0.25, z: ZV + 3.4 };              // Vera a cámara (C)
const VQ5 = { x: XC + 0.12, z: ZV + 1.02 };            // Vera pasa por la clase (Q5)
const FO = { x: 40.05, z: -0.72 };                     // Flor en su silla (Q2)
const LEJOS = { x: 14, z: 30 };
const ALU = [{ x: XC - 2.1, z: ZV + 1.5, g: 0.5 }, { x: XC - 1.35, z: ZV + 2.6, g: 0.2 }, { x: XC + 0.55, z: ZV + 2.3, g: -0.4 }];
const CP1 = (k) => L2([-0.9, 1.52, -1.0, -1.08, 1.34, 1.3, 46], [-0.92, 1.5, -0.82, -1.08, 1.34, 1.3, 44], eio(k));
const CP1b = (k) => L2([-0.86, 1.5, -0.62, -1.08, 1.36, 1.3, 44], [-0.88, 1.5, -0.55, -1.08, 1.36, 1.3, 43], k);
const CP2 = (k) => L2([0.55, 1.5, 0.62, -1.12, 1.12, 0.64, 50], [0.5, 1.48, 0.62, -1.12, 1.12, 0.64, 49], k);
const PZ_AUR = () => plaPunto(560, PL_Y0 - 2, 0);      // el punto de la aureola sobre la hoja
const CP3 = (k) => { const c = PLA_MOS; return [c.x, Y + 0.74 - 0.02 * k, c.z + 0.186 - 0.01 * k, c.x, Y, c.z + 0.186 - 0.01 * k, 40, 1]; };
const CP4 = (k) => { const u = eio(k); return L2([XC + 0.0, 1.95, -1.05, XC - 0.68, 1.55, ZV + 0.6, 40], [XC - 0.05, 1.8, -0.2, FV.x, 1.6, FV.z, 15], u); };
const CP4b = (k) => L2([XC - 0.02, 1.55, 2.55, XC - 0.02, 1.42, 0.4, 40], [XC - 0.02, 1.55, 2.4, XC - 0.02, 1.42, 0.4, 39], k);
const CP4c = (k) => L2([FV.x + 0.1, 1.52, ZV - 1.35, FV.x + 0.02, 1.45, FV.z, 34], [FV.x + 0.1, 1.52, ZV - 1.2, FV.x + 0.02, 1.47, FV.z, 32], k);
const CQ1 = (k) => L2([XC - 0.15, 1.55, VERA_MOS.z - 2.4, XC + 1.35, 1.25, VERA_MOS.z, 44], [XC - 0.1, 1.55, VERA_MOS.z - 2.25, XC + 1.35, 1.25, VERA_MOS.z, 43], k);
const CQ3v = (k) => L2([XC + 1.25, 1.62, VERA_MOS.z - 1.55, VM.x, 1.42, VM.z, 42], [XC + 1.27, 1.62, VERA_MOS.z - 1.42, VM.x, 1.42, VM.z, 41], k);
const CQ5 = (k) => L2([XC + 0.35, 1.58, ZV + 3.3, XC - 0.25, 1.22, 0.0, 44], [XC + 0.33, 1.58, ZV + 3.15, XC - 0.25, 1.22, 0.0, 43], k);
const CQ5m = (k) => L2([XC + 0.05, 1.6, 2.1, PU.mx - 0.1, 1.5, PU.z, 38], [XC + 0.05, 1.6, 2.0, PU.mx - 0.1, 1.5, PU.z, 37], k);
const CC = (k) => L2([VC.x + 0.05, 1.55, VC.z - 2.1, VC.x, 1.38, VC.z, 42], [VC.x + 0.05, 1.55, VC.z - 1.95, VC.x, 1.38, VC.z, 41], k);
const CC2 = (k) => L2([-0.95, 1.55, -0.55, -1.08, 1.36, 1.3, 42], [-0.95, 1.55, -0.45, -1.08, 1.36, 1.3, 41], k);
// la pantalla partida: cámara A (arriba) y B (abajo), cada una con su aspecto
const SPL = {
  Q2: { A: (k) => L2([-0.75, 1.45, -0.75, -1.1, 0.92, 0.7, 48], [-0.78, 1.43, -0.68, -1.1, 0.92, 0.7, 47], k), B: (k) => L2([40.05, 1.32, 1.5, 40.02, 1.05, -0.6, 40], [40.05, 1.3, 1.38, 40.02, 1.05, -0.6, 39], k), lugA: "recepcion", lugB: "oficina" },
  Q4: { A: (k) => { const c = PLA_MOS; return [c.x, Y + 0.3 - 0.015 * k, c.z - 0.06, c.x, Y, c.z - 0.06, 40, 1]; }, B: null, lugA: "recepcion", lugB: null },
};
const CQ2f = (k) => L2([40.05, 1.3, 1.38, 40.02, 1.1, -0.6, 39], [40.05, 1.3, 1.25, 40.02, 1.12, -0.6, 38], k);
const PLANOS = [];
function armarPlanos() {
  const P = (n, a, b, f) => PLANOS.push([n, a, f ? [[a, ...f(0)], [b, ...f(1)]] : null]);
  P("P1", 0, T.p1i, CP1); PLANOS.push(["P1i", T.p1i, "din"]); P("P1b", T.p1b, T.p2, CP1b);
  P("P2", T.p2, T.p2i, CP2); PLANOS.push(["P2i", T.p2i, "din"]);
  P("P3", T.p3, T.p4, CP3);
  P("P4", T.p4, T.p4b, CP4); P("P4b", T.p4b, T.p4c, CP4b); P("P4c", T.p4c, P1, CP4c);
  P("Q1", P2, T.q1i, CQ1); PLANOS.push(["Q1i", T.q1i, null]);
  PLANOS.push(["Q2", T.q2, "split"]); P("Q2f", T.q2f, T.q2c, CQ2f); PLANOS.push(["Q2c", T.q2c, null]);
  PLANOS.push(["Q3", T.q3, null]); P("Q3v", T.q3v, T.q4, CQ3v);
  PLANOS.push(["Q4", T.q4, "split"]);
  P("Q5", T.q5, T.q5m, CQ5); P("Q5m", T.q5m, T.c, CQ5m);
  P("C", T.c, T.c2, CC); P("C2", T.c2, DUR, CC2);
}
armarPlanos();
const LUGAR = { P1: "recepcion", P1i: "recepcion", P1b: "recepcion", P2: "recepcion", P2i: "recepcion", P3: "recepcion", P4: "calle", P4b: "calle", P4c: "calle", Q1: "vera", Q2f: "oficina", Q3v: "vera", Q5: "vera", Q5m: "calle", C: "vera", C2: "recepcion" };

// =====================================================================================================
// POSES
// =====================================================================================================
const SONRIE = { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.25 } };
const RISA = { ...CARA.feliz, ojos: { abiertos: 0.95, tension: 0, feliz: 0.3 }, cejas: { alto: 0.75, ang: 0.3, asim: 0.4 }, boca: { sonrisa: 0.9, abierta: 0.12, ancho: 1.15 } };
const ENTRECIERRA = { ...CARA.neutra, ojos: { abiertos: 0.62, tension: 0.4, feliz: 0 }, cejas: { alto: -0.2, ang: -0.2, asim: 0.6 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.85 } };
const CURIOSO = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0, feliz: 0 }, cejas: { alto: 0.75, ang: 0.35, asim: 0.3 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.8 } };
const RESIG = { ...CARA.neutra, ojos: { abiertos: 0.72, tension: 0.3, feliz: 0 }, cejas: { alto: 0.3, ang: 0.6, asim: 0 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.9 } };
const FELIZ = { ...CARA.feliz, ojos: { abiertos: 1, tension: 0, feliz: 0.28 }, boca: { sonrisa: 1, abierta: 0.12, ancho: 1.15 } };
const AMABLE = { ...CARA.sonrisa, ojos: { abiertos: 0.98, feliz: 0.28 }, cejas: { alto: 0.4, ang: 0.2, asim: 0 }, boca: { sonrisa: 0.65, abierta: 0, ancho: 1.05 } };
const VERG = { ...CARA.neutra, ojos: { abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.5, ang: 0.55, asim: 0 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 0.9 } };
const HERIDO = { ...CARA.neutra, ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.8, ang: 0.6, asim: 0.2 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.85 } };   // orgullo herido de mentira
const SECA = { ...CARA.neutra, ojos: { abiertos: 0.8, feliz: 0.05 }, cejas: { alto: 0.15, ang: 0.0, asim: 0.5 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.9 } };
const COSTADO_D = BRAZOS.costado.manoD, COSTADO_I = BRAZOS.costado.manoI;
const cabezaA = (per, p, local) => { per.poner(p); per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(local.clone()); };
const lejos = (n = 0) => ({ x: LEJOS.x + n * 1.5, z: LEJOS.z, giro: 0, ...BRAZOS.costado });
// ---- Mauro ----
function poseMauro(t, pa) {
  if (t < T.p2) {
    // P1: la planilla en la mano izquierda (a la altura del pecho, de frente a cámara), el celular en la oreja derecha
    const p = poseEn(t, [
      [0, { x: MB.x, z: MB.z, giro: Math.PI, ...aC(0.12, 0.22, 0.05), ...ENTRECIERRA, manoI: [0.16, 0.36, 0.34], manoD: COSTADO_D, codoI: [0.7, -0.8, -0.2], dedoI: 0.6, dedoD: 0.6 }],
      [T.g2 + 0.25, { ...aC(-0.12, 0.05, -0.04), ...CARA.sorpresa, boca: { sonrisa: 0, abierta: 0.25, ancho: 0.8 } }, 0.2],
      [T.m3, { ...aC(0.08, 0.3, 0.06), ...VERG }, 0.18],
      [T.cuelga + 0.3, { ...aC(0.12, 0.35, 0.0), ...RESIG }, 0.3],
    ]);
    const oreja = cabezaA(mauro, p, V3(-0.3, 0.16, 0.04));
    const aleja = eio(sg(t, T.m3 - 0.35, T.m3)) * 0.13;   // aleja el celular de la oreja ("¿y esto?")
    const baja = eio(sg(t, T.cuelga + 0.05, T.cuelga + 0.45));
    manoA(mauro, p, oreja.add(V3(-aleja, -0.02, -aleja * 0.6)), 1 - baja, "D");
    p.t = t; bocaVoz(p, t, T.m1, ENV.m1, 0.55); bocaVoz(p, t, T.m3, ENV.m3, 0.6); return p;
  }
  if (t < T.p3) {
    // P2: el flashback, sonriente; le da la botella por encima del mostrador
    const p = poseEn(t, [
      [0, { x: MB.x, z: MB.z, giro: Math.PI, ...aC(0, 0.12), ...SONRIE, ...BRAZOS.costado, dedoD: 0.5 }],
      [T.da + 0.3, { ...aC(0, 0.05), ...RISA }, 0.3],
    ]);
    const ofrece = eio(sg(t, T.p2, T.p2 + 0.35)) * (1 - eio(sg(t, T.da + 0.25, T.da + 0.6)));
    manoA(mauro, p, V3(MB.x + 0.05, Y + 0.32, 0.78), ofrece, "D");
    p.t = t; return p;
  }
  if (t >= P2 && t < T.q5) { const p = poseEn(t, [[0, lejos(0)]]); p.t = t; return p; }
  if (t < P1 || (t >= T.q5 && t < T.c)) {
    // P4 / Q5: en la vereda, de cara a lo de Vera. P4b: la mano al pecho ("la clase se la di YO"); Q5: saluda a medias
    const q5 = t >= T.q5;
    const p = poseEn(t, [
      [0, { x: PU.mx, z: PU.z, giro: 0.08, ...aC(-0.05, 0.02), ...CURIOSO, ...BRAZOS.costado }],
      ...(q5 ? [
        [T.saluda + 0.35, { ...aC(-0.06, 0.06, 0.04), ...RESIG }, 0.3],
      ] : [
        [T.m5 + 0.4, { ...aC(-0.12, -0.02, 0.05), ...ENTRECIERRA }, 0.3],
        [T.g6 + 0.6, { giro: -0.2, ...aC(-0.38, 0.0, 0.04), ...CARA.sorpresa, boca: { sonrisa: -0.1, abierta: 0.1, ancho: 0.8 } }, 0.3],
        [T.m7 + 0.1, { giro: -0.3, ...aC(-0.3, -0.04, -0.04), ...HERIDO, manoD: [-0.06, 0.42, 0.3], codoD: [-0.8, -0.6, 0.1], dedoD: 0 }, 0.25],
        [T.g8 + 0.25, { giro: -0.15, ...aC(-0.42, 0.18, 0.08), ...RESIG, manoD: COSTADO_D }, 0.35],
      ]),
    ]);
    if (q5) { const s = sg(t, T.saluda + 0.25, T.saluda + 0.45) * (1 - sg(t, T.saluda + 1.0, T.saluda + 1.25)); if (s > 0) { p.manoD = [lerp(COSTADO_D[0], -0.34, s), lerp(COSTADO_D[1], 0.42 + Math.sin(t * 9) * 0.03, s), lerp(COSTADO_D[2], 0.18, s)]; p.codoD = [-1, -0.5, 0]; } }
    p.t = t; bocaVoz(p, t, T.m5, ENV.m5, 0.55); bocaVoz(p, t, T.m7, ENV.m7, 0.6); return p;
  }
  if (t >= T.c2) {
    // C2: detrás de su mostrador, el celular en las dos manos, escribe "PRUEBA": "Prueba."
    const p = poseEn(t, [[0, { x: MB.x, z: MB.z, giro: Math.PI, ...aC(0, 0.42), ...SECA, ...BRAZOS.celular, dedoI: 0.4, dedoD: 0.4 }], [T.m15 + 0.2, { ...aC(0.05, 0.12), ...AMABLE }, 0.3]]);
    p.ojos.y = -0.5; p.t = t; bocaVoz(p, t, T.m15, ENV.m15, 0.6); return p;
  }
  const p = poseEn(t, [[0, lejos(0)]]); p.t = t; return p;
}
// ---- Graciela (solo en la vereda: P4 y Q5) ----
function poseGraciela(t, pa) {
  if ((t >= T.p4 && t < P1) || (t >= T.q5 && t < T.c)) {
    const p = poseEn(t, [
      [0, { x: PU.gx, z: PU.z + 0.05, giro: -0.06, ...aC(0.05, 0.02), ...SONRIE, ...BRAZOS.costado }],
      [T.g6 + 0.2, { ...aC(0.12, 0.0, -0.04), ...AMABLE }, 0.3],
      [T.g8 - 0.1, { ...aC(0.0, 0.0, 0.0), ...SECA }, 0.25],
    ]);
    p.t = t; bocaVoz(p, t, T.g6, ENV.g6, 0.55); bocaVoz(p, t, T.g8, ENV.g8, 0.55); return p;
  }
  const p = poseEn(t, [[0, lejos(1)]]); p.t = t; return p;
}
// ---- Flor (de gimnasio: P2, P4, Q1, Q5) ----
const enBoca = (per, p) => cabezaA(per, p, V3(0.0, 0.17, 0.32));
function poseFlor(t, pa) {
  if (t >= T.p2 && t < T.p3) {
    // P2: firma con la birome del piolín (mano derecha); levanta la vista, recibe la botella (izquierda): "¡Me mató!"
    const p = poseEn(t, [
      [0, { x: FA.x, z: FA.z, giro: 0, inclina: 0.16, ...aC(0, 0.55), ...CARA.concentrada, ...BRAZOS.apoyado, dedoD: 0.7, respira: 1.6 }],
      [T.da - 0.05, { inclina: 0.05, ...aC(0.05, 0.05, 0.05), ...RISA }, 0.25],
      [T.f4 + CORTE.f4[0] + 0.1, { ...aC(-0.05, 0.0, -0.06), ...FELIZ }, 0.2],
    ]);
    const escr = 1 - eio(sg(t, T.da - 0.25, T.da));
    if (escr > 0) manoA(flor, p, plaPunto(250 + Math.sin(t * 22) * 30, PL_Y0 + 4, 0).add(V3(0.02, 0.09, -0.04)), escr, "D");
    const toma = eio(sg(t, T.da + 0.05, T.da + 0.3));
    manoA(flor, p, V3(FA.x + 0.12, Y + 0.32 - 0.12 * eio(sg(t, T.da + 0.4, T.da + 0.8)), 0.12), toma, "I");
    p.t = t; bocaVoz(p, t, T.f4, ENV.f4, 0.6); return p;
  }
  if ((t >= T.p4 && t < P1) || (t >= T.q5 && t < T.c)) {
    // P4 / Q5: junto a la vidriera, de 3/4, la botella en la izquierda. P4c: toma. Q5: "Me la regaló el de enfrente." y
    // levanta la botella hacia la calle
    const q5 = t >= T.q5;
    const p = poseEn(t, [
      [0, { x: FV.x, z: FV.z, giro: q5 ? -2.55 : -2.35, ...aC(0.0, 0.05), ...SONRIE, ...BRAZOS.costado, manoI: [0.26, 0.3, 0.22], codoI: [0.8, -0.7, -0.1], dedoI: 0.4, respira: 1.3 }],
      ...(q5 ? [[T.v12 + 0.3, { giro: -2.1, ...aC(0.45, 0.0, 0.05), ...SONRIE }, 0.3], [T.f13, { ...aC(0.5, -0.02, -0.04), ...FELIZ }, 0.2], [T.saluda + 0.2, { giro: -2.7, ...aC(-0.1, -0.08), ...RISA }, 0.3]] : []),
    ]);
    if (!q5) { const tk = eio(sg(t, T.toma - 0.05, T.toma + 0.25)) * (1 - eio(sg(t, T.toma + 0.75, T.toma + 0.95))); if (tk > 0) { manoA(flor, p, cabezaA(flor, p, V3(0.1, 0.02, 0.36)), tk, "I"); p.cabeza.asiente = lerp(p.cabeza.asiente, -0.22, tk); } }
    else { const lv = eio(sg(t, T.saluda + 0.1, T.saluda + 0.4)); if (lv > 0) { p.manoI = [lerp(p.manoI[0], 0.34, lv), lerp(p.manoI[1], 0.72, lv), lerp(p.manoI[2], 0.2, lv)]; p.codoI = [1, -0.4, 0]; } }
    p.t = t; bocaVoz(p, t, T.f13, ENV.f13, 0.6); return p;
  }
  if (t >= P2 && t < T.q2) {
    // Q1: frente al mostrador de Vera, transpirada y feliz, la botella en la izquierda: "¡Me mató! Me encantó."
    const p = poseEn(t, [[0, { x: FM.x, z: FM.z, giro: 0.35, ...aC(-0.45, 0.02), ...RISA, ...BRAZOS.costado, manoI: [0.24, 0.28, 0.2], codoI: [0.8, -0.7, -0.1], dedoI: 0.4, respira: 1.6 }], [T.f4b + CORTE.f4[0] + 0.1, { ...aC(-0.4, 0.0, -0.05), ...FELIZ }, 0.2]]);
    p.t = t; bocaVoz(p, t, T.f4b, ENV.f4, 0.6); return p;
  }
  const p = poseEn(t, [[0, lejos(2)]]); p.t = t; return p;
}
// ---- Flor en la oficina (Q2): sentada; vibra el celular sobre el escritorio, lo levanta y lee ----
function poseFlorO(t, pa) {
  if (t >= T.q2 && t < T.q2c) {
    const p = poseEn(t, [
      [0, { x: FO.x, z: FO.z, y: 0.48 - florO.CADERA * (florO.cfg.alto ?? 1), giro: 0, sentado: 1, ...aC(0.25, 0.25), ...CARA.concentrada, ...BRAZOS.apoyado }],
      [T.vibra + 0.35, { ...aC(-0.05, 0.35), ...CURIOSO }, 0.25],
      [T.f10 - 0.05, { ...aC(0.0, 0.25, 0.04), ...CARA.sorpresa, boca: { sonrisa: 0.3, abierta: 0.1, ancho: 0.9 } }, 0.2],
      [T.f10 + CORTE.f10[0], { ...aC(0.0, 0.18, -0.05), ...FELIZ }, 0.25],
    ]);
    const lev = eio(sg(t, T.vibra + 0.35, T.vibra + 0.7));
    manoA(florO, p, celFlor(t).add(V3(0.0, -0.06, 0.03)), lev, "D");
    p.t = t; bocaVoz(p, t, T.f10, ENV.f10, 0.6); return p;
  }
  const p = poseEn(t, [[0, lejos(3)]]); p.t = t; return p;
}
const CELF0 = V3(40.25, ESC_Y + 0.012, 0.02);
const celFlor = (t) => { const k = eio(sg(t, T.vibra + 0.45, T.vibra + 0.75)); return CELF0.clone().lerp(V3(40.12, 1.08, -0.12), k); };
// ---- Vera ----
function poseVera(t, pa) {
  if (t >= T.p4 && t < P1) {
    // P4: dando la clase al fondo, de frente a los alumnos
    const p = poseEn(t, [[0, { x: XC - 1.2, z: ZV + 3.0, giro: Math.PI - 0.3, ...aC(0, 0), ...SONRIE, ...BRAZOS.jarras }]]); p.t = t; return p;
  }
  if (t >= P2 && t < T.q2) {
    // Q1: detrás del mostrador, tipea en la tablet
    const p = poseEn(t, [[0, { x: VM.x, z: VM.z, giro: Math.PI + 0.25, inclina: 0.06, ...aC(0.25, 0.35), ...AMABLE, ...BRAZOS.apoyado }], [T.f4b + 0.6, { ...aC(0.45, 0.05), ...RISA }, 0.3]]);
    const tip = Math.sin(t * 24) * 0.012;
    manoA(vera, p, V3(TABLET.position.x - 0.06, Y_TAB + 0.12 + tip, TABLET.position.z + 0.04), 1, "D"); manoA(vera, p, V3(TABLET.position.x + 0.08, Y_TAB + 0.1 - tip, TABLET.position.z + 0.04), 1, "I");
    p.t = t; return p;
  }
  if (t >= T.q3 && t < T.q4) {
    // Q3v: el celular en la oreja (derecha), el café en el mostrador
    const p = poseEn(t, [[0, { x: VM.x, z: VM.z, giro: Math.PI - 0.12, ...aC(-0.1, 0.05, -0.06), ...AMABLE, ...BRAZOS.costado }], [T.pilar + 0.1, { ...aC(-0.1, 0.0, 0.05), ...FELIZ }, 0.25]]);
    manoA(vera, p, cabezaA(vera, p, V3(-0.29, 0.15, 0.05)), 1, "D"); manoA(vera, p, V3(VM.x + 0.25, Y_V + 0.05, VERA_MOS.z + 0.05), 1, "I");
    p.t = t; bocaVoz(p, t, T.v11, ENV.v11, 0.6); return p;
  }
  if (t >= T.q5 && t < T.c) {
    // Q5: pasa por la clase, ve la botella; mira por la vidriera y saluda a Mauro, amable
    const p = poseEn(t, [
      [0, { x: VQ5.x + 0.25, z: VQ5.z + 0.15, giro: Math.PI + 0.6, paso: 1, ...aC(0.3, 0.05), ...CURIOSO, ...BRAZOS.costado }],
      [T.v12 - 0.05, { x: VQ5.x, z: VQ5.z, paso: 0, giro: Math.PI + 0.9, ...aC(0.35, 0.12), ...AMABLE }, 0.35],
      [T.f13 + 0.5, { ...aC(0.3, 0.02), ...CURIOSO }, 0.25],
      [T.saluda, { giro: Math.PI - 0.15, ...aC(0.05, -0.02), ...AMABLE }, 0.3],
    ]);
    const s = sg(t, T.saluda + 0.05, T.saluda + 0.25) * (1 - sg(t, T.c - 0.25, T.c));
    if (s > 0) { const sd = { manoD: [-0.42 - Math.sin(t * 15) * 0.06, 0.9, 0.1], codoD: [-1, -0.6, -0.2] }; p.manoD = p.manoD.map((v, i) => lerp(v, sd.manoD[i], s)); p.codoD = sd.codoD; }
    p.t = t; bocaVoz(p, t, T.v12, ENV.v12, 0.6); return p;
  }
  if (t >= T.c && t < T.c2) {
    const p = poseEn(t, [[0, { x: VC.x, z: VC.z, giro: Math.PI + 0.06, ...aC(0.0, 0.02, 0.04), ...AMABLE, ...BRAZOS.costado }], [T.v14 + 0.8, { ...aC(0.03, 0.0, -0.02), ...SONRIE }, 0.4]]);
    p.ojos.x = 0.0; p.ojos.y = 0.04; p.t = t; bocaVoz(p, t, T.v14, ENV.v14, 0.6); return p;
  }
  const p = poseEn(t, [[0, lejos(4)]]); p.t = t; return p;
}
// ---- los alumnos (relleno, en la sala de Vera): balanceo de kettlebell, sin caras protagonistas ----
const KB_ALU = ALU.map((_, i) => { const k = crearKettle(i % 2 ? M.navy3 : M.g, 0.85); scene.add(k); return k; });
const enSalaAlu = (t) => (t >= T.p4 && t < P1) || (t >= P2 && t < T.q2) || (t >= T.q5 && t < T.c);
function poseAlumno(i, t) {
  const enSala = enSalaAlu(t);
  const a = ALU[i];
  if (!enSala) { const p = poseEn(t, [[0, lejos(5 + i)]]); p.t = t; return p; }
  const fase = Math.sin(t * 4.2 + i * 1.7);
  const p = poseEn(t, [[0, { x: a.x, z: a.z, giro: a.g + Math.PI, inclina: 0.18 + 0.12 * fase, ...aC(0, 0.2), ...CARA.concentrada }]]);
  p.manoI = [0.07, -0.05 + 0.32 * (fase * 0.5 + 0.5), 0.3]; p.manoD = [-0.07, -0.05 + 0.32 * (fase * 0.5 + 0.5), 0.3]; p.dedoI = 0.8; p.dedoD = 0.8;
  p.t = t; return p;
}

// =====================================================================================================
// RENDER
// =====================================================================================================
const _a = new THREE.Vector3();
const enManoDe = (obj, per, lado, off = V3(0, 0, 0), rot = null) => { const m = manoMundo(per, lado, _a); obj.position.copy(m).add(off); if (rot) obj.rotation.set(...rot); };
const Y_V = YV, Y_TAB = YV;
const FONDO = { recepcion: 0x0b1220, calle: 0x0b1220, vera: 0x16243d, oficina: 0xe6e1cf };
function luces(lugar) {
  scene.background = new THREE.Color(FONDO[lugar] ?? 0x0b1220);
  luzVera.intensity = 0; luzVera2.intensity = 0; luzHall.intensity = 0; luzFarol.intensity = 0;
  if (lugar === "oficina") { scene.environmentIntensity = 0.45; cielo.intensity = 1.75; techoL.intensity = 1.25; relleno.intensity = 0.5; relleno.position.set(40.5, 2.6, 6); relleno.target.position.set(40, 1, 0); relleno.target.updateMatrixWorld(); ponerLuz(40, 0.2); return; }
  if (lugar === "calle") {
    // de noche: poca luz general, el farol, la sala de Vera encendida (cálida) y el hall de Mauro
    scene.environmentIntensity = 0.18; cielo.intensity = 0.55; techoL.intensity = 0.35; relleno.intensity = 0.25; rim.intensity = 0.3;
    luzVera.intensity = 7; luzVera2.intensity = 5; luzHall.intensity = 3.2; luzFarol.intensity = 4.5;
    relleno.position.set(XC, 3, 4); relleno.target.position.set(XC, 1, 0); relleno.target.updateMatrixWorld(); ponerLuz(XC, 2.5); return;
  }
  if (lugar === "vera") {
    scene.environmentIntensity = 0.4; cielo.intensity = 1.6; techoL.intensity = 1.2; relleno.intensity = 0.6; rim.intensity = 0.4;
    luzVera.intensity = 3.5; luzVera2.intensity = 2.5; luzHall.intensity = 3.2; luzFarol.intensity = 4.5;
    relleno.position.set(XC, 2.6, ZV - 2); relleno.target.position.set(XC, 1, ZV + 3); relleno.target.updateMatrixWorld(); ponerLuz(XC, ZV + 3); return;
  }
  scene.environmentIntensity = 0.35; cielo.intensity = 1.55; techoL.intensity = 1.25; relleno.intensity = 0.65; rim.intensity = 0.4;
  relleno.position.set(0.5, 2.6, -6); relleno.target.position.set(-1, 1, 0.6); relleno.target.updateMatrixWorld();
  ponerLuz(-0.8, 0.8);
}
function ponerObjetos(t, pa) {
  const p2 = t >= P2;
  // ---- la planilla ----
  const enP1 = t < T.p2;
  PLA.visible = enP1 || (t < T.p4) || pa === "Q2" || pa === "Q4" || pa === "C2";
  dibujarPla({ aureola: t < T.p2 || t >= T.levanta - 0.1 ? 1 : 0, circ: pa === "P3" ? eio(sg(t, T.circ, T.circ + 0.45)) : pa === "Q4" ? 1 : 0, cuenta: pa === "Q4" ? eio(sg(t, T.cuenta, T.cuenta + 0.6)) : 0 });
  PLA.userData.cintas.forEach((c, i) => { c.rotation.z = (i ? -1 : 1) * 0.5 * (enP1 ? -1 : 1); c.position.y = PLA_H / 2 - 0.004 + (enP1 && i ? 0.012 : 0); });
  if (enP1) {
    // en la mano izquierda de Mauro, de frente a cámara, un poco inclinada hacia atrás
    const m = manoMundo(mauro, "I", _a);
    PLA.position.copy(m).add(V3(-0.06, 0.1, -0.04)); PLA.rotation.set(-0.18, Math.PI + 0.12, -0.05, "YXZ");
  } else if (pa !== "C2") plaEnMostrador();
  else { plaEnMostrador(); PLA.position.x += 0.18; PLA.position.z -= 0.02; }
  // ---- la birome del piolín ----
  BIR.visible = !p2 && t < T.p4 || pa === "Q2" || pa === "Q4" || pa === "C2";
  if (t >= T.p2 && t < T.da - 0.2) { BIR.position.copy(flor.mano("D").localToWorld(V3(0, -0.07, 0.04))); BIR.rotation.set(0.5, 0, 0.35); }
  else if (t >= T.p2 && t < T.p3) { BIR.position.set(-0.92, Y + 0.006, 0.44); BIR.rotation.set(Math.PI / 2, 0, 0.9); }
  else { BIR.position.set(PIOLIN_A.x - 0.02, Y - 0.3, MOS.z0 - 0.025); BIR.rotation.set(0, 0, 0.08); }   // cuelga del canto
  BIR.updateMatrixWorld(true); ponerPiolin(birCola(), BIR.visible);
  // ---- la botella ESTUDIO MAURO ----
  BOTELLA.visible = (t >= T.p2 && t < T.p3) || (t >= T.p4 && t < P1) || (p2 && t < T.q3) || (t >= T.q5 && t < T.c);
  if (t >= T.p2 && t < T.p2i) {
    if (t < T.da + 0.15) { enManoDe(BOTELLA, mauro, "D", V3(0, -0.1, 0.0)); BOTELLA.rotation.set(0, Math.PI, 0); }
    else { enManoDe(BOTELLA, flor, "I", V3(0, -0.12, 0.0)); BOTELLA.rotation.set(0, -Math.PI / 2 + 0.3, 0); }
  } else if (pa === "P2i") {
    // baja sobre el renglón de Flor, se queda, y sale hacia arriba: queda la aureola
    const a = PZ_AUR(), b = eio(sg(t, T.p2i, T.apoya)), sube = ei(sg(t, T.levanta, T.levanta + 0.3));
    BOTELLA.position.set(a.x + 0.02 * (1 - b), a.y + 0.25 * (1 - b) + 0.35 * sube, a.z - 0.03 * (1 - b)); BOTELLA.rotation.set(0, 0.2, 0);
  } else if (t >= T.p4 && t < P1 || t >= T.q5 && t < T.c) {
    enManoDe(BOTELLA, flor, "I", V3(0, -0.13, 0)); BOTELLA.rotation.set(0, Math.PI * 0.92, 0);
    if (pa === "P4c") { const tk = eio(sg(t, T.toma - 0.05, T.toma + 0.25)) * (1 - eio(sg(t, T.toma + 0.75, T.toma + 0.95))); BOTELLA.rotation.set(0, Math.PI * 0.92, -1.9 * tk, "YXZ"); }
  } else if (t >= P2 && t < T.q2) { enManoDe(BOTELLA, flor, "I", V3(0, -0.13, 0)); BOTELLA.rotation.set(0, -0.35, 0); }
  else if (t >= T.q2 && t < T.q3) { BOTELLA.position.set(40.42, ESC_Y, -0.18); BOTELLA.rotation.set(0, 0.4, 0); }
  // ---- el celular de Mauro (P1 en la oreja; C2 en las dos manos) ----
  CEL_M.visible = (t < T.cuelga + 0.45) || pa === "C2";
  if (t < T.p2) { const m = manoMundo(mauro, "D", _a); CEL_M.position.copy(m).add(V3(0.0, 0.05, 0.0)); mauro.cabeza.updateMatrixWorld(true); const q = mauro.cabeza.getWorldQuaternion(new THREE.Quaternion()); CEL_M.quaternion.copy(q).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -Math.PI / 2, 0.25))); }
  else if (pa === "C2") { const a = manoMundo(mauro, "I", new THREE.Vector3()), b = manoMundo(mauro, "D", new THREE.Vector3()); CEL_M.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(0, 0.06, -0.03)); CEL_M.rotation.set(-0.75, Math.PI, 0, "YXZ"); }
  CEL_M.userData.pantalla.material.map = pa === "C2" ? celComT : celLlamaT;
  // ---- el celular de Flor (Q2) y el de Vera (Q3v) ----
  CEL_F.visible = pa === "Q2" || pa === "Q2f";
  if (CEL_F.visible) { const q = celFlor(t), v = t >= T.vibra && t < T.vibra + 0.45 ? Math.sin((t - T.vibra) * 90) * 0.03 : 0, k = sg(t, T.vibra + 0.45, T.vibra + 0.75); CEL_F.position.copy(q); CEL_F.rotation.set(lerp(-Math.PI / 2, -0.35, k), Math.PI * (1 - k), v, "YXZ"); }
  CEL_V.visible = pa === "Q3v";
  if (CEL_V.visible) { const m = manoMundo(vera, "D", _a); CEL_V.position.copy(m).add(V3(0.0, 0.05, 0.0)); const q = vera.cabeza.getWorldQuaternion(new THREE.Quaternion()); CEL_V.quaternion.copy(q).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -Math.PI / 2, 0.25))); }
  // ---- la tablet de Vera, el café, el mate y el termo de Mauro ----
  TABLET.position.set(VM.x - 0.15, YV, VERA_MOS.z + 0.08); TABLET.rotation.y = 0.25; ponerTablet3D(t, pa);
  TAZA.position.set(VM.x + 0.32, YV, VERA_MOS.z - 0.12); TAZA.visible = pa === "Q3v";
  TAZA2.position.set(40.35, ESC_Y, 0.1); TAZA2.visible = pa === "Q2" || pa === "Q2f";
  MATE.position.set(-1.45, Y, 0.62); MATE.rotation.set(0, 0.6, 0); TERMO.position.set(-1.62, Y, 0.7);
  MATE.visible = TERMO.visible = pa === "Q2" || pa === "C2";
  // ---- kettlebells de los alumnos ----
  KB_ALU.forEach((k, i) => { const a = alu[i]; k.visible = enSalaAlu(t); if (k.visible) { const m1 = manoMundo(a, "I", new THREE.Vector3()), m2 = manoMundo(a, "D", new THREE.Vector3()); k.position.copy(m1.add(m2).multiplyScalar(0.5)).add(V3(0, -0.2, 0)); k.rotation.set(0, a.raiz.rotation.y, 0); } });
  // ---- la puerta de Mauro (siempre abierta), el rubor ----
  for (const r of RUBOR) r.visible = true;
}
// la cámara del plano (función del tiempo), o la del inserto dinámico
function camaraDe(pl, t) {
  if (pl[0] === "P1i") { const a = plaPunto(470, PL_Y0 - 30, 0), n = V3(0, 0, 1).applyQuaternion(PLA.getWorldQuaternion(new THREE.Quaternion())); const k = sg(t, pl[1], T.p1b); const c = a.clone().addScaledVector(n, 0.34 - 0.03 * k); return [c.x, c.y, c.z, a.x, a.y, a.z, 40]; }
  if (pl[0] === "P2i") { const a = PZ_AUR(), k = sg(t, pl[1], T.p3); return [a.x - 0.01, Y + 0.45 - 0.03 * k, a.z - 0.06, a.x - 0.01, Y, a.z - 0.06, 40, 1]; }
  if (Array.isArray(pl[2])) return catmull(pl[2], t);
  return null;
}
const camA = new THREE.PerspectiveCamera(46, 1080 / 960, 0.02, 200), camB = new THREE.PerspectiveCamera(46, 1080 / 960, 0.02, 200);
scene.add(camA, camB);
function ponerCamX(c, v, aspect) { c.aspect = aspect; if (v[7]) c.up.set(0, 0, 1); else c.up.set(0, 1, 0); c.position.set(v[0], v[1], v[2]); c.fov = v[6]; c.updateProjectionMatrix(); c.lookAt(v[3], v[4], v[5]); c.updateMatrixWorld(true); }

function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual;
  const split = pl[2] === "split" && !(pa === "Q2" && t >= T.q2f);
  // ---- personajes ----
  mauro.poner(poseMauro(t, pa)); graciela.poner(poseGraciela(t, pa)); flor.poner(poseFlor(t, pa)); florO.poner(poseFlorO(t, pa)); vera.poner(poseVera(t, pa));
  alu.forEach((a, i) => a.poner(poseAlumno(i, t)));
  for (const p of TODOS) p.raiz.updateMatrixWorld(true);
  ponerObjetos(t, pa);
  // ---- cámara ----
  const v = camaraDe(pl, t);
  if (v) ponerCam(v, t); else ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (VER === "portada") ponerCam([-0.9, 1.45, -1.25, -1.08, 1.3, 1.3, 46], t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano) p.ojoLejano(camera.position);
  // ---- insertos ----
  dibujarInterfaz(t, pa);
  for (const k in INS) INS[k].g.visible = k === pa;
  PANEL.g.visible = pa === "Q4";
  if (INS[pa]) { const k = sg(t, pl[1], pl[1] + 1.4), kk = halfK(); INS[pa].g.position.set(0, 0, -1); INS[pa].g.scale.setScalar(kk * PXK * lerp(1.0, 1.03, eo(k))); }
  if (pa === "Q4") { const kk = halfK(); PANEL.g.position.set(0, 0, -1); PANEL.g.scale.setScalar(kk * PXK * 0.88); PANEL.g.position.y = (960 - 1460) * kk * (1 - 0.88) * -1; }
  // ---- tarjetas ----
  for (const k in GL) GL[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const etapas = (k, ti, cx, cy, obj, orden = 1) => {
      if (t < ti - 0.04) return; const cs = CORTE[k] || []; let i = 0; while (i < cs.length && t >= ti + cs[i]) i++;
      const g = GL[i === cs.length ? k : k + "ab"[i]] ?? GL[k], t0 = i === 0 ? ti - 0.04 : ti + cs[i - 1];
      const gF = GL[k], Wf = gF.userData.W, Hf = gF.userData.H, cxF = Wf + 120 > 1080 ? 540 : cl(cx, Wf / 2 + 50, 1030 - Wf / 2), cyF = cl(cy, Hf / 2 + 60, 1860 - Hf / 2);
      ponerGlobo(g, cxF - Wf / 2 + g.userData.W / 2, cyF - Hf / 2 + g.userData.H / 2, i === 0 ? ent(t0) : 0.97 + 0.03 * bk(sg(t, t0, t0 + 0.16)), obj, orden);
    };
    const boca = (per) => bocaPx(per);
    const celPx = (c) => objPx(c, V3(0, 0, 0.01));
    if (pa === "P1") etapas("m1", T.m1, 600, 560, boca(mauro));
    if (pa === "P1b") { if (t >= T.g2 - 0.04 && t < T.m3 - 0.05) ponerGlobo(GL.g2, 380, 520, ent(T.g2 - 0.04), celPx(CEL_M), 1); if (t >= T.m3 - 0.04) ponerGlobo(GL.m3, 640, 520, ent(T.m3 - 0.04), boca(mauro), 1); }
    if (pa === "P2") etapas("f4", T.f4, 640, 420, boca(flor));
    if (pa === "P2i" && t < T.f4 + LEN.f4 + 0.1) etapas("f4", T.f4, 540, 300, null);
    if (pa === "P3") { if (t >= T.rot3a) ponerGlobo(GL.rot3a, 540, 320, ent(T.rot3a), null, 1); if (t >= T.rot3b) ponerGlobo(GL.rot3b, 540, 510, ent(T.rot3b), null, 2); if (t >= T.rot3c) ponerGlobo(GL.rot3c, 540, 680, ent(T.rot3c), null, 3); }
    if (pa === "P4") { if (t < T.g6 - 0.05) etapas("m5", T.m5, 760, 1180, boca(mauro)); else etapas("g6", T.g6, 380, 1160, boca(graciela)); }
    if (pa === "P4b") { if (t < T.g8 - 0.05) etapas("m7", T.m7, 720, 360, boca(mauro)); else etapas("g8", T.g8, 340, 360, boca(graciela)); }
    if (pa === "Q1") etapas("f4", T.f4b, 420, 380, boca(flor));
    if (pa === "Q1i" && t >= T.rotQ1) ponerGlobo(GL.rotQ1, 540, 1770, ent(T.rotQ1), null, 1);
    if (pa === "Q2f") { if (t >= T.noti) ponerGlobo(GL.noti, 540, 300, ent(T.noti), null, 1); etapas("f10", T.f10, 560, 640, boca(florO), 2); }
    if (pa === "Q2c" && t >= T.rotQ2) ponerGlobo(GL.rotQ2, 540, 1730, ent(T.rotQ2), null, 1);
    if (pa === "Q3" && t >= T.rotQ3) ponerGlobo(GL.rotQ3, 540, 1745, ent(T.rotQ3), null, 1);
    if (pa === "Q3v") { if (t < T.pilar - 0.05) etapas("v11", T.v11, 540, 420, boca(vera)); else ponerGlobo(GL.pilar, 600, 420, ent(T.pilar - 0.04), celPx(CEL_V), 1); if (t >= T.anoto) ponerGlobo(GL.rotAnoto, 540, 1700, ent(T.anoto), null, 2); }
    if (pa === "Q4" && t >= T.rotQ4) ponerGlobo(GL.rotQ4, 540, 830, ent(T.rotQ4), null, 1);
    if (pa === "Q5") { if (t < T.f13 - 0.05) etapas("v12", T.v12, 700, 380, boca(vera)); else if (t < T.saluda + 0.2) etapas("f13", T.f13, 380, 380, boca(flor)); }
    if (pa === "C2") {
      const e = { n: Math.round(sg(t, T.tipea, T.envia - 0.12) * 6), env: t >= T.envia ? 1 : 0 }; const kc = JSON.stringify(e);
      if (GL.coment.userData.clave !== kc) { GL.coment.userData.clave = kc; redibujar(GL.coment, (x, w, h) => dibujarComent(x, w, h, e)); }
      ponerGlobo(GL.coment, 540, 1350, ent(T.c2 - 0.02), null, 1);
      if (t >= T.m15 - 0.04) ponerGlobo(GL.m15, 760, 420, ent(T.m15 - 0.04), boca(mauro), 2);
    }
  }
  // ---- dibujar ----
  if (split) {
    const S = SPL[pa], kA = sg(t, pl[1], pl[1] + 2);
    const crece = pa === "Q2" ? eio(sg(t, T.q2f - 0.3, T.q2f)) : 0;   // la mitad de abajo crece hasta llenar la pantalla
    const hA = Math.round(960 * (1 - crece)), hB = 1920 - hA;
    renderer.setScissorTest(true);
    if (hA > 2) { luces(S.lugA); ponerCamX(camA, S.A(kA), 1080 / hA); for (const p of TODOS) if (p.ojoLejano) p.ojoLejano(camA.position); renderer.setViewport(0, hB, 1080, hA); renderer.setScissor(0, hB, 1080, hA); renderer.render(scene, camA); }
    if (S.B) { luces(S.lugB); const vB = S.B(kA); const fovB = 2 * Math.atan(Math.tan((vB[6] * D2R) / 2) * hB / 960) / D2R; ponerCamX(camB, [...vB.slice(0, 6), fovB], 1080 / hB); for (const p of TODOS) if (p.ojoLejano) p.ojoLejano(camB.position); renderer.setViewport(0, 0, 1080, hB); renderer.setScissor(0, 0, 1080, hB); renderer.render(scene, camB); }
    else { renderer.setViewport(0, 0, 1080, hB); renderer.setScissor(0, 0, 1080, hB); renderer.setClearColor(0x16243d); renderer.clear(); }
    renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
    ponerCostura(hA > 2 && hA < 1918 ? hA : null);
    const bg = scene.background; scene.background = null; renderer.autoClear = false; camera.layers.set(1);
    renderer.clearDepth(); renderer.render(scene, camera);
    camera.layers.enableAll(); camera.layers.enable(1); renderer.autoClear = true; scene.background = bg;
  } else {
    ponerCostura(null);
    luces(LUGAR[pa] ?? "recepcion");
    renderer.render(scene, camera);
  }
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, mauro: bocaPx(mauro).map(Math.round), flor: bocaPx(flor).map(Math.round), vera: bocaPx(vera).map(Math.round) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
