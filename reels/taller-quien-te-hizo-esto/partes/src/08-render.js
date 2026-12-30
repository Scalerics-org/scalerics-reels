// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const CAMV = () => camera.position.clone();
const objW = (o, l) => { o.updateWorldMatrix(true, false); return o.localToWorld(l.clone()); };
const hombroW = (per, i) => { per.raiz.updateMatrixWorld(true); return per.cuerpo.localToWorld(per.brazos[i].hombro.clone()); };
const partesBrazo = (b) => [b.bola, b.sup1, b.codo, b.ante, b.puno, b.mano];
const esconderBrazo = (per, i) => { for (const o of partesBrazo(per.brazos[i])) o.visible = false; };
const PUNO_VIS = TODOS.map((p) => p.brazos.map((b) => b.puno.visible));
fusionar(SET, [ELEV.g]);
const LUGAR = (pa) => (pa === "Q2w" ? "coc" : "tal");
function luces(l) {
  const X = l === "coc" ? KX : planoActual === "P4" || planoActual === "P4b" || planoActual === "Q4" ? 4.6 : 0;
  sol.position.set(X + (l === "coc" ? 4 : 3.2), l === "coc" ? 4.5 : 5.2, l === "coc" ? 5 : 8.5); sol.target.position.set(X, 1.5, -0.4); sol.intensity = l === "coc" ? 1.7 : 1.55;
  relleno.position.set(X - 3, 1.4, 7); relleno.target.position.set(X, 1.9, 0); relleno.intensity = l === "coc" ? 0.5 : 1.0;
}
// ---- Graciela asomada por la ventanilla: lo que queda abajo del borde se recorta y el antebrazo apoyado tapa el corte ----
renderer.localClippingEnabled = true;
const CORTE_G = new THREE.Plane(V3(0, 1, 0), 99);
{ const M2 = new Map(); graciela.raiz.traverse((o) => { if (!o.isMesh) return; const f = (m) => { if (!M2.has(m)) { const c = m.clone(); c.clippingPlanes = [CORTE_G]; M2.set(m, c); } return M2.get(m); }; o.material = Array.isArray(o.material) ? o.material.map(f) : f(o.material); }); }
const PIERNAS_G = []; graciela.raiz.traverse((o) => { if (!o.isMesh && Math.abs(o.position.y - graciela.CADERA) < 1e-6 && Math.abs(Math.abs(o.position.x) - 0.1) < 1e-6) PIERNAS_G.push(o); });   // sentada adentro: las piernas atravesaban la puerta
const BRAZO_G = crearBrazoLibre(ELENCO.clienta.piel, MARCA.g); BRAZO_G.mano.visible = false; const PUNO_G = crearManoAgarra(ELENCO.clienta.piel, true, 0.35, 0.5, 0.3); scene.add(PUNO_G);
const FUERA_G = autoG.userData.cab.children.filter((o) => (o.material === ML.interior && o.position.z > 0) || (o.material === ML.vidrio && o.position.x > 0.5 && o.position.z > 0));
function ponerAsomada(on, t) {   // (r1) sin recorte: el cuerpo está sentado adentro y sale por el hueco; la puerta tapa lo de abajo. El antebrazo se apoya en el borde
  CORTE_G.constant = on ? -1.0 : 99; BRAZO_G.g.visible = PUNO_G.visible = on; if (!on) return;
  const c = CAR_G(t), ys = 1.027, P = (a, y, b) => AWc(c, a, y, b); esconderBrazo(graciela, 0); { const b = graciela.brazos[1]; for (const o of [b.codo, b.ante, b.puno, b.mano]) o.visible = false; }   // el otro antebrazo queda adentro del auto
  ponerBrazoLibre(BRAZO_G, hombroW(graciela, 0), P(0.97, ys + 0.055, -0.22), P(0.93, ys + 0.055, 0.16), P(1, 0, 1).sub(P(1, 0, 0)), V3(0, 1, 0)); BRAZO_G.mano.visible = false;
  PUNO_G.position.copy(P(0.93, ys + 0.042, 0.16)); PUNO_G.scale.set(-1.15, 1.15, 1.15); orientar(PUNO_G, P(1, 0, 1).sub(P(1, 0, 0)), V3(0, -1, 0));
}
// ---- brazos sueltos, pinzas y celulares ----
const CAMISA_O = 0x36568c, PIEL_O = ELENCO.oscar.piel;
const BRAZO_I = crearBrazoLibre(PIEL_O, CAMISA_O, true), BRAZO_D = crearBrazoLibre(PIEL_O, CAMISA_O, false);   // el que toca el escape (interior) y el de la frente (exterior)
const PIN_A = conManga(crearManoPinza(PIEL_O), CAMISA_O, 0.7, V3(-0.75, -0.75, 0.25)), PIN_B = conManga(crearManoPinza(PIEL_O), CAMISA_O, 0.7, V3(-0.75, -0.75, 0.25)), PIN_L = conManga(crearManoPinza(PIEL_O), CAMISA_O, 0.8, V3(-0.95, -0.4, 0.0)); scene.add(PIN_A, PIN_B, PIN_L);
const CEL_W = crearCelMano(MANO_W, ELENCO.walter.piel), CEL_G = crearCelMano(MANO_G, ELENCO.clienta.piel); scene.add(CEL_W, CEL_G);
const PIN_R = crearManoPinza(PIEL_O), PIN_K = conManga(crearManoPinza(PIEL_O), CAMISA_O, 0.8, V3(-1, -0.12, -0.1)); scene.add(PIN_R, PIN_K);
// la mano que aprieta los mangos del alicate: palma detrás, cuatro dedos que los abrazan por delante y la manga. +y = hacia la boca
const MANO_AL = new THREE.Group(); scene.add(MANO_AL);
{ const m = mat(PIEL_O, 0.55), som = mat(new THREE.Color(PIEL_O).multiplyScalar(0.88).getHex(), 0.6), cap = (r, a, c, q = m) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 14), q); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); MANO_AL.add(o); };
  MANO_AL.add(mesh(rbox(0.2, 0.19, 0.07, 0.032, 4), m, 0.0, 0.05, -0.06)); for (let i = 0; i < 4; i++) { const y = 0.13 - i * 0.046, q = i % 2 ? som : m; cap(0.024, V3(0.1, y, -0.05), V3(0.118, y, 0.02), q); cap(0.0235, V3(0.118, y, 0.02), V3(0.05, y - 0.002, 0.052), q); cap(0.0225, V3(0.05, y - 0.002, 0.052), V3(-0.012, y - 0.004, 0.044), q); }
  cap(0.028, V3(-0.09, 0.02, -0.04), V3(-0.118, 0.09, 0.008)); cap(0.025, V3(-0.118, 0.09, 0.008), V3(-0.108, 0.155, 0.03)); const mg = mesh(new THREE.CylinderGeometry(0.085, 0.1, 0.5, 24), mat(CAMISA_O, 0.7), 0.0, -0.32, -0.05); MANO_AL.add(mg); const pu = mesh(new THREE.TorusGeometry(0.08, 0.021, 10, 26).rotateX(Math.PI / 2), mat(CAMISA_O, 0.7), 0, -0.07, -0.05); MANO_AL.add(pu); sombras(MANO_AL); }
const MANGA_W = mesh(new THREE.SphereGeometry(0.066, 24, 18), mat(MARCA.cr2, 0.8)); scene.add(MANGA_W);   // (r2) el puño de la campera sobre la muñeca
const SUELTOS = [MANO_AL, MANGA_W].concat([PIN_R, PIN_K, PIN_A, PIN_B, PIN_L, CEL_W, CEL_G, HOJA, ROLLO, ALIC, LLAVE, BRAZO_I.g, BRAZO_D.g]);
// lleva el brazo i del personaje a un brazo suelto que toca `punto` (mundo) apuntando en `dir`; d = 0 en su lugar, 1 tocando
function tocar(B, per, i, punto, dir, dorso, d, codo, k = 1.15) {
  if (d <= 0.01) return; const S = hombroW(per, i), W0 = manoPos(per, i), E0 = per.brazos[i].codo.getWorldPosition(V3(0, 0, 0)); esconderBrazo(per, i);
  const n = dir.clone().normalize(), W1 = punto.clone().addScaledVector(n, -0.228 * k), W = W0.lerp(W1, d), E = E0.lerp(S.clone().lerp(W1, 0.5).add(codo), d);
  ponerBrazoLibre(B, S, E, W, n.lerp(V3(0, -1, 0.15), 1 - d), dorso, k);
}
// ---- el balanceo del escape ----
const balancea = (t, t0, a = 0.075) => (t < t0 ? 0 : a * Math.exp(-(t - t0) * 0.75) * Math.cos((t - t0) * 7.2));
function estadoEscape(t, pa) {
  let modo = "uno", b = 0;
  if (pa === "P1") b = t < T.toca2 ? balancea(t, 0, 0.075) : balancea(t, T.toca2, 0.08); else if (pa === "P1b") b = balancea(t, T.toca2, 0.08); else if (pa === "P5") b = balancea(t, T.p5 - 0.6, 0.04);
  else if (pa === "P5m") { modo = "dos"; b = balancea(t, T.p5m - 0.05, 0.05); }
  else if (["Q3s", "Q4", "Q4t", "Q5", "Q5o", "Q5w", "Q5l", "C"].includes(pa)) modo = "verde";
  ponerEscape(modo, b); ATA1.userData.corta(-1); SIL.rotation.x = 0; for (const l of ATA1.userData.monito.userData.lazos) l.scale.setScalar(1); ESC.updateMatrixWorld(true);
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const L = LUGAR(pa), tal = L === "tal"; luces(L);
  SET.visible = tal && pl[2] !== "tablet"; autoW.visible = ESC.visible = tal && typeof pl[2] !== "string"; ELEV.g.visible = autoW.visible; COC.visible = !tal; scene.background.setHex(tal ? 0x1b2d4d : 0xe8e3d2);
  estadoEscape(t, pa);
  autoG.visible = ["P4", "P4b", "Q4"].includes(pa); const cg = pa === "Q4" ? { ...CARG, x: CARG.x - 0.1, z: CARG.z - 0.5 } : CAR_G(t); if (autoG.visible) { autoG.position.set(cg.x, 0, cg.z); autoG.rotation.y = cg.giro; for (const r of autoG.userData.ruedas) r.rotation.x = (cg.z - CARG.z) / 0.36; }
  { const s = pa === "P4" || pa === "P4b" ? 0.05 * Math.exp(-Math.max(0, t - T.frena) * 3.2) * Math.cos((t - T.frena) * 22) * (t < T.frena ? 0.5 : 1) : 0; PARAG.children[0].rotation.z = -0.165 + s; MONI_G.rotation.z = -s * 1.5; }
  for (const o of FUERA_G) o.visible = pa !== "P4" && pa !== "P4b";
  autoW.userData.patentes.forEach((o) => (o.visible = !LIMPIO && !["P2", "P5m", "Q3", "Q3s", "P1b", "Q5o", "Q5w", "Q5l", "C"].includes(pa)));
  // ---- el atril ----
  CARRO.visible = tablet.visible = ["Q1m", "Q1o", "Q1t", "Q4t"].includes(pa); { const c = pa === "Q1m" ? CAR_X : CAR_M; CARRO.position.set(c.x, 0, c.z); CARRO.rotation.y = c.g; CARRO.updateMatrixWorld(true); tablet.position.copy(CARRO.localToWorld(V3(0, CAR_H, -0.02))); tablet.rotation.set(0, c.g, 0); }
  // ---- cámara ----
  const inserto = typeof pl[2] === "string";
  if (!inserto) ponerCam(catmull(pl[2], t), t, MADRES.includes(pa));
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  TODOS.forEach((p, i) => { p.raiz.visible = false; p.brazos.forEach((b, j) => { for (const o of partesBrazo(b)) o.visible = true; b.puno.visible = PUNO_VIS[i][j]; }); });
  for (const k in PALMAS) PALMAS[k].visible = false; for (const o of SUELTOS) o.visible = false;
  ponerAsomada(false, t);
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.raiz.rotation.set(0, 0, 0); per.poner(pr); } };
  if (!inserto) {
    ponerP(oscar, poseOscar(t, pa)); ponerP(walter, poseWalter(t, pa)); ponerP(maxi, poseMaxi(t, pa)); ponerP(graciela, poseGraciela(t, pa));
    if (pa === "P1") {   // Óscar toca el silenciador con el índice (dos veces) y baja la mano
      const d = 1 - eio(sg(t, T.o1 + 1.45, T.o1 + 1.85)), ap = t < T.toca2 ? 0.045 * sg(t, 0.05, 0.3) * (1 - eio(sg(t, T.toca2 - 0.16, T.toca2))) : 0.045 * sg(t, T.toca2 + 0.05, T.toca2 + 0.3);
      tocar(BRAZO_I, oscar, 0, V3(-0.13, YU - GAP - 2 * SH - 0.008 - ap, ZE + 0.1), V3(0.12, 1, -0.3), V3(-0.1, 0.2, 1), d, V3(0.1, -0.2, 0.12));
    }
    if (pa === "P3o" || pa === "Q1o") {   // "Acá.": el índice a la frente… en Q1o se desvía y baja a la tablet
      const fr = oscar.cabeza.localToWorld(V3(-0.12, pa === "Q1o" ? 0.475 : 0.45, 0.262)), dF = V3(0.9, 0.12, -0.42), codoF = V3(-0.3, -0.1, 0.1);
      if (pa === "P3o") tocar(BRAZO_D, oscar, 1, fr, dF, V3(-0.3, 0.9, 0.3), eio(sg(t, T.o8 - 0.3, T.o8 + 0.02)), codoF);
      else {
        const tb = objW(tablet.userData.pivote, V3(-0.115, 0.066, 0.031)), a = eio(sg(t, T.q1o - 0.06, T.baja - 0.2)) * 0.97, w = eio(sg(t, T.baja, T.toc)), dT = V3(0.86, -0.3, -0.38);
        const S = hombroW(oscar, 1), W0 = manoPos(oscar, 1), E0 = oscar.brazos[1].codo.getWorldPosition(V3(0, 0, 0)), k = 1.15; esconderBrazo(oscar, 1);
        const n1 = dF.clone().normalize(), n2 = dT.clone().normalize(), Wa = fr.clone().addScaledVector(n1, -0.228 * k), Wb = tb.clone().addScaledVector(n2, -0.228 * k), W = W0.lerp(Wa, a).lerp(Wb, w).add(V3(-0.16, 0, 0.16).multiplyScalar(Math.sin(Math.PI * w)));
        ponerBrazoLibre(BRAZO_D, S, E0.lerp(S.clone().lerp(Wa, 0.5).add(codoF), a).lerp(S.clone().lerp(Wb, 0.5).add(V3(-0.2, -0.1, 0.05)), w), W, V3(0, -1, 0.15).lerp(n1, a).lerp(n2, w), V3(-0.3, 0.9, 0.3), k);
      }
    }
    if (pa === "P2") {   // las manos de Óscar cierran el moñito: tiran de los dos lazos
      const u = bk(sg(t, T.p2 + 0.12, T.aprieta)) , f = eio(sg(t, T.aprieta + 0.3, T.aprieta + 0.62)), k = lerp(0.42, 1, u), mo = ATA1.userData.monito; for (const l of mo.userData.lazos) l.scale.set(k, lerp(0.55, 1, u), 1);
      for (const [P, s] of [[PIN_A, -1], [PIN_B, 1]]) { P.visible = true; P.scale.set(-s * 1.0, 1.0, 1.0); P.position.copy(mo.localToWorld(V3(s * 0.158 * k, 0.03, 0.014))).add(V3(s * 0.4 * f, -0.3 * f, 0.1 * f)); P.rotation.set(0, 0, s * 0.35); }
    }
    if (pa === "P3") { const a = manoPos(maxi, 0), b = manoPos(maxi, 1); HOJA.visible = true; HOJA.position.copy(a).lerp(b, 0.5).add(V3(0, 0.07, 0.02)); HOJA.scale.setScalar(1.15); HOJA.lookAt(HOJA.position.clone().add(V3(0.2, 0.75, 0.9))); }
    PIERNAS_G.forEach((o) => (o.visible = pa !== "P4")); if (pa === "P4" || pa === "P4b") ponerAsomada(true, t);
    if (pa === "P5") {   // (r1) el rollito entre el índice y el pulgar, por delante, debajo de las dos caras
      const h = manoPos(oscar, 0), u = t > T.p5 + 0.12; oscar.brazos[0].mano.visible = false; oscar.brazos[0].puno.visible = false; ROLLO.visible = PIN_R.visible = true; const e = 1.02, b = 0.12 * Math.sin((t - T.p5) * 5) * Math.exp(-(t - T.p5) * 1.2);
      PIN_R.scale.setScalar(e); PIN_R.rotation.set(0, 0, 1.12 + b * 0.3); PIN_R.position.set(0, 0, 0); { const q = objW(PIN_R, PINZA_M); PIN_R.position.copy(h).sub(q); }
      ponerBrazoLibre(BRAZO_I, hombroW(oscar, 0), hombroW(oscar, 0).lerp(h, 0.5).add(V3(0.1, -0.16, 0.06)), h, V3(0, 1, 0), V3(0, 0, 1)); esconderBrazo(oscar, 0); BRAZO_I.mano.visible = false;
      PIN_R.updateMatrixWorld(true); ROLLO.scale.setScalar(1.12); ROLLO.rotation.set(-0.12, 0.25, -2.6 + b); ROLLO.position.copy(PIN_R.position).add(V3(0.01, 0.063, 0.004));
    }
    if (pa === "Q2w") { const h = manoPos(walter, 0); walter.brazos[0].mano.visible = walter.brazos[0].puno.visible = false; CEL_W.visible = MANGA_W.visible = true; MANGA_W.position.copy(h); CEL_W.scale.setScalar(1.15); CEL_W.rotation.set(-0.35, Math.PI + 0.45, 0, "YXZ"); CEL_W.position.set(0, 0, 0); { const q = objW(CEL_W, CEL_W.userData.muneca); CEL_W.position.copy(h).sub(q); } }
    if (pa === "Q4") { const h = manoPos(graciela, 1); graciela.brazos[1].mano.visible = false; CEL_G.visible = true; CEL_G.scale.setScalar(1.95); CEL_G.position.set(0, 0, 0); CEL_G.lookAt(CAMV().sub(h)); CEL_G.rotateZ(0.06); { const q = objW(CEL_G, CEL_G.userData.muneca); CEL_G.position.copy(h).sub(q); } }
    if (pa === "Q3") {   // (r1) entra abierto, muerde la trenza, cierra: clic. El moñito salta y cae con su media vuelta, el silenciador baja un poco y el alicate se va
      const c = T.corta, u = eio(sg(t, T.q3 - 0.05, T.q3 + 0.28)), v = 1 - Math.pow(1 - sg(t, c + 0.02, c + 0.24), 2); ALIC.visible = MANO_AL.visible = true; const pto = ESC.localToWorld(V3(0.0, -0.088, 0.02));
      ALIC.position.copy(pto).add(V3(0.42 * (1 - u) + 0.35 * v - 0.012, 0.02 * (1 - u), 0.05)); ALIC.rotation.set(0, 0, 1.36); ALIC.scale.setScalar(0.88); const ab = lerp(0.27, 0.015, eio(sg(t, c - 0.1, c))); for (const b of ALIC_B) b.rotation.z = b.userData.s * -ab;
      ALIC.updateMatrixWorld(true); MANO_AL.position.copy(objW(ALIC, V3(0.0, -0.4, 0.0))); MANO_AL.rotation.set(0, 0, 1.36);
      if (t >= c) { ATA1.userData.corta(t - c); const q = 1 - Math.exp(-(t - c) * 16); SIL.position.y -= 0.045 * q; SIL.rotation.z = 0.045 - 0.05 * q * Math.cos((t - c) * 14) * Math.exp(-(t - c) * 3); }
    }
    if (pa === "Q5l") {   // (r1) la argolla pellizcada: el pulgar por delante, el índice por detrás
      const v = eio(sg(t, T.q5l, T.q5l + 0.3)), p = CAMV().lerp(walter.cabeza.localToWorld(V3(0, 0.2, 0.3)), 0.42), e = 1.06, q = V3(p.x - 0.105 - 0.3 * (1 - v), p.y - 0.02, p.z); LLAVE.visible = PIN_K.visible = true;
      PIN_K.scale.setScalar(0.92); PIN_K.position.copy(q); PIN_K.rotation.set(0, 0, 0.1); LLAVE.scale.setScalar(e); LLAVE.position.copy(q).add(V3(-0.004, -0.03, 0.0)); LLAVE.rotation.set(0, 0.12, 0.14 * Math.exp(-(t - T.q5l) * 2.2) * Math.cos((t - T.q5l) * 11));
      walter.campera.children[2].visible = false;
    } else walter.campera.children[2].visible = true;
  }
  // ---- pantallas ----
  if (pa === "Q1t") dibujarFicha(sg(t, T.q1t + 0.3, T.q1t + 0.5), t >= T.guarda + 0.2 ? 1 : 0, pu(sg(t, T.guarda - 0.04, T.guarda + 0.2)));
  else if (pa === "Q4t") dibujarPanel(sg(t, T.q4t - 0.25, T.q4t + 0.08), sg(t, T.q4t + 0.3, T.q4t + 0.52), sg(t, T.sinf - 0.2, T.sinf + 0.05), Math.round(lerp(0, 47600, eo(sg(t, T.q4t + 0.02, T.q4t + 0.6))) / 100) * 100);
  else if (pa === "Q1m" || pa === "Q1o") dibujarFicha(0, 0, -1);
  ponerCelu(false);
  if (pl[2] === "tablet") { tablet.updateMatrixWorld(true); const [, H] = tablet.userData.tam, f2 = pa === "Q1t" ? T.q2 : T.q5; camPantalla(tablet.userData.pivote, V3(0, H / 2 + 0.028, 0.0065), V3(0, 0, 1), H, lerp(0.655, 0.675, sg(t, pl[1], f2)), 40, t); }
  else if (pl[2] === "cel") { ponerCam(CAM_0, t, true); ponerCelu(true); if (pa === "Q2") dibujarCel(false, -1, 1, sg(t, T.q2 - 0.1, T.q2 + 0.22), sg(t, T.q2 + 0.25, T.q2 + 0.45), sg(t, T.q2 + 0.5, T.q2 + 0.7)); else dibujarCel(t >= T.toque + 0.2, pu(sg(t, T.toque - 0.04, T.toque + 0.2)), sg(t, T.toque + 0.2, T.toque + 0.4)); }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false; for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  renderer.render(scene, camera);
}
const Y_B = 1555;   // en el encuadre madre las burbujas van ABAJO de las caras (arriba está el moñito) y la cola sube a la boca
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const abajo = (g, per, t0, { cy = Y_B + (planoActual === "P5" ? 30 : 12), dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) hablarAbajo(GL[g], per, ent(t0 - 0.04), cy, dx); };
  const arriba = (g, per, t0, { minY = 250, dx = 0, sobre = 90, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) hablar(GL[g], per, ent(t0 - 0.04), 1, dx, minY, 1860, sobre); };
  const doble = (a, b, per, t0, c, o) => { if (t < t0 + c) (o?.sube ? arriba : abajo)(a, per, t0, o); else if (t < (o?.hasta ?? 99)) (o?.sube ? arriba : abajo)(b, per, t0 + c + 0.04, o); };
  if (pa === "P1") { if (t < T.o1 + CORTE.o1) hablarAbajo(GL.o1a, oscar, 1, Y_B + 12, 60); else if (t < T.w2 - 0.06) abajo("o1b", oscar, T.o1 + CORTE.o1 + 0.04, { dx: 60 }); else abajo("w2", walter, T.w2, { cy: Y_B + 45 });
    if (t < T.p1b) { const a = ent(0.22), b = ent(0.62); if (t >= 0.22) { ponerGuia(GUIAS[0], 235, 610, 330, 770, eo(sg(t, 0.22, 0.4))); ponerGlobo(ROT_.escape, 178, 600, a, null, 2); } if (t >= 0.62) { ponerGuia(GUIAS[1], 830, 605, 672, 590, eo(sg(t, 0.62, 0.8))); ponerGlobo(ROT_.alambre, 888, 600, b, null, 2); } }
  }
  if (pa === "P1b") abajo("o3", oscar, T.o3, { dx: 60, cy: Y_B + 45 });
  if (pa === "P2") { if (t >= T.o5 - 0.04) ponerGlobo(GL.o5a, 540, 1500, ent(T.o5 - 0.04), null, 1); }
  if (pa === "P2o" || pa === "P5" || pa === "Q1") {
    const o = { P2o: T.o5, P5: T.o5b }[pa], w = { P2o: T.w6, P5: T.w6b, Q1: T.w6c }[pa];
    if (pa === "Q1" && t < w - 0.06) abajo("o5b", oscar, T.o5c + 0.02, { dx: 60 }); else if (t < w - 0.06) doble("o5a", "o5b", oscar, o, CORTE.o5, { dx: 60 }); else abajo("w6", walter, w, { dx: -40 });
  }
  if (pa === "P3") arriba("m7", maxi, T.m7); if (pa === "P3o") arriba("o8", oscar, T.o8, { dx: 170, sobre: 60 });
  if (pa === "P4") doble("g9a", "g9", graciela, T.g9, 0.82, { sube: true, dx: -120, sobre: 60 });
  if (pa === "P4b") { if (t < T.rot - 0.02) ponerGlobo(GL.g9, 540, 400, 1, [900, 60], 1); if (t < T.rot) GL.g9.userData.cola.visible = false; if (t >= T.rot) ponerGlobo(ROT_.plata, 540, 420, ent(T.rot), null, 3); }
  if (pa === "Q1m") arriba("m7", maxi, T.m7b); if (pa === "Q1o") arriba("o8", oscar, T.o8b, { dx: 170, sobre: 60 });
  if (pa === "Q2w") doble("w11a", "w11", walter, T.w11, 0.62, { sube: true });
  if (pa === "Q3s") ponerGlobo(ROT_.cobrado, 540, 1520, ent(T.q3s + 0.05), null, 3);
  if (pa === "Q4") arriba("g12", graciela, T.g12);
  if (pa === "Q5") { if (t < T.w2b - 0.06) doble("o13a", "o13b", oscar, T.o13, CORTE.o13, { dx: 60 }); else abajo("w2", walter, T.w2b, { cy: Y_B + 45 }); }
  if (pa === "Q5o") abajo("o14", oscar, T.o14, { dx: 60, cy: Y_B + 45 }); if (pa === "Q5w") abajo("w15", walter, T.w15, { dx: -40, cy: Y_B + 45 });
}
// ---- las fotos: se sacan una vez con la misma escena ----
function capturar(k, prep, cam, alto) {
  prep(); for (const p of TODOS) p.raiz.visible = false; for (const o in GL) GL[o].visible = false; for (const o in ROT_) ROT_[o].visible = false; for (const g of GUIAS) g.visible = false; for (const o in PALMAS) PALMAS[o].visible = false; for (const o of SUELTOS) o.visible = false; ponerAsomada(false, 0); CELU.visible = CARRO.visible = tablet.visible = COC.visible = false; luces("tal");
  ponerCam(cam, 0, true); camera.updateMatrixWorld(true); renderer.render(scene, camera);
  const c = document.createElement("canvas"); c.width = 1080; c.height = alto; c.getContext("2d").drawImage(renderer.domElement, 0, 960 - alto / 2, 1080, alto, 0, 0, 1080, alto); MINI[k] = c; return c;
}
capturar("w", () => { planoActual = "P2"; SET.visible = autoW.visible = ESC.visible = true; autoG.visible = false; ponerEscape("uno", 0); ESC.updateMatrixWorld(true); }, [0.12, 2.3, 1.75, 0, 2.4, -0.17, 50], 660);
const CAM_FG = () => { const m = objW(MONI_G, V3(0, 0, 0)), n = V3(0.12, 0.06, 1).normalize().multiplyScalar(1.05); return [m.x + n.x, m.y + n.y + 0.05, m.z + n.z, m.x + 0.03, m.y + 0.05, m.z, 74]; };
autoG.position.set(CARG.x, 0, CARG.z); autoG.rotation.y = CARG.giro; autoG.updateMatrixWorld(true);
capturar("g", () => { planoActual = "P4b"; autoG.visible = true; autoG.position.set(CARG.x, 0, CARG.z); autoG.rotation.y = CARG.giro; }, CAM_FG(), 1080);
MANO_W.userData.pinta(); MANO_G.userData.pinta();
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null; return { plano: planoActual, avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), dibujos: renderer.info.render.calls }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
