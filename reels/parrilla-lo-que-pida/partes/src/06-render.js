// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const haciaC = (p) => camera.position.clone().sub(p).normalize();
const frenteDe = (per) => (per.raiz.updateMatrixWorld(true), V3(0, 0, 1).transformDirection(per.cuerpo.matrixWorld));
// un celular en la mano (o entre las dos), la pantalla hacia `f`
function celEn(c, per, i, f, up = V3(0, 1, 0), sube = 0.05) { const h = i === 2 ? manoPos(per, 0).add(manoPos(per, 1)).multiplyScalar(0.5) : manoPos(per, i); c.visible = true; orientar(c, up, f); c.position.copy(h).addScaledVector(up, sube).addScaledVector(f, 0.045); }
function crearCubierto(cuchillo) { const g = new THREE.Group(), a = mat(0xd4d8de, 0.28, { metalness: 0.45 }); if (cuchillo) { g.add(caja(0.024, 0.13, 0.018, MANGO, 0, -0.03, 0, 0.007)); g.add(caja(0.026, 0.16, 0.005, a, 0, 0.11, 0, 0.002)); } else { g.add(caja(0.018, 0.2, 0.01, a, 0, 0.0, 0, 0.004)); g.add(caja(0.052, 0.035, 0.01, a, 0, 0.11, 0, 0.004)); for (const k of [-1.5, -0.5, 0.5, 1.5]) g.add(caja(0.007, 0.09, 0.008, a, k * 0.0145, 0.165, 0, 0.002)); } return sombras(g); }
const TEN = crearCubierto(), PAN_M = new THREE.Group(); // el pan mojado en la punta del tenedor
{ const r = crearRodaja(0.062, 0.03); PAN_M.add(r); const v = mesh(new THREE.SphereGeometry(1, 20, 10), SALSA_M, 0.006, 0.022, 0.016); v.scale.set(0.044, 0.036, 0.007); PAN_M.add(v); for (const [x, y, k] of [[-0.02, 0.03, 0.02], [0.02, 0.01, 0.022], [0.0, 0.045, 0.018]]) { const h = mesh(HOJA_G, mat(0x3c6a17, 0.55), x, y, 0.024); h.scale.setScalar(k); h.rotation.set(1.4, 0, x * 40); PAN_M.add(h); } sombras(PAN_M); }
const MANO_O = {}; for (const [k, per] of [["fabian", fabian], ["raulP", raulP]]) { const h = crearManoAbierta(per.cfg.piel); const g = new THREE.Group(); g.add(h); MANO_O[k] = g; }
const UTIL = [TABLET, BAL, FRASCO, BOL, PLATO_E, TEN, PAN_M, ...Object.values(MANO_O), ...ESC_O];
for (const o of UTIL) scene.add(o);
// (r1) el centro del puño (manoPos es la muñeca: los cubiertos salían de la manga)
const punoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.localToWorld(V3(0, -0.07, 0.012)); };
// el cubierto en el puño, con la punta justo en `w`: el puño queda sobre el mango
const apunta = (o, per, i, w, L, lim) => { const h = punoPos(per, i), d = w.clone().sub(h), n = d.length(); o.visible = true; orientar(o, d, V3(0, 1, 0.4)); o.position.copy(h).addScaledVector(d.normalize(), cl(n - L, lim[0], lim[1])); if (Math.abs(cl(n - L, lim[0], lim[1]) - (n - L)) > 0.004) AVISOS.push(`cubierto de ${per.cfg.nombre} no llega: ${(n - L).toFixed(3)}`); };
const L_TEN = 0.2, LIM_TEN = [-0.06, 0.085];
const GLUP = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshPhysicalMaterial({ color: 0xd9c04a, roughness: 0.1, transparent: true, opacity: 0.75, clearcoat: 1 })); scene.add(GLUP); UTIL.push(GLUP);
const COCINA = ["P1", "P2b", "P4", "P5", "P5r", "P5p", "Q1", "Q2", "Q3", "Q3r", "Q4", "C"];
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const inserto = typeof pl[2] === "string", coc = COCINA.includes(pa), sal = !inserto && !coc;
  if (Array.isArray(pl[2])) ponerCam(pa === "Q1" || pa === "Q2w" || pa === "Q4" ? lineal(pl[2], t) : catmull(pl[2], t), t);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  SET.visible = sal; TECHO.visible = sal && camera.position.y < 2.4; PARED_ALTA.visible = sal && !TECHO.visible; SAL.visible = SILLAS_ABAJO.visible = sal; SILLAS_ARRIBA.visible = false; LAMPG.visible = COLGANTES.visible = sal; LUCES.forEach((l) => (l.visible = sal)); MESA5.visible = SILLA_W.visible = SERVIDA.visible = sal;
  COC.visible = VIDRIO_K.visible = coc; VIDRIO_K.material = pa === "P4" || pa === "P5" || pa === "P5r" || pa === "P5p" || pa === "Q4" ? CIELO_N : CIELO_D;
  if (coc) ponerSol(KX + 0.1, 0.0, 0.9); else ponerSol(0.1, 0.5);
  rim.intensity = coc ? 2.6 : 1.9;
  brasaL.intensity = (2.2 + 0.3 * Math.sin(t * 11) + 0.2 * Math.sin(t * 17)) * 0.4; brasaL.visible = sal;
  HUMO.forEach((h, i) => { const f = ((t * 0.2 + i / HUMO.length) % 1 + 1) % 1; h.position.set(GRILL.x - 0.6 + i * 0.13 + Math.sin(t * 0.7 + i) * 0.05, GRILL.y + 0.12 + f * 0.75, GRILL.z + 0.05); h.material.opacity = 0.14 * Math.sin(Math.PI * f); h.lookAt(camera.position); h.visible = sal; });
  CHISPAS.forEach((c) => (c.visible = false));
  // ---- utilería ----
  for (const o of UTIL) o.visible = false;
  const bal = coc && parte2 && pa !== "C";
  if (coc) {
    BOL.visible = true; BAL.visible = bal && !["Q3", "Q3r"].includes(pa); const des = PLATO_E.visible = ["P5", "P5r", "P5p", "Q3", "Q3r"].includes(pa); BOL.visible = !(des && bal); BOL.position.set(des ? KX + 0.37 : BOLX, MH + 0.002 + (bal ? BALH : 0), BOLZ); BAL.position.set(BOLX, MH, BOLZ);
    FRASCO.visible = !LIMPIO && pa !== "C" && pa !== "Q4" && !des; FRASCO.position.set(KX + (bal ? 0.33 : 0.4), MH, 0.24); FRASCO.rotation.y = -0.12;
    if (bal) dibujarVis(pa !== "Q1" ? "12" : t < T.g4 ? "0" : t < T.g9 ? "4" : t < T.g12 ? "9" : "12");
    PLATO_E.position.set(PLX, MH + 0.002, BOLZ + 0.04);
    TABLET.visible = pa === "Q2" || pa === "Q3" || pa === "Q3r"; if (TABLET.visible) { tabPant(pa === "Q2" ? "receta" : pa === "Q3" ? "lista" : "costo"); TABLET.position.set(pa === "Q2" ? TABX : KX + 0.44, MH, 0.3); TABLET.rotation.y = -0.16; FRASCO.visible = false; }
  }
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(teatro(pr)); } };
  if (!inserto) { if (pa !== "C" && pa !== "P5r" && pa !== "P3w") ponerP(fabian, poseFabian(t, pa)); if (coc && pa !== "P2b" && pa !== "Q2") { const pr = poseRaul(t, pa); ponerP(["P4", "P5", "P5r", "P5p", "Q4"].includes(pa) ? raulP : raul, pr); } if (sal) ponerP(walter, poseWalter(t, pa)); }
  if (pa === "P5r") ponerP(fabian, null);
  LENTES.rotation.x = (LENTES_ARRIBA - (pa === "Q4" ? 0.3 * eio(sg(t, T.baja5, T.baja5 + 0.3)) : 0)) * (pa === "Q4" ? 1 - eio(sg(t, T.seva + 0.1, T.seva + 0.3)) : 1);
  if (pa === "P4") ponerEscamas(t, T.p4 - 0.6, T.p5, punoPos(raulP, 1).add(V3(0, -0.05, 0.0)), BOL.position.y + BOL.userData.YS + 0.006);
  if (pa === "Q1") ponerEscamas(t, T.echa + 0.04, T.g12 - 0.22, t < T.g12 + 0.12 ? punoPos(raul, 1).add(V3(0, -0.05, 0.0)) : V3(KX + 0.07, BOL.position.y + 0.4, BOLZ - 0.1), BOL.position.y + BOL.userData.YS + 0.006);
  if (pa === "Q4") { const u = sg(t, T.baja4 + BJ + 0.3, T.baja4 + BJ + 0.5); GLUP.visible = u > 0 && u < 1; GLUP.position.set(KX + 0.06, BOL.position.y + BOL.userData.YS + 0.002, BOLZ + 0.1); GLUP.scale.setScalar(0.004 + 0.024 * eo(u)); }
  if (sal) { TEN.visible = PAN_M.visible = true; const h = punoPos(walter, 1), d = V3(-0.42, 1, 0.3).normalize(); orientar(TEN, d, V3(0, -0.2, 1)); TEN.position.copy(h).addScaledVector(d, 0.05); PAN_M.position.copy(h).addScaledVector(d, 0.285); orientar(PAN_M, V3(-0.3, 1, 0), haciaC(PAN_M.position)); }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.raiz.visible) p.ojoLejano(camera.position);
  // ---- insertos, globos y rótulos ----
  for (const k in INSERTOS) INSERTOS[k].g.visible = false;
  if (inserto) { ponerCam([0, 1.5, 30, 0, 1.5, 20, 40], t, true); camera.updateMatrixWorld(true); ponerInserto(pl[2], DIB[pl[2]], t, 1 + 0.02 * eio(sg(t, pl[1], pl[1] + 1.8))); }
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (ti < 0.1 ? 1 : t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (g, ti, cy, cx = 540, hasta = 99) => { if (t >= ti && t < hasta) ponerGlobo(g, cx, cy, ent(ti), null, 3); };
    const habla = (k, per, hasta = 99, { sobre = 60, minY = 300, dx = 0 } = {}) => { const t0 = T[k]; if ((t >= t0 - 0.04 || t0 < 0.2) && t < hasta) hablar(GL[k], per, ent(t0 - 0.04), 1, dx, minY, 1860, sobre); };
    if (pa === "P1") { habla("f1", fabian, T.r2 - 0.05, { minY: 385, dx: 120 }); habla("r2", raul, T.baja + 0.3, { minY: 385 }); habla("f3", fabian, T.f4 - 0.05, { sobre: 190, dx: -60 }); habla("f4", fabian, T.r5 - 0.05, { sobre: 190, dx: -60 }); habla("r5", raul); }
    if (pa === "P2b") habla("f6", fabian);
    if (pa === "P3") { habla("w7", walter, T.f8 - 0.05); habla("f8", fabian); }
    if (pa === "P3w") habla("w9", walter);
    if (pa === "P4") { habla("f10", fabian, T.r11 - 0.05); habla("r11", raulP, 99, { sobre: 110 }); }
    if (pa === "P5") { habla("f12", fabian, T.r2b - 0.05); habla("r2b", raulP, T.baja2 + 0.3, { sobre: 110 }); }
    if (pa === "P5r") habla("r13", raulP, 99, { sobre: 150 });
    if (pa === "P5p") { rot(ROT_.sube, T.rot1 + 0.02, 1480, 540, T.rot2); rot(ROT_.plata, T.rot2, 1480); }
    if (pa === "Q1") { habla("f1b", fabian, T.r2c - 0.05); habla("r2c", raul, T.echa + 0.2); habla("f15", fabian, T.r16 - 0.05); habla("r16", raul, T.mano); rot(ROT_.mano, T.mano, 1500); }
    if (pa === "Q2w") { habla("w17", walter, T.w18 - 0.05); habla("w18", walter, T.f19 - 0.05); habla("f19", fabian, T.igual); rot(ROT_.igual, T.igual, 1500); }
    if (pa === "Q3") habla("f12b", fabian);
    if (pa === "Q3r") { const g = GL.r20; hablar(g, raul, 1, 1, 0, 300, 1860, 60); }
    if (pa === "Q4") { habla("f10b", fabian, T.r21 - 0.05); habla("r21", raulP, T.r22 - 0.05, { sobre: 110 }); habla("r22", raulP, T.baja4 + 0.3, { sobre: 150 }); habla("f23", fabian, T.baja5 + 0.02, { sobre: 190, dx: -60 }); habla("r24", raulP, T.seva + 0.02, { sobre: 200, dx: 40 }); }
  }
  renderer.render(scene, camera);
}
{ const v = new Set(); const pon = (o) => o.traverse((m) => { if (m.isMesh) [].concat(m.material).forEach((q) => { if (q.isMeshStandardMaterial && !v.has(q)) { v.add(q); q.envMap = ENTORNO; q.envMapIntensity = 0.55; q.needsUpdate = true; } }); }); [...TODOS.map((p) => p.raiz), MESA5, SERVIDA, PARR, ...UTIL].forEach(pon); }
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); const g = renderer.getContext(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); const ms = Math.round(performance.now() - a); const c = {}; for (const [k, p] of Object.entries(PJ)) if (p.raiz.visible) c[k] = enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)); return { plano: planoActual, ms, tri: Math.round(renderer.info.render.triangles / 1000), calls: renderer.info.render.calls, avisos: AVISOS.slice(), c }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
window.__tresE = { sol, relleno, rim, scene, renderer };   // partes/rend.mjs
