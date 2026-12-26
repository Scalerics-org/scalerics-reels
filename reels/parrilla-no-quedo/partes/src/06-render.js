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
const ZOOM_I = { carta: 1.0, raul: 1.05, tira: 1.05, resumen: 0.85 };
const FILETE = SET.children.filter((o) => o.isMesh && o.material === M.g);
const UTIL = [CARTA, CARTA_C, BIROME, LIBRETA, CARTELITO, SERVIDA, COMIDA, PINZA, ...CELS.map((c) => c[1])];
const cercaR = (pa) => pa === "P5r" || pa === "Q3r";
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const inserto = typeof pl[2] === "string";
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(pl[3] === "lin" ? lineal(pl[2], t) : catmull(pl[2], t), t);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  if (pa === "P2") { camera.up.set(0, 0, -1); const p = camera.position; camera.lookAt(p.x, 0.75, p.z - 0.02); }
  camera.updateMatrixWorld(true);
  // ---- qué partes del salón se ven: lo que no está en plano no se dibuja ----
  const contra = ["P5", "P5r", "Q3", "Q3r"].includes(pa), cen = pa === "P2", fondo = !contra && !cen && !inserto;
  SET.visible = !inserto && !cen; TECHO.visible = !inserto && !cen && camera.position.y < 2.6; PARED_ALTA.visible = fondo && !TECHO.visible;
  FRENTE.visible = contra; SAL.visible = SILLAS_ABAJO.visible = !inserto && !cen && pa !== "C" && !["P4w", "P4v", "Q5", "Q5w"].includes(pa); SILLAS_ARRIBA.visible = false;
  LAMPG.visible = !inserto && !cen && pa !== "C"; LUCES.forEach((l) => (l.visible = LAMPG.visible));
  COLUMNA.visible = RELOJ.visible = fondo && pa !== "C";
  RELOJ.userData.poner(parte2 && t >= T.q5 ? 11 : 10, parte2 && t >= T.q5 ? 40 : 10, t < 0 ? 0 : (t * 1) % 60);
  // ---- luz, fuego, humo ----
  if (pa === "C") ponerSol(-1.3, -0.4); else if (contra) ponerSol(0, 2.6, -1); else ponerSol(0.2, 0.7);
  if (contra) { relleno.position.set(-1.5, 2.6, -3); relleno.target.position.set(0, 1.2, 2.9); rim.position.set(1.5, 4, 9); rim.target.position.set(0, 1.2, 2.9); } else { relleno.position.set(2, 3, 8); relleno.target.position.set(0, 1, 0); rim.position.set(-3, 4, -9); rim.target.position.set(0, 0, 0); } relleno.target.updateMatrixWorld(); rim.target.updateMatrixWorld();
  COLGANTES.visible = fondo && !["C", "P1f", "P4g", "P4x", "Q1f", "Q5f", "P4w", "P4v", "Q5", "Q5w"].includes(pa);
  ATRAS.visible = fondo && pa !== "C";
  brasaL.intensity = 2.2 + 0.3 * Math.sin(t * 11) + 0.2 * Math.sin(t * 17); brasaL.visible = fondo;
  LLAMAS.forEach((l, i) => { const s = 0.75 + 0.25 * Math.sin(t * (9 + i * 1.7) + i * 2.1); l.scale.set(1, s, 1); l.position.y = l.userData.base.y + (s - 1) * 0.14; });
  HUMO.forEach((h, i) => { const f = ((t * 0.2 + i / HUMO.length) % 1 + 1) % 1; h.position.set(GRILL.x - 0.6 + i * 0.13 + Math.sin(t * 0.7 + i) * 0.05, GRILL.y + 0.12 + f * 0.75, GRILL.z + 0.05); h.material.opacity = 0.14 * Math.sin(Math.PI * f); h.lookAt(camera.position); h.visible = fondo && pa !== "C"; });
  CHISPAS.forEach((c, i) => { const f = ((t * 0.9 + i * 0.37) % 1 + 1) % 1; c.position.set(BRASERO.position.x - 0.1 + ((i * 0.13) % 0.25), 1.15 + f * 0.7, BRASERO.position.z + ((i * 0.07) % 0.12) - 0.05); c.visible = fondo && f < 0.8; });
  // ---- la mesa ----
  for (const o of UTIL) o.visible = false;
  MESA5.visible = !LIMPIO && !inserto && pa !== "C" && pa !== "P5r" && pa !== "Q3r";
  for (const k in SILLAS5) SILLAS5[k].visible = !cen && !contra;
  const mesa7 = pa === "Q3s" || pa === "Q3";
  if (MESA5.visible) {
    const soloF = ["P1f", "P4f", "P4g", "P4x", "Q1f", "Q5f", "Q5r", "P3"].includes(pa); SERVIDA.visible = !contra && !cen && !soloF && !mesa7 && t < T.q5; COMIDA.visible = t >= T.q5 && !contra && !soloF;
    if (!parte2) {
      CARTA.visible = true;   // (r2) queda abierta toda la parte 1
      const u = (a, d = 0.34) => sg(t, a, a + d); estadoCarta([t >= T.f2 + 0.1 ? 1 : 0, u(T.ta1), t >= T.f4 + 0.1 ? 1 : 0, u(T.ta2), t >= T.f6 + 0.2 ? 1 : 0]);
    } else { CARTELITO.visible = !contra && pa !== "Q1f" && pa !== "Q5f" && pa !== "Q5r"; CART_P.material.map = mesa7 ? CART7 : CART5; CARTELITO.position.set(mesa7 ? 0.12 : 0.12, TY, mesa7 ? 1.14 : 1.5); CARTELITO.rotation.y = mesa7 ? -0.12 : ["Q5", "Q5w"].includes(pa) ? 0.45 : 0; if (["Q5", "Q5w"].includes(pa)) CARTELITO.position.set(0.02, TY, 1.12); }
  }
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); } };
  if (!inserto) {
    const quienes = { P1: ["walter", "graciela", "leandro"], P1g: ["walter", "graciela", "leandro"], P3: ["leandro"], P4w: ["walter"], P4v: ["walter"], P4m: ["walter", "graciela", "leandro"], P5g: ["walter", "graciela", "leandro"], Q1: ["walter", "graciela", "leandro"], Q5: ["walter"], Q5w: ["walter"] }[pa] || [];
    for (const k of quienes) ponerP(PJ[k], poseMesa(k, t, pa));
    ponerP(fabian, poseFabian(t, pa)); ponerP(raul, poseRaul(t, pa));
    if (pa === "Q3s") ponerP(susana, poseMesa7("susana", t, pa));
  }
  // ---- utilería en las manos ----
  if (fabian.raiz.visible && !parte2) {
    const h = manoPos(fabian, 0), f = V3(0, 0.55, 0).add(haciaC(h)).normalize(); LIBRETA.visible = true; LIBRETA.position.copy(h).add(V3(-0.03, 0.06, 0)).addScaledVector(f, 0.035); orientar(LIBRETA, V3(-0.12, 1, 0), f);
    const b = manoPos(fabian, 1); BIROME.visible = true; BIROME.scale.setScalar(1); BIROME.position.copy(b).addScaledVector(haciaC(b), 0.05).add(V3(0.055, -0.03, 0)); orientar(BIROME, V3(-0.55, 1, 0.15), haciaC(b));
  }
  if (cen) { // la birome tacha: entra por la derecha, cruza y espera
    const E = V3(0.62, 0.95, 1.75), p1 = puntaT(1, sg(t, T.ta1, T.ta1 + 0.34)), p2 = puntaT(3, sg(t, T.ta2, T.ta2 + 0.34)); const w1 = cartaMundo(...p1), w2 = cartaMundo(...p2); let w;
    if (t < T.ta1) w = E.clone().lerp(w1, eio(sg(t, T.p2 + 0.02, T.ta1 - 0.01))); else if (t < T.ta1 + 0.34) w = w1; else if (t < T.ta2) { const u = eio(sg(t, T.ta1 + 0.36, T.ta2 - 0.02)); w = w1.clone().lerp(w2, u); w.y += 0.06 * Math.sin(Math.PI * u); } else if (t < T.ta2 + 0.34) w = w2; else { w = w2.clone().lerp(E, 0.35 * eio(sg(t, T.ta2 + 0.36, T.ta2 + 0.6))); }
    BIROME.visible = true; BIROME.scale.setScalar(0.95); BIROME.position.copy(w); orientar(BIROME, V3(1.0, 0.7, 0.7), V3(0, 1, -0.4));
  }
  if (parte2 && fabian.raiz.visible) celEn(CEL.fabian, fabian, 2, frenteDe(fabian).add(V3(0, 0.25, 0)).multiplyScalar(-1).normalize(), V3(0, 1, 0).addScaledVector(frenteDe(fabian), 0.3).normalize(), pa === "Q5f" ? 0.085 : 0.13);
  if (pa === "Q1") celEn(CEL.walter, walter, 2, frenteDe(walter).multiplyScalar(-1).add(V3(0, 0.5, 0)).normalize(), V3(0, 1, 0), 0.08);
  if (pa === "Q3s") { const u = eio(sg(t, T.gira, T.gira + 0.24)), h = manoPos(susana, 1), f0 = V3(0, 0.6, -1).normalize(), f1 = haciaC(h); celEn(CEL.susana, susana, 1, f0.lerp(f1, u).normalize(), V3(0.02, 1, -0.05), lerp(0.13, 0.215, u)); }
  if (raul.raiz.visible && pa !== "C") { const h = manoPos(raul, 1); PINZA.visible = true; PINZA.position.copy(h); orientar(PINZA, pa === "P6" ? V3(-0.2, -1, 0.2) : V3(-0.38, 1, 0), haciaC(h)); }
  if (pa === "Q3r") { const h = manoPos(raul, 0); celEn(CEL.raul, raul, 0, V3(0, 0.55, 0.75).normalize(), V3(0, 1, -0.4).normalize(), 0.07); }
  FILETE.forEach((m) => (m.visible = pa !== "C"));
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.raiz.visible) p.ojoLejano(camera.position);
  // ---- insertos, globos y rótulos ----
  for (const k in INSERTOS) INSERTOS[k].g.visible = false;
  if (inserto) { ponerCam([0, 1.5, 30, 0, 1.5, 20, 40], t, true); camera.updateMatrixWorld(true); ponerInserto(pl[2], { carta: dibCarta, raul: dibRaul, tira: dibTira, resumen: dibResumen }[pl[2]], t, ZOOM_I[pl[2]] + 0.02 * eio(sg(t, pl[1], pl[1] + 2.4))); }
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  for (const k in TJ) TJ[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (ti < 0.1 ? 1 : t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (g, ti, cy, cx = 540, hasta = 99) => { if (t >= ti && t < hasta) ponerGlobo(g, cx, cy, ent(ti), null, 3); };
    const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
    const habla = (k, per, t0, { sobre = 90, dual = false, minY = 230, dx = 0, hasta = 99 } = {}) => { if ((t >= t0 - 0.04 || t0 < 0.2) && t < hasta) { const [gg, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(gg, per, e, 1, dx, minY, 1860, sobre); } };
    if (pa === "P1") habla("w1", walter, T.w1, { minY: 390, sobre: 60, dx: -20 });
    if (pa === "P1f") habla("nq", fabian, T.f2, { minY: 392, sobre: 40 });
    if (pa === "P1g") { habla("g3", graciela, T.g3, { hasta: T.f4 - 0.06, dx: -120 }); habla("nqc", fabian, T.f4); }
    if (pa === "P2") { if (t >= T.tira && t < T.prov - 0.02) ponerGlobo(GL.tira, 330, 302, ent(T.tira), [-80, 520], 3); if (t >= T.prov) ponerGlobo(GL.prov, 420, 302, ent(T.prov), [-80, 560], 3); }
    if (pa === "P3") { habla("l5", leandro, T.l5, { hasta: T.f6 - 0.05 }); habla("nqc", fabian, T.f6); }
    if (pa === "P4w") habla("w7", walter, T.w7);
    if (pa === "P4f") habla("f8", fabian, T.f8);
    if (pa === "P4v") habla("w9", walter, T.w9);
    if (pa === "P4g") habla("f10", fabian, T.f10, { dual: true });
    if (pa === "P4m") habla("l11", leandro, T.l11, { sobre: 250 });
    if (pa === "P4x") habla("nqc", fabian, T.f12);
    if (pa === "P5") habla("r13", raul, T.r13);
    if (pa === "P5g" && t >= T.coro - 0.04) ponerCoro(ent(T.coro - 0.04));
    if (pa === "P6") rot(ROT_.plata, T.rot, 1455);
    if (pa === "Q1") habla("w1", walter, T.w1b, { minY: 350, sobre: 60, dx: -20 });
    if (pa === "Q1f") { habla("f16", fabian, T.f16, { hasta: T.g3b - 0.02, minY: 205, sobre: 50 }); habla("f16", fabian, T.f17, { minY: 205, sobre: 50 }); rot(ROT_.cuanto, T.baja + 0.12, 1590); if (t >= T.g3b - 0.04 && t < T.f17 - 0.05) ponerGlobo(GL.g3, 300, 330, ent(T.g3b - 0.04), [-20, 640], 1); rot(TJ.ent, T.baja, 1385, 540, T.vac); rot(TJ.vac, T.vac, 1385); }
    if (pa === "Q2") { rot(TJ.m5, T.mesa5, 1540, 540, T.mesa9 - 0.03); rot(TJ.m9, T.mesa9, 1540, 540, T.rotG - 0.02); rot(ROT_.todas, T.rotG, 1540); }
    if (pa === "Q3") habla("r13", raul, T.r13b);
    if (pa === "Q3s") habla("s18", susana, T.s18);
    if (pa === "Q3r") habla("r19", raul, T.r19);
    if (pa === "Q4") rot(ROT_.falto, T.q4 + 0.28, 1600);
    if (pa === "Q5") habla("w7", walter, T.w7b);
    if (pa === "Q5f") habla("f20", fabian, T.f20, { dual: true });
    if (pa === "Q5w") habla("w21", walter, T.w21, { dual: true });
    if (pa === "Q5r") habla("f22", fabian, T.f22, { dual: true });
  }
  renderer.render(scene, camera);
}
// el coro: una sola burbuja grande abajo de las tres caras, con tres colas
const COLAS = [0, 1].map(() => { const c = GL.coro.userData.cola.clone(); GL.coro.add(c); return c; });
function ponerCoro(e) {
  const g = GL.coro, cy = 1440; ponerGlobo(g, 540, cy, e, enPantalla(bocaW(graciela)).map((v, i) => v + (i ? 60 : 0)), 1);
  const { W: Wg, H, cola } = g.userData;
  [walter, leandro].forEach((p, i) => { const [ox, oy0] = enPantalla(bocaW(p)), oy = oy0 + 70, c = COLAS[i], lado = i ? 0.72 : -0.72, bx = 540 + (lado * Wg) / 2, by = cy - H / 2; c.visible = true; c.position.set((lado * Wg) / 2 / PXK, H / 2 / PXK - 4 / PXK, 0); c.rotation.z = Math.PI - cl(Math.atan2(ox - bx, by - oy), -1.15, 1.15); c.scale.set(1, cl((Math.hypot(ox - bx, oy - by) - 6) / 100, 0.7, 5), 1); });
  g.traverse((o) => { if (o.isMesh) o.renderOrder = 46 + (o.userData.orden || 0); });
}
{ const v = new Set(); const pon = (o) => o.traverse((m) => { if (m.isMesh) [].concat(m.material).forEach((q) => { if (q.isMeshStandardMaterial && !v.has(q)) { v.add(q); q.envMap = ENTORNO; q.envMapIntensity = 0.55; q.needsUpdate = true; } }); }); [...TODOS.map((p) => p.raiz), MESA5, RELOJ, PARR, ...UTIL].forEach(pon); }
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); const g = renderer.getContext(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); const ms = Math.round(performance.now() - a); const c = {}; for (const [k, p] of Object.entries(PJ)) if (p.raiz.visible) c[k] = enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)); return { plano: planoActual, ms, tri: Math.round(renderer.info.render.triangles / 1000), calls: renderer.info.render.calls, avisos: AVISOS.slice(), c }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
window.__tresE = { sol, relleno, rim, scene, renderer };   // partes/rend.mjs
