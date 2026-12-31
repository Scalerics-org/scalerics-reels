// =====================================================================================================
// RENDER
// =====================================================================================================
const LUZ = { rece: [0xe9f3f8, 0xfffdf4, 0x9a9a88, 1.75, 2.0], cons: [0xcfeebc, 0xfdfffa, 0x8f9c88, 1.85, 1.6], liv: [0xe3d3b0, 0xfff6e6, 0x9a8a78, 1.6, 1.7] };
function luces(x0, L, sx = -2.6, sz = 4.2) {   // día de sol, desde la izquierda de la cámara
  scene.background.set(L[0]); cielo.color.set(L[1]); cielo.groundColor.set(L[2]); cielo.intensity = L[3]; relleno.intensity = 0.75; sol.intensity = L[4]; sol.color.set(0xfff1d6);
  sol.position.set(x0 + sx, 5.4, sz); sol.target.position.set(x0 + 0.1, 0.7, -0.4); relleno.position.set(x0 - sx * 0.6, 2.6, sz > 0 ? 8 : -8); relleno.target.position.set(x0, 1.2, 0); rim.position.set(x0 - sx, 4, -6); rim.target.position.set(x0, 1.2, 0);
  for (const l of [sol, relleno, rim]) l.target.updateMatrixWorld();
}
scene.add(rim.target);
function crearManoToque(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.12, 0.115, 0.055, 0.024, 4), m, 0, 0.055, 0));
  const ind = mesh(new THREE.CapsuleGeometry(0.0185, 0.1, 6, 14), m, -0.038, 0.16, 0.004); g.add(ind); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.012, 0.014, 0.005), un, -0.038, 0.207, 0.0205));
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); if (i) g.add(caja(0.0035, 0.03, 0.006, som, -0.015 + i * 0.03, 0.112, 0.022, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p);
  if (izq) g.scale.x = -1;
  g.userData.punta = V3(-0.038, 0.228, 0); return sombras(g);
}
// el dedo de Gerardo sobre la pantalla (capa 1, con su luz; de dist-una-caja)
const DEDO = crearManoToque(ELENCO.gerardo.piel); DEDO.add(mesh(new THREE.CylinderGeometry(0.05, 0.075, 0.9, 20), mat(0x365f28, 0.7), 0.0, -0.47, -0.004)); DEDO.add(mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.05, 20), mat(0x2c4f20, 0.7), 0, -0.03, -0.004)); camera.add(DEDO); DEDO.traverse((o) => { if (o.isMesh) { o.layers.set(1); o.castShadow = o.receiveShadow = false; o.renderOrder = 50; o.material.transparent = true; } });
const LUZD = [];
{ const h = new THREE.HemisphereLight(0xfdfbf4, 0xa39a88, 2.0), d = new THREE.DirectionalLight(0xfff6ea, 1.2); d.position.set(-0.5, 1, 1.5); camera.add(d, d.target); d.target.position.set(0, 0, -1); scene.add(h); LUZD.push(h, d); }
function ponerDedo(px, py, s) { DEDO.visible = s > 0.01; for (const l of LUZD) l.visible = DEDO.visible; if (!DEDO.visible) return; const z = 0.8, k = halfK() * z; DEDO.rotation.set(-0.25, 0, 0.42); DEDO.updateMatrix(); const pt = DEDO.userData.punta.clone().applyEuler(DEDO.rotation); DEDO.position.set((px - 540 + 260 * (1 - s)) * k - pt.x, (960 - py - 1150 * (1 - s)) * k - pt.y, -z - pt.z); }
const _qi = new THREE.Quaternion(), _qc = new THREE.Quaternion();
// un objeto sostenido por el borde de abajo, de cara a la cámara `cam` (rot = giro propio), con la mano `lado` abierta por detrás y el pulgar adelante
function sostener(o, per, n, lado, abajo, cam, incl = 0) {
  per.raiz.updateMatrixWorld(true); const m = manoMundo(per, lado, _a).clone(); o.visible = true; o.position.copy(m); o.lookAt(cam.x, m.y + incl, cam.z); o.updateMatrixWorld(true); const up = V3(0, 1, 0).applyQuaternion(o.quaternion), fr = V3(0, 0, 1).applyQuaternion(o.quaternion);
  o.position.addScaledVector(up, abajo + 0.02).addScaledVector(fr, 0.03);
  const g = MAB[n + lado]; g.visible = true; per.brazos[lado === "I" ? 0 : 1].mano.visible = false; _my.copy(up); _mz.copy(fr); _mx.crossVectors(_my, _mz); g.position.copy(m).addScaledVector(fr, -0.03).addScaledVector(up, 0.01); g.quaternion.setFromRotationMatrix(_mm.makeBasis(_mx, _my, _mz)); g.scale.set(lado === "I" ? -1.05 : 1.05, 1.05, 1.05); g.userData.dobla(0.0, 0.1);
}
const camA = new THREE.PerspectiveCamera(40, 1080 / 960, 0.05, 60), camB = camA.clone(); scene.add(camA, camB);
function ponerCamX(cam, v, dz) { cam.position.set(v[0], v[1], v[2] - dz); cam.up.set(0, 1, 0); cam.fov = v[6]; cam.updateProjectionMatrix(); cam.lookAt(v[3], v[4], v[5]); cam.updateMatrixWorld(true); }
const COSTURA = new THREE.Group(); { for (const [h, c, o] of [[24, C.navy, 34], [9, C.g, 35]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1100, h), new THREE.MeshBasicMaterial({ color: c, depthTest: false, transparent: true, toneMapped: false })); m.renderOrder = o; m.layers.set(1); COSTURA.add(m); } camera.add(COSTURA); }
let camPos = V3(0, 0, 0);
function sombraEn(i, x, z, sx, sy) { const m = MANCHAS[i]; m.visible = true; m.position.set(x, 0.006, z); m.scale.set(sx, sy, 1); }
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0]; const pa = planoActual, ins = pl[2] === null, par = pl[2] === "partida", esta = (...l) => l.includes(pa);
  dibujarInterfaz(t);
  const M_ = esta("P1", "P2", "Q1"), V_ = esta("P4", "P4w", "Q5", "Q5b", "C"), G_ = esta("P5", "Q1g");
  if (!par) luces(M_ || G_ ? 0.6 : 1.3, LUZ.rece, M_ || G_ ? -3.6 : -2.2, M_ || G_ ? 2.6 : pa === "P4i" ? -3.4 : 4.4);
  // ---- lugares ----
  const rec = !ins && !par; RECE.visible = MOSG.visible = rec; MARCO.visible = FONDO.visible = CALLE.visible = rec && !esta("P4i"); DERE.visible = rec; FRENTE.visible = rec && !V_; CONS.visible = LIV.visible = par;
  if (V_ || G_) MOSG.visible = !esta("Q5b", "C") && !G_;
  // ---- cámara ----
  if (rec) ponerCam(catmull(pl[2], t), t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true); camPos.copy(camera.position);
  // ---- quién ----
  gerardo.raiz.visible = esta("P1", "Q1") || par; coco.raiz.visible = gerardo.raiz.visible; walter.raiz.visible = esta("P2", "P4", "P4w", "Q5"); simon.raiz.visible = pa === "P2"; ines.raiz.visible = esta("P1", "P2", "P4i", "Q1", "C") || par;
  graciela.raiz.visible = esta("P1", "P2", "P5", "Q1", "Q1g", "Q5") && !LIMPIO; mora.raiz.visible = graciela.raiz.visible; bruno.raiz.visible = esta("Q1", "Q5b"); vaca.raiz.visible = esta("P4", "P4w", "P5", "Q5", "Q5b", "C");
  for (const k in MAB) MAB[k].visible = false; for (const p of TODOS) for (const z of p.brazos) z.mano.visible = true; for (const m of MANCHAS) m.visible = false;
  PAP.visible = CELB.visible = CELW.visible = MATE.visible = false; CAMPA.rotation.z = 0; MARCO.position.y = MARCO.rotation.z = 0;
  if (gerardo.raiz.visible) { const p = poseGerardo(t); gerardo.poner(p); if (par) perroEnAlto(gerardo, "gerardo", p, { ...perroCoco(t), giro: -0.1 }, [0.15, 0.25, 0.44], 0.0); else { const ta = pa === "Q1" ? T.b11 - 0.3 : T.asoma, u = (pa === "Q1" ? 1 : 1.35) * eio(sg(t, ta, ta + 0.42)); perroEnAlto(gerardo, "gerardo", p, perroCoco(t), [ALTO.o[0], ALTO.o[1] - 0.12 * u, ALTO.o[2] - 0.05 * u]); } if (!par) sombraEn(0, p.x, p.z, 0.7, 0.6); }
  if (walter.raiz.visible) { const p = poseWalter(t); walter.poner(p); if (pa === "Q5") { { const u = sg(t, T.w16 - 0.22, T.w16 + 0.02); if (u > 0) { const k = lerp(0.3, 1, eo(u)); CELW.scale.setScalar(3.4 * k); sostener(CELW, walter, "walter", "I", 0.16 * k, camPos, 0.1); } } } sombraEn(0, p.x, p.z, 0.7, 0.6); }
  if (simon.raiz.visible) { ponerPerro(simon, poseSimon(t)); sombraEn(1, SM.x, SM.z - 0.1, 0.75, 0.6); }
  if (graciela.raiz.visible) {
    const p = poseGraciela(t); graciela.poner(p); moraAUpa(p, poseMora(t)); sombraEn(2, p.x, p.z, 0.65, 0.6);
    if (pa !== "Q5") { sostener(PAP, graciela, "graciela", "I", 0.11, camPos, pa === "Q1g" ? 0.35 : 0.1); if (M_) PAP.scale.setScalar(1.25); else PAP.scale.setScalar(1); }
  }
  if (ines.raiz.visible) { const p = poseInes(t); ines.poner(p); if (par) { MATE.visible = true; MATE.position.copy(manoMundo(ines, "I", _a)).add(V3(0.06, -0.06, 0.045)); MATE.rotation.set(0, 0.3, 0); } else sombraEn(3, p.x, p.z, 0.6, 0.5); }
  if (bruno.raiz.visible) { const p = poseBruno(t); bruno.poner(p); if (pa === "Q1") sostener(CELB, bruno, "bruno", "I", 0.1, V3(-1.6, 0, -0.5), 0.1); sombraEn(4, p.x, p.z, 0.6, 0.5); }
  if (vaca.raiz.visible) vaca.poner(poseVaca(t));
  // el TOC: la recepción tiembla y la campanita queda sonando
  if (esta("Q5", "Q5b")) { const v = t - T.toc; if (v > 0) { const k = Math.exp(-v * 8); camera.position.y += 0.035 * k * Math.sin(v * 60); camera.position.x += 0.012 * k * Math.sin(v * 47); camera.updateMatrixWorld(true); MARCO.position.y = 0.06 * Math.exp(-v * 9) * Math.abs(Math.sin(v * 34)); MARCO.rotation.z = 0.02 * Math.exp(-v * 7) * Math.sin(v * 38); CAMPA.rotation.z = 0.55 * Math.exp(-v * 1.8) * Math.sin(v * 17); } }
  // ---- insertos ----
  const INS = { P3: INS_W, Q2: INS_G, Q3t: INS_T, Q4: INS_T }[pa];
  for (const I of INSERTOS) I.g.visible = I === INS;
  if (ins || par) { ponerCam([0, 1.5, 300, 0, 1.5, 290, 50], 0); camera.updateMatrixWorld(true); }
  if (INS) { const esc = lerp(1.0, 1.03, eo(sg(t, pl[1], pl[1] + 1.4))); INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(halfK() * PXK * esc * (INS === INS_T ? 1.03 : 1.06)); }
  ponerDedo(0, 0, 0); if (pa === "Q2" && t > T.toca - 0.5 && t < T.toca + 0.4) ponerDedo(640, 1610, eio(sg(t, T.toca - 0.45, T.toca - 0.06)) * (1 - eio(sg(t, T.toca + 0.1, T.toca + 0.38))));
  if (!par) for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- tarjetas ----
  AVISOS.length = 0; for (const k in GL) GL[k].visible = false; COSTURA.visible = par;
  const cartas = !LIMPIO && !en(tIn, P1, P2);
  if (!par) { if (cartas) tarjetas(t); renderer.render(scene, camera); return; }
  // ---- la videollamada: dos mitades (capa 0) y encima lo pegado a la cámara (capa 1) ----
  const k = halfK(); COSTURA.position.set(0, 0, -1); COSTURA.scale.setScalar(k); const dz = 0.05 * sg(t, pl[1], pl[1] + 2.6);
  ponerCamX(camA, KS1, dz); ponerCamX(camB, KS2, dz); ines.ojoLejano(camA.position); gerardo.ojoLejano(camB.position);
  renderer.setScissorTest(true);
  [[camA, CX, LUZ.cons, 960], [camB, KL, LUZ.liv, 0]].forEach(([cam, x0, L, y]) => { luces(x0, L); renderer.setViewport(0, y, 1080, 960); renderer.setScissor(0, y, 1080, 960); renderer.render(scene, cam); });
  renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
  if (cartas) tarjetas(t);
  const bg = scene.background; scene.background = null; renderer.autoClear = false; renderer.clearDepth(); camera.layers.set(1); renderer.render(scene, camera); camera.layers.enable(0); renderer.autoClear = true; scene.background = bg;
}
const CHY = 1570;   // el chip con la hora: siempre abajo, donde no pisa burbujas ni caras
function tarjetas(t) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const pa = planoActual, X = 540;
  const habla = (g, per, t0, dx = 0, dy = 0, largo = false) => { if (t >= t0) hablar(g, per, ent(t0), 1, dx, dy, largo); };
  const chipEn = (g, t0 = -1, y = CHY) => { if (t >= t0) ponerGlobo(g, X, y, t0 < 0 ? 1 : ent(t0), null); };
  if (pa === "P1") { const m = Math.round(sg(t, T.hora, T.hora + 0.36) * 10); horaEn(GL.h1, `Martes, 10:${String(m).padStart(2, "0")}.`); chipEn(GL.h1, 1.44); if (t < T.i2 - 0.04) habla(GL.g1, gerardo, -1, 150, -95); else if (t < T.g3 - 0.04) habla(GL.i2, ines, T.i2, -20); else habla(GL.g3, gerardo, T.g3, 60, -85); }
  if (pa === "P2") { chipEn(GL.h2); if (t < T.sube) habla(GL.w4p, walter, T.w4, 200); else if (t < T.w6 - 0.05) habla(GL.i5, ines, T.i5, -60); else habla(GL.w6, walter, T.w6, 60); }
  if (pa === "P4") { if (t < T.ent) chipEn(GL.h4); if (t < T.ent + 0.05) habla(GL.w4, walter, T.w4b, 80); if (t >= T.mu) { const [x, y] = enPantalla(vaca.nariz(_b)); ponerGlobo(GL.mu, 560, 400, ent(T.mu) * (1 + 0.02 * Math.sin(t * 40)), [x, 640], 1); } }
  if (pa === "P4i") habla(GL.i7, ines, T.i7);
  if (pa === "P4w") habla(GL.w8, walter, T.w8, 120);
  if (pa === "P5") { if (t < T.ren[0]) chipEn(GL.h5, -1, 1600); habla(GL.gr9, graciela, T.gr9); const n = T.ren.filter((a) => t >= a).length; if (n) { const G = [GL.plata1, GL.plata2, GL.plata][n - 1]; renglonesEn(G, REN_P.slice(0, n), n); const h = G.userData.H; ponerGlobo(G, X, 1185 + h / 2, n === 1 ? ent(T.ren[0]) : 1 + 0.04 * Math.sin(sg(t, T.ren[n - 1], T.ren[n - 1] + 0.2) * Math.PI), null, 2); } }
  if (pa === "Q1") { chipEn(GL.hq1); if (t < T.b11 - 0.14) habla(GL.g1, gerardo, T.g1b, 150, -95); else habla(GL.b11, bruno, T.b11, 0); }
  if (pa === "Q1g") { ponerGlobo(GL.hya, 200, 345, 1, null); habla(GL.gr12, graciela, T.gr12, 255); }
  if (pa === "Q3" || pa === "Q3b") {
    ponerGlobo(GL.hq3, 385, 905, 1, null, 1);
    const A = [camA, 0], B = [camB, 960];
    if (pa === "Q3") { if (t < T.g13 - 0.04) { PROY = A; habla(GL.i2, ines, T.i2b); } else { PROY = B; habla(GL.g13, gerardo, T.g13); } } else { PROY = A; habla(GL.i14, ines, T.i14); PROY = null; if (t >= T.pre) ponerGlobo(GL.pre, 690, 1125, ent(T.pre), null, 3); }
    PROY = null;
  }
  if (pa === "Q5") { chipEn(GL.hq5); if (t < T.w16 - 0.1) habla(GL.gr15, graciela, T.gr15, 0, -240, true); else if (t < T.i17) habla(GL.w16, walter, T.w16, 80, -240, true); else if (t < T.toc) ponerGlobo(GL.i17, 250, 430, ent(T.i17), [-60, 760], 2); else if (t < T.toc + 0.6) ponerGlobo(GL.toc, X, 375, ent(T.toc) * (1 + 0.03 * Math.exp(-(t - T.toc) * 6) * Math.sin((t - T.toc) * 60)), null, 2); }
  if (pa === "Q5b") { if (t < T.mu2) habla(GL.b18, bruno, T.b18); else { const [x, y] = enPantalla(vaca.nariz(_b)); ponerGlobo(GL.mu2, x, y + 440, ent(T.mu2), [x, y + 190], 2); } }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice() }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
