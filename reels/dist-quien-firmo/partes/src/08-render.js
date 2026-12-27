// ================= RENDER =================
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const camA = new THREE.PerspectiveCamera(40, 1080 / 960, 0.05, 60), camB = new THREE.PerspectiveCamera(40, 1080 / 960, 0.05, 60); scene.add(camA, camB);
function ponerCamX(cam, v) { cam.position.set(v[0], v[1], v[2]); cam.up.set(0, 1, 0); cam.fov = v[6]; cam.updateProjectionMatrix(); cam.lookAt(v[3], v[4], v[5]); cam.updateMatrixWorld(true); }
const COSTURA = new THREE.Group(); { for (const [h, c, o] of [[22, C.navy, 34], [8, C.cr, 35]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1100, h), new THREE.MeshBasicMaterial({ color: c, depthTest: false, toneMapped: false })); m.renderOrder = o; m.layers.set(1); COSTURA.add(m); } camera.add(COSTURA); }
// la mano de Lucía sobre el celular (capa 1, con su luz)
const MANO_L = crearManoToque(ELENCO.jimena.piel); { const p = mat(ELENCO.jimena.piel, 0.55); MANO_L.add(mesh(new THREE.CylinderGeometry(0.045, 0.06, 0.9, 20), p, 0.0, -0.44, -0.004)); camera.add(MANO_L); MANO_L.traverse((o) => { if (o.isMesh) { o.layers.set(1); o.castShadow = o.receiveShadow = false; } }); }
{ const h = new THREE.HemisphereLight(0xfdfbf4, 0xa39a88, 2.3), d = new THREE.DirectionalLight(0xfff6ea, 1.3); d.position.set(-0.5, 1, 1.5); camera.add(d, d.target); d.target.position.set(0, 0, -1); scene.add(h); h.layers.set(1); d.layers.set(1); }
// el flash y el visor de la cámara (capa 1)
const FLASH = new THREE.Mesh(new THREE.PlaneGeometry(1080, 1920), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthTest: false, toneMapped: false })); FLASH.renderOrder = 60; FLASH.layers.set(1); camera.add(FLASH);
const TINTE = new THREE.Mesh(new THREE.PlaneGeometry(1080, 1920), new THREE.MeshBasicMaterial({ color: 0x3f6cb8, transparent: true, opacity: 0.24, depthTest: false, toneMapped: false })); TINTE.renderOrder = 20; TINTE.layers.set(1); camera.add(TINTE);   // el cenital del recuerdo, frío como P4
const VISOR = new THREE.Group(); { const m = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthTest: false, toneMapped: false }); for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const [mt, g, o] of [[new THREE.MeshBasicMaterial({ color: 0x0b1220, transparent: true, depthTest: false, toneMapped: false }), 12, 32], [m, 0, 33]]) for (const [w, h, dx, dy] of [[150, 14, 68, 0], [14, 150, 0, 68]]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(w + g, h + g), mt); b.position.set(sx * (440 - dx), sy * (440 - dy), 0); b.renderOrder = o; b.layers.set(1); VISOR.add(b); } camera.add(VISOR); }
const MANO_NT = crearManoToque(ELENCO.empleado.piel); scene.add(MANO_NT);   // la mano de Nico que señala abajo de la firma
const pegar = (o, cy = 960, cx = 540) => { const k = halfK(); o.position.set((cx - 540) * k, (960 - cy) * k, -1); o.scale.setScalar(k); };
const FONDO = { dep: 0xe7e4d6, frio: 0xb9c8e0, mesa: 0xb8935a, mesaF: 0x6f7f9a, cal: 0xdfe9f0 };
// papeles sueltos en 3D
const CARGA = new THREE.Group(); camion.add(CARGA); { semilla = 12; for (const [x, z] of [[-0.56, 4.35], [0.56, 4.35], [-0.56, 3.1]]) { const p = cargaPallet(new THREE.Group(), 0); p.scale.setScalar(0.92); p.position.set(x, CAMION_PISO + 0.01, z); p.rotation.y = Math.PI / 2; CARGA.add(p); } sombras(CARGA); fusionar(CARGA); }   // el resto del reparto
const HOJA_R = crearHoja(remT, 0.28), HOJA_V = crearHoja(papelT("vac", 0), 0.34), HOJA_VF = crearHoja(papelT("vac", 1), 0.3), FAJO_R = new THREE.Group(); scene.add(FAJO_R); { for (let i = 0; i < 9; i++) { const h = cajaS(0.3, 0.325, 0.0035, i % 2 ? M.cr : M.blanco, 0.004 * Math.sin(i * 2.3), 0.004 * Math.cos(i * 1.7), -0.004 * i); FAJO_R.add(h); } const p = plano(0.3, 0.325, papelT("remG", 0), 0, 0, 0.003, true); p.receiveShadow = false; FAJO_R.add(p); }
const SUELTOS = [H_REM, H_VAC, ...FAJO, CARP, CARP_R, MANO_R, MANO_N, MANO_RU, PALLET, BANCO, CEL_M, CEL_F, CEL_O, CEL_RU, CEL_H, mate, ZORRA, HOJA_R, HOJA_V, FAJO_R, PANEL, MANO_L, MANO_NT, HOJA_VF, camion];
const CEJAS_N = (() => { const L = []; nico.cabeza.traverse((o) => { if (o.isMesh && o.material.color && o.material.color.getHex() === ELENCO.empleado.cejasColor && o.geometry.type !== "SphereGeometry" && o.parent !== nico.cabeza) L.push(o); }); L.forEach((o) => (o.material = o.material.clone())); return L; })();
const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); per.raiz.updateMatrixWorld(true); } return pr; };
const parcheBig = (cam) => { ruben.raiz.updateMatrixWorld(true); };
// un objeto en la mano: la pose ya puesta; mira = hacia dónde da la cara
function enMano(o, per, i, d, mira, giroZ = 0, e = 1) { o.visible = true; o.scale.setScalar(e); o.position.copy(manoPos(per, i)).add(d); o.lookAt(mira); if (giroZ) o.rotateZ(giroZ); }
function acostado(o, x, y, z, ry = 0) { o.visible = true; o.rotation.set(-Math.PI / 2, 0, ry, "YXZ"); o.rotation.set(-Math.PI / 2, 0, ry); o.position.set(x, y, z); }
// ---- el depósito ----
function enDeposito(t, pa) {
  BANCO.position.set(PAL.x, 0, PAL.z); BANCO.rotation.y = 0; CARGA.visible = true;
  const Q = pa[0] === "Q", martes = ["P4", "P4c", "Q1", "Q1z"].includes(pa);
  camion.visible = true; ponerPuertas(martes ? 1.75 : 0.0);
  if (pa === "C" || pa === "Q4") { if (pa === "Q4") { PANEL.visible = true; PANEL.position.set(0, 1.42, 0); } }
  else if (Q && !martes) BANCO.visible = pa !== "Q5n";
  else { PALLET.visible = true; PALLET.position.set(PAL.x, 0, PAL.z); PALLET.rotation.y = 0; CARTON.visible = pa !== "P6r" && pa !== "P6"; ponerCarton(pa === "P5" ? sg(t, T.cae, T.cae + 0.5) : pa === "P6" || pa === "P6r" ? 1 : 0); }
  if (pa === "Q4") return;
  const pr = ponerP(ruben, poseRuben(t, pa)), pn = ponerP(nico, poseNico(t, pa)), pu_ = ponerP(ruso, poseRuso(t, pa)), cam = camera.position;
  if (nico.raiz.visible) CEJAS_N.forEach((o) => o.material.color.setHex(pa === "Q5n" ? 0x7a5238 : ELENCO.empleado.cejasColor));   // (r2) en el primer plano del remate, más claras: se ven sobre el pelo
  // el celular en altavoz y el mate, arriba de las cajas (o de la mesa)
  if (["P1", "P3", "P3n", "P5", "P6", "Q3"].includes(pa) ) { CEL_M.visible = true; const v = (pa === "P1" && t < T.h1 + LEN.h1) || pa === "P6" || pa === "Q3" ? Math.sin(t * 90) * 0.0015 : 0; CEL_M.scale.setScalar(1.9); CEL_M.position.copy(CEL_POS).add(V3(v, 0.165, 0)); CEL_M.rotation.set(-0.5, -0.16, 0); }
  if (!martes && !["C", "P2r", "P6r", "Q5r", "Q5n", "Q3h"].includes(pa)) {
    if (pa === "P5") {   // (r2) la mano llega al mate, lo toma y lo sube por la izquierda, siempre arriba de las cajas
      const off = V3(0.075, -0.05, 0.03), M0 = V3(-0.36, PAL.y + 0.02, -2.0), M1 = ruben.cuerpo.localToWorld(V3(-0.36, 0.3, 0.38)).add(off), u = pr.mateU ?? 0, g = pr.agarra ?? 0, m = M0.clone().lerp(M1, u); m.y += 0.07 * Math.sin(u * Math.PI);
      mate.visible = true; mate.position.copy(m); mate.rotation.set(0, 0.6 * (1 - u), 0);
      if (g > 0) { pr.manoD = lerpV([-0.29, -0.04, 0.07], aCuerpo(ruben, m.clone().sub(off)), g); pr.manoD[1] += 0.16 * Math.sin(g * Math.PI); ruben.poner(pr); }
    } else if (pr && pr.mate) { mate.visible = true; mate.position.copy(manoPos(ruben, 1)).add(V3(0.075, -0.05, 0.03)); mate.rotation.set(0, 0, 0); }
    else { mate.visible = true; mate.position.set(pa === "Q3r" ? -0.46 : -0.24, PAL.y + 0.02, pa === "Q3r" ? -1.5 : -1.78); if (pa === "P3n") mate.visible = false; mate.rotation.set(0, 0.6, 0); }
  }
  if (pr && pr.papel) {   // el remito de frente, agarrado de los dos costados de abajo
    HOJA_R.visible = true; HOJA_R.scale.setScalar(1); HOJA_R.position.lerpVectors(V3(0.02, 1.02, -2.14), REM_P, pr.papel); HOJA_R.rotation.set(-0.12, 0, 0.03); if (LIMPIO && pa === "P1") { HOJA_R.scale.setScalar(1.5); HOJA_R.position.set(0.0, 1.13, -1.75); CEL_M.visible = mate.visible = false; }   /* portada: el garabato grande */ HOJA_R.updateMatrixWorld(true);
    pr.manoI = aCuerpo(ruben, HOJA_R.localToWorld(V3(0.145, -0.085, -0.03))); pr.manoD = aCuerpo(ruben, HOJA_R.localToWorld(V3(-0.145, -0.085, -0.03))); pr.codoI = [1, -0.6, -0.1]; pr.codoD = [-1, -0.6, -0.1]; ruben.poner(pr);
  } else if (pa === "P1") { acostado(HOJA_R, 0.02, PAL.y + 0.02, -1.95, 0.05); }
  if (pa === "P3" || pa === "Q5") { const u = pa === "P3" ? eio(sg(t, T.p3 - 0.1, T.p3 + 0.35)) : 1; acostado(HOJA_V, lerp(-0.42, -0.06, u), PAL.y + 0.022, lerp(-1.95, -1.88, u), lerp(0.5, 0.06, u)); }
  if (pn && pn.sostiene) {   // P3n: la hoja recién firmada al lado del remito: los dos pescados a la vista
    HOJA_VF.visible = true; HOJA_VF.position.set(-0.32, 1.09, -2.0); HOJA_VF.rotation.set(-0.12, 0.05, -0.03); HOJA_VF.updateMatrixWorld(true); pn.manoI = aCuerpo(nico, HOJA_VF.localToWorld(V3(-0.15, -0.1, -0.02))); pn.codoI = [0.6, -0.9, -0.2]; nico.poner(pn);
  }
  if (pr && pr.hojaV) { HOJA_V.visible = true; HOJA_V.position.set(0.0, 1.05, -2.1); HOJA_V.rotation.set(-0.35, 0, 0); HOJA_V.scale.setScalar(0.92); HOJA_V.updateMatrixWorld(true); pr.manoI = aCuerpo(ruben, HOJA_V.localToWorld(V3(0.18, -0.08, -0.03))); pr.manoD = aCuerpo(ruben, HOJA_V.localToWorld(V3(-0.18, -0.08, -0.03))); ruben.poner(pr); } else HOJA_V.scale.setScalar(1);
  if (pr && pr.oreja) { pr.manoD = alOido(ruben, CEL_O, -1); pr.codoD = [-1, -0.5, -0.1]; ruben.poner(pr); alOido(ruben, CEL_O, -1); }
  if (pr && pr.cel === 3) { dibujarCelF(); enMano(CEL_F, ruben, 0, V3(-0.01, 0.17, 0.05), ruben.cabeza.localToWorld(V3(0, 0.1, 0.4)).lerp(camB.position, 0.62), 0, 1.35); }
  if (pr && pr.cel === 2) {   // el celular adelante, arriba de la mesa, con la entrega a la vista
    dibujarCelF(); CEL_F.visible = true; CEL_F.scale.setScalar(1.65); CEL_F.position.set(0.06, 1.115, -2.02); CEL_F.lookAt(cam.clone().lerp(V3(0, 1.6, -2.6), 0.12)); CEL_F.updateMatrixWorld(true); pr.manoI = aCuerpo(ruben, CEL_F.localToWorld(V3(0.062, -0.03, -0.02))); pr.codoI = [1, -0.6, -0.1]; ruben.poner(pr);
  }
  if (pn && pn.apunta > 0.02 && CEL_F.visible) {   // Nico señala el nombre, abajo de la firma
    const u = pn.apunta, d = CEL_F.localToWorld(V3(-0.05, -0.052, 0.02)), w = d.clone().add(V3(-0.27, -0.03, 0.03)); pn.manoI = lerpV([0.27, 0.27, 0.4], aCuerpo(nico, w), u); nico.poner(pn); const m = manoPos(nico, 0);
    if (u > 0.5) { nico.brazos[0].mano.visible = false; MANO_NT.visible = true; MANO_NT.scale.set(1.1, 1.1, 1.1); MANO_NT.position.copy(m); orientar(MANO_NT, d.clone().sub(m), V3(0, 0.75, 0.65)); }
  }
  if (pu_ && pu_.fajo !== undefined) { const u = pu_.fajo, m = manoPos(ruso, 1); FAJO_R.visible = true; FAJO_R.position.copy(m).add(V3(-0.13, 0.03, 0.03)); FAJO_R.rotation.set(-1.15, 0, 0.1); FAJO_R.scale.setScalar(1.15); if (u >= 0.98) FAJO_R.position.y = Math.max(FAJO_R.position.y, PAL.y + 0.05); }
  if (pu_ && pu_.carp) { CARP_R.visible = true; const f = V3(Math.sin(pu_.giro), 0, Math.cos(pu_.giro)); CARP_R.position.copy(ruso.cuerpo.localToWorld(V3(-0.44, 0.3, 0.06))); CARP_R.rotation.set(-0.08, 0.25, 0.04); CARP_R.scale.setScalar(1.12); pu_.manoD = aCuerpo(ruso, CARP_R.localToWorld(V3(0.05, -0.24, -0.03))); pu_.codoD = [-0.3, -0.3, -1]; ruso.poner(pu_); CARP_R.updateMatrixWorld(true); }
  if (pu_ && pu_.cel && pa === "Q1") enMano(CEL_RU, ruso, 1, V3(0.0, 0.1, 0.03), ruben.cabeza.localToWorld(V3(0, 0.2, 0.3)).lerp(cam, 0.55), 0, 1.5);
  if (pa === "Q1z") { const z = zorraEn(t); ZORRA.visible = BANCO.visible = true; BANCO.position.set(1.75, 0, -3.9); BANCO.rotation.y = 0.5; const sube = sg(z, -5.2, -6.3), y = 0; ZORRA.position.set(0, y, z); PALLET.position.set(0, 0.06, z); CARTON.visible = true; ponerCarton(1); PALLET.rotation.y = 0; }
}
// ---- la vereda del súper ----
function enVereda(t, pa) {
  const ph = ponerP(hector, poseHector(t, pa)), pl = ponerP(lucia, poseLucia(t, pa));
  for (const h of hojasSuper) h.rotation.y = 0;
  if (pa !== "Q3h") { PALLET.visible = true; PALLET.position.set(PAL_S.x, VER, PAL_S.z); PALLET.rotation.y = -0.12; CARTON.visible = true; ponerCarton(1); }
  if (ph && ph.oreja) { ph.manoD = alOido(hector, CEL_H, -1); ph.codoD = [-1, -0.5, -0.1]; hector.poner(ph); alOido(hector, CEL_H, -1); }
  if (ph && ph.cel) { dibujarCelH(); enMano(CEL_H, hector, 0, V3(0.0, 0.25, 0.04), camA.position.clone().lerp(hector.cabeza.localToWorld(V3(0, 0.1, 0.4)), 0.35), 0, 2.1); }
}
// ---- los cenitales ----
const CZ_P3 = [0.0, 0.0];
function manoFirma(u, x0, z0, alza = 0) { const [gx, gy, sal] = puntaGar(u), s = F_S / PW; MANO_R.visible = true; MANO_R.position.set(MX + x0 + gx * s, 0.012 + 0.05 * sal + alza, z0 + firmaZ + gy * s); }
function enMesa(t, pa) {
  TAPA_MESA.visible = pa === "Q5i";
  if (pa === "P2") {   // el pescado; la hoja gira a la derecha y queda parado: pulpo
    const g = eio(sg(t, T.gira, T.gira + 0.32)) * (Math.PI / 2), px = 0, pz = firmaZ, dx = 0 - px, dz = 0 - pz; H_REM.visible = true;
    const x = px + dx * Math.cos(g) - dz * Math.sin(g), z = pz + dx * Math.sin(g) + dz * Math.cos(g); acostar(H_REM, x, z, 0.004, g + 0.0); firmar(remT, 1);
  } else if (pa === "P3i") {
    const u = sg(t, T.firma, T.firmado); firmar(vacT, u); acostar(H_VAC, 0, 0, 0.012, 0);
    const j = eo(sg(t, T.junta, T.juntos)), dz = 0.612; firmar(remT, 1); acostar(H_REM, 0.05 * (1 - j), dz + 1.25 * (1 - j), 0.004, 0.12 * (1 - j)); H_REM.visible = t >= T.junta - 0.02;
    const w = eio(sg(t, T.firmado, T.firmado + 0.26)); manoFirma(Math.max(0.001, u), 0.9 * w, 0.5 * w, 0.02 * (t < T.firma ? 1 : 0) + 0.15 * w); MANO_R.visible = w < 1;
    if (H_REM.visible) { const s = eio(sg(t, T.juntos + 0.05, T.juntos + 0.3)); MANO_N.visible = s < 1; MANO_N.position.set(MX - 0.42, 0.01, dz + 1.25 * (1 - j) + 0.47 + 0.9 * s); MANO_N.rotation.y = 0.12; }
  } else if (pa === "P4b") {   // firma uno, y otro, y otro, sin mirar; las hojas salen hacia la izquierda; la carpeta se cierra
    const F = [T.f1, T.f2, T.f3], D = [0.32, 0.26, 0.26], c = t >= T.carp - 0.02;
    FAJO.forEach((h, i) => { const u = sg(t, F[i], F[i] + D[i]), s = i < 2 ? eio(sg(t, F[i] + D[i], F[i + 1] + 0.05)) : 0; if (t > (F[i + 1] ?? 99) + 0.05 && i < 2) { h.visible = false; return; } firmar(h.children[0].material.map, u); acostar(h, -1.35 * s, 0.03 * i, 0.03 - 0.008 * i + 0.05 * Math.sin(s * Math.PI), -0.25 * s + 0.02 * (i - 1)); if (c) h.visible = i === 2; });
    const i = t < F[1] ? 0 : t < F[2] ? 1 : 2, u = sg(t, F[i], F[i] + D[i]), w = eio(sg(t, T.f3 + D[2], T.f3 + D[2] + 0.16)); manoFirma(Math.max(0.001, u), 1.1 * w, 0.03 * i + 0.6 * w, 0.05 * Math.sin(sg(t, F[i] + D[i], F[i + 1] ?? F[i] + D[i] + 0.01) * Math.PI)); MANO_R.visible = w < 1;
    if (c) { const e = eo(sg(t, T.carp - 0.02, T.carp + 0.16)), z = eio(sg(t, T.cierra, T.cierra + 0.2)); CARP.visible = true; CARP.rotation.set(-Math.PI / 2, 0, 0); CARP.position.set(MX, 0.012, 0.06 + 2.0 * (1 - e)); acostar(FAJO[2], 0.0, 0.06, 0.03, 0.02); CARP_TAPA.rotation.y = -Math.PI * 0.97 * (1 - z); }
  } else if (pa === "Q5i") {   // la misma hoja; la birome baja… y frena a un dedo del papel
    firmar(vacT, 0); acostar(H_VAC, 0, 0, 0.012, 0); const b = eo(sg(t, T.q5i, T.frena)), v = t > T.frena ? Math.sin((t - T.frena) * 46) * 0.006 * Math.max(0, 1 - (t - T.frena) / 0.22) : 0; manoFirma(0.001, 0.1 * (1 - b) + v, 0.1 * (1 - b), 0.085 + 0.4 * (1 - b)); }
}
const CAMZ = (t, pa) => { const F = firmaZ;
  if (pa === "P2") { const g = eio(sg(t, T.gira, T.gira + 0.32)), k = sg(t, T.p2, T.p2r); return CEN(lerp(0, 0.2125, g), lerp(-0.13, F - 0.13, g), lerp(lerp(1.12, 1.15, g), lerp(1.1, 1.13, g), k)); }
  if (pa === "P3i") { const u = eio(sg(t, T.firma + 0.3, T.junta + 0.1)); return CEN(0, lerp(-0.03, 0.42, u), lerp(1.14, 1.1, sg(t, T.p3i, T.p3n))); }
  if (pa === "P4b") return CEN(0, -0.02, lerp(1.2, 1.16, sg(t, T.p4b, T.p4c)));
  return CEN(0, -0.03, lerp(1.14, 1.08, sg(t, T.q5i, T.q5r))); };
const lugarDe = (pa) => (["P4", "P4c"].includes(pa) ? "frio" : ["Q2", "Q2f"].includes(pa) ? "cal" : pa === "P4b" ? "mesaF" : ["P2", "P3i", "Q5i"].includes(pa) ? "mesa" : "dep");
function verLugar(l) { DEP.visible = l === "dep" || l === "frio"; CAL.visible = l === "cal"; MESA.visible = l === "mesa" || l === "mesaF"; if (l !== "mesa") TAPA_MESA.visible = false; ponerLuces(l); scene.background.setHex(FONDO[l]); }
const limpiar = () => { for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; } for (const k in PALMAS) PALMAS[k].visible = false; for (const o of SUELTOS) o.visible = false; TAPA_MESA.visible = false; };
const pasada3D = (cam) => { for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(cam.position); renderer.render(scene, cam); };
let fotoLista = false;
function sacarFoto() {   // un cuadro de la propia escena, justo en el flash: Lucía adelante, las cajas, y Héctor atrás mirando a cámara
  fotoLista = true; limpiar(); CELU.visible = FLASH.visible = VISOR.visible = COSTURA.visible = false; for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  ponerCam(CAM_F, 0, true); camera.updateMatrixWorld(true); enVereda(T.flash, "Q2f"); verLugar("cal"); camera.layers.set(0); pasada3D(camera); camera.layers.enableAll();
  const Y0 = 250; FOTO.getContext("2d").drawImage(renderer.domElement, 0, Y0, 1080, FH, 0, 0, 1080, FH); const [hx, hy] = enPantalla(hector.cabeza.localToWorld(V3(0, 0.27, 0))); FOCO_H = [hx / 1080, (hy - Y0) / FH]; CLAVES.clear();
}
function renderAt(tIn) {
  if (!fotoLista) sacarFoto();
  tIn = Math.min(tIn, DUR - 0.034); AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], q = pl[2], cel = q === "cel", sp = q === "partida"; planoActual = pa; limpiar();
  camera.aspect = 1080 / 1920;
  if (cel || sp) ponerCam([0, 0, 0, 0, 0, -1, 50], t, true); else if (q === "cen") { const v = CAMZ(t, pa); ponerCam(v, t, true); camera.up.set(0, 0, -1); camera.lookAt(v[3], v[4], v[5]); } else ponerCam(pa === "P5" ? lineal(q, t) : catmull(q, t), t, true);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  const lugar = lugarDe(pa);
  if (sp) { ponerCamX(camA, push(CAM_H, 0.05 * sg(t, T.q3h, T.q4))); ponerCamX(camB, CAM_RB); }
  if (!cel && !sp) { if (lugar === "mesa" || lugar === "mesaF") enMesa(t, pa); else if (lugar === "cal") enVereda(t, pa); else enDeposito(t, pa); }
  // ---- pantallas ----
  ponerCelu(cel); MANO_L.visible = false;
  if (pa === "Q1i") CELU.scale.multiplyScalar(1 + 0.025 * sg(t, T.q1i, T.q1z)); if (pa === "Q1i") dibujarReparto(sg(t, T.q1i, T.q1i + 0.2));
  if (pa === "Q2c") { const n = Math.round(NOMBRE.length * sg(t, T.nom, T.nomF)), f = sg(t, T.fir, T.firF), [px, py] = dibujarEntrega(n, f), s = eio(sg(t, T.fir - 0.22, T.fir - 0.02)); if (s > 0.01) { const z = 0.8, k = halfK() * z; MANO_L.visible = true; MANO_L.scale.setScalar(0.95); MANO_L.rotation.set(-0.25, 0, 0.5); MANO_L.updateMatrix(); const pt = MANO_L.userData.punta.clone().multiplyScalar(0.95).applyEuler(MANO_L.rotation); MANO_L.position.set((px - 540 + 260 * (1 - s)) * k - pt.x, (960 - py - 1150 * (1 - s)) * k - pt.y, -z - pt.z); } }
  if (pa === "Q2e") dibujarEntregado(sg(t, T.ok, T.ok + 0.2));
  if (pa === "Q3i") { const paso = t < T.ficha ? 0 : t < T.entr ? 1 : 2; dibujarFicha(paso, Math.round(BUSCA.length * sg(t, T.bus, T.busF)), paso ? sg(t, paso === 1 ? T.ficha : T.entr, (paso === 1 ? T.ficha : T.entr) + 0.2) : 1, pu(paso === 0 ? sg(t, T.ficha - 0.16, T.ficha + 0.1) : paso === 1 ? sg(t, T.entr - 0.18, T.entr + 0.1) : 0)); }
  if (pa === "Q3f") dibujarFoto(eio(sg(t, T.zoom, T.zoom + 0.6)));
  if (pa === "Q4") dibujarPanel(sg(t, T.cero, T.cero + 0.4), sg(t, T.pago, T.pago + 0.2));
  COSTURA.visible = sp; if (sp) pegar(COSTURA); FLASH.visible = VISOR.visible = false; TINTE.visible = pa === "P4b"; if (TINTE.visible) pegar(TINTE);
  if (pa === "Q2f") { VISOR.visible = t < T.flash; pegar(VISOR, 890); VISOR.scale.multiplyScalar(0.8); const f = t < T.flash ? 0 : 1 - sg(t, T.flash + 0.05, T.q2e - 0.01) * 0.8; if (f > 0) { FLASH.visible = true; pegar(FLASH); FLASH.material.opacity = f; } }
  if (pa === "Q2e") { const f = 0.2 * (1 - sg(t, T.q2e, T.q2e + 0.1)); if (f > 0.01) { FLASH.visible = true; pegar(FLASH); FLASH.material.opacity = f; } }
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  camera.updateMatrixWorld(true);
  // ---- pasadas: la escena (capa 0; dos si está partida) y las tarjetas pegadas a la cámara (capa 1) ----
  camera.layers.set(0);
  if (sp) {
    renderer.setScissorTest(true); renderer.setViewport(0, 960, 1080, 960); renderer.setScissor(0, 960, 1080, 960); enVereda(t, pa); verLugar("cal"); if (!LIMPIO) { PROY = [camA, 0]; globos(t, pa, 0); } pasada3D(camA);
    limpiar(); COSTURA.visible = true; renderer.setViewport(0, 0, 1080, 960); renderer.setScissor(0, 0, 1080, 960); enDeposito(t, pa); verLugar("dep"); PROY = null; pasada3D(camB);
    renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
  } else { if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa); if (!cel) { verLugar(lugar); if (pa === "Q5i") TAPA_MESA.visible = true; pasada3D(camera); } }
  const bg = scene.background; if (!cel) scene.background = null; renderer.autoClear = cel; if (cel) renderer.clear(); else renderer.clearDepth();
  camera.layers.set(1); renderer.render(scene, camera); camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg;
}
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const habla = (k, per, t0, { sobre = 70, dual = false, minY = 300, dx = 0, hasta = 99, maxY = 1860 } = {}) => {
    if (t < t0 - 0.04 || t >= hasta) return; let g = GL[k], e = ent(t0 - 0.04); if (dual) { const tc = t0 + CORTE[k]; if (t < tc) g = GL[k + "a"]; else e = 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18)); }
    hablar(g, per, e, 1, dx, minY, maxY, sobre);
  };
  // la burbuja del teléfono: abajo, sobre las cajas, con la cola hacia el celular
  const tel = (k, t0, hasta, cy = 1440, ya = false) => { if ((t >= t0 - 0.04 || ya) && t < hasta) { const [x, y] = objPx(CEL_M, V3(0, -0.1, 0)); ponerGlobo(GL[k], 470, cy, ya && t < t0 + 0.2 ? 1 : ent(t0 - 0.04), [x, y + 6], 1); } };
  const suelta = (k, t0, cy, hasta = 99, cx = 540) => { if (t >= t0 - 0.04 && t < hasta) ponerGlobo(GL[k], cx, cy, ent(t0 - 0.04), null, 2); };
  if (pa === "P1") { tel("h1", T.h1, T.r2 - 0.05, 1440, true); habla("r2", ruben, T.r2, { hasta: T.h3 - 0.05, minY: 430 }); tel("h3", T.h3, 99); }
  if (pa === "P2") { suelta("n4", T.n4, 395, T.gira + 0.1); suelta("u5", T.u5, 395); }
  if (pa === "P2r") habla("r6", ruben, T.r6);
  if (pa === "P3") { habla("n7", nico, T.n7, { hasta: T.r8 - 0.04, minY: 420 }); habla("r8", ruben, T.r8, { minY: 420 }); }
  if (pa === "P3n") habla("n9", nico, T.n9);
  if (pa === "P4") { habla("u10", ruso, T.u10, { hasta: T.r8p - 0.04, minY: 420 }); habla("r8", ruben, T.r8p, { minY: 420 }); }
  if (pa === "P5") { habla("r11", ruben, T.r11, { hasta: T.u12 - 0.1 }); if (t < T.u12 + 0.95) habla("u12", ruso, T.u12, { minY: 300 }); }
  if (pa === "P6") { if (t >= T.h13 - 0.04) ponerGlobo(GL.h13, 540, 400, ent(T.h13 - 0.04), null, 2); }
  if (pa === "P6" ) rot("plata2", T.rot - 0.2, 1410);
  if (pa === "P6r") { habla("r14", ruben, T.r14, { minY: 300 }); rot("plata2", T.rot - 0.2, 1410); }
  if (pa === "Q1") { habla("u10", ruso, T.u10b, { hasta: T.r16 - 0.05, minY: 420 }); habla("r16", ruben, T.r16, { minY: 420 }); }
  if (pa === "Q2f") habla("u17", lucia, T.u17, { hasta: 0 });
  if (pa === "Q2f" || pa === "Q2c") { if (t < T.flash) suelta("u17", T.u17, 395); }
  if (pa === "Q3") tel("h1", T.h1b, 99, 1440);
  if (pa === "Q3r") { if (t < T.n18 - 0.05) hablar(GL.r6, ruben, 1, 1, 0, 300, 1860, 70); habla("r6", ruben, 99, { hasta: T.n18 - 0.05 }); habla("n18", nico, T.n18, { dual: true }); }
  if (pa === "Q3i") suelta("r6t", T.r6b, 392);
  if (pa === "Q3f") suelta("r19", T.q3f + 0.04, 392);
  if (pa === "Q3h") habla("h20", hector, T.h20, { minY: 210, sobre: 20 });
  if (pa === "Q5") { habla("n7", nico, T.n7b, { hasta: T.r8b - 0.04, minY: 300 }); habla("r8", ruben, T.r8b, { minY: 300 }); }
  if (pa === "Q5r") habla("r21", ruben, T.r21);
  if (pa === "Q5n") habla("n22", nico, T.n22);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); renderer.getContext().finish(); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls, ms: Math.round(performance.now() - a) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
