
// =====================================================================================================
// POSES
// =====================================================================================================
const aC = (giro = 0, asiente = 0, ladea = 0.03) => ({ cabeza: { giro, asiente, ladea }, ojos: { x: giro * 0.6, y: -asiente * 0.8, abiertos: 0.95 } });
const SECO = { ...CARA.neutra, ojos: { abiertos: 0.85, tension: 0.2, feliz: 0 }, cejas: { alto: -0.05, ang: -0.1 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.8 } };
const DIGNO = { ...CARA.neutra, ojos: { abiertos: 0.9, tension: 0.1, feliz: 0.1 }, cejas: { alto: 0.25, ang: -0.05, asim: 0.3 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.9 } };
const MEDIA = { ...CARA.neutra, ojos: { abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.15, ang: 0, asim: 0.5 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.0 } };
const AMABLE = { ...CARA.sonrisa, ojos: { abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.4, ang: 0.25, asim: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } };
const DUDA = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0.15, feliz: 0 }, cejas: { alto: 0.1, ang: 0.45, asim: 0.2 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.85 } };
const OFENDIDA = { ...CARA.neutra, ojos: { abiertos: 0.9, tension: 0.25, feliz: 0 }, cejas: { alto: -0.2, ang: -0.35, asim: 0 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.8 } };
const FELIZ = { ...CARA.feliz, ojos: { abiertos: 1, tension: 0, feliz: 0.28 }, boca: { sonrisa: 1, abierta: 0, ancho: 1.15 } };
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (!env) return;
  if (t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca.abierta = Math.max(p.boca.abierta, cl(e * 1.1 - 0.05) * k); }
  if (t >= t0 - 0.05 && t < t0 + env.length / 30 + 0.05) p.ojos.abiertos = Math.max(p.ojos.abiertos, 0.88);
};
const manoMundo = (per, lado, out = new THREE.Vector3()) => { per.raiz.updateMatrixWorld(true); return per.brazos[lado === "I" ? 0 : 1].mano.getWorldPosition(out); };
function aCuerpo(per, p, w) { per.poner(p); per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
const manoA = (per, p, w, k, lado = "D") => { if (k <= 0) return; const m = aCuerpo(per, p, w); const key = lado === "D" ? "manoD" : "manoI"; p[key] = p[key].map((v, i) => lerp(v, m[i], eio(Math.min(1, k)))); };
const giroHacia = (de, a) => Math.atan2(a.x - de.x, a.z - de.z);
const MON0 = { x: -0.12, z: 0.66 }, TITO0 = { x: -0.6, z: 0.72, giro: Math.PI - 0.55 };
const LEJOS = { x: 12, z: 6 };
// los caminos (P5 y Q1): Pepe entra por el portón con la carretilla hasta la punta del mostrador; Mónica sale hacia el portón
const PE_A = { x: 1.95, z: -4.2 }, PE_B = { x: 1.75, z: -1.0 }, PE_C = { x: 1.2, z: 0.45 };
const MO_A = { x: MON0.x, z: MON0.z }, MO_B = { x: 1.15, z: 1.05 }, MO_C = { x: 2.75, z: -0.95 };
function camino(pts, u) { // u 0..1 a lo largo de una polilínea (a velocidad pareja)
  const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z); L.push(d); tot += d; }
  let s = cl(u) * tot; for (let i = 0; i < L.length; i++) { if (s <= L[i] || i === L.length - 1) { const k = L[i] ? cl(s / L[i]) : 1; return { x: lerp(pts[i].x, pts[i + 1].x, k), z: lerp(pts[i].z, pts[i + 1].z, k), dir: Math.atan2(pts[i + 1].x - pts[i].x, pts[i + 1].z - pts[i].z) }; } s -= L[i]; }
}
// ---- Gustavo ----
function poseGustavo(t) {
  const hM = giroHacia(G0, MON0);
  const base = { x: G0.x, z: G0.z, giro: 0.3, ...aC(0.2, 0.2), ...CARA.neutra, ...BRAZOS.apoyado };
  if (t < T.p5) {
    // P1-P4 · el cuaderno entre los dos: "Tu peón." · señala la firma · "Te lo descuento." y tacha el total
    const p = poseEn(t, [
      [0, { ...base, giro: 0.35, ...aC(0.1, 0.3), ...MEDIA }],
      [T.g2 - 0.08, { ...aC(0.3, 0.08, 0.06), ...DIGNO }, 0.25],
      [T.m3 + 0.5, { ...aC(0.25, 0.15), ...CARA.neutra, ojos: { abiertos: 0.95 } }, 0.3],
      [T.p3 + 0.05, { inclina: 0.14, ...aC(0.15, 0.42), ...SECO, ojos: { abiertos: 0.9, y: -0.5 } }, 0.25],
      [T.p3p, { inclina: 0.06, ...aC(0.12, 0.4), ...SECO, ojos: { abiertos: 0.9, y: -0.6 } }, 0.3],
      [T.p4 + 0.1, { inclina: 0.04, ...aC(0.3, 0.12, 0.05), ...SECO }, 0.25],
      [T.tacha - 0.15, { inclina: 0.16, ...aC(0.2, 0.42), ...SECO, ojos: { abiertos: 0.88, y: -0.6 } }, 0.2],
      [T.rotD + 0.15, { inclina: 0.06, ...aC(0.35, 0.1), ...SECO }, 0.25],
    ]);
    // el dedo en la firma (P3)
    const kS = sg(t, T.p3 - 0.05, T.g4 + 0.05) * (1 - sg(t, T.p3p + 0.2, T.p3p + 0.5));
    if (kS > 0) { manoA(gustavo, p, cuaPunto(2120, 470, 0.04), kS, "D"); p.dedoD = kS > 0.5 ? 1 : 0; }
    // el lápiz en el total (P4)
    const kL = sg(t, T.tacha - 0.3, T.tacha) * (1 - sg(t, T.rotD + 0.1, T.rotD + 0.4));
    if (kL > 0) { const u = sg(t, T.tacha, T.tacha + 0.32); manoA(gustavo, p, cuaPunto(lerp(940, 1400, u), TOTAL_Y + lerp(40, -30, u), 0.1), kL, "D"); }
    p.t = t; bocaVoz(p, t, T.g2, ENV.g2, 0.6); bocaVoz(p, t, T.g4, ENV.g4, 0.6); bocaVoz(p, t, T.g6, ENV.g6, 0.5); return p;
  }
  if (t < P2) {
    // P5-P6 · mira a Mónica que se va, a Pepe; le alcanza el cuaderno por reflejo: "Firmá acá."
    const hP = giroHacia(G0, PE_C);
    const p = poseEn(t, [
      [0, { ...base, giro: 0.6, ...aC(0.5, 0.05), ...SECO }],
      [T.p7 + 0.8, { giro: hP * 0.7, ...aC(hP * 0.3, 0.0), ...CARA.neutra }, 0.4],
      [T.g10 - 0.05, { giro: hP * 0.75, inclina: 0.1, ...aC(hP * 0.25, 0.1), ...SECO, ojos: { abiertos: 0.85 } }, 0.25],
      [T.p6i + 0.2, { ...aC(hP * 0.15, 0.35), ...SECO }, 0.3],
    ]);
    const kE = sg(t, T.p6 - 0.1, T.p6 + 0.1) * (1 - sg(t, T.p6 + 0.55, T.p6 + 0.8));
    if (kE > 0) { manoA(gustavo, p, cuaPunto(300, 900, 0.03), kE, "D"); }
    p.t = t; bocaVoz(p, t, T.g10, ENV.g10, 0.55); return p;
  }
  if (t < T.q3) {
    // Q1 · de mañana, la tablet: "¿Nombre?" amable
    const hP = giroHacia(G0, PE_C);
    const p = poseEn(t, [[0, { ...base, giro: hP * 0.6, ...aC(hP * 0.3, 0.1), ...MEDIA }], [T.g12 - 0.1, { ...aC(hP * 0.35, 0.02), ...AMABLE }, 0.25], [T.p9b + 0.4, { ...aC(hP * 0.1, 0.3), ...AMABLE }, 0.3]]);
    const kT = sg(t, T.q1g + 0.2, T.q1g + 0.45); TABLET.updateMatrixWorld(true); manoA(gustavo, p, TABLET.localToWorld(V3(0.0, 0.14, 0.08)), kT * (1 - sg(t, T.g12 - 0.2, T.g12)), "D");
    p.t = t; bocaVoz(p, t, T.g12, ENV.g12, 0.55); bocaVoz(p, t, T.g10b, ENV.g10, 0.55); return p;
  }
  if (t < T.q4) {
    // Q3 · Tito pide a cuenta; mira la tablet: "No figurás." sin enojo; después lo mira pagar
    const hT = giroHacia(G0, TITO0);
    const p = poseEn(t, [[0, { ...base, giro: hT * 0.6, ...aC(hT * 0.3, 0.1), ...MEDIA }], [T.q3t + 0.1, { ...aC(-0.1, 0.38), ...CARA.neutra }, 0.25], [T.g15 + 0.1, { ...aC(hT * 0.3, 0.05), ...MEDIA }, 0.25], [T.q3b, { ...aC(hT * 0.3, 0.05), ...MEDIA }, 0.01]]);
    p.t = t; bocaVoz(p, t, T.g15, ENV.g15, 0.55); return p;
  }
  if (t < T.c) {
    // Q4 · fin de mes otra vez, con Mónica: "¿Algo para descontar?" por costumbre, media sonrisa
    const p = poseEn(t, [[0, { ...base, giro: 0.35, ...aC(hM * 0.2, 0.08), ...MEDIA }], [T.g17 - 0.1, { ...aC(0.3, 0.05), ...AMABLE }, 0.25]]);
    p.t = t; bocaVoz(p, t, T.g17, ENV.g17, 0.55); return p;
  }
  // C · a cámara, de colega
  const p = poseEn(t, [[0, { ...base, giro: 0, ...aC(0.02, 0.02, 0.04), ...MEDIA }], [T.g19 + 0.6, { ...aC(0.04, 0.0, 0.0), ...AMABLE }, 0.4]]);
  p.ojos.x = 0.0; p.ojos.y = 0.05;
  p.t = t; bocaVoz(p, t, T.g19, ENV.g19, 0.6); return p;
}
// ---- Mónica ----
const CARP_POS = V3(0.32, Y + 0.012, 0.16);
function poseMonica(t) {
  const p2 = t >= P2;
  const fila = (i) => cuaPunto(1560, filaY(i), 0.03);
  if (!p2 && t < T.p5 - 0.25) {
    // P1-P4 · en el mostrador, el dedo en el cuaderno: "¿quién es Pepe?" · "Yo no tengo ningún Pepe." · el montaje (el dedo
    // baja renglón por renglón) · se agacha a mirar la firma · ofendida, cierra la carpeta
    const base = { x: MON0.x, z: MON0.z, giro: -1.5, ...aC(-0.35, 0.4), ...DUDA, ...BRAZOS.costado };
    const p = poseEn(t, [
      [0, { ...base, inclina: 0.12 }],
      [T.m1 + CORTE.m1, { ...aC(-0.05, 0.08), ...DUDA }, 0.25],
      [T.m3, { ...aC(0.0, 0.05, 0.08), ...OFENDIDA, cejas: { alto: 0.3, ang: -0.2 } }, 0.2],
      [T.p2 + 0.1, { inclina: 0.16, ...aC(-0.3, 0.45), ...DUDA }, 0.25],
      [T.p3 + 0.1, { inclina: 0.12, ...aC(-0.25, 0.4), ...DUDA }, 0.25],
      [T.g4 + 0.6, { inclina: 0.3, ...aC(-0.3, 0.55), ...SECO, ojos: { abiertos: 0.9, y: -0.7 } }, 0.35],
      [T.p3p, { inclina: 0.12, ...aC(-0.3, 0.42), ...SECO, ojos: { abiertos: 0.9, y: -0.6 } }, 0.3],
      [T.g6 + 0.4, { inclina: 0.04, ...aC(0.0, 0.05), ...OFENDIDA }, 0.25],
      [T.carpeta + 0.2, { inclina: 0.0, giro: -0.5, ...aC(0.2, 0.0), ...OFENDIDA }, 0.3],
    ]);
    // el dedo: P1 en el renglón de Pepe; P2 baja por los renglones; P3 se retira
    let k = 1 - sg(t, T.p3 - 0.1, T.p3 + 0.2);
    if (k > 0) {
      let w = fila(0);
      if (t >= T.p2) { const i = cl(Math.floor((t - T.circ[0] + 0.15) / 0.4), 0, 3), u = sg(t, T.circ[i] - 0.15, T.circ[i] + 0.05); w = fila(Math.max(0, i - 1)).lerp(fila(i), i === 0 ? 1 : eio(u)); }
      manoA(monica, p, w, k * (t < T.p1g ? 1 : 1), "I"); p.dedoI = 1;
    }
    // cierra la carpeta (la mano derecha) y se la lleva
    const kc = sg(t, T.carpeta - 0.25, T.carpeta) * (1 - sg(t, T.carpeta + 0.35, T.carpeta + 0.6));
    if (kc > 0) manoA(monica, p, CARP_POS.clone().add(V3(0.08, 0.06, 0.0)), kc, "D");
    p.t = t; bocaVoz(p, t, T.m1, ENV.m1, 0.55); bocaVoz(p, t, T.m3, ENV.m3, 0.55); bocaVoz(p, t, T.m5, ENV.m5, 0.5); return p;
  }
  if (!p2) {
    // P5-P6 · se va hacia el portón; se frena al oír "lo de Mónica" y se da vuelta: "¿Y vos quién sos?"; queda muda
    const u = sg(t, T.p5 - 0.25, T.p7 + 2.3);
    const c = camino([MO_A, MO_B, MO_C], eio(u) * 0.15 + u * 0.85);
    const hP = Math.atan2(PE_C.x - c.x, PE_C.z - c.z);
    const p = poseEn(t, [
      [0, { x: c.x, z: c.z, giro: c.dir, ...aC(0, 0.0), ...OFENDIDA, ...BRAZOS.costado }],
      [T.p7 + 2.55, { giro: hP + 0.3, ...aC(-0.3, -0.02), ...CARA.sorpresa, boca: { sonrisa: -0.2, abierta: 0.1, ancho: 0.8 } }, 0.3],
      [T.m8 + LEN.m8 + 0.1, { ...aC(-0.2, 0.0), ...DUDA }, 0.25],
      [T.p9 + 0.4, { ...aC(-0.1, -0.05), ...CARA.sorpresa, boca: { sonrisa: -0.1, abierta: 0.25, ancho: 0.75 } }, 0.25],
    ]);
    p.x = c.x; p.z = c.z; if (u > 0 && u < 1) { p.paso = 1; p.giro = c.dir; }
    p.t = t; bocaVoz(p, t, T.m8, ENV.m8, 0.55); return p;
  }
  // Q2m · en su terreno, el celular en las manos: lee, levanta la vista, ve a Pepe con las bolsas: "¡Ah! Ese es Pepe." · OK
  if (t >= T.q2m && t < T.q3) {
    const p = poseEn(t, [[0, { x: MT.x, z: MT.z, giro: Math.PI + 0.12, ...aC(0.05, 0.3), ...CARA.neutra, ojos: { abiertos: 1, y: -0.4 }, ...BRAZOS.celular }],
      [T.m13 - 0.05, { ...aC(0.45, 0.0), ...CARA.sorpresa, boca: { sonrisa: 0.5, abierta: 0, ancho: 1 } }, 0.2],
      [T.m13 + CORTE.m13, { ...aC(0.3, 0.05), ...AMABLE, ojos: { abiertos: 0.95, feliz: 0.3 } }, 0.2],
      [T.ok, { ...aC(0.05, 0.3), ...AMABLE }, 0.2]]);
    if (t >= T.ok - 0.15 && t < T.ok + 0.25) p.dedoD = 1;
    p.t = t; bocaVoz(p, t, T.m13, ENV.m13, 0.5); return p;
  }
  // Q4 · fin de mes en el mostrador, el celular en la mano: "Nada. Ya conozco a Pepe." y saluda a Pepe por el portón
  if (t >= T.q4) {
    const hPor = giroHacia(MON0, { x: 2.0, z: -2.3 });
    const p = poseEn(t, [[0, { x: MON0.x, z: MON0.z, giro: -1.5, ...aC(-0.1, 0.12), ...MEDIA, ...BRAZOS.celular }],
      [T.q4m, { giro: -1.0, ...aC(-0.2, 0.05), ...AMABLE }, 0.01],
      [T.m18 + CORTE.m18, { ...aC(-0.2, 0.0), ...AMABLE, ojos: { abiertos: 0.95, feliz: 0.35 } }, 0.2],
      [T.saludo + 0.3, { giro: hPor * 0.6 - 0.4, ...aC(0.5, 0.0), ...AMABLE }, 0.3]]);
    if (t >= T.saludo) { const s = Math.sin((t - T.saludo) * 12) * 0.08; p.manoD = [-0.25 + s, 0.75, 0.2]; p.codoD = [-1, -0.3, 0.1]; }
    p.t = t; bocaVoz(p, t, T.m18, ENV.m18, 0.5); return p;
  }
  const p = poseEn(t, [[0, { x: LEJOS.x, z: LEJOS.z, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p;
}
// ---- Pepe ----
function posePepe(t) {
  const p2 = t >= P2;
  const enGalpon = (!p2 && t >= T.p5 - 0.6) || (p2 && t < T.q2);
  if (enGalpon) {
    // entra con la carretilla vacía: portón → punta del mostrador; habla; suelta la carretilla; firma (P6i)
    const t0 = p2 ? P2 - 0.35 : T.p5 - 0.6, t1 = p2 ? T.p7b + 2.2 : T.p7 + 2.45, tv = p2 ? T.p7b : T.p7, tp = p2 ? T.p9b : T.p9;
    const u = sg(t, t0, t1), c = camino([PE_A, PE_B, PE_C], u);
    const hG = Math.atan2(G0.x - PE_C.x, G0.z - PE_C.z);
    const p = poseEn(t, [
      [0, { x: c.x, z: c.z, giro: c.dir, ...aC(0, 0.05), ...MEDIA, ...BRAZOS.costado }],
      [t1 + 0.25, { giro: lerp(c.dir, hG, 0.6), ...aC(hG * 0.25, 0.05), ...AMABLE }, 0.35],
      [tp - 0.05, { ...aC(0.2, -0.08), ...FELIZ, cejas: { alto: 0.9, ang: 0.3 } }, 0.15],
      [tp + 0.6, { ...aC(0.15, 0.0), ...AMABLE }, 0.25],
      ...(p2 ? [] : [[T.p6i, { inclina: 0.2, ...aC(-0.2, 0.45), ...CARA.concentrada }, 0.25]]),
    ]);
    p.x = c.x; p.z = c.z; if (u > 0 && u < 1) { p.paso = 1; p.giro = c.dir; }
    p.t = t; bocaVoz(p, t, tv, ENV.p7, 0.6); bocaVoz(p, t, tp, ENV.p9, 0.6); return p;
  }
  if (p2 && t >= T.q2m && t < T.q3) {
    // Q2m · llega a la obra con la carretilla cargada (detrás de Mónica) y saluda
    const u = sg(t, T.q2m - 0.6, T.m13 + 0.2), a = { x: XC + 3.4, z: 13.8 }, b = { x: XC + 1.75, z: 13.15 };
    const x = lerp(a.x, b.x, eo(u)), z = lerp(a.z, b.z, eo(u)), dir = Math.atan2(b.x - a.x, b.z - a.z);
    const hM = Math.atan2(MT.x - b.x, MT.z - b.z);
    const p = poseEn(t, [[0, { x, z, giro: dir, ...aC(0, 0), ...AMABLE, ...BRAZOS.costado }], [T.m13 + 0.3, { giro: hM - 0.6, ...aC(0.3, 0), ...FELIZ }, 0.3]]);
    p.x = x; p.z = z; if (u > 0 && u < 0.98) p.paso = 1;
    if (t >= T.m13) { const s = Math.sin((t - T.m13) * 12) * 0.08; p.manoI = [0.25 + s, 0.78, 0.15]; p.codoI = [1, -0.3, 0.1]; }
    p.t = t; return p;
  }
  if (p2 && t >= T.q4m && t < T.c) {
    // Q4m · pasa por el patio con la carretilla cargada y saluda a Mónica
    const u = sg(t, T.q4m - 0.3, T.c + 0.2), x = lerp(3.6, 0.95, u), z = -2.35;
    const p = poseEn(t, [[0, { x, z, giro: -Math.PI / 2, ...aC(0.7, 0.0), ...FELIZ, ...BRAZOS.costado }]]);
    p.x = x; p.z = z; p.paso = 1;
    if (t >= T.saludo - 0.1) { const s = Math.sin((t - T.saludo) * 12) * 0.08; p.manoI = [0.25 + s, 0.78, 0.15]; p.codoI = [1, -0.3, 0.1]; }
    p.t = t; return p;
  }
  const p = poseEn(t, [[0, { x: LEJOS.x + 2, z: LEJOS.z, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p;
}
// la carretilla sigue a Pepe (los puños en sus manos mientras empuja; apoyada cuando la suelta)
function carretillaDePepe(t, p) {
  const p2 = t >= P2;
  const enGalpon = (!p2 && t >= T.p5 - 0.6) || (p2 && t < T.q2);
  const c = enGalpon ? CARR : CARR_L;
  if (c === CARR) CARR_L.visible = false; else CARR.visible = false;
  c.visible = pepe.raiz.visible;
  if (!c.visible) return null;
  const tSuelta = enGalpon ? (p2 ? T.p7b + 2.4 : T.p7 + 2.6) : p2 && t < T.q3 ? T.m13 + 0.1 : 999;
  const lev = 1 - sg(t, tSuelta, tSuelta + 0.3);
  // dónde queda apoyada: delante de donde se frenó
  ponerCarretilla(c, p.x, p.z, t >= tSuelta ? (c.userData.giroQ ?? p.giro) : p.giro, lev);
  if (t < tSuelta) c.userData.giroQ = p.giro;
  return lev;
}
function poseTito(t) {
  if (t >= T.q3 && t < T.q4) {
    const p = poseEn(t, [[0, { x: TITO0.x, z: TITO0.z, giro: TITO0.giro, inclina: 0.14, ...aC(-0.15, -0.15), ...CARA.esperanza, ...BRAZOS.apoyado }],
      [T.g15 + 0.3, { ...aC(-0.2, -0.1), ...CARA.neutra, cejas: { alto: 0.3, ang: 0.2 } }, 0.3],
      [T.t16 + CORTE.t16, { inclina: 0.08, ...aC(-0.25, -0.05), ...MEDIA }, 0.3]]);
    const enTito = (dx, dy, dz) => { const g = TITO0.giro, c = Math.cos(g), sn = Math.sin(g); return V3(TITO0.x + dx * c + dz * sn, dy, TITO0.z - dx * sn + dz * c); };
    manoA(tito, p, enTito(0.2, Y + 0.04, 0.42), 1, "I");
    const kb = sg(t, T.billetera - 0.15, T.billetera + 0.25);
    manoA(tito, p, kb > 0 ? enTito(-0.2, Y + 0.04, 0.42).lerp(enTito(-0.12, Y + 0.18, 0.5), kb) : enTito(-0.2, Y + 0.04, 0.42), 1, "D");
    p.t = t; bocaVoz(p, t, T.t14, ENV.t14, 0.6); bocaVoz(p, t, T.t16, ENV.t16, 0.6); return p;
  }
  const p = poseEn(t, [[0, { x: LEJOS.x + 1, z: LEJOS.z, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p;
}
