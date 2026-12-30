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
  espejo: cara({ abiertos: 0.95, tension: 0.25 }, { alto: 0.35, ang: 0.55 }, { sonrisa: -0.22, ancho: 0.9 }),         // no se ve cambios: desilusión, sin enojo
  seguro: cara({ abiertos: 1 }, { alto: 0.3, ang: 0.05 }, { sonrisa: 0.3 }),
  sorprendido: cara({ abiertos: 1 }, { alto: 0.95, ang: 0.3 }, { sonrisa: -0.05, abierta: 0.1, ancho: 0.82 }),
  piensa: cara({ abiertos: 1, x: 0.35, y: 0.9 }, { alto: 0.75, ang: 0.15, asim: 0.4 }, { sonrisa: -0.1, ancho: 0.8 }),
  asombro: cara({ abiertos: 1 }, { alto: 1.0, ang: 0.4 }, { sonrisa: -0.12, abierta: 0.22, ancho: 0.85 }),
  resigna: cara({ abiertos: 0.88, tension: 0.35 }, { alto: 0.4, ang: 0.7 }, { sonrisa: -0.12, ancho: 0.9 }),
  seco: cara({ abiertos: 0.86 }, { alto: 0.1, asim: 0.6 }, { sonrisa: 0.12, ancho: 0.9 }),
};
const LEJOS = { x: 500, z: 500 };
const fuera = (t, n) => { const p = poseEn(t, [[0, { x: LEJOS.x + n * 1.5, z: LEJOS.z, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p; };
const lerp3 = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
const fin = (k) => T[k] + (LEN[k] ?? LEN[k.slice(0, -1)]);
const bump = (t, tn, a = 0.4, b = 0.4) => (t < tn - a || t > tn + b ? 0 : 0.5 + 0.5 * Math.cos((Math.PI * (t - tn)) / (t < tn ? a : b)));
// flexión: la raíz baja y los pies quedan en el piso (IK)
function flexiona(p, u, hondo = 0.27) { const d = hondo * u; p.y = (p.y || 0) - d; p.pies = { I: [0.03, d], D: [0.03, d] }; return p; }
// una serie de escalones con ease: [[t, v, dur]]
const via = (t, v0, L) => { let v = v0; for (const [ti, w, d = 0.3] of L) { if (t <= ti - d) break; v = lerp(v, w, eio(sg(t, ti - d, ti))); } return v; };
// ---- dónde está cada uno ----
const N0 = { x: -0.12, z: 0, giro: 0 }, M0 = { x: 0.68, z: -0.95, giro: -0.14 }, BX = -0.12, BZ = 0.27;
const JUNTOS = (pa) => pa === "P2" || /^Q4[bcde]/.test(pa);   // el plano medio: los dos a la misma profundidad, con el "40" entre medio
const bxDe = (pa) => (JUNTOS(pa) ? -0.3 : BX), MJ = { x: 0.5, z: -0.32, giro: -0.05 };
// =====================================================================================================
// LA BARRA: cuál es, dónde está y quién la tiene (de: "n" Nacho, "m" Mauro, null: en los apoyos)
// =====================================================================================================
const enEspejo = (t, a) => via(t, 0, [[a + 0.75, 0.13, 0.5], [a + 1.6, -0.1, 0.6], [a + 2.4, 0, 0.5]]);   // se mira de un lado y del otro, sin que le pese
const suelta = () => T.pum - 0.24;     // abre las manos: caída libre de casi 30 cm
function barra(t, pa) {
  const B = (kg, y, de, o = {}) => ({ kg, x: BX, y, z: BZ, ry: 0, rz: 0, de, ...o });
  // la mueve con soltura mientras habla (en "Cuatro meses." la sube como si nada)
  const aire = (a, L) => B(40, YH + 0.012 * Math.sin(t * 2.6) + 0.07 * L.reduce((m, tn) => Math.max(m, bump(t, tn, 0.22, 0.3)), 0), "n", { x: bxDe(pa), ry: enEspejo(t, a), rz: 0.02 * Math.sin(t * 1.9) });
  if (t < T.p3f) return aire(T.n1, [T.n3 + 0.2, T.n5 + 0.75, T.n8 + 0.4]);
  if (pa === "P3f") { const u = eo(sg(t, T.p3f - 0.1, T.p3f + 0.3)); return B(20, YA + 0.045 * u + 0.004 * Math.sin(t * 43), "n", { rz: 0.018 * Math.sin(t * 37) + 0.012 * Math.sin(t * 5), x: BX + 0.004 * Math.sin(t * 51) }); }
  if (pa === "P4") { const u = sg(t, suelta(), T.pum); return B(40, lerp(YH, YP, u * u) + 0.035 * bump(t, T.pum + 0.09, 0.07, 0.1), t < suelta() ? "n" : null, { rz: 0.012 * bump(t, T.pum + 0.16, 0.06, 0.12) }); }
  if (t < P1) {
    if (t >= T.una && t < T.dos - 0.12) return B(40, YP, "m1", { rz: 0.0015 * Math.sin(t * 60) });
    if (t >= T.dos - 0.12 && t < T.cae + 0.16) { const u = eo(sg(t, T.dos + 0.04, T.cae - 0.1)) * (1 - ei(sg(t, T.cae - 0.08, T.cae))); return B(40, YP + 0.045 * u + 0.012 * bump(t, T.cae + 0.07, 0.05, 0.08), "m", { rz: u * (0.03 * Math.sin(t * 9) + 0.012 * Math.sin(t * 41)) }); }
    return B(40, YP, null); }
  if (/^Q1/.test(pa)) return B(20, YA, null);
  if (/^Q2/.test(pa)) { const [kg, a, tr, y] = pa === "Q2" ? [25, T.q2, 0.006, 0.46] : pa === "Q2b" ? [30, T.q2b, 0.002, 0.52] : [35, T.q2c, 0, 0.57]; return B(kg, y - 0.05 * (1 - eo(sg(t, a - 0.12, a + 0.3))) + tr * 0.5 * Math.sin(t * 43), "n", { rz: tr * 2 * Math.sin(t * 37) }); }
  if (/^Q4/.test(pa)) return aire(T.n1c - 0.4, []);
  if (pa === "C") return B(20, 0.82 + 0.012 * Math.sin((t - T.c) * 5) + 0.003 * Math.sin(t * 43), "m", { x: 0, z: 0.86, rz: 0.012 * Math.sin(t * 31) });
  return B(0, YA, null);
}
// las manos van a la barra. lados: "ID", "D". Devuelve la pose con las muñecas en su lugar y deja anotado dónde va cada garra
const SEP = 0.215, CELP = V3(0.16, 1.02, 0.08);   // CELP: dónde está el celular que le alcanza (Q1b)
function agarrar(per, p, B, lados = "ID", sep = SEP, u = 1) {
  per.agarre = per.agarre || {}; per.poner(p); per.raiz.updateMatrixWorld(true);
  for (const l of lados) { const s = l === "I" ? 1 : -1, X = s * sep, g = V3(B.x + X * Math.cos(B.ry), B.y + X * Math.sin(B.rz), B.z - X * Math.sin(B.ry)), m = per.cuerpo.worldToLocal(g.clone().add(V3(0, 0.115, -0.012)));
    p["mano" + l] = lerp3(p["mano" + l], [m.x, m.y, m.z], u); p["dedo" + l] = 0; if (u > 0.98) per.agarre[l] = { g, ry: B.ry, rz: B.rz }; }
  return p;
}
// suelta la barra: los puños salen de donde la agarraban y van a los costados, apenas abiertos hacia afuera (sin palma)
function soltar(per, p, B, k) {
  agarrar(per, p, B); per.agarre = null; const u = eio(k), a = 0.05 * Math.sin(Math.PI * u);
  for (const [l, i] of [["I", 1], ["D", -1]]) { const m = lerp3(p["mano" + l], BRAZOS.costado["mano" + l], u); m[0] += i * a; p["mano" + l] = m; }
  if (u < 0.8) { per.poner(p); per.raiz.updateMatrixWorld(true); per.agarre = {}; for (const l of "ID") { const w = per.mano(l).getWorldPosition(new THREE.Vector3()); per.agarre[l] = { g: w.sub(V3(0, 0.115, -0.012)), ry: 0, rz: 0 }; } }   // el mismo puño del agarre hasta que el brazo cuelga
  return p; }
const AF = { codoI: [0.7, -0.2, -0.7], codoD: [-0.7, -0.2, -0.7] };
const cansancio = (t, pa) => (pa === "P3f" ? 1 : /^Q1/.test(pa) ? 0.75 : pa === "Q2" ? 0.4 : pa === "Q2b" ? 0.15 : 0);
// =====================================================================================================
// NACHO
// =====================================================================================================
function poseNacho(t, pa, B) {
  const base = { ...N0, ...aC(0, 0, 0), ...BRAZOS.costado, ...AF, respira: 0.8 };
  if (t < T.p3f || /^Q4/.test(pa)) {
    const q = t >= P2, n1 = q ? T.n1c - 0.4 : T.n1, g = enEspejo(t, n1);
    const claves = [[0, { ...base, ...aC(0.0, 0.03, 0.02), ...E_.espejo }], [n1 + 0.8, { ...aC(-0.2, 0.08, 0.05), ojos: { ...E_.espejo.ojos, x: -0.35, y: -0.3 } }, 0.45], [n1 + 1.6, { ...aC(0.12, 0.08, -0.05), ojos: { ...E_.espejo.ojos, x: 0.35, y: -0.3 } }, 0.6], [n1 + 2.3, { ...aC(0, 0.0, 0.05), ...E_.espejo, cejas: { alto: 0.55, ang: 0.8, asim: 0 } }, 0.4]];
    if (!q) claves.push(
      [T.m2 + 0.4, { ...aC(0.24, -0.02, 0.05), ...E_.curioso, ojos: { abiertos: 1, tension: 0, feliz: 0, x: 0.5, y: 0 } }, 0.25],
      [T.n3 + 0.02, { ...aC(0.18, -0.05, 0.0), ...E_.seguro }, 0.2], [T.m4 + 0.4, { ...aC(0.2, -0.02, 0.08), ...E_.curioso }, 0.25],
      [T.p2, { ...aC(0.1, 0, 0.03), ...E_.curioso }, 0.01], [T.n5 - 0.06, { ...aC(0.5, 0.0, 0.0), torso: 0.24, ...E_.sorprendido }, 0.3],                     // se da vuelta hacia Mauro
      [T.p3, { ...aC(0.2, 0.0, 0.0), torso: 0, ...E_.curioso }, 0.01],
      [T.n8 - 0.02, { ...aC(0.3, -0.03, 0.06), ...E_.curioso, ojos: { abiertos: 1, tension: 0, feliz: 0, x: 0.5, y: 0.1 } }, 0.22]);
    else claves.push(
      [T.q4b, { ...aC(0.1, 0, 0.03), ...E_.seguro, ojos: { abiertos: 1, tension: 0, feliz: 0, x: 0.5, y: 0 } }, 0.01],
      [T.n15 + 0.02, { ...aC(0.24, -0.03, 0.0), ...E_.seguro }, 0.18],
      [T.baja + 0.25, { ...aC(0.36, 0.3, 0.05), ...E_.curioso, ojos: { abiertos: 1, tension: 0, feliz: 0, x: 0.6, y: -0.9 } }, 0.32],     // baja la vista a la barra
      [T.n17 - 0.1, { ...aC(0.4, 0.3, 0.02), ...E_.asombro, ojos: { abiertos: 1, tension: 0, feliz: 0, x: 0.6, y: -0.9 } }, 0.3],
      [T.n17 + 0.55, { ...aC(0.3, 0.12, 0.06), ...E_.asombro, ojos: { abiertos: 1, tension: 0, feliz: 0.1, x: 0.3, y: -0.4 }, boca: { sonrisa: 0.35, abierta: 0.1, ancho: 1 } }, 0.35],
      [T.n17 + 1.02, { ...aC(0.06, -0.03, 0.07), ...E_.feliz }, 0.28]);
    const p = poseEn(t, claves), bx = bxDe(pa); p.giro = g; p.x = bx - Math.sin(g) * BZ; p.z = BZ - Math.cos(g) * BZ; p.t = t; agarrar(nacho, p, B);
    if (!q) for (const k of ["n1", "n3", "n5", "n8"]) bocaVoz(p, t, T[k], ENV[k], 0.65); else { bocaVoz(p, t, T.n1c, ENV.n1c, 0.65); bocaVoz(p, t, T.n15, ENV.n15, 0.65); bocaVoz(p, t, T.n17, ENV.n17, 0.6); }
    if (!q && t < 0.12) p.boca.abierta = Math.max(p.boca.abierta, 0.4);   // el cuadro 0 ya habla
    return p;
  }
  if (pa === "P3f") {
    const p = poseEn(t, [[T.p3f, { ...base, inclina: 0.3, ...aC(0.04, -0.12, 0.05), ...E_.esfuerzo, ojos: { abiertos: 0.8, tension: 0.6, feliz: 0, x: 0, y: 0 }, cejas: { alto: 0.35, ang: 0.95, asim: 0 }, respira: 2 }],
      [T.n10 - 0.05, { ...aC(0.2, -0.16, 0.1), ojos: { abiertos: 0.95, tension: 0.6, feliz: 0, x: 0.5, y: 0.2 } }, 0.2]]);
    flexiona(p, 0.38 - 0.04 * Math.sin(t * 7)); p.x += 0.004 * Math.sin(t * 47); p.ladea = 0.012 * Math.sin(t * 41); p.cabeza.ladea += 0.02 * Math.sin(t * 39);
    p.t = t; agarrar(nacho, p, B); bocaVoz(p, t, T.n10, ENV.n10, 0.6); return p;
  }
  if (pa === "P4") {
    const p = poseEn(t, [[T.p4, { ...base, ...aC(0.0, 0.03, 0.0), ...E_.poker }], [T.pum + 0.2, { ...aC(0, 0, 0.0), ...E_.resigna }, 0.2], [T.n11 + 0.02, { ...aC(0.12, 0.0, 0.07), ...E_.resigna }, 0.2], [T.n11 + 0.8, { ...aC(0.0, 0.06, -0.03) }, 0.3], [T.sale + 0.2, { ...aC(-0.2, 0.06, 0.0) }, 0.25]]);
    // sale: medio paso atrás y por detrás de la barra, hacia la izquierda
    const w = sg(t, T.sale - 0.16, T.p4r + 0.06); if (w > 0) { p.z = lerp(0, -0.5, eo(sg(w, 0, 0.4))); p.x = BX - 1.7 * Math.pow(sg(w, 0.2, 1), 1.4); p.giro = -1.25 * eio(sg(w, 0.05, 0.45)); p.paso = 0.85 * sg(w, 0, 0.15); }
    p.t = t; if (t < suelta()) agarrar(nacho, p, B); else soltar(nacho, p, { x: BX, y: YH, z: BZ, ry: 0, rz: 0 }, sg(t, suelta(), suelta() + 0.2));
    bocaVoz(p, t, T.n11, ENV.n11, 0.6); return p;
  }
  if (t < P1) return fuera(t, 0);
  if (/^Q1/.test(pa)) {
    const p = poseEn(t, [[P2, { ...base, x: N0.x, z: -0.42, inclina: 0.2, ...aC(0.1, 0.02, 0.05), ...E_.agotado, manoI: [0.2, 0.0, 0.24], manoD: [-0.2, 0.0, 0.24], codoI: [1, 0.1, -0.3], codoD: [-1, 0.1, -0.3], respira: 3 }],
      [T.q1b, { inclina: 0.04, ...aC(0.36, 0.1, 0.05), ...E_.curioso, ojos: { abiertos: 1, tension: 0.2, feliz: 0, x: 0.5, y: -0.4 }, manoI: [0.24, 0.24, 0.3], codoI: [0.9, -0.5, 0] }, 0.01], [T.m14 + 0.3, { ...aC(0.36, 0.0, 0.03), ...E_.curioso, cejas: { alto: 0.8, ang: 0.3, asim: 0 } }, 0.25]]);
    if (pa === "Q1b") p.x = -0.27; flexiona(p, pa === "Q1b" ? 0 : 0.22); p.t = t; if (pa === "Q1b") { p.codoI = [-0.3, -1, 0]; manoA(nacho, p, V3(CELP.x - 0.075, CELP.y - 0.125, CELP.z + 0.0), 1, "I"); }   // llega a tocar el celular
    bocaVoz(p, t, T.n13, ENV.n13, 0.65); return p;
  }
  if (/^Q2/.test(pa)) {
    const n = pa === "Q2" ? 0 : pa === "Q2b" ? 1 : 2, a = [T.q2, T.q2b, T.q2c][n];
    const p = poseEn(t, [[a, { ...base, inclina: [0.2, 0.1, 0.0][n], ...aC(0, [-0.08, -0.04, -0.03][n], [0.05, 0.0, 0.03][n]), ...[E_.esfuerzo, E_.firme, E_.contento][n] }]]);
    const u = 1 - eo(sg(t, a - 0.12, a + 0.3)); flexiona(p, [0.22, 0.1, 0.02][n] + 0.14 * u); p.inclina += 0.06 * u; if (!n) p.ladea = 0.008 * Math.sin(t * 41); p.t = t; agarrar(nacho, p, B); return p;
  }
  if (pa === "Q5") {
    const p = poseEn(t, [[T.q5, { ...base, x: -0.32, z: -0.4, giro: 0.12, ...aC(0.1, 0.0, 0.03), ...E_.contento }],
      [T.n18 + 0.05, { ...aC(0.3, 0.0, 0.05), ...E_.contento, ojos: { abiertos: 1, tension: 0, feliz: 0.1, x: 0.5, y: 0 } }, 0.2], [T.m19 + 0.3, { ...aC(0.2, 0.0, 0.0), ...E_.curioso, ojos: { abiertos: 1, tension: 0, feliz: 0, x: 0.5, y: 0 } }, 0.25],
      [T.n20 + 0.02, { ...aC(0.36, 0.0, 0.1), ...E_.curioso, cejas: { alto: 0.75, ang: 0.35, asim: 0 }, ojos: { abiertos: 1, tension: 0, feliz: 0, x: 0.5, y: 0 } }, 0.18], [T.m21 + 1.55, { ...aC(0.3, 0.0, -0.05), ...E_.picaro, ojos: { abiertos: 1, tension: 0, feliz: 0.1, x: 0.5, y: 0 } }, 0.3]]);
    p.t = t; bocaVoz(p, t, T.n18, ENV.n18, 0.65); bocaVoz(p, t, T.n20, ENV.n20, 0.6); return p;
  }
  if (pa === "C") { const p = poseEn(t, [[T.c, { ...base, x: -0.8, z: -0.75, giro: 0.36, ...aC(0.05, 0.22, 0.04), ...E_.lee, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 }, manoI: [0.12, 0.47, 0.34], manoD: [-0.05, 0.44, 0.36], codoI: [0.9, -0.6, 0], codoD: [-0.9, -0.6, 0] }], [T.palabra + 0.7, { ...aC(0.12, 0.02, 0.04), ...E_.contento }, 0.35]]); p.t = t; return p; }
  return fuera(t, 0);
}
// =====================================================================================================
// MAURO
// =====================================================================================================
const ESPERA = { ...BRAZOS.costado, manoD: [-0.27, 0.02, 0.1] };
function poseMauro(t, pa, B) {
  const base = { ...M0, ...aC(-0.08, 0, 0), ...ESPERA, respira: 1 };
  if (t < T.p3f || /^Q4/.test(pa)) {
    const q = t >= P2, J = JUNTOS(pa) ? MJ : {};
    const claves = [[0, { ...base, ...aC(-0.2, 0.03, 0.02), ...(q ? E_.amable : E_.firme), ojos: { abiertos: 1, tension: 0, feliz: 0, x: -0.4, y: 0 } }]];
    if (!q) claves.push(
      [T.m2 - 0.02, { ...aC(-0.12, 0.0, 0.03), ...E_.curioso }, 0.25], [T.n3 + 0.45, { ...aC(-0.1, 0.0, 0.0), ...E_.poker }, 0.2], [T.m4 - 0.02, { ...aC(-0.16, 0.03, -0.05), ...E_.curioso }, 0.16],
      [T.p2, { ...aC(-0.1, 0.0, 0.0), ...E_.poker, ojos: { abiertos: 1, tension: 0, feliz: 0, x: -0.4, y: 0 } }, 0.01],
      [T.m6 - 0.06, { ...aC(-0.5, 0.0, 0.0), torso: -0.24, ...E_.sorprendido }, 0.3],                    // el mismo gesto, para el otro lado
      [T.p3, { ...aC(-0.12, 0.0, 0.0), torso: 0, ...E_.curioso }, 0.01], [T.n8 + 0.1, { ...aC(-0.1, 0.0, 0.03), ...E_.poker }, 0.2],
      [T.p3m, { ...aC(-0.1, 0.0, 0.0), ...E_.poker }, 0.01], [T.p3m + 0.24, { ...aC(0.14, -0.26, 0.08), ...E_.piensa }, 0.2], [T.m9 + 0.02, { ...aC(0.0, 0.04, 0.0), ...E_.poker }, 0.16]);
    else claves.push(
      [T.q4b, { ...aC(-0.24, 0.0, 0.06), ...E_.picaro }, 0.01], [T.n15 + 0.3, { ...aC(-0.24, 0.02, 0.0), ...E_.contento }, 0.25],
      [T.m16 + 0.02, { ...aC(-0.24, 0.22, 0.06), ...E_.picaro, ojos: { abiertos: 0.95, tension: 0, feliz: 0.2, x: -0.5, y: -0.7 } }, 0.2],       // señala la barra con la mirada
      [T.baja + 0.5, { ...aC(-0.28, 0.05, 0.08), ...E_.picaro, ojos: { abiertos: 0.95, tension: 0, feliz: 0.2, x: -0.5, y: 0 } }, 0.3], [T.n17 + 0.6, { ...aC(-0.24, 0.0, 0.1), ...E_.feliz, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.1 } }, 0.3]);
    const p = poseEn(t, claves); Object.assign(p, J); if (pa === "P1b") Object.assign(p, { x: 0.78, z: -0.62, giro: -0.3 }); if (pa === "P3") Object.assign(p, { x: 0.66, z: -0.5, giro: -0.05 }); p.t = t;
    if (!q) for (const k of ["m2", "m4", "m6", "m7", "m9"]) bocaVoz(p, t, T[k], ENV[k], 0.6); else { bocaVoz(p, t, T.m7b, ENV.m7, 0.6); bocaVoz(p, t, T.m16, ENV.m16, 0.6); }
    return p;
  }
  if (pa === "P3f") { const p = poseEn(t, [[T.p3f, { ...base, x: 0.62, z: -0.7, inclina: 0.16, ...aC(-0.32, 0.18, 0.0), ...E_.sincero, ojos: { abiertos: 1, tension: 0.1, feliz: 0, x: -0.4, y: -0.4 }, manoI: [0.2, 0.2, 0.34], manoD: [-0.2, 0.2, 0.38], codoI: [0.9, -0.5, 0], codoD: [-0.9, -0.5, 0] }], [T.n10 + 0.75, { ...aC(-0.24, 0.05, 0.06), ...E_.poker, ojos: { abiertos: 1, tension: 0, feliz: 0, x: -0.4, y: 0 } }, 0.25]]); p.t = t; return p; }
  if (pa === "P4") {
    const p = poseEn(t, [[T.p4, { ...base, ...aC(-0.1, 0.0, 0.0), ...E_.poker }], [T.pum + 0.1, { ...aC(-0.14, 0.06, 0.0), ...E_.sorprendido, ojos: { abiertos: 1, tension: 0, feliz: 0, x: -0.3, y: -0.5 } }, 0.08], [T.n11 + 0.4, { ...aC(-0.24, 0.0, 0.0), ...E_.sincero }, 0.3],
      [T.sale + 0.3, { ...aC(-0.6, 0.0, 0.0), torso: -0.15, ...E_.sincero, manoD: [-0.3, 0.3, 0.28], codoD: [-0.9, -0.6, 0] }, 0.3]]); p.t = t; return p; }
  if (pa === "P4r") { const p = poseEn(t, [[T.p4r, { ...base, x: 0.42, z: -0.5, ...aC(-0.6, 0.0, 0.0), torso: -0.15, ...E_.sincero, manoD: [-0.3, 0.3, 0.28], codoD: [-0.9, -0.6, 0] }], [T.p4r + 0.85, { ...aC(-0.08, 0.05, 0.0), torso: 0, ...E_.resigna, ...ESPERA }, 0.4], [T.p4r + 1.5, { ...aC(-0.2, 0.3, 0.0), ...E_.curioso, ojos: { abiertos: 0.95, tension: 0, feliz: 0, x: -0.5, y: -0.8 } }, 0.35]]); p.t = t; return p; }   // lo ve irse; mira la barra
  if (t < P1) {
    // una mano, dos manos, cae, mira el 40, levanta la vista
    const p = poseEn(t, [[T.p4t, { ...base, x: BX, z: 0.02, giro: 0, ...aC(0, 0.16, 0), ...E_.firme, ...AF }], [T.una + 0.36, { ...aC(0.05, 0.05, 0.08), ...E_.curioso, ojos: { abiertos: 1, tension: 0, feliz: 0, x: -0.4, y: -0.6 } }, 0.16],     // no se movió
      [T.dos + 0.12, { ...aC(0, -0.05, 0.0), ...E_.esfuerzo, ojos: { abiertos: 0.85, tension: 0.5, feliz: 0, x: 0, y: 0 } }, 0.16], [T.cae + 0.12, { ...aC(0, 0.05, 0), ...E_.sorprendido }, 0.1],
      [T.mira + 0.2, { ...aC(0.42, 0.34, 0.0), ...E_.sorprendido, ojos: { abiertos: 1, tension: 0, feliz: 0, x: 0.5, y: -0.8 } }, 0.22], [T.m12 - 0.02, { ...aC(0.02, -0.03, 0.03), ...E_.asombro }, 0.24], [fin("m12") + 0.2, { ...aC(-0.06, -0.02, 0.08), ...E_.asombro }, 0.25]]);
    const arr = eio(sg(t, T.cae + 0.18, T.m12 - 0.05)), h = 1 - arr;
    const du = t > T.dos ? eo(sg(t, T.dos + 0.04, T.cae - 0.1)) * (1 - ei(sg(t, T.cae - 0.08, T.cae))) : 0; p.inclina = 0.42 * h - 0.1 * du; flexiona(p, (0.95 - 0.16 * du) * h); p.cabeza.asiente -= 0.3 * h;
    p.y += B.de === "m1" ? Math.max(0, Math.sin((t - T.una) * 17)) * 0.012 : 0; p.ladea = B.de === "m1" ? 0.05 * eio(sg(t, T.una, T.una + 0.2)) * (1 - eio(sg(t, T.dos - 0.2, T.dos))) : 0.02 * du * Math.sin(t * 12); p.t = t;
    if (B.de === "m1" || t < T.una) { agarrar(mauro, p, B, "D", 0.1); p.manoI = lerp3([0.3, 0.1, 0.12], [0.24, 0.02, 0.26], eio(sg(t, T.dos - 0.3, T.dos - 0.12))); } else if (B.de === "m") agarrar(mauro, p, B, "ID");
    else soltar(mauro, p, { x: BX, y: YP, z: BZ, ry: 0, rz: 0 }, sg(t, T.cae + 0.16, T.cae + 0.36));
    bocaVoz(p, t, T.m12, ENV.m12, 0.6); return p;
  }
  if (/^Q1/.test(pa)) { const b = pa === "Q1b", p = poseEn(t, [[P2, { ...base, x: 0.64, z: -0.7, giro: -0.35, ...aC(-0.3, 0.05, 0.0), ...E_.amable, manoD: [-0.2, 0.36, 0.36], codoD: [-0.9, -0.6, 0] }], [T.m14 + 0.02, { ...aC(-0.24, 0.0, 0.05), ...E_.contento }, 0.2]]); if (b) { Object.assign(p, { x: 0.5, z: -0.36, giro: -0.12 }); p.codoD = [0.3, -1, 0]; manoA(mauro, p, V3(CELP.x + 0.07, CELP.y - 0.125, CELP.z - 0.02), 1); } p.t = t; bocaVoz(p, t, T.m14, ENV.m14, 0.6); return p; }
  if (/^Q2/.test(pa)) { const n = pa === "Q2" ? 0 : pa === "Q2b" ? 1 : 2, a = [T.q2, T.q2b, T.q2c][n]; const p = poseEn(t, [[a, { ...base, ...aC([-0.32, -0.24, -0.12][n], [0.12, 0.05, 0][n], [0, 0.05, 0.08][n]), ...[E_.firme, E_.amable, E_.contento][n] }]]); p.t = t; return p; }
  if (pa === "Q5") {
    const p = poseEn(t, [[T.q5, { ...base, x: 0.42, z: -0.4, giro: -0.1, ...aC(-0.12, 0, 0.0), ...E_.contento }],
      [T.m19 - 0.04, { ...aC(0.0, -0.05, 0.03), ...E_.seguro, cejas: { alto: 0.45, ang: 0, asim: 0 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 }, aplasta: -0.012 }, 0.2],
      [T.n20 + 0.45, { ...aC(-0.12, 0.0, 0.0), ...E_.poker, aplasta: 0, ojos: { abiertos: 1, tension: 0, feliz: 0, x: -0.4, y: 0 } }, 0.2],
      [T.p5 + 0.28, { ...aC(0.0, 0.2, 0.0), ...E_.poker, ojos: { abiertos: 0.95, tension: 0, feliz: 0, x: 0, y: -0.8 } }, 0.24],              // se mira
      [T.m21 - 0.06, { ...aC(0.02, 0.0, 0.05), ...E_.sincero, cejas: { alto: 0.8, ang: 0.65, asim: 0 } }, 0.24], [fin("m21") + 0.1, { ...aC(0.0, -0.02, 0.08), ...E_.sincero, cejas: { alto: 0.9, ang: 0.7, asim: 0 }, boca: { sonrisa: 0.12, abierta: 0, ancho: 0.95 } }, 0.2]]);
    p.t = t; bocaVoz(p, t, T.m19, ENV.m19, 0.6); bocaVoz(p, t, T.m21, ENV.m21, 0.6); return p;
  }
  if (pa === "C") { const p = poseEn(t, [[T.c, { ...base, x: 0, z: 0.5, giro: 0, ...aC(0, 0.0, 0.04), ...E_.amable, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 }, codoI: [0.9, -0.6, 0], codoD: [-0.9, -0.6, 0] }], [T.palabra + 0.1, { ...aC(0, 0.04, -0.03), cejas: { alto: 0.55, ang: 0.35 } }, 0.25], [T.palabra + 1.1, { ...aC(0.0, 0.0, 0.05), cejas: { alto: 0.4, ang: 0.45 } }, 0.35]]); p.cabeza.ladea += 0.006 * Math.sin(t * 37); p.t = t; agarrar(mauro, p, B); bocaVoz(p, t, T.m22, ENV.m22, 0.6); return p; }
  return fuera(t, 1);
}
