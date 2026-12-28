// =====================================================================================================
// POSES
// =====================================================================================================
const cara = (ojos, cejas, boca) => ({ ojos: { abiertos: 1, tension: 0, feliz: 0, x: 0, y: 0, ...ojos }, cejas: { alto: 0, ang: 0, asim: 0, ...cejas }, boca: { sonrisa: 0, abierta: 0, ancho: 1, ...boca } });
const E_ = {
  firme: cara({}, { alto: 0.2, ang: 0.0 }, { sonrisa: 0.25 }),
  amable: cara({ abiertos: 0.95, feliz: 0.15 }, { alto: 0.3, ang: 0.1 }, { sonrisa: 0.4 }),
  apuro: cara({ abiertos: 1, tension: 0.35 }, { alto: 0.6, ang: 0.85 }, { sonrisa: -0.25, ancho: 0.85 }),             // le da vergüenza: nunca fastidio
  verguenza: cara({ abiertos: 0.8, tension: 0.4, y: -0.6 }, { alto: 0.4, ang: 0.8 }, { sonrisa: 0.05, ancho: 0.8 }),
  poker: cara({ abiertos: 0.88 }, { alto: 0.25, ang: 0.35, asim: 0.2 }, { sonrisa: -0.05, ancho: 0.9 }),
  rendido: cara({ abiertos: 0.78, tension: 0.35 }, { alto: 0.35, ang: 0.7 }, { sonrisa: 0.12, ancho: 0.95 }),
  curioso: cara({}, { alto: 0.7, ang: 0.2, asim: 0.5 }, { sonrisa: 0.05, abierta: 0.05, ancho: 0.85 }),
  esfuerzo: cara({ abiertos: 0.85, tension: 0.4 }, { alto: 0.05, ang: 0.45 }, { sonrisa: 0.15, abierta: 0.12, ancho: 1.05 }),    // colorado pero de buen humor
  agotado: cara({ abiertos: 0.82, tension: 0.35 }, { alto: 0.45, ang: 0.55 }, { sonrisa: 0.35, abierta: 0.16, ancho: 1.05 }),
  sincero: cara({ abiertos: 1 }, { alto: 0.65, ang: 0.6 }, { sonrisa: -0.02, ancho: 0.85 }),
  contento: cara({ abiertos: 0.95, feliz: 0.2 }, { alto: 0.35, ang: 0.2 }, { sonrisa: 0.6, ancho: 1.05 }),
  feliz: cara({ abiertos: 0.95, feliz: 0.35 }, { alto: 0.5, ang: 0.3 }, { sonrisa: 0.95, abierta: 0.15, ancho: 1.12 }),
  lee: cara({ abiertos: 0.95, y: -0.55 }, { alto: 0.35, ang: 0.15 }, { sonrisa: 0.25, ancho: 0.95 }),
  desconfia: cara({ abiertos: 0.9 }, { alto: 0.35, asim: 0.8 }, { sonrisa: 0.0, ancho: 0.85 }),
  picaro: cara({ abiertos: 0.92, feliz: 0.35 }, { alto: 0.3, asim: 0.55 }, { sonrisa: 0.7, ancho: 1.05 }),
  seco: cara({ abiertos: 0.86 }, { alto: 0.1, asim: 0.6 }, { sonrisa: 0.12, ancho: 0.9 }),
};
const CO_D = BRAZOS.costado.manoD, CO_I = BRAZOS.costado.manoI;
const LEJOS = { x: 500, z: 500 };
const fuera = (t, n) => { const p = poseEn(t, [[0, { x: LEJOS.x + n * 1.5, z: LEJOS.z, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p; };
const ySentado = (per, asiento) => asiento - per.CADERA * (per.cfg.alto ?? 1) + 0.03;
// ---- la sentadilla: u 0 (arriba) .. 1 (abajo). La raíz baja y los pies quedan en el piso (IK) ----
const HONDO = 0.27;
function sentadilla(p, u, hondo = HONDO) { const d = hondo * u; p.y = (p.y || 0) - d; p.pies = { I: [0.03, d], D: [0.03, d] }; p.inclina = (p.inclina || 0) + 0.3 * u; p.cabeza = { ...p.cabeza, asiente: (p.cabeza.asiente || 0) - 0.26 * u }; return p; }
// una bajada por número: abajo de todo EN tn (cuando se dice la palabra y salta el número)
const bump = (t, tn, a = 0.4, b = 0.4) => (t < tn - a || t > tn + b ? 0 : 0.5 + 0.5 * Math.cos((Math.PI * (t - tn)) / (t < tn ? a : b)));
const bajada = (t, L) => L.reduce((m, [tn, a, b]) => Math.max(m, bump(t, tn, a, b)), 0);
const REPS_P1 = () => [[T.n8, 1.2, 0.42], [T.n9, 0.4, 0.44], [T.n10, 0.44, 0.42], [T.n11, 0.34, 0.31], [T.n12, 0.31, 0.4]];
const REPS_P2 = () => [[T.p2 + 0.26, 0.4, 0.42], [T.p2b + 0.2, 0.36, 0.4], [T.p2c + 0.24, 0.36, 0.5]];
const REPS_Q4 = () => [[T.q4 + (T.n8 - 0), 0.42, 0.4], [T.n9b, 0.4, 0.44], [T.n10b, 0.44, 0.42]];
const PESA_MANOS = { manoI: [0.085, 0.4, 0.31], manoD: [-0.085, 0.4, 0.31], codoI: [0.75, -0.8, -0.1], codoD: [-0.75, -0.8, -0.1] };
// ---- dónde está cada uno ----
const LA = { x: -0.57, z: 0.05, giro: 0.4 }, MA = { x: 0.6, z: -0.05, giro: -0.42 };
const LB = { x: BANCO.x + 0.1, z: BANCO.z + 0.1, giro: 0.25 }, MB = { x: -2.62, z: -0.02, giro: -0.45 };
const MC = { x: 2.72, z: -0.95, giro: 0.32 }, GC = { x: 3.7, z: 0.12, giro: -0.42 };
const esP1 = (t) => t < T.p3, esQ4 = (t) => t >= T.q4 && t < T.q5;
const cansancio = (t) => (t < T.p2 ? 0.25 * sg(t, 1, T.p2) : t < T.p3 ? (t < T.p2b ? 0.5 : t < T.p2c ? 0.75 : 1) : t < P1 ? lerp(1, 0.7, sg(t, T.p3, P1)) : esQ4(t) ? 0.2 : 0);
// ---- Leandro ----
function poseLeandro(t, pa) {
  if (esP1(t) || esQ4(t)) {
    const q = esQ4(t), a = q ? T.q4 : 0, l2 = q ? T.l2b : T.l2, c = cansancio(t);
    const claves = [[a, { x: LA.x, z: LA.z, giro: LA.giro, ...aC(0.1, 0.0, 0.0), ...E_.esfuerzo, ...PESA_MANOS, respira: 1.5 }],
      [l2 - 0.02, { ...aC(0.17, 0.0, 0.07), ...E_.curioso }, 0.22]];
    if (!q) claves.push([T.n11 - 0.05, { ...aC(0.1, 0.0, 0.0), ...E_.esfuerzo, cejas: { alto: 0.4, ang: 0.4, asim: 0.4 } }, 0.2], [T.p2, { ...aC(0.12, 0, 0), ...E_.esfuerzo }, 0.01], [T.p2c, { ...aC(0.1, 0.02, 0.04), ...E_.esfuerzo, boca: { sonrisa: 0.1, abierta: 0.25, ancho: 1.05 } }, 0.01]);
    else claves.push([T.m12 + 0.1, { ...aC(0.17, 0.0, 0.0), ...E_.curioso }, 0.2], [T.m12 + CORTE.m12 + 0.4, { ...aC(0.12, 0.0, 0.05), ...E_.feliz }, 0.25]);
    const p = poseEn(t, claves);
    let u = bajada(t, q ? REPS_Q4() : t < T.p2 ? REPS_P1() : REPS_P2().filter(([tn]) => (t < T.p2b ? tn < T.p2b : t < T.p2c ? tn < T.p2c && tn >= T.p2b : tn >= T.p2c)));
    if (q) u = Math.max(u, 0.42 * eio(sg(t, l2 + 0.12, l2 + 0.5)) * (1 - eio(sg(t, T.m12 + 0.12, T.m12 + 0.45))));   // ya flexiona para seguir y Mauro lo frena
    sentadilla(p, u);
    const te = t >= T.p2 && !q ? c : 0; p.x += Math.sin(t * 47) * 0.006 * te; p.ladea = Math.sin(t * 41) * 0.012 * te;
    p.t = t; bocaVoz(p, t, l2, ENV.l2, 0.75); return p;
  }
  if ((t >= T.p3 && t < T.p4) || (t >= P2 && t < T.q2i)) {
    const q = t >= P2, y = ySentado(leandro, BANCO.h);
    const base = { x: LB.x, z: LB.z, y, giro: LB.giro, sentado: 1 };
    const claves = q ? [[P2, { ...base, inclina: 0.08, ...aC(-0.05, 0.3, 0.04), ...E_.lee, manoD: [-0.16, 0.3, 0.36], codoD: [-0.9, -0.6, 0], manoI: [0.2, 0.06, 0.3] }], [P2 + 0.42, { ...aC(-0.05, 0.26, -0.03), ...E_.lee, cejas: { alto: 0.7, ang: 0.15, asim: 0 }, manoD: [-0.14, 0.36, 0.36] }, 0.25]]
      : [[T.p3, { ...base, inclina: 0.22, ...aC(0.1, 0.12, 0.05), ...E_.agotado, manoI: [0.2, 0.08, 0.34], manoD: [-0.2, 0.08, 0.34], codoI: [1, 0.2, -0.2], codoD: [-1, 0.2, -0.2], respira: 2 }],
        [T.l4 - 0.02, { inclina: 0.16, ...aC(0.2, -0.12, 0.06), ...E_.agotado }, 0.22],
        [T.m5 + 0.6, { ...aC(0.2, -0.1, 0.0), ...E_.sincero, respira: 1.8 }, 0.3],
        [T.p3l, { inclina: 0.1, giro: LB.giro + 0.05, ...aC(0.16, -0.08, -0.04), ...E_.sincero, manoI: [0.26, 0.24, 0.36], dedoI: 1, codoI: [0.9, -0.6, 0] }, 0.01],
        [T.p3d, { inclina: 0.14, giro: LB.giro, ...aC(0.2, -0.12, 0.05), ...E_.sincero, manoI: [0.2, 0.08, 0.34], dedoI: 0, codoI: [1, 0.2, -0.2], respira: 1.6 }, 0.01]];
    const p = poseEn(t, claves); if (!q) p.y += 0.006 * Math.sin(t * 9);
    p.t = t; if (!q) { bocaVoz(p, t, T.l4, ENV.l4, 0.75); bocaVoz(p, t, T.l6, ENV.l6, 0.7); } else bocaVoz(p, t, T.l10, ENV.l10, 0.6); return p;
  }
  if (t >= T.c) {   // con la botella, mirando a Mauro
    const p = poseEn(t, [[T.c, { x: -0.84, z: -0.9, giro: 0.2, ...aC(0.05, 0.0, 0.04), ...E_.contento, ...BRAZOS.costado, manoD: [-0.2, 0.32, 0.32], codoD: [-0.9, -0.6, 0] }]]); p.t = t; return p;
  }
  return fuera(t, 0);
}
// ---- Mauro ----
const TOMA_AIRE = { ...E_.apuro, boca: { sonrisa: 0.0, abierta: 0.28, ancho: 0.8 } };
const CUENTA_D = { manoD: [-0.27, 0.3, 0.3], codoD: [-0.9, -0.7, 0] };
function poseMauro(t, pa) {
  if (esP1(t) || esQ4(t)) {
    const q = esQ4(t), a = q ? T.q4 : 0;
    const claves = [[a, { x: MA.x, z: MA.z, giro: MA.giro, ...aC(-0.12, 0.02, 0.0), ...E_.firme, ...BRAZOS.costado, ...CUENTA_D, respira: 1 }]];
    if (!q) claves.push(
      [T.cuo + 0.02, { giro: MA.giro + 0.3, ...aC(0.5, 0.16, -0.05), ...E_.verguenza, ojos: { abiertos: 0.85, tension: 0.4, x: 0.7, y: -0.5 }, manoD: [-0.1, 0.36, 0.27] }, 0.22],     // "la cuota": baja la voz y mira para otro lado
      [T.n10 - 0.02, { giro: MA.giro, ...aC(-0.12, 0.0, 0.0), ...E_.firme, ...CUENTA_D }, 0.22],
      [T.l2 + 0.42, { ...aC(-0.05, 0.0, 0.0), ...E_.apuro }, 0.18],
      [T.abre, { ...aC(-0.08, -0.03, 0.0), ...TOMA_AIRE }, 0.2],                                         // abre la boca y no le sale
      [T.m3 - 0.02, { ...aC(0.2, 0.0, 0.05), ...E_.apuro, ojos: { abiertos: 1, tension: 0.3, x: 0.5 } }, 0.14],
      [T.p2, { ...aC(-0.1, -0.05, 0.0), ...TOMA_AIRE, ...CUENTA_D }, 0.01], [T.p2 + 0.42, { ...aC(0.15, 0.05, 0.05), ...E_.apuro, manoD: [-0.42, 0.42, 0.3], dedoD: 1 }, 0.14],
      [T.p2b, { ...aC(-0.1, -0.05, 0.0), ...TOMA_AIRE, manoD: [-0.1, 0.4, 0.28], dedoD: 0 }, 0.01],
      [T.p2c, { ...aC(-0.12, 0.05, 0.05), ...E_.apuro, cejas: { alto: 0.8, ang: 1, asim: 0 }, boca: { sonrisa: -0.1, abierta: 0.12, ancho: 0.75 }, manoD: [-0.1, 0.44, 0.26], manoI: [0.12, 0.4, 0.27], codoI: [0.9, -0.6, 0] }, 0.01]);
    else claves.push(
      [T.l2b + 0.3, { ...aC(-0.12, 0.0, 0.0), ...E_.amable }, 0.2],
      [T.m12 + 0.04, { ...aC(-0.12, 0.0, 0.05), ...E_.contento, manoD: [-0.38, 0.44, 0.36], dedoD: 1, codoD: [-0.8, -0.9, 0] }, 0.2],      // lo frena con la palma
      [T.m12 + CORTE.m12 + 0.2, { ...aC(-0.1, -0.03, 0.09), ...E_.feliz, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.1 } }, 0.25]);
    const p = poseEn(t, claves);
    // marca cada repetición con la mano
    const L = q ? [T.q4 + T.n8, T.n9b, T.n10b] : [T.n8, T.n9, T.n10, T.n11, T.n12]; if (q || t < T.p2) { const g = L.reduce((m, tn) => Math.max(m, bump(t, tn, 0.16, 0.2)), 0); p.manoD = [p.manoD[0], p.manoD[1] - 0.09 * g, p.manoD[2] + 0.03 * g]; p.cabeza.asiente += 0.05 * g; }
    if (VER && LIMPIO) Object.assign(p, { ...E_.apuro, ojos: { abiertos: 1, tension: 0.3, feliz: 0, x: 0.8, y: 0.1 }, cabeza: { giro: 0.55, asiente: 0, ladea: 0.05 } });   // la portada: Mauro mira para otro lado
    p.t = t; if (!q) { bocaVoz(p, t, T.m1, ENV.m1, 0.6); bocaVoz(p, t, T.m3, ENV.m3, 0.55); } else { bocaVoz(p, t, T.m1c, ENV.m1c, 0.6); bocaVoz(p, t, T.m12, ENV.m12, 0.6); } return p;
  }
  if (t >= T.p3 && t < T.p4) {
    const TOALLA = { manoI: [0.27, 0.02, 0.12], codoI: [0.9, -0.3, -0.3], manoD: [-0.12, 0.31, 0.27], codoD: [-0.9, -0.6, 0] };
    const p = poseEn(t, [[T.p3, { x: MB.x, z: MB.z, giro: MB.giro, ...aC(-0.1, 0.12, 0.0), ...E_.apuro, ...BRAZOS.costado, ...TOALLA }],
      [T.p3m, { giro: MB.giro + 0.25, ...aC(-0.02, 0.14, 0.0), ...E_.apuro }, 0.01],
      [T.m5 + 0.1, { ...aC(0.2, 0.2, -0.04), ...E_.verguenza, ojos: { abiertos: 0.88, tension: 0.4, x: 0.25, y: -0.55 } }, 0.2],
      [T.m5 + 1.1, { ...aC(0.02, 0.12, 0.0), ...E_.verguenza, ojos: { abiertos: 0.9, tension: 0.3, x: -0.4, y: -0.3 } }, 0.3],
      [T.p3d, { giro: MB.giro + 0.05, ...aC(-0.12, 0.1, 0.0), ...E_.poker }, 0.01],
      [T.m7 + CORTE.m7 - 0.2, { ...aC(-0.02, 0.02, 0.0), ...E_.poker, ojos: { abiertos: 0.95, x: 0.15, y: 0.1 } }, 0.25],
      [T.m7 + CORTE.m7 + 0.5, { ...aC(-0.08, 0.04, 0.06), ...E_.poker }, 0.25]]);
    p.t = t; bocaVoz(p, t, T.m5, ENV.m5, 0.5); bocaVoz(p, t, T.m7, ENV.m7, 0.6); return p;
  }
  if ((t >= T.p4 && t < P1) || (t >= T.q5 && t < T.c)) {
    const q = t >= P2;
    const CU = { manoI: [0.2, 0.3, 0.34], codoI: [0.9, -0.6, 0], manoD: [-0.12, 0.28, 0.36], codoD: [-0.9, -0.6, 0] };
    const claves = q ? [[T.q5, { x: MC.x, z: MC.z, giro: MC.giro, ...aC(0.05, 0.05, 0.0), ...E_.amable, ...BRAZOS.costado }],
        [T.g8b + 0.7, { ...aC(0.2, 0.0, 0.03), ...E_.amable }, 0.25], [T.q5m, { giro: MC.giro - 0.08, ...aC(0.12, 0, 0.02), ...E_.contento }, 0.01],
        [T.m15 + CORTE.m15 - 0.42, { ...aC(0.14, 0.2, 0.0), ...E_.seco, ojos: { abiertos: 0.9, x: 0.3, y: -0.6 } }, 0.22], [T.m15 + CORTE.m15 + 0.05, { ...aC(0.14, 0.02, 0.08), ...E_.seco }, 0.2],
        [T.q5g, { giro: MC.giro + 0.05, ...aC(0.2, 0.06, 0.0), ...E_.seco }, 0.01], [T.listo + 0.35, { ...aC(0.12, 0.0, 0.1), ...E_.poker, cejas: { alto: 0.7, ang: 0.1, asim: 0.4 } }, 0.22]]
      : [[T.p4, { x: MC.x, z: MC.z, giro: MC.giro, ...aC(0.1, 0.05, 0.0), ...E_.amable, ...BRAZOS.costado, ...CU }],
        [T.g8 + 0.95, { ...aC(0.2, 0.0, 0.0), ...E_.apuro }, 0.3], [T.p4i - 0.06, { ...aC(-0.05, 0.36, 0.0), ...E_.apuro, ojos: { abiertos: 0.9, y: -0.7, tension: 0.3 } }, 0.25],
        [T.p4m, { giro: MC.giro - 0.12, ...aC(-0.05, 0.36, 0.0), ...E_.apuro, ojos: { abiertos: 0.9, y: -0.7, tension: 0.3 } }, 0.01],
        [T.cierra + 0.3, { ...aC(0.05, 0.12, 0.0), ...E_.rendido }, 0.3], [T.m9 + 0.1, { ...aC(0.12, 0.0, -0.04), ...E_.rendido }, 0.25], [T.p4g, { giro: MC.giro, ...aC(0.18, 0.08, 0.05), ...E_.rendido }, 0.01]];
    const p = poseEn(t, claves); p.t = t;
    if (q) bocaVoz(p, t, T.m15, ENV.m15, 0.6); else bocaVoz(p, t, T.m9, ENV.m9, 0.6); return p;
  }
  if (pa === "Q1") { const p = poseEn(t, [[P2, { x: -2.5, z: -0.95, giro: 0.25, ...aC(0.12, 0.0, 0.05), ...E_.contento, ...BRAZOS.jarras }]]); p.t = t; return p; }   // atrás, ni se entera
  if (t >= T.c) {
    const p = poseEn(t, [[T.c, { x: 0.0, z: 0.5, giro: 0.0, ...aC(0.0, 0.0, 0.04), ...E_.amable, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 }, ...BRAZOS.costado, manoD: [-0.24, 0.3, 0.32], codoD: [-0.9, -0.7, 0], manoI: [0.24, 0.3, 0.32], codoI: [0.9, -0.7, 0] }], [T.palabra + 0.1, { ...aC(0.0, 0.05, -0.03), cejas: { alto: 0.55, ang: 0.05 } }, 0.25], [T.palabra + 1.0, { ...aC(0.02, 0.0, 0.05), manoD: [-0.27, 0.24, 0.3] }, 0.4]]);
    p.t = t; bocaVoz(p, t, T.m17, ENV.m17, 0.65); return p;
  }
  return fuera(t, 1);
}
// ---- Graciela: la mancuerna siempre en la derecha, colgando al costado ----
const MANC_D = { manoD: [-0.31, 0.0, 0.1], codoD: [-1, -0.2, -0.3] };
function poseGraciela(t, pa) {
  if ((t >= T.p4 && t < P1) || (t >= T.q5 && t < T.c)) {
    const q = t >= P2, a = q ? T.q5 : T.p4, g8 = q ? T.g8b : T.g8;
    const claves = [[a, { x: GC.x, z: GC.z, giro: GC.giro, ...aC(-0.15, 0.0, 0.03), ...E_.amable, ...BRAZOS.costado, ...MANC_D, manoI: [0.24, 0.24, 0.26], codoI: [0.9, -0.5, 0] }],
      [g8 + 1.0, { ...aC(-0.18, -0.02, -0.06), ...E_.amable, cejas: { alto: 0.55, ang: 0.15, asim: 0 } }, 0.3]];
    if (!q) claves.push([T.p4g, { ...aC(-0.05, 0.04, 0.06), ...E_.rendido, manoI: [0.18, 0.34, 0.38], codoI: [0.8, -0.6, 0] }, 0.01]);
    else claves.push([T.q5g, { ...aC(0.0, 0.0, 0.0), ...E_.picaro, manoI: [0.18, 0.34, 0.38], codoI: [0.8, -0.6, 0] }, 0.01],
      [T.listo + 0.12, { ...aC(-0.05, 0.0, 0.08), ...E_.picaro, manoI: [0.24, 0.2, 0.26] }, 0.25]);
    const p = poseEn(t, claves);
    const u = q ? bajada(t, [[T.g9 + 0.62, 0.56, 0.5]]) * (t >= T.q5g ? 1 : 0) : t >= T.p4g ? eio(sg(t, T.p4g + 0.04, T.p4g + 0.5)) : 0; sentadilla(p, u, 0.25); p.manoD = lerp3(p.manoD, [-0.44, 0.06, 0.2], u); p.codoD = lerp3(p.codoD, [-1, -0.1, -0.1], u);   // (r1) la mancuerna, por afuera de la rodilla
    if (q && t > T.listo) { const k = eio(sg(t, T.listo + 0.1, T.deja)); p.manoD = lerp3(p.manoD, aCuerpo(graciela, p, V3(3.35, 0.62, -0.16)), k * (1 - eio(sg(t, T.deja + 0.08, T.deja + 0.35)))); p.inclina = 0.14 * k * (1 - sg(t, T.deja + 0.08, T.deja + 0.35)); }
    p.t = t; bocaVoz(p, t, g8, ENV.g8, 0.6); if (q) bocaVoz(p, t, T.g16, ENV.g16, 0.7); return p;
  }
  if (t >= T.q2g && t < T.q3) {
    const p = poseEn(t, [[T.q2g, { x: 3.3, z: 0.1, giro: 0.05, inclina: 0.04, ...aC(0.02, 0.26, 0.05), ...E_.lee, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 }, ...BRAZOS.costado, ...MANC_D, manoI: [0.14, 0.36, 0.36], codoI: [0.9, -0.6, 0] }],
      [T.debo + 0.35, { ...aC(0.0, 0.02, -0.05), ...E_.picaro }, 0.3]]);
    p.t = t; bocaVoz(p, t, T.g11, ENV.g11, 0.6); return p;
  }
  if (t >= T.c) { const p = poseEn(t, [[T.c, { x: 0.84, z: -0.9, giro: -0.25, ...aC(0.0, 0.0, -0.04), ...E_.contento, ...BRAZOS.costado, manoI: [0.12, 0.28, 0.3], manoD: [-0.12, 0.28, 0.3], codoI: [0.9, -0.6, 0], codoD: [-0.9, -0.6, 0] }]]); p.t = t; return p; }
  return fuera(t, 2);
}
const lerp3 = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
// ---- los socios de atrás: uno hace curl entre los dos (zona A); otro charla con Mauro (Q1). Ninguno hace sentadillas ----
function poseSocio(per, i, t, pa) {
  const curl = (x, z, giro) => { const f = 0.5 - 0.5 * Math.cos(t * 2.6 + i), p = poseEn(t, [[0, { x, z, giro, ...aC(0, 0.02), ...E_.firme }]]); p.manoI = [0.23, lerp(0.0, 0.42, f), lerp(0.12, 0.3, f)]; p.manoD = [-0.23, lerp(0.0, 0.42, 1 - f), lerp(0.12, 0.3, 1 - f)]; p.codoI = [0.5, -0.8, -0.4]; p.codoD = [-0.5, -0.8, -0.4]; p.t = t; return p; };
  return fuera(t, 3 + i);   // (r1) ningún socio en cuadro: quedaban pegados a la cara de Mauro
  if (i === 0 && (esP1(t) || esQ4(t))) return curl(0.05, -1.6, 1.15);
  if (i === 0 && t >= T.c) return fuera(t, 3);
  if (i === 1 && pa === "Q1") { const p = poseEn(t, [[0, { x: -2.17, z: -1.15, giro: -0.8, ...aC(-0.05, 0, 0), ...E_.contento, ...BRAZOS.jarras }]]); p.t = t; return p; }
  return fuera(t, 3 + i);
}
