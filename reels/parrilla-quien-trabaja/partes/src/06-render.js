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
const UTIL = [LIBRETA, SERVIDA, PINZA, TIRA_P, BANDEJA, COPA_F, TRAPO, CEL_R, ATRIL];
const FILETE = SET.children.filter((o) => o.isMesh && o.material === M.g);
const Q_TIRA = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3(0, 1, 0), V3(0, 0, 1), V3(1, 0, 0)));   // el largo de la tira sigue a la pinza
const MANO_T = new THREE.Group(); camera.add(MANO_T); { const h = crearManoToque(ELENCO.raul.piel), pi = mat(ELENCO.raul.piel, 0.6); MANO_T.add(h, mesh(new THREE.CylinderGeometry(0.05, 0.068, 0.9, 22), pi, 0, -0.42, 0)); MANO_T.traverse((o) => { o.renderOrder = 60; if (o.isMesh) { o.castShadow = o.receiveShadow = false; o.material = o.material.clone(); o.material.transparent = true; } }); }
function dedoEn(px, py) { const k = halfK() * 0.8, e = 1.7, r = 0.3, c = Math.cos(r), s = Math.sin(r), dx = -0.038 * e, dy = 0.222 * e; MANO_T.visible = true; MANO_T.scale.setScalar(e); MANO_T.rotation.set(-0.25, 0, r); MANO_T.position.set((px - 540) * k - (dx * c - dy * s), (960 - py) * k - (dx * s + dy * c), -0.8); }
// la bandeja apoyada en la palma, corrida hacia afuera para que no toque la cabeza
function ponerBandeja(per, afuera = 0.1) { const h = manoPos(per, 0), g = per.raiz.rotation.y; BANDEJA.visible = true; per.raiz.updateMatrixWorld(true); const d = V3(1, 0, 0).transformDirection(per.raiz.matrixWorld); BANDEJA.position.copy(h).addScaledVector(d, afuera).add(V3(0, 0.085, 0)); BANDEJA.rotation.set(0, 0.5, 0); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const tira = pl[2] === "tira", inserto = typeof pl[2] === "string" && !tira;
  // ---- cámara ----
  let uF = 0, uT = 0;
  if (tira) {
    if (pa === "P2") ponerCam(camTira(0.2, 1.262, ANCHO(lerp(0.415, 0.4, sg(t, T.p2, T.p2r)))), t, true);
    else { uT = eio(sg(t, T.tacha, T.tacha + 0.24)); const v = eio2(sg(t, T.sale, T.llega)); uF = eio2(sg(t, T.sale - 0.04, T.llega - 0.12)); ponerCam(camTira(lerp(0.215, 1.085, v), lerp(1.2, 1.185, v), ANCHO(lerp(0.41, 0.36, v))), t, true); }
  }
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- qué partes del salón se ven: lo que no está en plano no se dibuja ----
  const abierto = ["P1", "P4", "P4p", "P4s", "Q4", "Q4w"].includes(pa), fondo = !inserto && !tira, parrilla = ["P1r", "P3b", "Q2d", "Q3r", "Q3f", "C"].includes(pa);
  SET.visible = !inserto; TECHO.visible = fondo && camera.position.y < 2.4; PARED_ALTA.visible = fondo && !TECHO.visible;
  SAL.visible = SILLAS_ABAJO.visible = abierto; SILLAS_ARRIBA.visible = false;
  LAMPG.visible = abierto; LUCES.forEach((l) => (l.visible = LAMPG.visible));
  HELADERA.visible = !inserto && !parrilla; PAPELES.visible = HELADERA.visible && !parte2 && !LIMPIO; if (PAPELES.visible) estadoPapeles(t < T.p3 ? 0 : tira ? uT : 1, t < T.p3 ? 0 : tira ? uF : 1);   // lo de LUCHO y la flecha recién se dibujan en P3
  // ---- luz, fuego, humo ----
  if (parrilla) ponerSol(-0.6, -1.6); else if (tira || pa === "P2r" || pa === "P3r") ponerSol(1.6, -1.6); else if (pa[1] === "5") ponerSol(0, -0.6); else ponerSol(0.1, 0.6);
  if (tira) { relleno.position.set(5, 3, 4); relleno.target.position.set(1.4, 1.2, -2.4); } else { relleno.position.set(2, 3, 8); relleno.target.position.set(0, 1, 0); } relleno.target.updateMatrixWorld();
  COLGANTES.visible = abierto && pa !== "P4s"; ATRAS.visible = abierto && pa !== "P4s";
  brasaL.intensity = (2.2 + 0.3 * Math.sin(t * 11) + 0.2 * Math.sin(t * 17)) * (parrilla ? 0.42 : 0.5); brasaL.visible = fondo;
  LLAMAS.forEach((l, i) => { const s = 0.75 + 0.25 * Math.sin(t * (9 + i * 1.7) + i * 2.1); l.scale.set(1, s, 1); l.position.y = l.userData.base.y + (s - 1) * 0.14; });
  HUMO.forEach((h, i) => { const f = ((t * 0.2 + i / HUMO.length) % 1 + 1) % 1; h.position.set(GRILL.x - 0.6 + i * 0.13 + Math.sin(t * 0.7 + i) * 0.05, GRILL.y + 0.12 + f * 0.75, GRILL.z + 0.05); h.material.opacity = 0.14 * Math.sin(Math.PI * f); h.lookAt(camera.position); h.visible = fondo && pa !== "C"; });
  CHISPAS.forEach((c, i) => { const f = ((t * 0.9 + i * 0.37) % 1 + 1) % 1; c.position.set(BRASERO.position.x - 0.1 + ((i * 0.13) % 0.25), 1.15 + f * 0.7, BRASERO.position.z + ((i * 0.07) % 0.12) - 0.05); c.visible = fondo && f < 0.8; });
  // ---- utilería ----
  for (const o of UTIL) o.visible = false; MANO_T.visible = false;
  MESA5.visible = abierto || pa === "P4r"; for (const k in SILLAS5) SILLAS5[k].visible = abierto; SERVIDA.visible = abierto;
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); } };
  if (fondo) {
    const quienes = { P1: ["susana", "walter"], P4: ["susana", "walter"], P4s: ["susana"], P4p: ["susana", "walter"], Q4: ["susana", "walter"], Q4w: ["walter"] }[pa] || [];
    for (const k of quienes) ponerP(PJ[k], poseMesa(k, t, pa));
    ponerP(fabian, poseFabian(t, pa)); ponerP(lucho, poseLucho(t, pa)); ponerP(raul, poseRaul(t, pa));
  }
  // ---- en las manos ----
  for (const k in PALMAS) { const per = PJ[k], i = k === "walter" || k === "fabian" ? 1 : 0, P = PALMAS[k]; per.brazos[i].mano.visible = true; P.visible = false; const tv = k === "fabian" ? T.f2b : k === "lucho" ? T.l15 : 0; if ((tv ? pa === "Q4" && t > tv - 0.03 && t < tv + 0.48 : pa === "P1" || (pa === "Q4" && t < T.f2b + 0.24)) && per.raiz.visible) { per.brazos[i].mano.visible = false; P.visible = true; const s = i ? -1 : 1, e = 1.08; P.scale.set(s < 0 ? e : -e, e, e); P.position.copy(manoPos(per, i)); orientar(P, V3(s * 0.12, 1, -0.05), haciaC(P.position)); P.translateY(-0.03); } }
  if (["P1", "P1f", "Q5", "Q5s"].includes(pa)) ponerBandeja(fabian);
  if (["P4", "P4s", "P4r", "P4p"].includes(pa)) {
    ponerBandeja(raul); const h = manoPos(raul, 1), f = V3(0, 0.7, 0).add(haciaC(h)).normalize(); LIBRETA.visible = true; LIBRETA.position.copy(h).add(V3(0.02, 0.06, 0)).addScaledVector(f, 0.035); orientar(LIBRETA, V3(0.12, 1, 0), f);
  }
  if (raul.raiz.visible && ["P1", "P1r", "P3b", "Q2d", "Q3r", "Q3f", "Q4"].includes(pa)) { // (r1) el puño agarra la pinza por el medio; la tira cuelga de la punta
    const h = manoPos(raul, 1), d = V3(0.42, -0.5, 0.6).normalize(), _ = 0; PINZA.visible = true; PINZA.position.copy(h).addScaledVector(haciaC(h), 0.02); orientar(PINZA, d, V3(0.2, 0.6, 0.8));
    TIRA_P.visible = true; // (r2) la tira cuelga agarrada por la punta: fija a la pinza, las dos paletas sobre la carne
    PINZA.updateMatrixWorld(true); TIRA_P.position.copy(PINZA.localToWorld(V3(0, 0.345, -0.0165))); TIRA_P.quaternion.copy(PINZA.quaternion).multiply(Q_TIRA);
  }
  if (pa === "Q2d" || pa === "Q3f") {
    ATRIL.visible = true; CEL_R.visible = true; CEL_R.scale.setScalar(1.7); pantR(pa === "Q2d" ? "uno" : "falta"); CEL_R.position.copy(ATRIL.localToWorld(V3(0, 0.2, 0.0))); CEL_R.rotation.set(-0.16, ATRIL.rotation.y, 0);
    const a = manoPos(fabian, 0), b = manoPos(fabian, 1); COPA_F.visible = TRAPO.visible = true; COPA_F.position.copy(a).add(V3(-0.03, -0.08, 0.06)); COPA_F.rotation.set(0.1, 0, 0.1); TRAPO.position.copy(b).add(V3(0.03, -0.02, 0.045)); TRAPO.rotation.set(0, 0, 0.12);
  }
  if (pa === "P2r" || pa === "P3r" || pa === "Q5" || pa === "Q5r" || pa === "Q5s") {
    const h = manoPos(raul, 0), u = pa !== "Q5" ? 1 : eio(sg(t, T.alza, T.alza + 0.26)), fa = frenteDe(raul).multiplyScalar(-1).add(V3(0, 0.6, 0)).normalize(), fb = haciaC(h).add(V3(0, 0.05, 0)).normalize();
    CEL_R.scale.setScalar(pa[0] === "Q" ? lerp(1.7, 2.1, u) : 1.7); pantR(pa === "P2r" ? "llamada" : pa === "P3r" ? "llamadaL" : "martes"); celEn(CEL_R, raul, 0, fa.lerp(fb, u).normalize(), V3(0.04, 1, 0), lerp(0.09, pa[0] === "Q" ? 0.21 : 0.15, u));
  }
  FILETE.forEach((m) => (m.visible = true));
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.raiz.visible) p.ojoLejano(camera.position);
  // ---- insertos, globos y rótulos ----
  for (const k in INSERTOS) INSERTOS[k].g.visible = false;
  if (inserto) {
    ponerCam([0, 1.5, 30, 0, 1.5, 20, 40], t, true); camera.updateMatrixWorld(true); const quieta = pa === "Q3i" || pa === "Q3t";
    ponerInserto(pl[2], DIB[pl[2]], t, quieta ? 1.02 : 1 + 0.02 * eio(sg(t, pl[1], pl[1] + (pa === "Q3" ? 0.9 : 2.4))));
    if (pa === "Q3t") { const b = eio(sg(t, T.q3t + 0.02, T.toca)), v = eio(sg(t, T.toca + 0.12, T.toca + 0.36)); if (v < 1) dedoEn(lerp(lerp(860, 690, b), 900, v), lerp(lerp(1900, 1225, b), 2100, v)); }
  }
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (ti < 0.1 ? 1 : t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (g, ti, cy, cx = 540, hasta = 99) => { if (t >= ti && t < hasta) ponerGlobo(g, cx, cy, ent(ti), null, 3); };
    const habla = (k, per, t0, { sobre = 90, minY = 230, dx = 0, hasta = 99 } = {}) => { if ((t >= t0 - 0.04 || t0 < 0.2) && t < hasta) hablar(GL[k], per, ent(t0 - 0.04), 1, dx, minY, 1860, sobre); };
    const suelta = (k, t0, cx, cy, obj) => { if (t >= t0 - 0.04) ponerGlobo(GL[k], cx, cy, ent(t0 - 0.04), obj, 2); };
    if (pa === "P1") { habla("w1", walter, T.w1, { minY: 385, sobre: 330, dx: -60, hasta: T.f2 - 0.06 }); habla("yoF", fabian, T.f2, { minY: 385, sobre: 40 }); }
    if (pa === "P1r") habla("r3", raul, T.r3);
    if (pa === "P1f") habla("f4", fabian, T.f4);
    if (pa === "P2r") habla("g5t", raul, T.g5t);
    if (pa === "P3") suelta("l6t", T.l6t, 540, 1490, null);
    if (pa === "P3b") { if (t < T.r8 - 0.06) suelta("l7", T.l7, 640, 408, [1240, 640]); habla("r8", raul, T.r8); }
    if (pa === "P4s") habla("s9", susana, T.s9);
    if (pa === "P4r") habla("r10", raul, T.r10);
    if (pa === "P4p") { rot(ROT_.plata0, T.rot, 1420, 540, T.cub); if (t >= T.cub) ponerGlobo(ROT_.plata, 540, 1420, 1 + 0.05 * Math.sin(Math.PI * sg(t, T.cub, T.cub + 0.24)), null, 3); }
    if (pa === "Q1") { rot(ROT_.celG, T.q1 + 0.1, 1545, 540, T.g5 - 0.04); if (t < T.todavia) suelta("g5", T.g5, 540, 1540, null); }
    if (pa === "Q2") rot(ROT_.celR, T.q2 + 0.05, 1545);
    if (pa === "Q2d") { habla("r12", raul, T.r12, { hasta: T.f13 - 0.05 }); habla("f13", fabian, T.f13); }
    if (pa === "Q3") rot(ROT_.celR, T.q3, 1545);
    if (pa === "Q3r") habla("r8", raul, T.r8b);
    if (pa === "Q3i") suelta("r8c", 0, 540, 1540, null);
    if (pa === "Q3f") habla("f14", fabian, T.f14);
    if (pa === "Q3t") rot(ROT_.cambia, T.aprob + 0.12, 1545);
    if (pa === "Q3b") rot(ROT_.jueves, T.q3b + 0.05, 1545);
    if (pa === "Q4") { habla("w1", walter, T.w1b, { minY: 330, sobre: 300, dx: -60, hasta: T.f2b - 0.06 }); habla("yoF2", fabian, T.f2b, { sobre: 60, dx: -150 }); habla("yoL", lucho, T.l15, { sobre: 60 }); }
    if (pa === "Q4w") { if (t >= T.w16 - 0.04) hablarAbajo(GL.w16, walter, ent(T.w16 - 0.04), 1500); }
    if (pa === "Q5") { habla("r17", raul, T.r17, { hasta: T.f18 - 0.05 }); habla("f18", fabian, T.f18); }
    if (pa === "Q5r") habla("r19", raul, T.r19);
  }
  renderer.render(scene, camera);
}
{ const v = new Set(); const pon = (o) => o.traverse((m) => { if (m.isMesh) [].concat(m.material).forEach((q) => { if (q.isMeshStandardMaterial && !v.has(q)) { v.add(q); q.envMap = ENTORNO; q.envMapIntensity = 0.55; q.needsUpdate = true; } }); }); [...TODOS.map((p) => p.raiz), MESA5, PARR, HELADERA, MANO_T, ...UTIL].forEach(pon); }
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); const g = renderer.getContext(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); const ms = Math.round(performance.now() - a); const c = {}; for (const [k, p] of Object.entries(PJ)) if (p.raiz.visible) c[k] = enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)); return { plano: planoActual, ms, tri: Math.round(renderer.info.render.triangles / 1000), calls: renderer.info.render.calls, avisos: AVISOS.slice(), c }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
window.__tresE = { sol, relleno, rim, scene, renderer };   // partes/rend.mjs
