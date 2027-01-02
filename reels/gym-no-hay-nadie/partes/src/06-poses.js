// =====================================================================================================
// POSES: dónde está cada uno y qué hace en t
// =====================================================================================================
const cara = (ojos, cejas, boca) => ({ ojos: { abiertos: 1, tension: 0, feliz: 0, x: 0, y: 0, ...ojos }, cejas: { alto: 0, ang: 0, asim: 0, ...cejas }, boca: { sonrisa: 0, abierta: 0, ancho: 1, ...boca } });
const E_ = {
  firme: cara({}, { alto: 0.2, ang: 0.0 }, { sonrisa: 0.25 }),
  amable: cara({ abiertos: 0.95, feliz: 0.15 }, { alto: 0.3, ang: 0.1 }, { sonrisa: 0.4 }),
  apuro: cara({ abiertos: 1, tension: 0.35 }, { alto: 0.6, ang: 0.85 }, { sonrisa: -0.25, ancho: 0.85 }),             // le da vergüenza: nunca fastidio
  verguenza: cara({ abiertos: 0.8, tension: 0.4, y: -0.6 }, { alto: 0.4, ang: 0.8 }, { sonrisa: 0.05, ancho: 0.8 }),
  poker: cara({ abiertos: 0.88 }, { alto: 0.25, ang: 0.35, asim: 0.2 }, { sonrisa: -0.05, ancho: 0.9 }),
  rendido: cara({ abiertos: 0.78, tension: 0.35 }, { alto: 0.35, ang: 0.7 }, { sonrisa: 0.12, ancho: 0.95 }),
  curioso: cara({}, { alto: 0.7, ang: 0.2, asim: 0.5 }, { sonrisa: 0.12, abierta: 0, ancho: 0.85 }),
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

const ySentado = (per, asiento) => asiento - per.CADERA * (per.cfg.alto ?? 1) + 0.03;
const bump = (t, tn, a = 0.4, b = 0.4) => (t < tn - a || t > tn + b ? 0 : 0.5 + 0.5 * Math.cos((Math.PI * (t - tn)) / (t < tn ? a : b)));
const lerp3 = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
// la cabeza hacia un punto del piso P = [x, z]: cuánto girar desde donde mira el cuerpo (con tope)
const mira = (x, z, giro, P, tope = 0.95) => { let g = Math.atan2(P[0] - x, P[1] - z) - giro; while (g > Math.PI) g -= 2 * Math.PI; while (g < -Math.PI) g += 2 * Math.PI; return cl(g, -tope, tope); };
const ojea = (g, a = 0, l = 0) => ({ cabeza: { giro: g, asiente: a, ladea: l }, ojos: { x: cl(g * 0.9, -0.7, 0.7), y: -a * 0.8 } });
const mz = (...ps) => { const o = {}; for (const p of ps) for (const k in p) o[k] = p[k] && typeof p[k] === "object" && !Array.isArray(p[k]) ? { ...(o[k] || {}), ...p[k] } : p[k]; return o; };
// ---- LA COLA: lugares fijos [x, z, giro]. Graciela, A, B, Sole, Nacho; en P3, también C y D. MP: Mauro ----
const COLA = { g: [0.84, 0.42, -0.42], a: [1.14, -1.0, -0.5], b: [0.58, -1.5, -0.25], s: [0.1, -2.05, -0.05], n: [-0.5, -2.3, 0.25], c: [1.16, -2.15, -0.45], d: [0.52, -2.7, -0.2] };
const MP = [-0.82, -1.15, 0.35], SILLA = [0, 0.12], CAMP = [0.3, 6];
const MANOS = {
  muslos: { manoI: [0.12, 0.115, 0.235], manoD: [-0.12, 0.115, 0.235], codoI: [1, 0.1, -0.4], codoD: [-1, 0.1, -0.4] },
  juntas: { manoI: [0.07, 0.16, 0.3], manoD: [-0.07, 0.16, 0.3], codoI: [0.9, -0.5, 0], codoD: [-0.9, -0.5, 0] },
  costado: BRAZOS.costado, jarras: BRAZOS.jarras,
  palmas: { manoI: [0.25, 0.46, 0.35], manoD: [-0.27, 0.46, 0.33], dedoI: 1, dedoD: 1, codoI: [0.9, -0.8, 0], codoD: [-0.9, -0.8, 0] },
};
const sentadoEn = (per) => ({ x: 0, z: -0.02, y: ySentado(per, AS), giro: MG, sentado: 1, inclina: -0.1, ...MANOS.muslos });
const P = (c, extra = {}) => ({ x: c[0], z: c[1], giro: c[2], ...extra });
const poner = (per, t, claves, voces = []) => { const p = poseEn(t, claves); p.t = t; for (const [k, v, f = 0.65] of voces) bocaVoz(p, t, T[k], ENV[v], f); p.andar = (t_) => { const e = eio(sg(t_, T.p4d - 0.26, T.p4d + 0.1)); p.x += 0.1 * e; p.z += 0.06 * e; p.giro += 0.3 * e; p.cabeza.giro -= 0.3 * e; p.paso = 0.6 * Math.sin(Math.PI * Math.min(1, e)); delete p.andar; return p; }; return p; };
const enP1 = (pa) => pa === "P1" || pa === "P1b", enDos = (pa) => /^(P2|P2s|P2g|Q1)$/.test(pa);
// ---- el medio a dos (P2 y Q1): Mauro de frente, el que pregunta de 3/4. El gesto de Mauro es UNA función del tiempo desde "A las tres." ----
const DX = 5, DM = [DX + 0.48, -0.1, -0.22], DN = [DX - 0.55, 0.12, 0.72];
function gestoTres(d) {   // d = t - "A las tres."
  const k = eio(sg(d, -0.3, -0.05)), s = eio(sg(d, 0.62, 0.85));
  return { inclina: 0.13 * k * (1 - 0.25 * s), ...mz(E_.picaro, { ojos: { x: -0.3 }, boca: { sonrisa: 0.35 + 0.3 * s } }), cabeza: { giro: -0.3, asiente: 0.06 + 0.06 * bump(d, 0.2, 0.15, 0.25), ladea: -0.06 * k }, ...MANOS.costado, manoI: lerp3(CO_I0, [0.285, 0.6, 0.34], k), codoI: [0.9, -0.9, 0], dedoI: k > 0.45 ? 1 : 0 };   // (r1) la mano abierta, de canto, al costado de la boca
}
const CO_D0 = BRAZOS.costado.manoD, CO_I0 = BRAZOS.costado.manoI;
// ---- lo que hace cada uno: null = no está ----
const POSES = {
  leandro(t, pa) {
    const S = sentadoEn(leandro);
    if (enP1(pa)) return poner(leandro, t, [[0, { ...S, ...mz(E_.contento, ojea(0.32, 0.0, 0.03)) }], [T.l2 + 0.05, { ...mz(E_.contento, ojea(0.2, -0.03, -0.05)) }, 0.25], [T.l2 + 0.75, { ...mz(E_.contento, { boca: { sonrisa: 0.75 } }, ojea(-0.15, 0, 0.02)) }, 0.3]], [["l2", "l2"]]);
    if (pa === "P3") return poner(leandro, t, [[T.p3, { ...S, ...mz(E_.contento, ojea(0.25, 0, 0.04)) }], [T.gira + 0.25, mz(E_.curioso, ojea(mira(0, 0, MG, MP, 0.9), 0, 0)), 0.25]]);
    if (pa === "Q2b") return poner(leandro, t, [[T.q2b, { ...S, ...mz(E_.contento, ojea(0.35, 0, 0.03)) }], [fin("l2b") + 0.02, mz(E_.feliz, { boca: { abierta: 0 } }, ojea(0.3, 0.05, 0)), 0.2]], [["l2b", "l2"]]);
    if (pa === "Q2c") { const e = eo(sg(t, T.para - 0.1, T.para + 0.42)), C = [-0.3, 0.72, 0.42], g = mira(...C, [COLA.g[0], COLA.g[1]], 0.8), p = poner(leandro, t, [[T.para, { ...P(C), ...MANOS.costado, ...mz(E_.feliz, { boca: { abierta: 0 } }, ojea(g, 0, 0)) }], [T.para + 0.4, { ...MANOS.costado, manoI: [0.42, 0.24, 0.28], dedoI: 1, codoI: [0.9, -0.6, 0], ...mz(E_.feliz, { boca: { abierta: 0 } }, ojea(g, 0.05, 0.06)) }, 0.28]]); p.x = lerp(0.02, C[0], e); p.inclina = 0.24 * (1 - e); p.paso = (1 - e) * 0.9; return p; }   // (r1) por corte: nunca cruza el rodillo
    if (pa === "Q4b") return poner(leandro, t, [[T.q4b, { ...P(Q4.l), ...mz(E_.contento, ojea(mira(...Q4.l, SILLA))), ...MANOS.jarras }], [T.m19 + 0.35, mz(E_.feliz, ojea(mira(...Q4.l, SILLA), 0.05, 0.05)), 0.25]]);
    return null;
  },
  graciela(t, pa) {
    const pide = { ...MANOS.costado, manoD: [-0.16, 0.34, 0.34], codoD: [-0.9, -0.6, 0], dedoD: 0 };
    if (enP1(pa)) { const g = mira(...COLA.g, SILLA); return poner(graciela, t, [[0, { ...P(COLA.g), inclina: 0.07, ...pide, ...mz(E_.amable, ojea(g, 0.14, 0)) }], [fin("g1") + 0.3, { ...MANOS.juntas, inclina: 0.0, ...mz(E_.amable, ojea(g, 0.08, 0.05)) }, 0.3], [T.l2 + 0.95, mz(E_.poker, ojea(g, 0.05, 0.0)), 0.3], [T.p1b + 0.4, mz(E_.amable, ojea(-0.05, 0, 0.03)), 0.3]], [["g1", "g1"]]); }
    if (pa === "P2g") return poner(graciela, t, [[0, { ...P(DN), inclina: 0.05, ...MANOS.costado, ...mz(E_.curioso, ojea(-0.02 + 0.22, 0, 0.05)) }]]);
    if (pa === "P3") { const g = mira(...COLA.g, SILLA); return poner(graciela, t, [[T.p3, { ...P(COLA.g), ...MANOS.juntas, ...mz(E_.amable, ojea(g, 0.1, 0)) }], [T.gira + 0.25, { giro: COLA.g[2] - 0.35, ...mz(E_.curioso, ojea(mira(COLA.g[0], COLA.g[1], COLA.g[2] - 0.35, MP, 0.9), 0, 0)) }, 0.25]]); }
    if (pa === "Q2") { const g = mira(...COLA.g, [0, -0.1]); return poner(graciela, t, [[T.q2, { ...P(COLA.g), inclina: 0.05, ...pide, ...mz(E_.amable, ojea(g, 0.18, 0)) }], [fin("g1b") + 0.35, { ...MANOS.juntas, inclina: 0.03, ...mz(E_.curioso, ojea(g, 0.2, 0.1)) }, 0.3], [T.m15 + 0.35, { inclina: 0, ...mz(E_.curioso, ojea(mira(...COLA.g, MP, 0.8), 0, 0)) }, 0.25], [fin("m15") + 0.15, mz(E_.contento, ojea(mira(...COLA.g, MP, 0.8), 0, 0.06)), 0.2]], [["g1b", "g1"]]); }
    if (pa === "Q4b") { const g = mira(...Q4.g, SILLA); return poner(graciela, t, [[T.q4b, { ...P(Q4.g), inclina: 0.06, ...pide, ...mz(E_.amable, ojea(g, 0.14, 0)) }], [fin("g1c") + 0.3, { ...MANOS.juntas, inclina: 0, ...mz(E_.amable, ojea(g, 0.08, 0.06)) }, 0.3], [T.m19 + 0.5, mz(E_.contento, ojea(g, 0.08, 0.1)), 0.3]], [["g1c", "g1"]]); }
    return null;
  },
  nacho(t, pa) {
    if (pa === "P1b") { const e = eio(sg(t, T.p1b - 0.2, T.p1b + 0.5)), g = mira(...COLA.n, [COLA.s[0], COLA.s[1]], 0.8), p = poner(nacho, t, [[T.p1b, { ...P(COLA.n), ...MANOS.costado, ...mz(E_.curioso, ojea(g, 0, 0.04)) }], [T.s4 + 0.25, mz(E_.contento, ojea(g, 0.05, 0)), 0.2]], [["n3", "n3"]]); p.x = lerp(COLA.n[0] - 1.15, COLA.n[0], e); p.giro = lerp(1.15, COLA.n[2], e); p.cabeza.giro = lerp(0.1, p.cabeza.giro, e); p.paso = Math.min(1, 2 * (1 - e)) * 0.9; return p; }
    if (pa === "P2" || pa === "Q1") { const a = pa === "P2" ? "n5" : "n5b"; return poner(nacho, t, [[0, { ...P(DN), inclina: 0.05, ...MANOS.costado, ...mz(E_.curioso, ojea(0.2, 0, 0.05)) }], [fin(a) + 0.5, mz(E_.curioso, { boca: { sonrisa: 0.3 } }, ojea(0.22, 0, -0.03)), 0.3]], [[a, "n5"]]); }
    if (pa === "P3") { const g = mira(...COLA.n, [COLA.s[0], COLA.s[1]], 0.8); return poner(nacho, t, [[T.p3, { ...P(COLA.n), inclina: 0.03, ...MANOS.costado, ...mz(E_.desconfia, ojea(g, 0, 0.1)) }], [T.s9 + 0.9, mz(E_.curioso, ojea(g, 0, 0.0)), 0.25], [T.gira + 0.25, mz(E_.curioso, ojea(mira(...COLA.n, MP), 0, 0)), 0.25]], [["n8", "n8"]]); }
    if (pa === "Q4b") { const g = mira(...Q4.n, SILLA); return poner(nacho, t, [[T.q4b, { ...P(Q4.n), ...MANOS.costado, ...mz(E_.contento, ojea(g, 0.05, 0)) }], [T.n18 - 0.05, { ...MANOS.costado, manoD: [-0.36, 0.5, 0.3], dedoD: 1, codoD: [-0.9, -0.6, 0], ...mz(E_.curioso, ojea(g, 0.06, 0.08)) }, 0.2], [fin("n18") + 0.3, { manoD: BRAZOS.costado.manoD, dedoD: 0, ...mz(E_.curioso, ojea(g, 0.06, 0.08)) }, 0.25], [T.m19 + 0.5, mz(E_.contento, ojea(g, 0.05, 0.03)), 0.3]], [["n18", "n18"]]); }
    return null;
  },
  sole(t, pa) {
    if (pa === "P1b") return poner(sole, t, [[0, { ...P(COLA.s), ...MANOS.costado, ...mz(E_.amable, ojea(-0.05)) }], [T.n3 + 0.34, mz(E_.curioso, ojea(mira(...COLA.s, [COLA.n[0], COLA.n[1]], 0.75), 0, 0.03)), 0.24], [T.s4 - 0.14, { ...MANOS.costado, manoI: [0.34, 1.02, 0.1], dedoI: 1, codoI: [1, -0.4, -0.1], ...mz(E_.contento, ojea(mira(...COLA.s, [COLA.n[0], COLA.n[1]], 0.75), 0, -0.04)) }, 0.18]], [["s4", "s4", 0.8]]);
    if (pa === "P2s") return poner(sole, t, [[0, { ...P(DN), inclina: 0.05, ...MANOS.costado, ...mz(E_.curioso, ojea(0.2, 0, 0.05)) }]]);
    if (pa === "P3") { const g = mira(...COLA.s, [COLA.n[0], COLA.n[1]], 0.75); return poner(sole, t, [[T.p3, { ...P(COLA.s), ...MANOS.jarras, ...mz(E_.amable, ojea(g, 0, 0)) }], [T.s9 + 0.15, { ...MANOS.costado, ...mz(E_.sincero, ojea(g, 0, -0.06)) }, 0.25], [T.s9 + 1.0, mz(E_.curioso, ojea(g * 0.5, -0.03, 0)), 0.3], [T.gira + 0.25, mz(E_.curioso, ojea(mira(...COLA.s, MP), 0, 0)), 0.25]], [["s9", "s9"]]); }
    if (pa === "Q2b" || pa === "Q2c") { const C = [COLA.g[0] + 0.02, COLA.g[1], COLA.g[2]], g = mira(...C, SILLA); return poner(sole, t, [[T.q2b, { ...P(C), ...MANOS.juntas, ...mz(E_.amable, ojea(g, 0.1, 0)) }], [T.para + 0.35, mz(E_.feliz, ojea(g, 0.02, 0.05)), 0.25]]); }
    if (pa === "Q4b") { const g = mira(...Q4.s, SILLA); return poner(sole, t, [[T.q4b, { ...P(Q4.s), ...MANOS.jarras, ...mz(E_.contento, ojea(g, 0.05, 0)) }], [T.m19 + 0.4, mz(E_.feliz, { boca: { abierta: 0 } }, ojea(g, 0.05, -0.05)), 0.3]]); }
    return null;
  },
  walter(t, pa) {
    if (pa === "P4") { const a = T.w11 - 0.42, e = eo(sg(t, a, T.w11 + 0.1)); if (t < a) return null; const C = [0.92, -0.35, -0.8], p = poner(walter, t, [[0, { ...P(C), ...MANOS.costado, ...mz(E_.contento, ojea(mira(...C, MP, 0.6), 0, 0.04)) }], [fin("w11") + 0.3, mz(E_.curioso, ojea(mira(...C, MP, 0.6), 0, 0.06)), 0.25]], [["w11", "w11"]]); p.x = lerp(2.6, C[0], e); p.paso = (1 - e) * 0.9; return p; }
    if (pa === "P4d") return poner(walter, t, [[0, { ...P(DW), inclina: 0.05, ...MANOS.costado, ...mz(E_.curioso, ojea(-0.25, 0, 0.04)) }], [fin("m7b") - 0.1, mz(E_.contento, ojea(-0.25, 0, 0)), 0.25]]);
    return null;
  },
  mauro(t, pa) {
    if (enDos(pa)) {
      const B = { ...P(DM) };
      if (pa === "Q1") { const p = poner(mauro, t, [[P2, { ...B, ...MANOS.costado, ...mz(E_.amable, ojea(-0.4)) }], [fin("n5b") + 0.02, mz(E_.seco, ojea(-0.85, 0, 0)), 0.14], [fin("n5b") + 0.2, mz(E_.seco, ojea(0.6, 0, 0)), 0.14], [T.frena + 0.08, { ...MANOS.palmas, inclina: -0.05, ...mz(E_.feliz, { boca: { abierta: 0 } }, ojea(-0.22, -0.03, 0.05)) }, 0.16], [fin("m13") + 0.1, mz(E_.contento, ojea(-0.2, 0, -0.04)), 0.25]], [["m13", "m13"]]); return p; }
      if (pa === "P2" && t < T.m6 - 0.3) return poner(mauro, t, [[0, { ...B, ...MANOS.costado, ...mz(E_.amable, ojea(-0.4)) }], [fin("n5") + 0.02, mz(E_.seco, ojea(-0.85, 0, 0)), 0.14], [fin("n5") + 0.2, mz(E_.seco, ojea(0.6, 0, 0)), 0.14]]);
      const a = pa === "P2" ? T.m6 : pa === "P2s" ? T.m6b : T.m6c, p = completar0({ ...B, ...gestoTres(t - a) }); if (pa === "P2") { const k = eio(sg(t, T.m6 - 0.3, T.m6 - 0.12)); p.cabeza.giro = lerp(0.6, p.cabeza.giro, k); p.ojos.x = lerp(0.54, p.ojos.x, k); if (t > T.m7 - 0.05) { p.ojos.guiño = 0; p.cabeza.asiente += 0.05 * bump(t, T.m7 + 0.45, 0.2, 0.3); } }
      p.t = t; bocaVoz(p, t, a, ENV.m6, 0.55); if (pa === "P2") bocaVoz(p, t, T.m7, ENV.m7, 0.55); return p;
    }
    if (pa === "P3") return poner(mauro, t, [[T.p3, { ...P(MP), ...MANOS.costado, ...mz(E_.amable, ojea(0.25)) }], [T.gira + 0.5, mz(E_.apuro, ojea(0.3, 0, 0)), 0.2], [T.m10 - 0.02, { manoD: [-0.22, 0.36, 0.34], dedoD: 1, codoD: [-0.9, -0.8, 0], manoI: [0.22, 0.36, 0.34], dedoI: 1, codoI: [0.9, -0.8, 0], ...mz(E_.sincero, ojea(0.3, 0, 0.06)) }, 0.2], [T.rot + 0.1, mz(E_.apuro, { boca: { abierta: 0 } }, ojea(0.32, 0.03, 0)), 0.25], [T.rotc + 0.15, { ...MANOS.costado, ...mz(E_.verguenza, { ojos: { abiertos: 0.95, x: 0, y: 0.1 } }, { cabeza: { giro: -0.3, asiente: 0.04, ladea: 0.04 } }) }, 0.3]], [["m10", "m10"]]);
    if (pa === "P4") return poner(mauro, t, [[T.p4, { ...P(MP), ...MANOS.costado, ...mz(E_.poker, ojea(-0.1)) }], [T.p4 + 0.9, mz(E_.poker, ojea(0.45, 0, 0)), 0.4], [T.w11 + 0.2, mz(E_.poker, ojea(0.65, 0, 0)), 0.25], [fin("w11") + 0.3, mz(E_.rendido, ojea(0.25, 0.05, 0)), 0.3], [T.m12 + 0.1, mz(E_.rendido, ojea(0.6, 0.02, 0.05)), 0.2]], [["m12", "m12"]]).andar(t);
    if (pa === "P4d") { const d = t - T.m7b, p = completar0({ ...P(DW2), ...gestoTres(d + 0.72) }); p.cabeza.giro = 0.3; p.ojos.x = 0.3; p.manoI = CO_I0; p.dedoI = 0; p.manoD = [-0.285, 0.6, 0.34]; p.dedoD = 1; p.codoD = [-0.9, -0.9, 0]; { const e = eo(sg(t, T.p4d, T.p4d + 0.28)); p.x = DW2[0] - 0.1 * (1 - e); p.paso = (1 - e) * 0.8; } const k = eio(sg(t, fin("m7b") + 0.0, fin("m7b") + 0.16)); p.cabeza.giro = lerp(0.3, -DW2[2] + 0.02, k); p.ojos.x = lerp(0.3, 0, k); p.boca.sonrisa = lerp(p.boca.sonrisa, 0.05, k); p.cejas.alto = lerp(0.3, 0.7, k); p.t = t; bocaVoz(p, t, T.m7b, ENV.m7, 0.55); return p; }
    if (pa === "Q2") return poner(mauro, t, [[T.q2, { ...P(MP), ...MANOS.costado, ...mz(E_.seco, ojea(0.4)) }], [fin("g1b") + 0.3, mz(E_.seco, ojea(0.05, 0.06, 0)), 0.3], [T.m15 - 0.05, mz(E_.poker, ojea(0.5, 0, 0)), 0.25]], [["m15", "m15"]]);
    if (pa === "Q2b") return poner(mauro, t, [[T.q2b, { ...P(MP), ...MANOS.jarras, ...mz(E_.amable, ojea(0.35)) }], [T.para + 0.5, mz(E_.contento, ojea(0.2)), 0.3]]);
    if (pa === "C") return poner(mauro, t, [[T.c, { ...P(MC), ...MANOS.costado, manoD: [-0.3, 0.46, 0.3], codoD: [-0.9, -0.7, 0], dedoD: 1, ...mz(E_.amable, { boca: { sonrisa: 0.6 } }, ojea(0, 0, 0.04)) }], [T.palabra + 0.1, mz(E_.contento, ojea(0, 0.05, -0.03)), 0.25], [T.palabra + 1.0, { manoD: [-0.32, 0.4, 0.3], ...mz(E_.contento, ojea(0.02, 0, 0.05)) }, 0.4]], [["m20", "m20"]]);
    return null;
  },
  mauroS(t, pa) {
    if (pa === "Q4") { const e = eo(sg(t, T.q4, T.q4 + 0.62)), C = [0.8, 0.25, -0.2], p = poner(mauroS, t, [[T.q4, { ...P(C), ...MANOS.costado, ...mz(E_.amable, ojea(-0.35, 0, 0)) }], [T.q4 + 0.5, mz(E_.seco, ojea(-0.8, 0, 0)), 0.2], [T.q4 + 0.82, mz(E_.seco, ojea(0.75, 0, 0)), 0.24], [T.m16 + 0.12, mz(E_.feliz, { boca: { abierta: 0 } }, ojea(0.2, 0, 0.05)), 0.22]], [["m16", "m16", 0.7]]); p.x = lerp(1.75, C[0], e); p.paso = (1 - e) * 0.9; return p; }
    if (pa === "Q4b") { const S = { ...sentadoEn(mauroS) }; const p = poner(mauroS, t, [[T.q4b, { ...S, ...mz(E_.esfuerzo, { boca: { abierta: 0.1 } }, ojea(-0.18, 0.1, 0)) , respira: 2.2 }], [T.g1c + 0.5, mz(E_.apuro, { ojos: { tension: 0.1 }, boca: { sonrisa: 0, abierta: 0 } }, ojea(-0.2, 0, 0)), 0.14], [T.m17 - 0.04, mz(E_.apuro, { ojos: { tension: 0.15 } }, ojea(-0.2, 0, 0)), 0.1], [T.n18 + 0.5, mz(E_.apuro, { ojos: { tension: 0.1, x: 0.5 }, boca: { sonrisa: -0.1 } }, ojea(-0.1, 0, 0)), 0.2], [T.m19 - 0.35, mz(E_.sincero, { boca: { sonrisa: 0 } }, ojea(-MG, 0.03, 0)), 0.3], [T.rep + 0.2, { inclina: -0.16, ...mz(E_.esfuerzo, { ojos: { abiertos: 0.8, tension: 0.7 }, cejas: { alto: -0.2, ang: 0.1 }, boca: { sonrisa: -0.1, abierta: 0.22, ancho: 1.1 } }, ojea(-MG, 0.05, 0)) }, 0.16], [T.clanc + 0.12, { inclina: -0.08, ...mz(E_.sincero, { boca: { sonrisa: 0.15 } }, ojea(-MG, 0.0, 0.05)) }, 0.12]], [["m17", "m17", 0.6], ["m19", "m19", 0.65]]); return p; }
    return null;
  },
};
const MC = [0.62, 0.95, 0], DW2 = [0.72, 0.5, 0.25], DW = [1.62, 0.66, -0.72];   // el cierre · P4d: Mauro y Walter de cerca
const Q4 = { g: [0.81, 0.4, -0.42], n: [0.5, -1.75, -0.2], s: [-0.26, -2.2, 0.1], l: [-0.79, -1.2, 0.4] };
const completar0 = (p) => { const q = poseEn(0, [[0, p]]); return q; };
const SENTADO = (pa) => (enP1(pa) || pa === "P3" || pa === "Q2b" ? leandro : pa === "Q4b" ? mauroS : null);
// las piernas: cuánto están estiradas (0 abajo, 1 rectas)
function subida(t, pa) { if (pa !== "Q4b") return 0; const a = T.rep + 0.04, up = eio(sg(t, a, a + 0.4)), ba = ei(sg(t, T.clanc - 0.11, T.clanc)), reb = t > T.clanc ? 0.07 * Math.max(0, Math.sin((t - T.clanc) * 26)) * Math.exp(-(t - T.clanc) * 16) : 0; return 0.84 * up * (1 - ba) * (1 + 0.025 * Math.sin(t * 74) * up) + reb; }
// ---- los de relleno, horneados ----
const HORNO = {};
function hornear() {
  for (const p of RELLENO) { const n = p.cfg.nombre; p.poner({ x: 0, z: 0, giro: 0, ...BRAZOS[p.br], ...E_.amable, cabeza: { giro: 0, asiente: 0, ladea: 0 }, t: 0 }); p.raiz.updateMatrixWorld(true); const cu = p.cuerpo, ca = p.cabeza; fusionar(ca); fusionar(cu, [ca]); fusionar(p.raiz, [cu]); HORNO[n] = p; }
}
function ponerRelleno(t, pa) {
  for (const n in HORNO) HORNO[n].raiz.visible = false;
  const pon = (n, c, giro = 0, asiente = 0, torso = 0) => { const p = HORNO[n]; p.raiz.visible = true; p.raiz.position.set(c[0], 0, c[1]); p.raiz.rotation.y = c[2]; p.cuerpo.rotation.y = torso; p.cabeza.rotation.set(asiente, giro, 0, "YXZ"); };
  const mec = (i) => 0.05 * Math.sin(t * 0.9 + i * 2);
  if (pa === "P1b") { pon("A", COLA.a, mira(...COLA.a, SILLA, 0.5) + mec(0)); pon("B", COLA.b, mira(...COLA.b, [COLA.s[0], COLA.s[1]], 0.4) + mec(1)); }
  if (pa === "P3") { const k = eio(sg(t, T.gira, T.gira + 0.25)); [["A", COLA.a], ["B", COLA.b], ["C", COLA.c], ["D", COLA.d]].forEach(([n, c], i) => { const g = mira(...c, MP, n === "B" ? 0.72 : 1.15); pon(n, c, lerp(mira(...c, SILLA, 0.4) + mec(i), g * 0.75, k), 0, g * 0.25 * k); }); }
  if (enDos(pa)) { pon("A", [DX - 0.07, -3.15, -0.3], -0.15 + mec(2)); }
}
