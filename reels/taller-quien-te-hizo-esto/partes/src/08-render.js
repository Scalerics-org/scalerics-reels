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
const BRAZO_G = crearBrazoLibre(ELENCO.clienta.piel, MARCA.g); BRAZO_G.mano.visible = false; const PUNO_G = crearManoAgarra(ELENCO.clienta.piel, true, 0.35, 0.5, 0.3); scene.add(PUNO_G);
const FUERA_G = autoG.userData.cab.children.filter((o) => (o.material === ML.interior && o.position.z > 0) || (o.material === ML.vidrio && o.position.x > 0.5 && o.position.z > 0));
function ponerAsomada(on, t) {
  CORTE_G.constant = 99; BRAZO_G.g.visible = PUNO_G.visible = on; if (!on) return;
  const c = CAR_G(t), ys = 1.165, P = (a, y, b) => AWc(c, a, y, b); CORTE_G.constant = -(ys + 0.035);
  ponerBrazoLibre(BRAZO_G, P(0.98, ys + 0.15, -0.1), P(1.1, ys + 0.045, -0.24), P(1.13, ys + 0.055, 0.12), P(1, 0, 1).sub(P(1, 0, 0)), V3(0, 1, 0)); BRAZO_G.mano.visible = false;
  PUNO_G.position.copy(P(1.13, ys + 0.05, 0.13)); PUNO_G.scale.set(-1.15, 1.15, 1.15); orientar(PUNO_G, P(1, 0, 1).sub(P(1, 0, 0)), V3(0, -1, 0));
}
// ---- brazos sueltos, pinzas y celulares ----
const CAMISA_O = 0x36568c, PIEL_O = ELENCO.oscar.piel;
const BRAZO_I = crearBrazoLibre(PIEL_O, CAMISA_O, true), BRAZO_D = crearBrazoLibre(PIEL_O, CAMISA_O, false);   // el que toca el escape (interior) y el de la frente (exterior)
const PIN_A = conManga(crearManoPinza(PIEL_O), CAMISA_O, 0.7, V3(-0.75, -0.75, 0.25)), PIN_B = conManga(crearManoPinza(PIEL_O), CAMISA_O, 0.7, V3(-0.75, -0.75, 0.25)), PIN_L = conManga(crearManoPinza(PIEL_O), CAMISA_O, 0.8, V3(-0.95, -0.4, 0.0)); scene.add(PIN_A, PIN_B, PIN_L);
const CEL_W = crearCelMano(MANO_W, ELENCO.walter.piel), CEL_G = crearCelMano(MANO_G, ELENCO.clienta.piel); scene.add(CEL_W, CEL_G);
const SUELTOS = [PIN_A, PIN_B, PIN_L, CEL_W, CEL_G, HOJA, ROLLO, ALIC, LLAVE, BRAZO_I.g, BRAZO_D.g];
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
  ponerEscape(modo, b); ATA1.userData.corta(false); for (const l of ATA1.userData.monito.userData.lazos) l.scale.setScalar(1); ESC.updateMatrixWorld(true);
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const L = LUGAR(pa), tal = L === "tal"; luces(L);
  SET.visible = autoW.visible = ESC.visible = tal; COC.visible = !tal; scene.background.setHex(tal ? 0x1b2d4d : 0xe8e3d2);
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
      const fr = oscar.cabeza.localToWorld(V3(-0.13, 0.43, 0.262)), dF = V3(0.9, 0.12, -0.42), codoF = V3(-0.3, -0.1, 0.1);
      if (pa === "P3o") tocar(BRAZO_D, oscar, 1, fr, dF, V3(-0.3, 0.9, 0.3), eio(sg(t, T.o8 - 0.3, T.o8 + 0.02)), codoF);
      else {
        const tb = objW(tablet.userData.pivote, V3(-0.1, 0.1, 0.012)), a = eio(sg(t, T.q1o - 0.06, T.baja - 0.2)) * 0.97, w = eio(sg(t, T.baja, T.toc)), dT = V3(0.8, -0.35, -0.5);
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
    if (pa === "P4" || pa === "P4b") ponerAsomada(true, t);
    if (pa === "P5") { const h = manoPos(oscar, 0); ROLLO.visible = t > T.p5 + 0.12; ROLLO.scale.setScalar(1.6); ROLLO.position.copy(h).add(V3(0.0, 0.1, 0.03)); ROLLO.rotation.set(-0.1, 0.35, -2.2 + 0.25 * Math.sin((t - T.p5) * 5) * Math.exp(-(t - T.p5) * 1.2)); }
    if (pa === "Q2w") { const h = manoPos(walter, 0); walter.brazos[0].mano.visible = false; CEL_W.visible = true; CEL_W.scale.setScalar(1.15); CEL_W.rotation.set(-0.35, Math.PI + 0.45, 0, "YXZ"); CEL_W.position.set(0, 0, 0); { const q = objW(CEL_W, CEL_W.userData.muneca); CEL_W.position.copy(h).sub(q); } }
    if (pa === "Q4") { const h = manoPos(graciela, 1); graciela.brazos[1].mano.visible = false; CEL_G.visible = true; CEL_G.scale.setScalar(1.55); CEL_G.position.set(0, 0, 0); CEL_G.lookAt(CAMV().sub(h)); CEL_G.rotateZ(0.06); { const q = objW(CEL_G, CEL_G.userData.muneca); CEL_G.position.copy(h).sub(q); } }
    if (pa === "Q3") {   // el alicate corta el alambre: clic, y el moñito cae
      const c = T.corta, u = eio(sg(t, T.q3, T.q3 + 0.22)), cae = Math.max(0, t - c - 0.02); ALIC.visible = true; ALIC.scale.setScalar(1.05); const pto = ESC.localToWorld(V3(0.0, -0.085, 0.02)); ALIC.position.copy(pto).add(V3(0.3 * (1 - u) - 0.012, 0.05 * (1 - u), 0.03)); ALIC.rotation.set(0, 0, 1.25); const ab = t < c - 0.08 ? 0.2 : lerp(0.2, 0.0, eio(sg(t, c - 0.08, c))); for (const b of ALIC_B) b.rotation.z = -b.userData.s * ab;
      if (t >= c) { ATA1.userData.corta(true); for (const o of [ATA1.userData.monito, ATA1.userData.tira]) { o.position.y -= 3.6 * cae * cae; o.position.z += 0.05 + Math.min(0.3, 2.0 * cae); } }
    }
    if (pa === "Q5l") { const v = eio(sg(t, T.q5l, T.q5l + 0.3)), p = CAMV().lerp(walter.cabeza.localToWorld(V3(0, 0.2, 0.3)), 0.42); LLAVE.visible = PIN_L.visible = true; const e = 1.12, q = V3(p.x - 0.12 - 0.25 * (1 - v), p.y + 0.02, p.z); LLAVE.scale.setScalar(e); LLAVE.position.copy(q); LLAVE.rotation.z = 0.16 * Math.exp(-(t - T.q5l) * 2.2) * Math.cos((t - T.q5l) * 11); PIN_L.scale.setScalar(0.95); PIN_L.position.copy(q).add(V3(0, 0.034, 0)); PIN_L.rotation.set(0, 0, 0.12); }
  }
  // ---- pantallas ----
  if (pa === "Q1t") dibujarFicha(sg(t, T.q1t + 0.3, T.q1t + 0.5), t >= T.guarda + 0.2 ? 1 : 0, pu(sg(t, T.guarda - 0.04, T.guarda + 0.2)));
  else if (pa === "Q4t") dibujarPanel(sg(t, T.q4t - 0.25, T.q4t + 0.08), sg(t, T.q4t + 0.3, T.q4t + 0.52), sg(t, T.sinf - 0.2, T.sinf + 0.05), Math.round(lerp(0, 47600, eo(sg(t, T.q4t + 0.02, T.q4t + 0.6))) / 100) * 100);
  else if (pa === "Q1m" || pa === "Q1o") dibujarFicha(0, 0, -1);
  ponerCelu(false);
  if (pl[2] === "tablet") { tablet.updateMatrixWorld(true); const [, H] = tablet.userData.tam, f2 = pa === "Q1t" ? T.q2 : T.q5; camPantalla(tablet.userData.pivote, V3(0, H / 2 + 0.028, 0.0065), V3(0, 0, 1), H, lerp(0.655, 0.675, sg(t, pl[1], f2)), 40, t); }
  else if (pl[2] === "cel") { ponerCam(CAM_0, t, true); ponerCelu(true); if (pa === "Q2") dibujarCel(false, -1, 1, sg(t, T.q2 - 0.1, T.q2 + 0.22), sg(t, T.q2 + 0.45, T.q2 + 0.65), sg(t, T.q2 + 0.8, T.q2 + 1.0)); else dibujarCel(t >= T.toque + 0.2, pu(sg(t, T.toque - 0.04, T.toque + 0.2)), sg(t, T.toque + 0.2, T.toque + 0.4)); }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  renderer.render(scene, camera);
}
const Y_B = 1555;   // en el encuadre madre las burbujas van ABAJO de las caras (arriba está el moñito) y la cola sube a la boca
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const abajo = (g, per, t0, { cy = Y_B, dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) hablarAbajo(GL[g], per, ent(t0 - 0.04), cy, dx); };
  const arriba = (g, per, t0, { minY = 250, dx = 0, sobre = 90, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) hablar(GL[g], per, ent(t0 - 0.04), 1, dx, minY, 1860, sobre); };
  const doble = (a, b, per, t0, c, o) => { if (t < t0 + c) (o?.sube ? arriba : abajo)(a, per, t0, o); else if (t < (o?.hasta ?? 99)) (o?.sube ? arriba : abajo)(b, per, t0 + c + 0.04, o); };
  if (pa === "P1") { if (t < T.o1 + CORTE.o1) hablarAbajo(GL.o1a, oscar, 1, Y_B, 60); else if (t < T.w2 - 0.06) abajo("o1b", oscar, T.o1 + CORTE.o1 + 0.04, { dx: 60 }); else abajo("w2", walter, T.w2, { cy: Y_B + 45 }); }
  if (pa === "P1b") abajo("o3", oscar, T.o3, { dx: 60, cy: Y_B + 45 });
  if (pa === "P2") { if (t >= T.o5 - 0.04) ponerGlobo(GL.o5a, 540, 1500, ent(T.o5 - 0.04), null, 1); }
  if (pa === "P2o" || pa === "P5" || pa === "Q1") {
    const o = { P2o: T.o5, P5: T.o5b }[pa], w = { P2o: T.w6, P5: T.w6b, Q1: T.w6c }[pa];
    if (pa === "Q1" && t < w - 0.06) abajo("o5b", oscar, T.o5c + 0.02, { dx: 60 }); else if (t < w - 0.06) doble("o5a", "o5b", oscar, o, CORTE.o5, { dx: 60 }); else abajo("w6", walter, w, { dx: -40 });
  }
  if (pa === "P3") arriba("m7", maxi, T.m7); if (pa === "P3o") arriba("o8", oscar, T.o8, { dx: 170, sobre: 60 });
  if (pa === "P4") doble("g9a", "g9", graciela, T.g9, 0.82, { sube: true, dx: -120, sobre: 60 });
  if (pa === "P4b") { if (t >= T.rot) ponerGlobo(ROT_.plata, 540, 420, ent(T.rot), null, 3); }
  if (pa === "Q1m") arriba("m7", maxi, T.m7b); if (pa === "Q1o") arriba("o8", oscar, T.o8b, { dx: 170, sobre: 60 });
  if (pa === "Q2w") doble("w11a", "w11", walter, T.w11, 0.62, { sube: true });
  if (pa === "Q3s") ponerGlobo(ROT_.cobrado, 540, 1520, ent(T.q3s + 0.2), null, 3);
  if (pa === "Q4") arriba("g12", graciela, T.g12);
  if (pa === "Q5") { if (t < T.w2b - 0.06) doble("o13a", "o13b", oscar, T.o13, CORTE.o13, { dx: 60 }); else abajo("w2", walter, T.w2b, { cy: Y_B + 45 }); }
  if (pa === "Q5o") abajo("o14", oscar, T.o14, { dx: 60, cy: Y_B + 45 }); if (pa === "Q5w") abajo("w15", walter, T.w15, { dx: -40, cy: Y_B + 45 });
}
// ---- las fotos: se sacan una vez con la misma escena ----
function capturar(k, prep, cam, alto) {
  prep(); for (const p of TODOS) p.raiz.visible = false; for (const o in GL) GL[o].visible = false; for (const o in ROT_) ROT_[o].visible = false; for (const o in PALMAS) PALMAS[o].visible = false; for (const o of SUELTOS) o.visible = false; ponerAsomada(false, 0); CELU.visible = CARRO.visible = tablet.visible = COC.visible = false; luces("tal");
  ponerCam(cam, 0, true); camera.updateMatrixWorld(true); renderer.render(scene, camera);
  const c = document.createElement("canvas"); c.width = 1080; c.height = alto; c.getContext("2d").drawImage(renderer.domElement, 0, 960 - alto / 2, 1080, alto, 0, 0, 1080, alto); MINI[k] = c; return c;
}
capturar("w", () => { planoActual = "P2"; SET.visible = autoW.visible = ESC.visible = true; autoG.visible = false; ponerEscape("uno", 0); ESC.updateMatrixWorld(true); }, [0.12, 2.3, 1.75, 0, 2.4, -0.17, 50], 660);
capturar("g", () => { planoActual = "P4b"; autoG.visible = true; autoG.position.set(CARG.x, 0, CARG.z); autoG.rotation.y = CARG.giro; }, [CAM_GM[0], CAM_GM[1], CAM_GM[2], 4.62, 0.42, -0.1, 50], 1080);
MANO_W.userData.pinta(); MANO_G.userData.pinta();
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null; return { plano: planoActual, avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), dibujos: renderer.info.render.calls }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
