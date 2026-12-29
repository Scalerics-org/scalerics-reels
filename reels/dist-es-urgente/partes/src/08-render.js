// ================= RENDER =================
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const camA = new THREE.PerspectiveCamera(40, 1080 / 960, 0.05, 60), camB = new THREE.PerspectiveCamera(40, 1080 / 960, 0.05, 60); scene.add(camA, camB);
function ponerCamX(cam, v) { cam.position.set(v[0], v[1], v[2]); cam.up.set(0, 1, 0); cam.fov = v[6]; cam.updateProjectionMatrix(); cam.lookAt(v[3], v[4], v[5]); cam.updateMatrixWorld(true); }
const COSTURA = new THREE.Group(); { for (const [h, c, o] of [[22, C.navy, 34], [8, C.cr, 35]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1100, h), new THREE.MeshBasicMaterial({ color: c, depthTest: false, toneMapped: false })); m.renderOrder = o; m.layers.set(1); COSTURA.add(m); } camera.add(COSTURA); }
// la mano que toca la pantalla (capa 1, con su luz): sirve para Graciela y para Héctor (la misma piel), con el puño de cada uno
const MANO_L = crearManoToque(PIEL.clara), PUNO = []; { const p = mat(PIEL.clara, 0.55); MANO_L.add(mesh(new THREE.CylinderGeometry(0.043, 0.047, 0.2, 20), p, 0, -0.09, -0.004)); for (const c of [MARCA.cr, 0xdfe6ee]) { const q = new THREE.Group(), m = mat(c, 0.75); q.add(mesh(new THREE.CylinderGeometry(0.062, 0.078, 1.0, 24), m, 0, -0.66, -0.004)); const a = mesh(new THREE.TorusGeometry(0.056, 0.016, 10, 28), m, 0, -0.17, -0.004); a.rotation.x = Math.PI / 2; q.add(a); MANO_L.add(q); PUNO.push(q); } camera.add(MANO_L); MANO_L.traverse((o) => { if (o.isMesh) { o.layers.set(1); o.castShadow = o.receiveShadow = false; } }); }
{ const h = new THREE.HemisphereLight(0xfdfbf4, 0xa39a88, 2.3), d = new THREE.DirectionalLight(0xfff6ea, 1.3); d.position.set(-0.5, 1, 1.5); camera.add(d, d.target); d.target.position.set(0, 0, -1); scene.add(h); h.layers.set(1); d.layers.set(1); }
const pegar = (o, cy = 960, cx = 540) => { const k = halfK(); o.position.set((cx - 540) * k, (960 - cy) * k, -1); o.scale.setScalar(k); };
const FONDO = { dep: 0x1f3254, rin: 0x1f3254, cal: 0xdfe9f0, tar: 0xf3cfa6, gra: 0xf3cfa6 };
const SUELTOS = [AGARRE.r, AGARRE.d, AGARRE.n, MANO_V, ETQ_V, MURO, FILAS, PALLET, TELA, ZORRA, CEL_O, CEL_H, CEL_G, CEL_HP, TABLET, mate, ROLLO, REMITO, ETQ_S, MANO_P, PULGAR, PECHO, MANO_L];
const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); per.raiz.updateMatrixWorld(true); } return pr; };
const cabW = (per, y = 0.27) => per.cabeza.localToWorld(V3(0, y, 0));
// la palma abierta en el lugar de la mano: dir = hacia dónde van los dedos; pal = hacia dónde mira la palma
function palma(k, per, i, dir, pal, e = 1.1) { const o = PALMAS[k]; o.visible = true; o.scale.set((k[1] === "I" ? -1 : 1) * e, e, e); per.brazos[i].mano.visible = false; const f = per.brazos[i].mano; f.updateWorldMatrix(true, false); o.position.copy(f.getWorldPosition(V3(0, 0, 0))); orientar(o, dir, pal); o.updateMatrixWorld(true); return o; }
const enMundo = (per, x, y, z) => V3(x, y, z).transformDirection(per.cuerpo.matrixWorld);
// el mate en la mano derecha
function ponerMate(per) { mate.visible = true; mate.position.copy(manoPos(per, 1)).add(V3(0.07, -0.05, 0.035)); mate.rotation.set(0, 0, 0); }
// la tablet en la mano: apoyada en la palma, de cara al que la mira (y un poco a la cámara)
// (r1) el borde de la tablet queda EN la mano: agarre con el pulgar por delante del bisel
function ponerTablet(per, dia, rot, cual, e = 1) {
  dibujarTab(dia); TABLET.visible = true; TABLET.scale.setScalar(e); TABLET.rotation.set(rot[0], rot[1], rot[2] ?? 0, "YXZ"); const g = AGARRE[cual], b = V3(0.135, -0.09, 0); TABLET.position.copy(manoPos(per, 0)).sub(b.clone().multiplyScalar(e).applyEuler(TABLET.rotation)); TABLET.updateMatrixWorld(true);
  g.visible = true; g.scale.setScalar(1.12 * e); g.position.copy(TABLET.localToWorld(b)); g.quaternion.copy(TABLET.quaternion); per.brazos[0].mano.visible = false;
}
// ---- el depósito ----
const CEJAS_N = (() => { const L = []; nico.cabeza.traverse((o) => { if (o.isMesh && o.material.color && o.material.color.getHex() === ELENCO.empleado.cejasColor && o.geometry.type !== "SphereGeometry" && o.parent !== nico.cabeza) L.push(o); }); L.forEach((o) => (o.material = o.material.clone())); return L; })();
function enDeposito(t, pa) {
  CEJAS_N.forEach((o) => o.material.color.setHex(pa === "Q4p" || pa === "Q4n" ? 0x7a5238 : ELENCO.empleado.cejasColor));
  const Q = pa[0] === "Q" || pa === "C", mier = ["Q4", "Q4n", "Q4r", "Q4p", "C"].includes(pa);
  MURO.visible = !Q; FILAS.visible = Q; PISO_HOY.visible = pa !== "Q4r";
  if (Q) { ponerDias(mier ? ["JUEVES", "VIERNES", "LUNES"] : ["MIÉRCOLES", "JUEVES", "VIERNES"]); HOYS[0].visible = mier; if (!mier) ponerPallet(HOY_P[0][0], HOY_P[0][1], 0.02, false); C_HOY.visible = pa !== "C"; HOYS[2].visible = HOYS[3].visible = pa !== "C"; C_DIAS[0].visible = pa !== "C"; if (pa === "C") { C_DIAS[2].position.set(0.98, 2.5, -5.0); C_DIAS[2].scale.set(0.84, 0.84, 1); C_DIAS[1].visible = C_DIAS[2].visible = false; } else { C_DIAS[2].position.set(1.42, 3.75, -6.1); C_DIAS[2].scale.setScalar(1); } if (["Q4n", "Q4p", "Q4r"].includes(pa)) { C_HOY.visible = false; C_DIAS.forEach((c) => (c.visible = false)); } else if (pa !== "C") C_DIAS.forEach((c) => (c.visible = true)); }   // en el cierre, Nico abajo de VIERNES, a la vista
  else { const u = pa === "P2i" ? sg(t, T.paf - 0.24, T.paf) : pa === "P1" || pa === "P2" ? 0 : 1; ET2.visible = u > 0; if (u > 0) { const e = u * u, q = pa === "P2i" ? Math.max(0, 1 - sg(t, T.paf, T.paf + 0.12)) : 0; ET2.position.set(lerp(0.62, ET2_P.x, e), lerp(-0.25, ET2_P.y, e), ET2_P.z + 0.34 * (1 - e)); ET2.rotation.set(0, 0, lerp(-0.5, ET2_R, e)); ET2.scale.setScalar(1 + (u >= 1 ? 0.05 * q : 0)); } }
  if (pa === "P2i") {   // la mano de Nico: trae la etiqueta, ¡paf!, y se va
    const u = sg(t, T.paf - 0.24, T.paf), e = u * u, v = eio(sg(t, T.paf + 0.2, T.paf + 0.5)); if (u > 0 && v < 1) { MANO_P.visible = true; MANO_P.scale.setScalar(2.1); const c = V3(lerp(lerp(0.62, ET2_P.x, e), 0.75, v) + 0.1, lerp(lerp(-0.25, ET2_P.y, e), -0.6, v) - 0.2, ET2_P.z + 0.34 * (1 - e) + 0.06 + 0.3 * v); MANO_P.position.copy(c); orientar(MANO_P, V3(-0.42, 0.9, -0.08), V3(0, 0, -1)); }
    return;
  }
  const pr = ponerP(ruben, poseRuben(t, pa)), pd = ponerP(dario, poseDario(t, pa)), pn = ponerP(nico, poseNico(t, pa));
  if (pr && pr.mate) ponerMate(ruben);
  if (pr && pr.tablet === 1) ponerTablet(ruben, "mie", [-0.45, -0.1, 0.04], "r", 0.95);
  if (pr && pr.tablet === 2) ponerTablet(ruben, "mie", [-0.42, -0.1, 0.05], "r", 1.08);
  if (pd && pd.tablet) ponerTablet(dario, "mar", [-0.45, 0.3, -0.04], "d", 0.95);
  if (pd && pd.abre > 0.3) palma("dI", dario, 0, enMundo(dario, 0.35, 0.55, 0.75), enMundo(dario, -0.35, 0.85, -0.1));
  if (pd && pd.pulgar) { PULGAR.visible = true; PULGAR.scale.setScalar(1.15); PULGAR.position.copy(manoPos(dario, 1)); dario.brazos[1].mano.visible = false; orientar(PULGAR, V3(-0.72, 0.42, -0.5), V3(0.1, 0.15, 1)); }
  if (pn) {
    const mI = manoPos(nico, 0), mD = manoPos(nico, 1);
    if (pn.rollo === 1) { ROLLO.visible = true; ROLLO.scale.setScalar(1.15); ROLLO.position.copy(mD).add(V3(0, 0.075, 0.03)); ROLLO.rotation.set(1.2, 0, 0.35); }
    if (pn.rollo === 2) { ROLLO.visible = true; ROLLO.scale.setScalar(1.25); ROLLO.position.copy(mD).add(V3(0, 0.075, 0.03)); ROLLO.rotation.set(1.2, 0, -0.35); }
    if (pn.senala > 0.3) palma("nI", nico, 0, V3(0.42, 0.5, -0.55), V3(-0.35, 0.75, 0.6), 1.15);   // (r2) muestra el pallet con la mano abierta: el índice solo se leía parado
    if (pn.remito) { REMITO.visible = true; REMITO.scale.setScalar(0.95); REMITO.position.copy(mD).add(V3(-0.02, 0.11, 0.045)); REMITO.rotation.set(-0.25, pn.giro * 0.4 + 0.1, 0.1); if (pn.remito === 2) { REMITO.position.copy(mD).add(V3(-0.02, -0.02, 0.05)); REMITO.rotation.set(0, 0.2, 0.25); } ETQ_S.visible = pn.remito === 1; ETQ_S.scale.setScalar(0.86); ETQ_S.position.copy(mI).add(V3(0.06, 0.05, 0.085)); ETQ_S.rotation.set(-0.2, pn.giro * 0.4, -0.12); }
    PECHO.visible = !!pn.pecho;
    if (pa === "Q4p") {   // la mano entra por la derecha con la etiqueta, ¡paf!, aprieta y se va
      const u = sg(t, T.q4p - 0.04, T.paf2), e = u * u, w = eio(sg(t, T.paf2 + 0.16, T.paf2 + 0.42)), P = nico.cuerpo.localToWorld(V3(0.03, 0.275, 0.26)), f = 1 - e; ETQ_V.visible = t < T.paf2; ETQ_V.position.copy(P).add(V3(0.75 * f, -0.12 * f, 0.02 + 0.3 * f)); ETQ_V.rotation.set(-0.07, 0.3 * f, 0.1 - 0.35 * f);
      if (w < 1) { MANO_V.visible = true; MANO_V.scale.setScalar(1.35); MANO_V.position.copy(P).add(V3(0.17 + 0.75 * f + 0.9 * w, -0.05 - 0.12 * f - 0.1 * w, 0.055 + 0.3 * f + 0.25 * w)); orientar(MANO_V, V3(-0.93, 0.3, -0.08), V3(0, 0, -1)); }
    }
  }
}
// ---- el rincón de Héctor ----
function enRincon(t, pa) {
  ponerPallet(PALH.x + (pa === "P4" ? 0.13 : 0), PALH.z, 0, true); TELA.visible = pa !== "P5"; { const a = TELA.userData.arana; a.position.y = 0.93 + 0.03 * Math.sin(t * 1.9); a.rotation.y = 0.3 * Math.sin(t * 1.3); }
  if (pa === "P3h") return; CARTON.visible = true;
  const pr = ponerP(ruben, poseRuben(t, pa)), pd = pa === "P5" && ponerP(dario, poseDario(t, pa)), pn = pa === "P5" && ponerP(nico, poseNico(t, pa));
  if (pr && pr.oreja) { pr.manoD = alOido(ruben, CEL_O, -1); pr.codoD = [-1, -0.5, -0.1]; ruben.poner(pr); alOido(ruben, CEL_O, -1); }
  if (pn) { const m = manoPos(nico, 0), g = AGARRE.n, r = -0.1 + 0.05 * Math.sin(t * 7); ETQ_S.visible = g.visible = true; nico.brazos[0].mano.visible = false; ETQ_S.scale.setScalar(1.0); ETQ_S.rotation.set(0, -0.1, r); const b = V3(-0.262, -0.055, 0); ETQ_S.position.copy(m).sub(b.clone().applyEuler(ETQ_S.rotation)).add(V3(0, 0.02, 0.02)); ETQ_S.updateMatrixWorld(true); g.scale.set(-1.1, 1.1, 1.1); g.position.copy(ETQ_S.localToWorld(b)); g.rotation.set(0, -0.1, r + 0.12); }   // (r2) el pulgar acostado sobre el borde de la etiqueta
}
// ---- la vereda del súper ----
function enVereda(t, pa) {
  for (const h of hojasSuper) h.rotation.y = 0; { const q = pa === "Q3"; cartelSuper.position.set(q ? 0.42 : 0, VER + (q ? 3.28 : 3.85), FZ + 0.02); cartelSuper.scale.setScalar(q ? 0.62 : 1); }   // (r1) en Q3, más chico y más abajo: entra entero y llena la fachada
  const ph = ponerP(hector, poseHector(t, pa));
  if (pa === "P4") { ph.manoD = alOido(hector, CEL_H, -1); ph.codoD = [-1, -0.5, -0.1]; hector.poner(ph); alOido(hector, CEL_H, -1); }
  if (ph.cel) enBusca(hector, CEL_HP, PALMAS.hD, "hD", camB);
  if (pa === "Q3") {   // el celular baja de la oreja al pecho en la MISMA mano
    const a = alOido(hector, CEL_H, -1), p0 = CEL_H.position.clone(), q0 = CEL_H.quaternion.clone(), v = ph.baja; ph.manoD = lerpV(a, [-0.2, 0.17, 0.4], v); ph.manoD[2] += 0.12 * Math.sin(v * Math.PI); ph.codoD = [-1, -0.5, -0.1]; hector.poner(ph); if (v < 0.01) alOido(hector, CEL_H, -1); else { const m = manoPos(hector, 1); CEL_H.position.copy(p0).lerp(m.clone().add(V3(0.0, 0.075, -0.045)), v); if (v < 0.99) CEL_H.position.add(m.clone().sub(p0).multiplyScalar(0)); CEL_H.quaternion.copy(q0).slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.35, 0.35, 0.12)), v); }
  }
  if (pa === "Q3") {
    const pu = ponerP(ruso, poseRuso(t, pa)), dx = pu.x - RUS3.x; ponerPallet(PALQ.x + dx, PALQ.z, 0, false, VER + 0.07); ZORRA.visible = true; ZORRA.position.set(PALQ.x + dx, VER, PALQ.z); ZORRA.rotation.y = Math.PI / 2;
    const b = (dz) => ZORRA.localToWorld(V3(dz, 0.97, 0.82)); ZORRA.updateMatrixWorld(true); pu.manoI = aCuerpo(ruso, b(-0.15)); pu.manoD = aCuerpo(ruso, b(0.15)); ruso.poner(pu);
  }
}
function enBusca(per, CEL_, _p, k, cam) { const m = manoPos(per, 0); CEL_.visible = true; CEL_.scale.setScalar(1.5); CEL_.position.copy(m).add(V3(-0.07, 0.09, 0.03)); CEL_.lookAt(cabW(per).lerp(cam.position, 0.3)); CEL_.updateMatrixWorld(true); TOQ[k].visible = true; TOQ[k].scale.set(-1.05, 1.05, 1.05); per.brazos[1].mano.visible = false; const w = manoPos(per, 1); TOQ[k].position.copy(w); orientar(TOQ[k], CEL_.position.clone().add(V3(0, 0.02, 0.03)).sub(w), V3(0, 0.8, 0.6)); }
const TOQ = { nI: crearManoToque(ELENCO.empleado.piel), hD: crearManoToque(ELENCO.hector.piel, true), gD: crearManoToque(ELENCO.clienta.piel, true) }; for (const k in TOQ) { scene.add(TOQ[k]); SUELTOS.push(TOQ[k]); }
// ---- la rotisería ----
function enRotis(t, pa) { ponerP(graciela, poseGraciela(t, pa)); enBusca(graciela, CEL_G, null, "gD", camA); }
const LUGAR = { cal: enVereda, tar: enVereda, gra: enRotis, rin: enRincon, dep: enDeposito };
const lugarDe = (pa) => (pa === "Q3" ? "cal" : ["P3h", "P5"].includes(pa) ? "rin" : "dep");
function verLugar(l) { DEP.visible = l === "dep"; RIN.visible = l === "rin"; CAL.visible = l === "cal" || l === "tar"; GRAL.visible = l === "gra"; ponerLuces(l); scene.background.setHex(FONDO[l]); }
const limpiar = () => { for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; } for (const k in PALMAS) PALMAS[k].visible = false; for (const o of SUELTOS) o.visible = false; };
const pasada3D = (cam) => { for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(cam.position); renderer.render(scene, cam); };
// la mano en la pantalla: la yema en (px, py) de la pantalla; s = 0 afuera, 1 apoyada
function tocar(px, py, s, quien) { if (s < 0.01) return; const z = 0.8, k = halfK() * z, e = 1.0; MANO_L.visible = true; PUNO.forEach((p, i) => (p.visible = i === quien)); MANO_L.scale.setScalar(e); MANO_L.rotation.set(-0.25, 0, 0.5); const pt = MANO_L.userData.punta.clone().multiplyScalar(e).applyEuler(MANO_L.rotation); MANO_L.position.set((px - 540 + 260 * (1 - s)) * k - pt.x, (960 - py - 1150 * (1 - s)) * k - pt.y, -z - pt.z); }
function pantDias(t) {
  const dx = lerp(0, 1080, eio(sg(t, T.barr, T.barr + 0.3))); ponerPant(CELU, dx < 1079, -dx); ponerPant(CELU2, dx > 1, 1080 - dx);
  if (CELU.visible) dibujarDias(celT, "Rotisería Graciela", "10 cajas", DIAS_G, t >= T.toc1 ? 3 : -1, sg(t, T.toc1, T.toc1 + 0.45), 0, pu(sg(t, T.toc1 - 0.04, T.toc1 + 0.3)), "Entrega: viernes");
  if (CELU2.visible) dibujarDias(celT2, "Súper Héctor", "30 cajas · $ 36.000", DIAS_H, t >= T.toc2 ? 0 : -1, sg(t, T.toc2, T.toc2 + 0.4), sg(t, T.comp, T.comp + 0.12), pu(sg(t, T.toc2 - 0.04, T.toc2 + 0.3)), "Entrega: martes");
  const m = (tc, i, q) => { const s = eio(sg(t, tc - 0.34, tc - 0.04)) * (1 - eio(sg(t, tc + 0.12, tc + 0.36))); if (s > 0.01 && t > tc - 0.36 && t < tc + 0.4) tocar(800, renY(i), s, q); }; m(T.toc1, 3, 0); m(T.toc2, 0, 1);
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034); AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], q = pl[2], cel = q === "cel", sp = q === "partida"; planoActual = pa; limpiar();
  camera.aspect = 1080 / 1920;
  if (cel || sp) ponerCam([0, 0, 0, 0, 0, -1, 50], t, true); else ponerCam(pa === "P1" ? lineal(q, t) : catmull(q, t), t, true);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  const lugar = lugarDe(pa);
  if (sp) { const k = 0.05 * sg(t, T[pa.toLowerCase()], T[pa === "P4" ? "p5" : "q1c"]); ponerCamX(camA, push(PARTIDA[pa][0][1], k)); ponerCamX(camB, push(PARTIDA[pa][1][1], k)); }
  if (!cel && !sp) LUGAR[lugar](t, pa);
  // ---- pantallas ----
  ponerPant(CELU, false); ponerPant(CELU2, false);
  if (pa === "Q1c") pantDias(t);
  if (pa === "Q2t") { ponerPant(CELU, true); dibujarHoy(sg(t, T.q2t, T.q2t + 0.22)); CELU.scale.multiplyScalar(1 + 0.02 * sg(t, T.q2t, T.q3)); }
  COSTURA.visible = sp; if (sp) pegar(COSTURA);
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  camera.updateMatrixWorld(true);
  // ---- pasadas: la escena (capa 0; dos si está partida) y las tarjetas pegadas a la cámara (capa 1) ----
  camera.layers.set(0);
  if (sp) {
    renderer.setScissorTest(true);
    PARTIDA[pa].forEach(([lg], i) => { limpiar(); COSTURA.visible = true; const y = i ? 0 : 960; renderer.setViewport(0, y, 1080, 960); renderer.setScissor(0, y, 1080, 960); LUGAR[lg](t, pa); verLugar(lg); const cam = i ? camB : camA; if (!LIMPIO) { PROY = [cam, i]; globos(t, pa, i); PROY = null; } pasada3D(cam); });
    renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
  } else { if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa); if (!cel) { verLugar(lugar); pasada3D(camera); } }
  const bg = scene.background; if (!cel) scene.background = null; renderer.autoClear = cel; if (cel) renderer.clear(); else renderer.clearDepth();
  camera.layers.set(1); renderer.render(scene, camera); camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg;
}
function globos(t, pa, mitad) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const habla = (k, per, t0, { sobre = 70, dual = false, minY = 300, dx = 0, hasta = 99, maxY = 1860, ya = false, gl = k } = {}) => {
    if ((t < t0 - 0.04 && !ya) || t >= hasta) return; let g = GL[gl], e = ya && t < t0 + 0.2 ? 1 : ent(t0 - 0.04); if (dual) { const tc = t0 + CORTE[k]; if (t < tc) g = GL[k + "a"]; else e = 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18)); }
    hablar(g, per, e, 1, dx, minY, maxY, sobre);
  };
  const suelta = (k, t0, cy, hasta = 99, cx = 540, obj = null) => { if (t >= t0 - 0.04 && t < hasta) ponerGlobo(GL[k], cx, cy, ent(t0 - 0.04), obj, 2); };
  if (pa === "P1") { habla("d1", dario, T.d1, { hasta: T.r2 - 0.04, ya: true, sobre: 40 }); habla("r2", ruben, T.r2, { hasta: T.d3 - 0.25, sobre: 40 }); habla("d3", dario, T.d3, { sobre: 40 }); }
  if (pa === "P2") habla("n4", nico, T.n4, { gl: "n4a", sobre: 66 });
  if (pa === "P2i") suelta("n4", T.n4 + CORTE.n4, 380);
  if (pa === "P2d") { habla("r5", ruben, T.r5, { hasta: T.n6 - 0.1, sobre: 60 }); habla("n6", nico, T.n6, { sobre: 60 }); }
  if (pa === "P3") habla("r7", ruben, T.r7);
  if (pa === "P3d") habla("d8", dario, T.d8, { gl: "d8a" });
  if (pa === "P3h") suelta("d8", T.d8 + CORTE.d8, 390);
  if (pa === "P4" && mitad === 0) { habla("h9", hector, T.h9, { hasta: T.h9 + LEN.h9 + 0.1, minY: 208, sobre: 16 }); habla("h10", hector, T.h10, { minY: 208, sobre: 16, dual: true }); }
  if (pa === "P5") { habla("n11", nico, T.n11, { sobre: 50 }); rot("plata", T.p5, 1405); }
  if (pa === "Q1") { if (mitad === 0) habla("g13", graciela, T.g13, { minY: 208, sobre: 16 }); else habla("h14", hector, T.h14, { minY: 1000, sobre: 16 }); }
  if (pa === "Q1c") { if (t < T.toc1 - 0.35) { PISO_G = 1730; suelta("g15", T.g15, 1640); PISO_G = 1650; } }
  if (pa === "Q2") { habla("d1", dario, T.d1b, { hasta: T.r16 - 0.04, sobre: 40 }); habla("r16", ruben, T.r16, { sobre: 40 }); }
  if (pa === "Q3") { habla("h9b", hector, T.h9b, { hasta: T.r17 - 0.04, sobre: 60 }); if (t < T.gira + 0.12 && t >= T.r17 - 0.04) { const [x, y] = objPx(CEL_H), [, hy] = coronillaPx(hector); ponerGlobo(GL.r17, 430, hy - 60 - GL.r17.userData.H / 2, ent(T.r17 - 0.04), [x, y - 30], 1); } }
  if (pa === "Q3") { habla("h18", hector, T.h18, { sobre: 60 }); rot("pudo", T.rotv, 1480); }
  if (pa === "Q4") { habla("n19", nico, T.n19, { hasta: T.r20 - 0.04, sobre: 40 }); habla("r20", ruben, T.r20, { sobre: 40 }); }
  if (pa === "Q4n") habla("n21", nico, T.n21);
  if (pa === "Q4r") habla("r22", ruben, T.r22);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); renderer.getContext().finish(); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls, ms: Math.round(performance.now() - a) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
