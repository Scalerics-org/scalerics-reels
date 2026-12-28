// ================= RENDER =================
function orientar(obj, dir, frente) { const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z); obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); }
const haciaCamV = (p) => camera.position.clone().sub(p);
// cambia el puño por otra mano. i: 0 = izquierda (+x del cuerpo), 1 = derecha
function ponerMano(P, per, i, e, dir, frente) { per.brazos[i].mano.visible = false; P.visible = true; P.scale.set(i === 0 ? -e : e, e, e); P.position.copy(manoPos(per, i)); orientar(P, dir, frente); P.translateY(-0.03 * e); }
const camA = new THREE.PerspectiveCamera(40, 1080 / 960, 0.05, 90), camB = new THREE.PerspectiveCamera(40, 1080 / 960, 0.05, 90); scene.add(camA, camB);
function ponerCamX(cam, v) { cam.position.set(v[0], v[1], v[2]); cam.up.set(0, 1, 0); cam.fov = v[6]; cam.updateProjectionMatrix(); cam.lookAt(v[3], v[4], v[5]); cam.updateMatrixWorld(true); }
const COSTURA = new THREE.Group(); { for (const [h, c, o] of [[22, C.navy, 34], [8, C.cr, 35]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1100, h), new THREE.MeshBasicMaterial({ color: c, depthTest: false, toneMapped: false })); m.renderOrder = o; m.layers.set(1); COSTURA.add(m); } camera.add(COSTURA); }
// el dedo de Graciela sobre la pantalla (capa 1, con su luz)
const DEDO = crearManoToque(ELENCO.clienta.piel); DEDO.add(mesh(new THREE.CylinderGeometry(0.05, 0.075, 0.9, 20), mat(MARCA.cr, 0.7), 0.0, -0.47, -0.004)); DEDO.add(mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.05, 20), mat(MARCA.cr2, 0.7), 0, -0.03, -0.004)); camera.add(DEDO); DEDO.traverse((o) => { if (o.isMesh) { o.layers.set(1); o.castShadow = o.receiveShadow = false; o.renderOrder = 50; } });
{ const h = new THREE.HemisphereLight(0xfdfbf4, 0xa39a88, 2.0), d = new THREE.DirectionalLight(0xfff6ea, 1.2); d.position.set(-0.5, 1, 1.5); camera.add(d, d.target); d.target.position.set(0, 0, -1); scene.add(h); h.layers.set(1); d.layers.set(1); }
function ponerDedo(px, py, s) { DEDO.visible = s > 0.01; if (!DEDO.visible) return; const z = 0.8, k = halfK() * z; DEDO.rotation.set(-0.25, 0, 0.42); DEDO.updateMatrix(); const pt = DEDO.userData.punta.clone().applyEuler(DEDO.rotation); DEDO.position.set((px - 540 + 260 * (1 - s)) * k - pt.x, (960 - py - 1150 * (1 - s)) * k - pt.y, -z - pt.z); }
const LUGAR = (pa) => (["P2c", "P2m", "P3", "P3u", "P3g", "Q4", "Q4u", "Q5", "Q5u"].includes(pa) ? "cab" : pa === "Q1b" ? "ofi" : pa === "Q1" || pa === "Q2g" || pa === "Q5x" ? "cal" : "mue");
const ADENTRO = ["P1i", "P2a", "P2i", "P2j"], ESQ = new Set();
const setS = (s) => { if (sol.shadow.camera.right !== s) { Object.assign(sol.shadow.camera, { left: -s, right: s, top: s, bottom: -s }); sol.shadow.camera.updateProjectionMatrix(); } };
const FONDO = { cal: 0xbcdcf2, mue: 0xc6def0, cab: 0xbcdcf2, ofi: 0x4a6690 };
function luces(L, pa) {
  const k = (s, r, c, h) => { sol.intensity = s; relleno.intensity = r; cielo.intensity = c; rim.intensity = h; };
  if (L === "cal") { sol.position.set(CX - 3.5, 8, 7); sol.target.position.set(CX, 1.2, 0); setS(5); relleno.position.set(CX + 3, 3, 6); relleno.target.position.set(CX, 1.4, 0); k(1.6, 0.7, 1.75, 0.3); rim.position.set(CX + 2, 5, -6); }
  else if (L === "mue") { sol.position.set(MX + 4, 7, 9); sol.target.position.set(MX, 1.2, 0); setS(6); relleno.position.set(MX - 3, 3, 7); relleno.target.position.set(MX, 1.4, 0); k(1.6, 0.8, 1.7, 0.35);
    if (ADENTRO.includes(pa)) { sol.position.set(MX + 4, 8, 6); relleno.position.set(MX + 0.6, 3, -5); k(1.0, 1.7, 1.9, 0.2); if (pa === "P2i" || pa === "P2j") { relleno.position.set(MX + 1, 6, 3); k(0.7, 0.9, 1.75, 0.1); } }
    if (pa === "Q3p") { sol.position.set(MX + 3, 8, -3); relleno.position.set(MX, 2, -5); k(1.4, 1.5, 1.8, 0.2); } }
  else if (L === "cab") { sol.position.set(BX + 4, 7, 6); sol.target.position.set(BX - 0.5, 1, 0); setS(6); relleno.position.set(BX + 3.5, 2.6, 5); relleno.target.position.set(BX - 0.4, 1.0, 0); k(1.45, 1.0, 1.8, 0.3); }
  else { sol.position.set(OX - 2.5, 6.5, 6); sol.target.position.set(OX, 1.2, -1); setS(5); relleno.position.set(OX + 2, 3, 7); relleno.target.position.set(OX, 1.4, -1); k(1.3, 0.95, 1.85, 0.2); }
  sol.color.setHex(L === "ofi" ? 0xffe3c0 : 0xfff3e0);
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034); AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn, pl = planoEn(t), pa = pl[0], q = pl[2]; planoActual = pa;
  const cel = q === "cel", sp = q === "partida", L = cel || sp ? null : LUGAR(pa), Q = pa[0] === "Q" || pa === "C";
  // ---- cámara ----
  camera.aspect = 1080 / 1920;
  if (sp) { ponerCamX(camA, CAM_4A); ponerCamX(camB, CAM_4B); ponerCam([0, 0, 0, 0, 0, -1, 50], t, true); }
  else if (cel) ponerCam([0, 0, 0, 0, 0, -1, 50], t, true);
  else { ponerCam(catmull(q, t), t, pa === "P1" || pa === "Q3" || pa === "P2i" || pa === "P2j"); if (pa === "P2i" || pa === "P2j") { const v = viraje(t); camera.rotateZ(-0.15 * v); } if (pa === "P2c" || pa === "P2m") camera.rotateZ(0.05 * viraje(t)); }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- la cabina ----
  const mano0 = ["P2c", "P2m"].includes(pa);   // manejando: las manos en el volante
  if (L === "cab") {
    const anda = pa === "P2c" || pa === "P2m"; FILA.visible = anda; PARADO.visible = !anda; FILA.position.z = -((T_FILA(t)) % PASO_F) + 6.7 * 3; PARADO.position.z = -3.6;
    if (anda) VOLANTE.position.set(0.5, 0.94, 0.47); else VOLANTE.position.set(0.64, 0.72, 0.84); VOLANTE.rotation.set(anda ? -0.42 : -0.95, 0, anda ? 0.5 * viraje(t) : 0); VOLANTE.visible = mano0; CAB.position.y = anda ? 0.008 * Math.sin(t * 13) : 0; CAB.updateMatrixWorld(true);
  }
  // ---- LA CAJITA y su cinturón ----
  CAJITA.visible = true; CAJITA.rotation.set(0, 0, 0); CINTO_P.visible = pa === "P3" || pa === "Q4" || (pa === "P3g" && t < T.alza - 0.04); CINTO_S.visible = L === "cab" && !CINTO_P.visible && !mano0;
  if (pa === "P3" || pa === "Q4" || (pa === "P3g" && t < T.alza)) { CAJITA.position.set(BX + PUESTO.x, PUESTO.y, PUESTO.z); CAJITA.rotation.y = PUESTO.giro; }
  else if (pa === "P3g") { CAJITA.position.copy(cajaGpos(t)); CAJITA.rotation.y = PUESTO.giro; }
  else if (pa === "P1" || pa === "P1i" || pa === "P1n" || pa === "P2a") { CAJITA.position.set(pa === "P1" ? MX - 0.34 : MX, CJ.piso + 0.008, Z_CAJA); CAJITA.rotation.y = pa === "P1i" || pa === "P2a" ? 0.1 : 0.06; }
  else if (pa === "P2i" || pa === "P2j") { const c = cajaSuelta(t, pa); CAJITA.position.set(c.x, c.y, c.z); CAJITA.rotation.set(0, c.g, c.r); }
    else if (pa === "Q3p") { const q = t - T.q3p, h = q < 0.12 ? 0.16 * (1 - (q / 0.12) ** 2) : 0.03 * Math.exp(-(q - 0.12) * 16) * Math.abs(Math.sin((q - 0.12) * 26)); CAJITA.position.set(PISO_W.x, h, PISO_W.z); CAJITA.rotation.set(0, 0.12, 0.1 * h / 0.16); }
  else if (!sp) CAJITA.visible = false;
  // ---- el camión y la zorra ----
  if (pa === "Q5x") { CAMION.position.set(CX + 0.75 - corre(t), -0.14, 4.95); CAMION.rotation.y = -Math.PI / 2; } else { CAMION.position.set(MX, 0, -0.45); CAMION.rotation.y = Math.PI; } CAMION.userData.carga.visible = Q;
  { const c = pa === "P2a" ? eio(sg(t, T.p2a + 0.06, T.chapa)) : pa === "P2i" || pa === "P2j" || pa === "Q5x" ? 1 : 0; for (const p of CAMION.userData.puertas) p.rotation.y = pa === "P2a" ? -p.userData.s * lerp(1.35, 0, c) : pa === "Q3c" ? -p.userData.s * angP(t) : p.userData.s * lerp(2.02, 0, c); }
  ZORRA.visible = PILA.visible = pa === "Q4"; if (pa === "Q4") { ZORRA.position.set(BX - 2.75, -0.95, -1.75); ZORRA.rotation.set(0, Math.PI / 2 + 0.1, 0); PILA.position.set(BX - 3.3, -0.95, -2.1); PILA.rotation.y = Math.PI / 2 - 0.12; }
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; p.cabeza.visible = true; for (const b of p.brazos) b.mano.visible = b.bola.visible = b.sup1.visible = b.codo.visible = b.ante.visible = true; }
  for (const G of [PALMAS, TOQUE, AGARRE]) for (const k in G) G[k].visible = false; for (const p of PUNOS) p.visible = false; for (const c of [CEL_G, CEL_R, CEL_P]) c.visible = false; MANO_CEL.visible = CARPETA.visible = CEL_G2.visible = false; for (const m of MANOS_G) m.visible = false; ESPEJO.visible = pa !== "P3" && pa !== "P3g" && pa !== "Q4" && pa !== "Q5"; CINTO_U.visible = pa === "P2c" || pa === "P2m";
  const PR = {}; const ponerP = (k, per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); PR[k] = pr; } };
  if (!cel) { ponerP("r", ruben, poseRuben(t, pa)); ponerP("u", ruso, poseRuso(t, pa)); ponerP("n", nico, poseNico(t, pa)); ponerP("g", graciela, poseGraciela(t, pa)); }
  if (ruben.raiz.visible) { const n = deNuca(ruben, sp ? camB : camera); for (const b of ruben.bigote) b.visible = !n; }
  manos(t, pa, PR);
  // ---- pantallas ----
  const e = 1 + 0.02 * sg(t, pl[1], pl[1] + 3); ponerCelu(cel, cel ? e : 1); DEDO.visible = false;
  if (pa === "Q1c") dibTienda(t < T.d2 ? 1 : t < T.d3 ? 2 : t < T.d4 ? 3 : 4, sg(t, T.d4, T.d4 + 0.22));
  if (pa === "Q2c") { const n = [0, 1, 2].filter((k) => t >= T.q2 - 0.04 + k * 0.14).length; dibSiempre(n, t >= T.toca, pu(sg(t, T.toca - 0.03, T.toca + 0.3))); ponerDedo(850, 1250, eio(sg(t, T.toca - 0.42, T.toca - 0.02))); }
  if (pa === "Q2d") dibSale(lerp(1, 6, sg(t, T.q2d - 0.05, T.lleno)), sg(t, T.lleno, T.lleno + 0.16), sg(t, T.sale, T.sale + 0.2));
  if (pa === "Q4p") dibPanel(1, sg(t, T.cero, T.cero + 0.24));
  COSTURA.visible = sp; if (sp) { const k = halfK(); COSTURA.position.set(0, 0, -1); COSTURA.scale.setScalar(k); }
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  PROY = null;
  // ---- pasadas: la escena (capa 0; dos si está partida) y lo pegado a la cámara (capa 1) ----
  const escena = (lug, cam) => {
    CAL.visible = lug === "cal"; CAB.visible = lug === "cab"; MUE.visible = lug === "mue"; OFI.visible = lug === "ofi"; CAMION.visible = pa === "Q5x" || lug === "mue" && !sp && pa !== "P4r" && pa !== "Q3p"; luces(lug, pa); scene.background.setHex(FONDO[lug]);
    for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(cam.position); renderer.render(scene, cam);
  };
  camera.layers.set(0);
  if (sp) {
    renderer.setScissorTest(true); renderer.setViewport(0, 960, 1080, 960); renderer.setScissor(0, 960, 1080, 960); escena("cal", camA);
    renderer.setViewport(0, 0, 1080, 960); renderer.setScissor(0, 0, 1080, 960); escena("mue", camB); renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
  } else if (L) escena(L, camera);
  const bg = scene.background; if (!cel) scene.background = null; renderer.autoClear = cel; if (cel) renderer.clear(); else renderer.clearDepth();
  camera.layers.set(1); renderer.render(scene, camera); camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg;
}
function manos(t, pa, PR) {
  const mp = manoPos;
  // el celular en la mano: la pantalla hacia la cara del que lo tiene (k = cuánto se abre hacia la cámara)
  const enMano = (C_, per, i, e, k, A, dir, off = V3(0, 0.1, 0.03)) => { const p = mp(per, i); C_.visible = true; C_.scale.setScalar(e); C_.position.copy(p).add(off); const c = per.cabeza.getWorldPosition(V3(0, 0, 0)).add(V3(0, 0.27, 0)); C_.lookAt(c.lerp(camera.position, k)); };
  if (pa === "P4r") enMano(CEL_R, ruben, 0, 1.35, 0.15);
  if (pa === "P4a") {
    enManoB(CEL_R, ruben, 0, 1.35);
    const g = PR.g; g.manoD = alOido(graciela, CEL_G, -1); g.codoD = [-1, -0.5, -0.1]; graciela.poner(g); alOido(graciela, CEL_G, -1);
    const c = graciela.cuerpo.localToWorld(V3(0.04, 0.2, 0.4)); CAJITA.position.copy(c); graciela.cuerpo.getWorldQuaternion(CAJITA.quaternion);
  }
  if (pa === "P4a") { const g = mp(graciela, 0); ponerMano(PALMAS.gI, graciela, 0, 1.25, V3(-0.35, -0.12, 1), V3(0, -1, -0.1)); }
  if (pa === "Q1" || pa === "Q2g") enMano(pa === "Q1" ? CEL_G : CEL_G2, graciela, 1, 1.35, 0.3);
  if (pa === "Q1b") { const u = eio(sg(t, T.r13 - 0.3, T.r13 + 0.02)), p = mp(ruben, 1); CEL_P.visible = true; CEL_P.scale.setScalar(lerp(2.0, 2.9, u)); CEL_P.position.copy(p).add(V3(lerp(0, -0.02, u), lerp(0.14, 0.2, u), 0.05)); const c = ruben.cabeza.getWorldPosition(V3(0, 0, 0)).add(V3(0, 0.27, 0)); CEL_P.lookAt(c.lerp(camera.position, lerp(0.45, 1, u))); CEL_P.updateMatrixWorld(true); const k = CEL_P.scale.x / 2.35; for (const q of ["mano", "ante", "codo", "sup1"]) ruben.brazos[1][q].visible = false; if (ruben.brazos[1].puno) ruben.brazos[1].puno.visible = false; MANO_CEL.visible = true; MANO_CEL.scale.setScalar(1.05 * k + 0.1); MANO_CEL.position.copy(CEL_P.localToWorld(V3(0.022, -0.1, 0))); MANO_CEL.quaternion.copy(CEL_P.quaternion); MANO_CEL.rotateZ(0.42); }
  // P3g: las manos del Ruso entran desde el volante, agarran la caja por adelante y por atrás, y la levantan
  if (pa === "P3g") { const c = cajaGpos(t), en0 = 1 - eio(sg(t, T.alza - 0.2, T.alza - 0.05)), d = dirL(1, 0, 0), f = dirL(0, 0, 1); [1, -1].forEach((s_, i) => { const m = MANOS_G[i]; m.visible = true; m.scale.setScalar(1.15); m.position.copy(c).addScaledVector(d, 0.2 + en0 * 0.9).addScaledVector(f, s_ * (CB.z / 2 + 0.035 + 0.1 * en0)); m.position.y += 0.15; orientar(m, d.clone().multiplyScalar(-1).add(V3(0, 0.05, 0)), f.clone().multiplyScalar(-s_)); }); }
  if (pa === "Q5") { CARPETA.visible = true; CARPETA.position.set(BX - 1.2, 1.0, VENT.z + 0.36); CARPETA.rotation.set(-0.2, 1.0, 0.08); }
  // el Ruso: el volante, y la puerta del camión
  if (["P2c", "P2m"].includes(pa)) [-1, 1].forEach((sx, i) => { const b = ruso.brazos[sx > 0 ? 0 : 1], P = PUNOS[i], an = sx * 0.92; b.mano.visible = false; P.visible = true; P.scale.setScalar(1.15); const c = VOLANTE.localToWorld(V3(0.21 * Math.sin(an), 0.21 * Math.cos(an), 0)), rad = V3(Math.sin(an), Math.cos(an), 0).transformDirection(VOLANTE.matrixWorld), nz = V3(0, 0, 1).transformDirection(VOLANTE.matrixWorld), tg = new THREE.Vector3().crossVectors(rad, nz); P.position.copy(c); P.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(tg, rad, nz)); });
  if (pa === "P1" || pa === "Q3") ponerMano(PALMAS.uI, ruso, 0, 1.15, V3(0.1, 0.98, 0.1), V3(0.3, 0, 1));
  if (pa === "Q2g") { const u = sg(t, T.g14, T.g14 + 0.1); if (u > 0.3) ponerMano(PALMAS.gI, graciela, 0, 1.2, V3(0.3, 0.95, 0.1), haciaCamV(mp(graciela, 0))); }
  if (pa === "Q5x") { ponerMano(PALMAS.nI, nico, 0, 1.15, V3(-0.1, 1, 0.15), haciaCamV(mp(nico, 0))); ponerMano(TOQUE.nD, nico, 1, 1.1, V3(0.85, 0.5, 0.1), haciaCamV(mp(nico, 1))); }
  if (pa === "C") ponerMano(PALMAS.rI, ruben, 0, 1.2, V3(0.55, 0.45, 0.6), V3(-0.2, 1, 0.5));
}
const enManoB = (C_, per, i, e) => { const p = manoPos(per, i); C_.visible = true; C_.scale.setScalar(e); C_.position.copy(p).add(V3(0, 0.1, 0.03)); const c = per.cabeza.getWorldPosition(V3(0, 0, 0)).add(V3(0, 0.27, 0)); C_.lookAt(c.lerp(camB.position, 0.2)); };
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  // la burbuja k con la voz que empieza en t0
  const habla = (k, per, t0, { sobre = 70, dual = false, minY = 300, dx = 0, hasta = 99, maxY = 1860, ya = false } = {}) => {
    if (t < t0 - 0.04 && !ya || t >= hasta) return; let g = GL[k], e = ya ? 1 : ent(t0 - 0.04); if (dual) { const tc = t0 + CORTE[k]; if (t < tc) g = GL[k + "a"]; else e = 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18)); }
    hablar(g, per, e, 1, dx, minY, maxY, sobre);
  };
  if (pa === "P1") { habla("r1", ruben, T.r1, { hasta: T.u2 - 0.04, minY: 470, ya: true, dx: 60 }); habla("u2", ruso, T.u2, { minY: 470 }); }
  if (pa === "P1i") habla("r3", ruben, T.r3, { minY: 300 });
  if (pa === "P1n") { habla("n4", nico, T.n4, { hasta: T.r5 - 0.04 }); habla("r5", ruben, T.r5); }
  if (pa === "P2i" && t >= T.toc1) ponerGlobo(GL.toc, 760, 600, ent(T.toc1), null, 2);
  if (pa === "P2j" && t >= T.toc2) ponerGlobo(GL.toc, 290, 600, ent(T.toc2), null, 2);
  if (pa === "P2c") habla("u6", ruso, T.u6, { minY: 300 });
  if (pa === "P3") habla("g7", graciela, T.g7, { minY: 355 });
  if (pa === "P3u") habla("u8", ruso, T.u8, { minY: 300 });
  if (pa === "P4a") { PROY = [camA, 0]; habla("g9", graciela, T.g9, { minY: 215, sobre: 30, dual: true }); PROY = null; }
  if (pa === "P4r") { rot("plata", T.rot, 1370); habla("n10", nico, T.n10, { minY: 290 }); }
  if (pa === "Q1") habla("g12", graciela, T.g12, { minY: 430 });
  if (pa === "Q1b") { habla("n10", nico, T.n10b, { hasta: T.r13 - 0.04, minY: 300 }); habla("r13", ruben, T.r13, { minY: 300 }); }
  if (pa === "Q2g") habla("g14", graciela, T.g14, { minY: 300, dual: true });
  if (pa === "Q3") { habla("r1", ruben, T.r1b, { hasta: T.u2b - 0.04, minY: 470, dx: 60 }); habla("u2", ruso, T.u2b, { minY: 470, hasta: T.cierra }); }
  if (pa === "Q4") { habla("g7", graciela, T.g7b, { minY: 355, hasta: T.u15 - 0.04 }); }
  if (pa === "Q4u") habla("u15", ruso, T.u15, { minY: 425 });
  if (pa === "Q5") habla("n16", nico, T.n16, { minY: 330, hasta: T.mira - 0.04 });
  if (pa === "Q5u") habla("u17", ruso, T.u17, { minY: 300 });
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
