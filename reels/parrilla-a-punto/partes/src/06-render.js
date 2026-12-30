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
// ---- los cortes, los platos y los cubiertos: se ubican en cada cuadro ----
const EC = { susana: crearEntrecot(2), walter: crearEntrecot(2) }, PL = { susana: crearPlato(), walter: crearPlato() };
function crearCubierto(cuchillo) { const g = new THREE.Group(), a = mat(0xd4d8de, 0.28, { metalness: 0.45 }); if (cuchillo) { g.add(caja(0.024, 0.13, 0.018, MANGO, 0, -0.03, 0, 0.007)); g.add(caja(0.026, 0.16, 0.005, a, 0, 0.11, 0, 0.002)); } else { g.add(caja(0.018, 0.2, 0.01, a, 0, 0.0, 0, 0.004)); g.add(caja(0.052, 0.035, 0.01, a, 0, 0.11, 0, 0.004)); for (const k of [-1.5, -0.5, 0.5, 1.5]) g.add(caja(0.007, 0.09, 0.008, a, k * 0.0145, 0.165, 0, 0.002)); } return sombras(g); }
const TEN = { susana: crearCubierto(), walter: crearCubierto() }, CUC = { susana: crearCubierto(true), walter: crearCubierto(true) };
const CARTERA = new THREE.Group(); { const m = mat(0x6b4a2e, 0.55); CARTERA.add(caja(0.26, 0.18, 0.09, m, 0, 0, 0, 0.03)); CARTERA.add(caja(0.262, 0.07, 0.094, mat(0x563a24, 0.55), 0, 0.05, 0, 0.03)); CARTERA.add(mesh(new THREE.SphereGeometry(0.014, 12, 8), mat(0xd9b45a, 0.3, { metalness: 0.5 }), 0, 0.02, 0.05)); const a = mesh(new THREE.TorusGeometry(0.075, 0.009, 8, 20, Math.PI), m, 0, 0.085, 0); CARTERA.add(a); sombras(CARTERA); }
const MANOS_X = [0, 1].map((i) => { const g = new THREE.Group(), h = crearManoAbierta(fabian.cfg.piel, !!i); h.scale.multiplyScalar(0.95); g.add(h, mesh(new THREE.CylinderGeometry(0.062, 0.075, 0.6, 18), mat(0xf7f7f2, 0.8), 0, -0.3, 0)); return g; });
const UTIL = [SERVIDA, PRIMER,  PINZA, CEL_R, ATRIL, CARTERA, ...Object.values(EC), ...Object.values(PL), ...Object.values(TEN), ...Object.values(CUC), ...Object.values(CEL), ...MANOS_X];
for (const o of UTIL) scene.add(o);
const FILETE = SET.children.filter((o) => o.isMesh && o.material === M.g);
const corte = (k, nivel, p, { esc = 0.66, esp = false, rx = -0.55, ry = 0, rz = 0 } = {}) => { const e = EC[k]; e.visible = true; nivelDe(e, nivel); e.children[0].scale.x = esp ? -1 : 1; e.scale.setScalar(esc); e.position.copy(p); e.rotation.set(rx, ry, rz, "YXZ"); return e; };
// el corte sobre un plato (la cara hacia la cámara, apoyado atrás)
const enPlato = (k, nivel, p, o = {}) => { const esc = o.esc ?? 0.66, rx = o.rx ?? -0.55; PL[k].visible = true; PL[k].position.copy(p); PL[k].rotation.set(0, 0, 0); return corte(k, nivel, p.clone().add(V3(0, 0.014 + esc * (0.0875 * Math.cos(rx) + 0.115 * Math.sin(-rx)), esc * 0.06)), { ...o, esc, rx }); };
// (r1) el centro del puño (manoPos es la muñeca: los cubiertos salían de la manga)
const punoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.localToWorld(V3(0, -0.07, 0.012)); };
// el cubierto en el puño, con la punta justo en `w`: el puño queda sobre el mango
const apunta = (o, per, i, w, L, lim) => { const h = punoPos(per, i), d = w.clone().sub(h), n = d.length(); o.visible = true; orientar(o, d, V3(0, 1, 0.4)); o.position.copy(h).addScaledVector(d.normalize(), cl(n - L, lim[0], lim[1])); if (Math.abs(cl(n - L, lim[0], lim[1]) - (n - L)) > 0.004) AVISOS.push(`cubierto de ${per.cfg.nombre} no llega: ${(n - L).toFixed(3)}`); };
const L_TEN = 0.2, LIM_TEN = [-0.06, 0.085], L_CUC = 0.185, LIM_CUC = [-0.03, 0.09];
const EX = crearEntrecot(0); scene.add(EX);
const cubEn = (o, h, dir, frente, dy = 0) => { o.visible = true; orientar(o, dir, frente); o.position.copy(h).addScaledVector(dir.clone().normalize(), dy); };
const MANOS_T = {}; for (const [k, izq] of [["walter", false], ["susana", true]]) { const G = new THREE.Group(), mg = { walter: 0xe9e2cc, susana: 0x7f9a6c }[k], h = crearManoToque(PJ[k].cfg.piel), pi = mat(mg, 0.7); camera.add(G); G.add(h, mesh(new THREE.CylinderGeometry(0.062, 0.078, 0.9, 22), pi, 0, -0.47, 0)); G.traverse((o) => { o.renderOrder = 60; if (o.isMesh) { o.castShadow = o.receiveShadow = false; o.material = o.material.clone(); o.material.transparent = true; } }); MANOS_T[k] = G; }
function dedoEn(k, px, py) { const M_ = MANOS_T[k], kk = halfK() * 0.8, e = 1.7, r = 0.3, c = Math.cos(r), s = Math.sin(r), dx = -0.038 * e, dy = 0.222 * e; M_.visible = true; M_.scale.setScalar(e); M_.rotation.set(-0.25, 0, r); M_.position.set((px - 540) * kk - (dx * c - dy * s), (960 - py) * kk - (dx * s + dy * c), -0.8); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t), pc = pl[0], pa = ["Q3m", "Q3s", "Q3f"].includes(pc) ? "Q3b" : pc; planoActual = pc;
  const inserto = typeof pl[2] === "string";
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- qué partes del salón se ven: lo que no está en plano no se dibuja ----
  const mesa = ["P1", "P3", "P3x", "P3c", "P4p", "Q1", "Q3", "Q3i", "Q3b"].includes(pa), cenital = pa === "P3x" || pa === "Q3i", abierto = mesa && !cenital, fondo = !inserto, parrilla = ["P2", "P2g", "P4", "Q2", "Q2r", "C"].includes(pa);
  SET.visible = !inserto; TECHO.visible = fondo && !cenital && camera.position.y < 2.4; PARED_ALTA.visible = fondo && !TECHO.visible;
  SAL.visible = SILLAS_ABAJO.visible = abierto; SILLAS_ARRIBA.visible = false;
  LAMPG.visible = abierto; LUCES.forEach((l) => (l.visible = LAMPG.visible));
  // ---- luz, fuego, humo ----
  if (parrilla) ponerSol(-0.6, -1.6); else if (pa[1] === "5") ponerSol(0, -0.6); else ponerSol(0.1, 0.6);
  COLGANTES.visible = ATRAS.visible = abierto;
  brasaL.intensity = (2.2 + 0.3 * Math.sin(t * 11) + 0.2 * Math.sin(t * 17)) * (parrilla ? 0.26 : 0.4); brasaL.visible = fondo;
  LLAMAS.forEach((l, i) => { const s = 0.75 + 0.25 * Math.sin(t * (9 + i * 1.7) + i * 2.1); l.scale.set(1, s, 1); l.position.y = l.userData.base.y + (s - 1) * 0.14; });
  HUMO.forEach((h, i) => { const f = ((t * 0.2 + i / HUMO.length) % 1 + 1) % 1; h.position.set(GRILL.x - 0.6 + i * 0.13 + Math.sin(t * 0.7 + i) * 0.05, GRILL.y + 0.12 + f * 0.75, GRILL.z + 0.05); h.material.opacity = 0.14 * Math.sin(Math.PI * f); h.lookAt(camera.position); h.visible = fondo && pa !== "C"; });
  CHISPAS.forEach((c, i) => { const f = ((t * 0.9 + i * 0.37) % 1 + 1) % 1; c.position.set(BRASERO.position.x - 0.1 + ((i * 0.13) % 0.25), 1.15 + f * 0.7, BRASERO.position.z + ((i * 0.07) % 0.12) - 0.05); c.visible = fondo && f < 0.8; });
  // ---- utilería ----
  for (const o of UTIL) o.visible = false; for (const k in MANOS_T) MANOS_T[k].visible = false;
  MESA5.visible = mesa; for (const k in SILLAS5) SILLAS5[k].visible = abierto; SERVIDA.visible = abierto; PRIMER.visible = mesa; PRIMER.position.z = pa === "P3x" ? -0.32 : pa === "Q3i" ? 0.2 : pa === "Q3" || pa === "Q3b" ? 0.13 : 0; EX.visible = false;
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); } };
  if (fondo && !cenital) { if (mesa) for (const k of ["susana", "walter"]) ponerP(PJ[k], poseMesa(k, t, pa)); ponerP(fabian, poseFabian(t, pa)); ponerP(raul, poseRaul(t, pa)); }
  // ---- la carne, los platos, los cubiertos y los celulares ----
  const LL = ["susana", "walter"], P_ = (k) => V3(PLATO_XZ[k][0], TY, PLATO_XZ[k][1]), N_Q = { susana: 1, walter: 3 };
  if (pa === "P1") for (const k of LL) { // el tenedor pincha el corte desde abajo: los dos literalmente iguales
    const s = LADO[k], h = punoPos(PJ[k], DENTRO[k]), d = V3(-s * 0.03, 1, 0.42).normalize(); cubEn(TEN[k], h, d, V3(0, -0.2, 1), 0.06); PL[k].visible = true; PL[k].position.copy(P_(k));
    corte(k, 2, h.clone().addScaledVector(d, 0.325), { esc: 1.17, rx: -0.12, ry: 0, rz: 0 });
  }
  if (pa === "P3" || pa === "P3c") for (const k of LL) {
    const s = LADO[k], c = pa === "P3c", w = k === "walter", q = c ? !w : w; enPlato(k, q ? 5 : 0, P_(k), q ? { esc: 0.6 } : { esc: 0.8, esp: true });
    if (c) apunta(TEN[k], PJ[k], 1 - DENTRO[k], V3(s * 0.33, 0.9, 1.43), L_TEN, LIM_TEN); else { apunta(TEN[k], PJ[k], DENTRO[k], V3(s * 0.2, 0.935, 1.31), L_TEN, LIM_TEN); apunta(CUC[k], PJ[k], 1 - DENTRO[k], V3(s * 0.32, 0.9, 1.42), L_CUC, LIM_CUC); }
  }
  if (pa === "P3x") { // el cruce: el de Walter pasa por adelante y arriba; el de Susana, por atrás
    const u = eio(sg(t, T.cruza, T.cruza + 0.62)), a = Math.sin(Math.PI * u); LL.forEach((k, i) => { const o = OTRO[k], p = P_(k).lerp(P_(o), u); p.z += (i ? 0.2 : -0.17) * a; p.y += (i ? 0.1 : 0.03) * a; enPlato(k, i ? 5 : 0, p, { ...(i ? { esc: 0.56 } : { esc: 0.72, esp: true }), rx: -0.8 });
      const M_ = MANOS_X[i], lado = i ? 1 : -1; M_.visible = true; M_.position.copy(p).add(V3(lado * 0.02, 0.07, -0.27)); const d = M_.position.clone().sub(V3(lado * 0.2, 1.32, 0.42)).normalize(); orientar(M_, d, V3(0, 1, 0.3)); });
  }
  if (pa === "P4p") { LL.forEach((k) => { const p = P_(k); p.x *= 0.94; p.z -= 0.16; const w = k === "walter"; enPlato(k, w ? 0 : 5, p, w ? { esc: 0.8, esp: true } : { esc: 0.6 }); cubEn(TEN[k], p.clone().add(V3(LADO[k] * 0.13, 0.04, 0.05)), V3(0, 0.12, -1), V3(0, 1, 0.1)); }); CARTERA.visible = true; susana.raiz.updateMatrixWorld(true); CARTERA.position.copy(manoPos(susana, 0).add(manoPos(susana, 1)).multiplyScalar(0.5)).add(V3(0.05, -0.03, 0.06)); CARTERA.rotation.set(0, 0.7, 0); }
  if (pa === "Q1") for (const k of LL) { PL[k].visible = true; PL[k].position.copy(P_(k)); CEL[k].scale.setScalar(1.45); pant(CEL[k], MENU_T); celEn(CEL[k], PJ[k], 2, frenteDe(PJ[k]).multiplyScalar(-1).add(V3(0, 0.55, 0)).normalize(), V3(0, 1, 0), 0.07); }
  if (pa === "Q3" || pa === "Q3i" || pa === "Q3b") for (const k of LL) {
    const s = LADO[k], p = pa === "Q3" ? platoQ3(k, t) : P_(k); enPlato(k, N_Q[k], p, { esp: k === "susana", rx: cenital ? -0.8 : -0.6, esc: cenital ? 0.7 : 0.8 });
    CEL[k].visible = true; CEL[k].scale.setScalar(cenital ? 2.1 : 1.9); pant(CEL[k], FOTO_T[k]); CEL[k].position.set(s * 0.212, TY + 0.055, 1.8); CEL[k].rotation.set(-Math.PI / 2 + 0.3, 0, 0);
    if (pa === "Q3b") apunta(TEN[k], PJ[k], 1 - DENTRO[k], V3(s * 0.33, 0.9, 1.43), L_TEN, LIM_TEN);
  }
  if (pa === "P2") for (const [k, i] of [["walter", 0], ["susana", 1]]) { const f = frenteDe(fabian), h = manoPos(fabian, i).addScaledVector(f, 0.07).add(V3(0, 0.035, 0)); enPlato(k, 2, h, { esc: 0.62, rx: -0.5, ry: 0 }); PL[k].scale.setScalar(0.9); } else for (const k of LL) PL[k].scale.setScalar(1);
  if (["P2", "P2g", "P4", "Q2", "Q2r"].includes(pa)) {
    const h = manoPos(raul, 1), d = (pa === "P2g" ? V3(0.8, -0.38, 0.45) : V3(0.42, -0.5, 0.6)).normalize(); PINZA.visible = true; PINZA.position.copy(h).addScaledVector(haciaC(h), 0.02); orientar(PINZA, d, V3(0.2, 0.6, 0.8));
    if (pa === "P2g") { // cuelga de la punta; gira para mostrarle los dos lados y vuelve con el corte de frente
      PINZA.updateMatrixWorld(true); const g = eio(sg(t, T.p2g + 0.16, T.p2g + 0.42)) * Math.PI + eio(sg(t, T.p2g + 0.48, T.p2g + 0.74)) * Math.PI, b = 0.06 * Math.sin((t - T.p2g) * 5.2); corte("susana", 2, PINZA.localToWorld(V3(0, 0.41, 0)).add(V3(0, 0.0, 0)), { esc: 0.92, rx: 0, ry: g, rz: b }); EC.susana.translateZ(0.09); }
  }
  if (pa === "P2" || pa === "P2g") { EX.visible = true; EX.scale.setScalar(0.8); EX.position.set(pa === "P2" ? -0.92 : -0.78, 1.02, pa === "P2" ? -1.68 : -1.7); EX.rotation.set(-0.85, -0.1, 0, "YXZ"); }
  if (pa === "Q2" || pa === "Q2r") { LL.forEach((k) => { const s = LADO[k]; corte(k, pa === "Q2" ? 0 : N_Q[k], V3(RAUL_G.x + s * 0.215, 1.03, -1.73), { esc: 0.88, rx: -0.75, esp: k === "susana" }); }); }
  if (pa === "Q2" || pa === "P4" || pa === "Q2r") { ATRIL.visible = pa !== "P4"; if (ATRIL.visible) { CEL_R.visible = true; pant(CEL_R, COM_T); CEL_R.scale.setScalar(1.7); CEL_R.position.copy(ATRIL.localToWorld(V3(0, 0.2, 0.0))); CEL_R.rotation.set(-0.16, ATRIL.rotation.y, 0); } }
  if (pa === "Q5" || pa === "Q5r") { const per = pa === "Q5" ? raul : fabian, h = manoPos(per, 1); PINZA.visible = true; PINZA.position.copy(h).addScaledVector(haciaC(h), 0.02); orientar(PINZA, pa === "Q5" ? V3(-0.25, 1, 0.2) : V3(-0.12, 1, 0.15), haciaC(h)); }
  FILETE.forEach((m) => (m.visible = true));
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.raiz.visible) p.ojoLejano(camera.position);
  // ---- insertos, globos y rótulos ----
  for (const k in INSERTOS) INSERTOS[k].g.visible = false;
  if (inserto) {
    ponerCam([0, 1.5, 30, 0, 1.5, 20, 40], t, true); camera.updateMatrixWorld(true);
    if (pl[2] === "elige") { const b = eio(sg(t, T.barr, T.barr + 0.3)); if (b < 1) ponerInserto("eligeW", DIB.eligeW, t, 1, -1180 * b); if (b > 0) ponerInserto("eligeS", DIB.eligeS, t, 1, 1180 * (1 - b));
      for (const [k, toc, X, Y, t0] of [["walter", T.toc1, 360, 1325, T.q1w + 0.45], ["susana", T.toc2, 360, 760, T.barr + 0.3]]) { const a = eio(sg(t, t0, toc)), v = eio(sg(t, toc + 0.08, toc + 0.34)); if (t > t0 && v < 1) dedoEn(k, lerp(lerp(900, X, a), 920, v), lerp(lerp(2000, Y, a), 2200, v)); } }
    else ponerInserto(pl[2], DIB[pl[2]], t, 1 + 0.02 * eio(sg(t, pl[1], pl[1] + 1.8)));
  }
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (ti < 0.1 ? 1 : t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (g, ti, cy, cx = 540, hasta = 99) => { if (t >= ti && t < hasta) ponerGlobo(g, cx, cy, ent(ti), null, 3); };
    const habla = (k, per, t0, { sobre = 90, minY = 230, dx = 0, hasta = 99 } = {}) => { if ((t >= t0 - 0.04 || t0 < 0.2) && t < hasta) hablar(GL[k], per, ent(t0 - 0.04), 1, dx, minY, 1860, sobre); };
    const suelta = (k, t0, cx, cy, obj, hasta = 99) => { if (t >= t0 - 0.04 && t < hasta) ponerGlobo(GL[k], cx, cy, ent(t0 - 0.04), obj, 2); };
    const boca = (per) => { const [x, y] = enPantalla(bocaW(per)); return [x, y - 60]; };
    if (pa === "P1") { habla("w1", walter, T.w1, { minY: 376, hasta: T.f3 - 0.4 }); habla("s2", susana, T.s2, { minY: 376, hasta: T.f3 - 0.05 }); habla("f3", fabian, T.f3); }
    if (pa === "P2") { habla("f4", fabian, T.f4, { hasta: T.r5 - 0.05 }); habla("r5", raul, T.r5, { hasta: T.f6 - 0.05 }); habla("f6a", fabian, T.f6, { hasta: T.menos - 0.04 }); if (t >= T.menos - 0.04) hablar(GL.f6, fabian, 1 + 0.04 * Math.sin(Math.PI * sg(t, T.menos - 0.04, T.menos + 0.16)), 1, 0, 230, 1860, 90); }
    if (pa === "P2g") habla("r7", raul, T.r7);
    if (pa === "P3") { habla("w8", walter, T.w8, { sobre: 130, hasta: T.s9 - 0.05 }); habla("s9", susana, T.s9, { sobre: 130 }); }
    if (pa === "P3c" && t >= T.coro - 0.04) ponerCoro(ent(T.coro - 0.04));
    if (pa === "P4") { habla("r11a", raul, T.r11, { hasta: T.r11 + CORTE.r11 - 0.06 }); if (t >= T.r11 + CORTE.r11 - 0.06 && t < T.f12 - 0.05) hablar(GL.r11, raul, ent(T.r11 + CORTE.r11 - 0.06), 1, 0, 230, 1860, 90); habla("f12", fabian, T.f12); }
    if (pa === "P4p") rot(ROT_.plata, T.rot, 1510);
    if (pa === "Q1w") { ROT_.elige.userData.minY = 100; rot(ROT_.elige, T.q1w + 0.12, 150); suelta("w14", T.w14, 540, 800, null, T.barr); suelta("s15", T.s15, 540, 1370, null); }
    if (pa === "Q2") habla("f16", fabian, T.f16);
    if (pa === "Q2i") { ROT_.llega.userData.minY = 100; rot(ROT_.llega, T.q2i + 0.1, 150); }
    if (pa === "Q2r") habla("r17", raul, T.r17);
    if (pa === "Q3") rot(ROT_.silla, T.q3 + 0.1, 400);
    if (pa === "Q3i") rot(ROT_.igual, T.q3i + 0.4, 330);
    if (pa === "Q3b") { habla("w18", walter, T.w18, { sobre: 150, hasta: T.s19 - 0.05 }); habla("s19", susana, T.s19, { sobre: 150, hasta: T.mir }); if (pc === "Q3m") { const [hx, hy] = coronillaPx(walter); suelta("w20", T.w20, 720, Math.max(330, hy - 260), [Math.min(hx, 900), hy - 10]); } if (pc === "Q3s") { const [hx, hy] = coronillaPx(susana); suelta("s21", T.s21, 360, Math.max(330, hy - 260), [Math.max(hx, 180), hy - 10]); } if (pc === "Q3f") habla("f22", fabian, T.f22); }
    if (pa === "Q5") { habla("f23", fabian, T.f23, { hasta: T.r24 - 0.05 }); habla("r24", raul, T.r24, { hasta: T.f25 - 0.05 }); habla("f25", fabian, T.f25); }
    if (pa === "Q5r") habla("r26", raul, T.r26);
  }
  renderer.render(scene, camera);
}
// el coro: una sola burbuja grande arriba, con dos colas
const COLA2 = GL.coro.userData.cola.clone(); GL.coro.add(COLA2);
function ponerCoro(e) {
  const g = GL.coro, { W: Wg, H, cola } = g.userData, cy = 360; ponerGlobo(g, 540, cy, e, [540, 700], 1);
  [[susana, cola, -0.78], [walter, COLA2, 0.78]].forEach(([p, c, lado]) => { const [cx0, oy0] = coronillaPx(p), bx = 540 + (lado * Wg) / 2, by = cy + H / 2, ox = lerp(cx0, bx, 0.6), oy = oy0 + 30; c.visible = true; c.position.set((lado * Wg) / 2 / PXK, -H / 2 / PXK + 4 / PXK, 0); c.rotation.z = cl(Math.atan2(ox - bx, oy - by), -1.15, 1.15); const q = cl((Math.hypot(ox - bx, oy - by) - 6) / 100, 0.7, 5); c.scale.set(1, q, 1); c.children[2].scale.y = (104 * q - 24) / (78 * q); });
  g.traverse((o) => { if (o.isMesh) o.renderOrder = 46 + (o.userData.orden || 0); });
}
{ const v = new Set(); const pon = (o) => o.traverse((m) => { if (m.isMesh) [].concat(m.material).forEach((q) => { if (q.isMeshStandardMaterial && !v.has(q)) { v.add(q); q.envMap = ENTORNO; q.envMapIntensity = 0.55; q.needsUpdate = true; } }); }); [...TODOS.map((p) => p.raiz), MESA5, PARR, ...Object.values(MANOS_T), ...UTIL].forEach(pon); }
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); const g = renderer.getContext(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); const ms = Math.round(performance.now() - a); const c = {}; for (const [k, p] of Object.entries(PJ)) if (p.raiz.visible) c[k] = enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)); return { plano: planoActual, ms, tri: Math.round(renderer.info.render.triangles / 1000), calls: renderer.info.render.calls, avisos: AVISOS.slice(), c }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
window.__tresE = { sol, relleno, rim, scene, renderer };   // partes/rend.mjs
