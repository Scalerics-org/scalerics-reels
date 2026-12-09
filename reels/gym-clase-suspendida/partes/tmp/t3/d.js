
// =====================================================================================================
// LOS PERSONAJES: Mauro en pijama (P1-P4, Q1, Q3) y de gimnasio (Q4, C), Graciela (piloto / gimnasio), Nacho, los socios
// =====================================================================================================
// el pijama a rayas crema y navy (la textura de reels/por-que-el-mozo) y las pantuflas navy con borde crema
const RAYAS = lienzo(512, 64, (x, w, h) => { for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? "#efeee5" : "#2c4268"; x.fillRect(i * 32, 0, 32, h); } });
RAYAS.wrapS = RAYAS.wrapT = THREE.RepeatWrapping; RAYAS.repeat.set(3, 1);
const RAYAS_P = RAYAS.clone(); RAYAS_P.needsUpdate = true; RAYAS_P.wrapS = RAYAS_P.wrapT = THREE.RepeatWrapping; RAYAS_P.repeat.set(1.5, 1);
const mauroP = crearPersonaje({ ...ELENCO.mauro, peinado: "texturado", texturaAlto: 0.95, mangas: "largas", camisa: 0xfffffe, cuello: MARCA.cr, cuelloFino: true, cuelloAlto: 0.05, franja: null,
  pantalon: 0xfffffd, pantuflas: { color: MARCA.navy2, borde: MARCA.cr, suela: MARCA.navy }, campera: { color: MARCA.navy3, cuello: MARCA.navy, cierre: MARCA.g, abierta: true }, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
{ let hecho = 0; mauroP.raiz.traverse((o) => { if (!o.isMesh || !o.material.color) return; const c = o.material.color.getHex(); if (c === 0xfffffe && !o.material.map) { o.material.map = RAYAS; o.material.color.set(0xffffff); o.material.needsUpdate = true; hecho++; } if (c === 0xfffffd && !o.material.map) { o.material.map = RAYAS_P; o.material.color.set(0xffffff); o.material.needsUpdate = true; } }); }
// los auriculares con micrófono de Mauro: solo en P4 (la vincha "sobre el pijama" es el chiste)
const AUR_P = []; mauroP.cabeza.traverse((o) => { if (o.isMesh && o.material && ((o.material.color.getHex() === MARCA.navy && Math.abs(o.material.roughness - 0.35) < 1e-3) || (o.material.color.getHex() === MARCA.g && Math.abs(o.material.roughness - 0.45) < 1e-3))) AUR_P.push(o); });
mauroP.ponerCampera(false);
const mauroG = crearPersonaje({ ...ELENCO.mauro, peinado: "corto", cortoMechas: true, franja: null, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
{ const f = mesh(new THREE.TorusGeometry(0.222, 0.011, 6, 40, Math.PI * 0.9), mat(MARCA.g, 0.5), 0, 0.33, 0); f.rotation.set(Math.PI / 2, 0, Math.PI * 0.05); f.scale.set(1, 0.875, 2.6); f.castShadow = false; mauroG.cuerpo.add(f); }
mauroG.cuerpo.add(crearToallaCuello(1.0, { color: 0xf3f1e8, rayaC: 0xf3f1e8, franjas: [], flecos: false }));
const graciela = crearPersonaje({ ...ELENCO.clienta, lentes: null, camisa: MARCA.cr, cuello: MARCA.cr2, cuelloFino: true, cuelloBotones: false, pollera: null, pantalon: MARCA.navy, zapatos: MARCA.cr, aros: null, dedos: true, parpadeoCada: 999,
  campera: { color: 0x2c4268, cuello: 0x1f3254, cierre: MARCA.cr, abierta: false } });
const VINCHA_G = mesh(new THREE.TorusGeometry(0.29, 0.03, 10, 40), mat(MARCA.g, 0.8), 0, 0.33, -0.015); VINCHA_G.rotation.x = Math.PI / 2 - 0.42; VINCHA_G.scale.set(1.04, 1.06, 0.62); VINCHA_G.castShadow = false; graciela.cabeza.add(VINCHA_G);
const TOALLA_GV = crearToallaCuello(1.05, { franjas: [], flecos: false }); graciela.cuerpo.add(TOALLA_GV);
const TOALLA_GC = crearToallaCuello(1.05, { color: 0xf1eee2, rayaC: 0xf1eee2, franjas: [], flecos: false }); graciela.cuerpo.add(TOALLA_GC);
graciela.cabeza.add(CAPUCHA);
const nacho = crearPersonaje({ ...ELENCO.nachoGym, dedos: true, parpadeoCada: 999 });
const MOCHILA_N = crearMochila(0x365f28, MARCA.navy); MOCHILA_N.position.set(0, 0.3, -0.24); nacho.cuerpo.add(MOCHILA_N);
const ROPA = { cr: MARCA.cr, navyC: 0x2c4268, verdeA: 0x365f28, navy3: MARCA.navy3, celeste: 0xb9cde0, cr2: MARCA.cr2 };
const RELLENO = [
  { nombre: "A", piel: PIEL.media, pelo: PELO.castaño, peinado: "coleta", cejasColor: 0x4a3222, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0xa8484f, camisa: ROPA.navyC, mangas: "cortas", pantalon: MARCA.navy, alto: 0.95 },
  { nombre: "B", piel: PIEL.morena, pelo: PELO.negro, peinado: "texturado", texturaAlto: 0.5, cejasColor: 0x1e1a18, camisa: ROPA.cr, mangas: "cortas", pantalon: MARCA.navy2, alto: 1.02 },
  { nombre: "C", piel: PIEL.clara, pelo: PELO.rubio, peinado: "mediaCola", cejasColor: 0x8a6a40, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0xb5555a, camisa: ROPA.verdeA, mangas: "cortas", pantalon: MARCA.navy, alto: 0.96 },
  { nombre: "D", piel: PIEL.trigueña, pelo: 0x3b2a22, peinado: "corto", cejasColor: 0x2a2220, barba: 0x2a2220, barbaLarga: 0.3, barbaOpacidad: 0.4, camisa: ROPA.navy3, mangas: "cortas", pantalon: 0x3a3f4a, alto: 1.03, campera: { color: MARCA.navy3, cuello: MARCA.cr, cierre: MARCA.g, abierta: false } },
  { nombre: "E", piel: PIEL.clara, pelo: PELO.canoso, peinado: "corto", cejasColor: 0xb9b6b0, camisa: ROPA.celeste, mangas: "cortas", pantalon: MARCA.navy2, alto: 1.0 },
  { nombre: "F", piel: PIEL.morena, pelo: PELO.negro, peinado: "coletaAlta", sinFlequillo: true, cejasColor: 0x1e1a18, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0x8e3f3c, camisa: ROPA.cr, mangas: "cortas", pantalon: MARCA.navy, alto: 0.95 },
  { nombre: "G", piel: PIEL.media, pelo: PELO.castaño, peinado: "texturado", texturaAlto: 0.8, cejasColor: 0x4a3222, camisa: ROPA.verdeA, mangas: "cortas", pantalon: MARCA.navy, alto: 1.0, campera: { color: 0x365f28, cuello: MARCA.cr, cierre: MARCA.navy3, abierta: false } },
  { nombre: "H", piel: PIEL.trigueña, pelo: 0x6b4429, peinado: "melena", cejasColor: 0x4a3222, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0xa8484f, camisa: ROPA.navyC, mangas: "cortas", pantalon: MARCA.navy2, alto: 0.95 },
  { nombre: "I", piel: PIEL.clara, pelo: PELO.negro, peinado: "texturado", texturaAlto: 0.4, cejasColor: 0x2a2220, camisa: ROPA.navy3, mangas: "cortas", pantalon: MARCA.navy, alto: 1.0 },
  { nombre: "J", piel: PIEL.media, pelo: PELO.gris, peinado: "pelado", cejasColor: 0x5a5550, camisa: ROPA.cr2, mangas: "cortas", pantalon: MARCA.navy2, alto: 1.02 },
  { nombre: "K", piel: PIEL.morena, pelo: PELO.negro, peinado: "rulos", cejasColor: 0x1e1a18, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0x8e3f3c, camisa: ROPA.verdeA, mangas: "cortas", pantalon: MARCA.navy, alto: 0.96 },
  { nombre: "L", piel: PIEL.clara, pelo: 0x8a4a2a, peinado: "coletaAlta", cejasColor: 0x6a3a22, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0xb5555a, camisa: ROPA.cr, mangas: "cortas", pantalon: MARCA.navy2, alto: 0.95 },
].map((c) => crearPersonaje({ ...DEFECTO, cuelloFino: true, cuelloBotones: false, cuelloAlto: 0.05, zapatos: MARCA.cr, nariz: 0.05, ...c, parpadeoCada: 999 }));
const TODOS = [mauroP, mauroG, graciela, nacho, ...RELLENO];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// quién va en qué bici: P4 (los nueve que vinieron mojados) y Q4 (las catorce, secas)
const EN_BICI_1 = [[graciela, 2], [nacho, 3], [RELLENO[0], 1], [RELLENO[1], 4], [RELLENO[2], 6], [RELLENO[3], 7], [RELLENO[4], 8], [RELLENO[5], 10], [RELLENO[6], 12]];
const EN_BICI_2 = [...EN_BICI_1, [RELLENO[7], 5], [RELLENO[8], 9], [RELLENO[9], 11], [RELLENO[10], 13], [RELLENO[11], 14]];
// los charquitos (P4): uno debajo de cada bici ocupada
for (const [, n] of EN_BICI_1) { const b = BICIS[n - 1]; const d = mesh(new THREE.CircleGeometry(1, 24), CHARCO_M, b.position.x + 0.05 * Math.sin(n), 0.006, b.position.z - 0.05); d.rotation.x = -Math.PI / 2; d.scale.set(0.34 + 0.05 * Math.sin(n * 3), 0.22, 1); d.castShadow = false; CHARQUITOS.add(d); }
// los nueve en la puerta (P3): dónde está cada uno bajo el alero (relativo a XC)
const PUERTA9 = new Map([[graciela, [-0.05, 1.0]], [nacho, [0.62, 0.86]], [RELLENO[0], [-0.68, 0.92]], [RELLENO[1], [-1.25, 0.45]], [RELLENO[2], [-0.4, 0.42]], [RELLENO[3], [0.25, 0.4]], [RELLENO[4], [0.95, 0.45]], [RELLENO[5], [1.42, 0.82]], [RELLENO[6], [-1.42, 0.98]]]);
const MP = { x0: XC - 4.3, x: XC + 0.5, z: 2.0 };     // Mauro corre por la vereda y se para frente a ellos

// =====================================================================================================
// POSES
// =====================================================================================================
const SONRIE = { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.25 } };
const RISA = { ...CARA.feliz, ojos: { abiertos: 0.95, tension: 0, feliz: 0.3 }, cejas: { alto: 0.75, ang: 0.3, asim: 0.4 }, boca: { sonrisa: 0.9, abierta: 0.12, ancho: 1.15 } };
const SECA = { ...CARA.neutra, ojos: { abiertos: 0.82, feliz: 0.0 }, cejas: { alto: 0.1, ang: 0.0, asim: 0.5 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.9 } };
const POKER = { ...CARA.neutra, ojos: { abiertos: 0.8, tension: 0.15 }, cejas: { alto: 0.0, ang: -0.1, asim: 0.3 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.9 } };
const DORMIDO = { ...CARA.neutra, ojos: { abiertos: 0.03, feliz: 0 }, cejas: { alto: 0.2, ang: 0.2, asim: 0 }, boca: { sonrisa: 0.15, abierta: 0.05, ancho: 0.85 } };
const MEDIODORMIDO = { ...CARA.neutra, ojos: { abiertos: 0.55, tension: 0.4, feliz: 0 }, cejas: { alto: 0.2, ang: 0.45, asim: 0 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.9 } };
const DECIDIDO = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0 }, cejas: { alto: 0.3, ang: -0.15, asim: 0 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 1 } };
const CONCENTRA = { ...CARA.neutra, ojos: { abiertos: 0.95, y: -0.5 }, cejas: { alto: -0.1, ang: -0.25, asim: 0 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.9 } };
const PERDIDO = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0 }, cejas: { alto: 0.85, ang: 0.4, asim: 0.2 }, boca: { sonrisa: -0.1, abierta: 0.08, ancho: 0.8 } };
const AGITADO = { ...CARA.sorpresa, ojos: { abiertos: 1 }, cejas: { alto: 0.7, ang: 0.3 }, boca: { sonrisa: 0.1, abierta: 0.2, ancho: 0.9 } };
const CONTENTO = { ...CARA.neutra, ojos: { abiertos: 0.95, y: 0.05, feliz: 0.15 }, cejas: { alto: 0.35, ang: 0.2, asim: 0 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1 } };
const FRIO = { ...CARA.neutra, ojos: { abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.35, ang: 0.5, asim: 0 }, boca: { sonrisa: -0.25, abierta: 0, ancho: 0.85 } };
const COSTADO_D = BRAZOS.costado.manoD, COSTADO_I = BRAZOS.costado.manoI;
const cabezaA = (per, p, local) => { per.poner(p); per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(local.clone()); };
const LEJOS = { x: 14, z: 30 };
const lejos = (n = 0) => ({ x: LEJOS.x + n * 1.5, z: LEJOS.z, giro: 0, ...BRAZOS.costado });
const toW = (per, local) => { per.raiz.updateMatrixWorld(true); return per.cuerpo.localToWorld(V3(...local)); };
// ---- en la bici (de gym-cupo): pies en los pedales, manos al manubrio, el cuerpo un poco adelante ----
const CAD = 1.35;
const FASE0 = (n) => 1.1 + n * 0.83;
function enLaBici(per, b, t, base, { fase = 1.2, inclina = 0.1, manos = true, bob = 0 } = {}) {
  const al = per.cfg.alto ?? 1, ry = BICI.asiento - per.CADERA * al + 0.005, zh = -0.07;
  const w = enBici(b, 0, ry, zh);
  const pz = (l) => { const [z, y] = pedalEn(fase, l); return [z - zh, y - ry]; };
  const p = poseEn(t, [[0, { ...base[0][1], x: w.x, y: w.y + bob, z: w.z, giro: b.rotation.y, sentado: 1, inclina }], ...base.slice(1)]);
  Object.assign(p, { x: w.x, y: w.y + bob, z: w.z, giro: b.rotation.y, sentado: 1, pies: { I: pz("I"), D: pz("D") } });
  if (manos) { const [my, mz] = BICI.manubrio; manoA(per, p, enBici(b, 0.17, my + 0.03, mz - 0.01), 1, "I"); p.codoI = [0.9, -0.7, -0.4]; manoA(per, p, enBici(b, -0.17, my + 0.03, mz - 0.01), 1, "D"); p.codoD = [-0.9, -0.7, -0.4]; }
  p.t = t; return p;
}
const pedaleo = (t, n, desde) => (t >= desde ? FASE0(n) + 2 * Math.PI * CAD * (t - desde) : FASE0(n));
const pedalea = (t, n, desde, extra = {}) => { const f = pedaleo(t, n, desde), on = t >= desde; return { fase: f, inclina: on ? 0.24 : 0.1, bob: on ? Math.abs(Math.sin(f)) * 0.012 : 0, ...extra }; };
const enSala1 = (t) => t >= T.p4 && t < P1;
const enSala2 = (t) => t >= T.q4;
const enPuerta = (t, pa) => (t >= T.p3 && t < T.p4) || pa === "P2f";
// ---- Mauro en pijama ----
const DORM_M = { x: XD + 0.62, z: -1.05 };   // sentado en el borde derecho de la cama, mirando a +x
const ySentado = (per, asiento) => asiento - per.CADERA * (per.cfg.alto ?? 1);
function poseMauroP(t, pa) {
  const p2 = t >= P2;
  if (t < T.p3 || (p2 && t < T.q2)) {
    // P1 / Q1: sentado en la cama, el celular en la derecha a la altura del pecho; escucha el audio; en P1 se para de un salto
    const t0 = p2 ? T.q1 : 0, tr = p2 ? T.r1b : T.r1, tm = p2 ? T.m2b : T.m2;
    const claves = [
      [t0, { x: DORM_M.x, z: DORM_M.z, y: ySentado(mauroP, 0.55), giro: Math.PI / 2 - 0.35, sentado: 1, inclina: 0.18, ...aC(0.05, 0.35, 0.06), ...MEDIODORMIDO, ...BRAZOS.costado, manoD: [-0.06, 0.3, 0.34], codoD: [-0.8, -0.6, 0.1], manoI: [0.16, 0.05, 0.3], dedoD: 0.5, respira: 1.4 }],
      [tr + 0.9, { ...aC(0.05, 0.3, 0.02), ...CARA.neutra, ojos: { abiertos: 0.85, y: -0.5 }, cejas: { alto: 0.4, ang: 0.4 } }, 0.4],
    ];
    if (!p2) claves.push([T.para + 0.22, { y: 0, sentado: 0, inclina: 0.02, ...aC(-0.35, 0.0, 0.0), ...DECIDIDO, manoD: [-0.05, 0.52, 0.32], codoD: [-0.8, -0.5, 0.1], manoI: COSTADO_I }, 0.22]);
    else claves.push([tm - 0.05, { inclina: 0.1, ...aC(-0.1, 0.12, 0.0), ...DECIDIDO, manoD: [-0.05, 0.42, 0.33], codoD: [-0.8, -0.5, 0.1] }, 0.25], [T.q1i - 0.1, { ...aC(0.0, 0.4, 0.04), ...SONRIE, ojos: { abiertos: 1, y: -0.6, feliz: 0.2 }, manoD: [-0.04, 0.28, 0.36] }, 0.3]);
    if (!p2 && t >= T.p2) claves.push([T.p2 + 0.3, { ...aC(0.0, 0.45, 0.0), ...CONCENTRA, manoD: [-0.04, 0.3, 0.36], manoI: [0.06, 0.28, 0.36], codoI: [0.8, -0.6, 0.1] }, 0.3], [T.p2f + 0.1, { ...aC(0.0, -0.05, 0.0), ...AGITADO }, 0.2]);
    const p = poseEn(t, claves);
    if (!p2 && t >= T.para && t < T.para + 0.3) p.y += Math.sin(sg(t, T.para, T.para + 0.3) * Math.PI) * 0.06;   // el salto
    p.t = t; bocaVoz(p, t, tm, ENV.m2, 0.6); return p;
  }
  if (t < T.p4) {
    // P3: corre por la vereda en pijama, campera y pantuflas, el paraguas en la derecha; se para frente a los nueve
    const u = sg(t, T.p3, T.p3 + 1.0), x = lerp(MP.x0, MP.x, eo(u));
    const corre = t < T.p3 + 0.95 ? 1 : 0;
    const claves = [
      [T.p3, { x, z: MP.z, giro: Math.PI / 2, paso: corre, pasoVel: 24, inclina: 0.18, ...aC(0, 0.05), ...AGITADO, manoD: [-0.22, 0.95, 0.12], codoD: [-0.9, 0.2, 0.0], manoI: [0.25, 0.3, 0.2], respira: 2.5 }],
      [T.p3 + 1.1, { giro: Math.PI + 0.12, inclina: 0.04, ...aC(0.0, 0.0), ...AGITADO, manoD: [-0.3, 0.55, 0.1], codoD: [-0.9, -0.3, 0.0] }, 0.25],
      [T.m4 - 0.05, { ...aC(0.0, -0.05, 0.05), ...CARA.sorpresa, boca: { sonrisa: 0.3, abierta: 0, ancho: 1 } }, 0.2],
      [fin("m4") + 0.2, { ...aC(-0.05, 0.0, 0.04), ...PERDIDO }, 0.3],
      [T.p3m + 0.05, { giro: Math.PI - 0.25, ...aC(0.55, -0.05, 0.08), ...PERDIDO, manoI: [0.2, 0.42, 0.3], codoI: [0.9, -0.5, 0.0], dedoI: 0.3 }, 0.25],
    ];
    const p = poseEn(t, claves); p.x = x; p.paso = corre;
    p.t = t; bocaVoz(p, t, T.m4, ENV.m4, 0.6); return p;
  }
  if (t < P1) {
    // P4: en la bici de instructor, en pijama y pantuflas, con los auriculares; "La de las siete." seco; sube la música
    const base = [[0, { ...aC(0.12, 0.05), ...POKER }], [T.n6 + 0.4, { ...aC(0.22, 0.02, 0.05), ...POKER, cejas: { alto: 0.3, ang: -0.1, asim: 0.6 } }, 0.3], [T.m7 + LEN.m7, { ...aC(0.0, 0.08), ...POKER }, 0.3]];
    const p = enLaBici(mauroP, BICI_P, t, base, pedalea(t, 0, T.p4 - 1));
    const u = sg(t, T.musica - 0.3, T.musica - 0.05) * (1 - sg(t, T.musica + 0.15, T.musica + 0.4));
    if (u > 0) { manoA(mauroP, p, enBici(BICI_P, 0.0, BICI.manubrio[0] + 0.1, BICI.manubrio[1] - 0.05), u, "D"); p.codoD = [-0.9, -0.3, -0.4]; }
    p.t = t; bocaVoz(p, t, T.m7, ENV.m7, 0.55); return p;
  }
  if (t >= T.q3d && t < T.q4) {
    // Q3d: dormido otra vez (acostado: la rotación se pone después en render)
    const p = poseEn(t, [[0, { x: 0, z: 0, giro: 0, ...aC(0.15, 0.0, 0.12), ...DORMIDO, manoI: [0.28, 0.1, 0.12], manoD: [-0.28, 0.1, 0.12], respira: 2.2 }]]);
    p.boca.abierta = 0.04 + 0.08 * Math.max(0, Math.sin((t - T.q3d) * 5)); p.t = t; return p;
  }
  const p = poseEn(t, [[0, lejos(0)]]); p.t = t; return p;
}
// ---- Mauro de gimnasio (Q4, C) ----
function poseMauroG(t, pa) {
  if (!enSala2(t)) { const p = poseEn(t, [[0, lejos(1)]]); p.t = t; return p; }
  const gG = giroHacia(V3(PROFE.x, 0, PROFE.z), BICIS[1].position) - Math.PI;
  const base = [[0, { ...aC(0.0, 0.0), ...SONRIE }],
    [T.g10 + 0.3, { ...aC(-0.25, 0.02, 0.05), ...SONRIE, ojos: { abiertos: 1, feliz: 0.2, x: -0.4 } }, 0.3],
    [T.m11 - 0.05, { ...aC(-0.3, 0.0, 0.06), ...CONTENTO }, 0.2],
    [T.m12 - 0.05, { ...aC(-0.2, 0.08, -0.04), ...POKER, boca: { sonrisa: 0.35, abierta: 0, ancho: 1 } }, 0.2],
    [T.c - 0.05, { ...aC(-0.4, 0.0, 0.03), ...SONRIE, ojos: { abiertos: 1, feliz: 0.25, x: -0.25 }, cejas: { alto: 0.25, ang: 0.05 } }, 0.15]];
  void gG;
  const p = enLaBici(mauroG, BICI_P, t, base, pedalea(t, 0, T.q4 - 2, t >= T.c ? { inclina: 0.12, bob: 0.005 * Math.abs(Math.sin(pedaleo(t, 0, T.q4 - 2))) } : {}));
  p.respira = t >= T.c ? 2.0 : 1;
  p.t = t; bocaVoz(p, t, T.m11, ENV.m11, 0.55); bocaVoz(p, t, T.m12, ENV.m12, 0.55); bocaVoz(p, t, T.m13, ENV.m13, 0.6); return p;
}
// ---- Graciela ----
const GPOS_L = { x: XG - 0.35, z: 0.25 };   // en su casa, entre el perchero y la mesita
function poseGraciela(t, pa) {
  if (enPuerta(t, pa)) {
    // P3: empapada bajo el alero, la toalla en la cabeza, el bidón en la izquierda; mira a Mauro
    const [dx, dz] = PUERTA9.get(graciela), x = XC + dx, z = dz;
    const mx = pa === "P2f" ? XC + 0.3 : mauroP.raiz.position.x;
    const gM = Math.atan2(mx - x, MP.z - z);
    const p = poseEn(t, [
      [0, { x, z, giro: gM * 0.6, ...aC(gM * 0.4, 0.0, 0.04), ...FRIO, ...BRAZOS.costado, manoI: [0.2, 0.12, 0.2], codoI: [0.8, -0.7, -0.1], dedoI: 0.5, respira: 1.5 }],
      [T.g3 - 0.1, { ...aC(gM * 0.4, -0.05, 0.02), ...FRIO, cejas: { alto: 0.6, ang: 0.4 } }, 0.25],
      [T.g5 - 0.15, { ...aC(gM * 0.35, 0.02, -0.03), ...SECA }, 0.3],
    ]);
    p.t = t; bocaVoz(p, t, T.g3, ENV.g3, 0.55); bocaVoz(p, t, T.g5, ENV.g5, 0.55); return p;
  }
  if (enSala1(t)) {
    const p = enLaBici(graciela, BICIS[1], t, [[0, { ...aC(0.1, -0.02), ...FRIO }]], pedalea(t, 2, T.p4 - 1.5));
    p.t = t; return p;
  }
  if (t >= T.q2 && t < T.q3) {
    // Q2: en su casa, el piloto puesto y el bidón en la izquierda; vibra; lee; "Bueno. Vuelvo a la cama."; cuelga el piloto
    const claves = [
      [T.q2, { x: GPOS_L.x, z: GPOS_L.z, giro: 0.25, ...aC(0.1, 0.05), ...CARA.neutra, ...BRAZOS.costado, manoI: [0.2, 0.12, 0.2], codoI: [0.8, -0.7, -0.1], dedoI: 0.5, manoD: [-0.08, 0.32, 0.33], codoD: [-0.8, -0.6, 0.1], dedoD: 0.4 }],
      [T.vibraG + 0.2, { ...aC(0.0, 0.42, 0.02), ...CARA.neutra, ojos: { abiertos: 0.95, y: -0.6 }, cejas: { alto: 0.5, ang: 0.3 } }, 0.25],
      [T.q2b, { ...aC(0.05, 0.1, 0.05), ...RISA }, 0.25],
      [T.cuelga + 0.05, { giro: -0.6, ...aC(-0.3, 0.0, 0.05), ...SONRIE }, 0.35],
    ];
    const p = poseEn(t, claves);
    const k = sg(t, T.cuelga - 0.1, T.cuelga + 0.25) * (1 - sg(t, T.cuelga + 0.75, T.cuelga + 1.05));
    if (k > 0) { manoA(graciela, p, V3(PERCH.x + 0.08, 1.68, PERCH.z + 0.1), k, "D"); p.codoD = [-0.9, -0.2, 0.0]; }
    const kb = sg(t, T.cuelga + 0.25, T.cuelga + 0.55) * (1 - sg(t, T.cuelga + 0.75, T.cuelga + 1.05));
    if (kb > 0) { manoA(graciela, p, V3(MESA_G.x - 0.1, MESA_G.y + 0.3, MESA_G.z + 0.05), kb, "I"); }
    p.t = t; bocaVoz(p, t, T.g9, ENV.g9, 0.55); return p;
  }
  if (enSala2(t)) {
    const base = [[0, { ...aC(0.15, 0.0), ...CONTENTO }],
      [T.g10 - 0.1, { ...aC(-0.35, 0.0, 0.05), ...CONTENTO, ojos: { abiertos: 1, feliz: 0.2, x: -0.6 }, cejas: { alto: 0.5, ang: 0.2, asim: 0.4 } }, 0.25],
      [T.g5b - 0.15, { ...aC(-0.3, 0.03, -0.03), ...SECA, ojos: { abiertos: 0.85, x: -0.5 } }, 0.25],
      [T.m12 + 0.2, { ...aC(-0.2, -0.05, 0.08), ...RISA }, 0.25]];
    const p = enLaBici(graciela, BICIS[1], t, base, pedalea(t, 2, T.q4 - 2));
    p.t = t; bocaVoz(p, t, T.g10, ENV.g10, 0.55); bocaVoz(p, t, T.g5b, ENV.g5, 0.55); return p;
  }
  const p = poseEn(t, [[0, lejos(2)]]); p.t = t; return p;
}
// ---- Nacho y los socios ----
function poseSocio(per, i, t, pa) {
  const enP = enPuerta(t, pa);
  if (enP && PUERTA9.has(per)) {
    const [dx, dz] = PUERTA9.get(per), x = XC + dx, z = dz;
    const mx = pa === "P2f" ? XC + 0.3 : mauroP.raiz.position.x;
    const gM = Math.atan2(mx - x, MP.z - z);
    const frio = { ...FRIO, cejas: { alto: 0.3 + 0.2 * Math.sin(i), ang: 0.4 } };
    const p = poseEn(t, [[0, { x, z, giro: gM * 0.55, ...aC(gM * 0.4, 0.05 * Math.sin(i * 2), 0.04 * Math.sin(i)), ...frio, ...BRAZOS.costado, manoI: [0.12, 0.25, 0.22], manoD: [-0.12, 0.25, 0.22], codoI: [0.8, -0.7, -0.1], codoD: [-0.8, -0.7, -0.1], respira: 1.6 }]]);
    if (per === nacho) { if (pa === "P2f") { p.manoD = [-0.05, 0.62, 0.42]; p.codoD = [-0.8, -0.4, 0.0]; } p.cabeza.asiente = 0.04; }
    p.t = t; return p;
  }
  const en1 = EN_BICI_1.find(([q]) => q === per), en2 = EN_BICI_2.find(([q]) => q === per);
  if (enSala1(t) && en1) {
    const n = en1[1], mira = 0.12 * Math.sin(n * 1.7);
    const base = [[0, { ...aC(mira, -0.05), ...CARA.neutra }]];
    if (per === nacho) base.push([T.n6 - 0.1, { ...aC(0.0, -0.02, 0.05), ...PERDIDO }, 0.2]);
    const p = enLaBici(per, BICIS[n - 1], t, base, pedalea(t, n, T.p4 - 1.2));
    p.t = t; if (per === nacho) bocaVoz(p, t, T.n6, ENV.n6, 0.55); return p;
  }
  if (enSala2(t) && en2) {
    const n = en2[1], mira = 0.12 * Math.sin(n * 1.7);
    const p = enLaBici(per, BICIS[n - 1], t, [[0, { ...aC(mira, -0.05), ...CONTENTO }]], pedalea(t, n, T.q4 - 2));
    p.t = t; return p;
  }
  const p = poseEn(t, [[0, lejos(4 + i)]]); p.t = t; return p;
}
