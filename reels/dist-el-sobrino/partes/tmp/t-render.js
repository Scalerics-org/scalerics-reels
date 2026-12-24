const SUELTOS = [celR, celT, mate, mateM, ATRIL, ...Object.values(MG)];
// Rubén con el mate: la mano rodea la calabaza; u = 0 a la altura del pecho, 1 = la bombilla en la boca
const TIP = (() => { mate.position.set(0, 0, 0); mate.rotation.set(0, 0, 0); mate.updateMatrixWorld(true); let p = null; mate.traverse((o) => { if (o.isMesh && o.geometry.type === "CylinderGeometry" && Math.abs(o.position.y - 0.2) < 1e-6) p = o.localToWorld(V3(0, 0.014, 0)); }); return p.divideScalar(mate.scale.x); })();
function rubenMate(pr, u = 0) {
  ruben.poner(pr); ruben.raiz.updateMatrixWorld(true); mate.visible = true; const g = pr.giro;
  mate.rotation.set(0, g + Math.PI / 2, 0.0); mate.position.set(0, 0, 0); mate.updateMatrixWorld(true);
  const boca = ruben.cabeza.localToWorld(V3(-0.012, 0.18, 0.268)), arr = boca.clone().sub(mate.localToWorld(TIP.clone())), aba = ruben.raiz.localToWorld(V3(-0.2, 0.98, 0.46)); aba.y = 0.875;
  mate.position.copy(aba).lerp(arr, u); mate.updateMatrixWorld(true);
  const y = V3(0.75, 0.05, 0.35).applyAxisAngle(V3(0, 1, 0), g).normalize(), eje = mate.position.clone().add(V3(0, 0.074, 0)), Z = new THREE.Vector3().crossVectors(V3(0, 1, 0), y).normalize();
  const w = eje.clone().addScaledVector(y, -0.1).addScaledVector(Z, -(0.022 + 0.066)); pr.manoD = aCuerpo(ruben, w); pr.codoD = [-1, -0.7, 0]; ruben.poner(pr); agarrar(MG.mate, ruben, 1, V3(0, 1, 0), y, 0.066);
}
function ponerOficina(t, pa, nicoSi = true) {
  const parte2 = t >= P2; ruben.raiz.visible = true; const pr = poseRuben(t, pa); sillaR.position.z = RUB.z - 0.2 * RETIRO; rubenMate(pr, pr._mate || 0); if (pa === "C") { mate.visible = MG.mate.visible = false; ruben.brazos[1].mano.visible = true; pr.manoD = [-0.24, 0.3, 0.4]; ruben.poner(pr); }
  termo.visible = true; termo.position.set(-0.62, DESK.y, -1.12); termo.rotation.set(0, 0.6, 0); mateM.visible = false;
  if (["P2", "P2c", "Q4", "Q4c"].includes(pa)) { ATRIL.visible = celR.visible = true; ATRIL.position.set(0.5, DESK.y, -0.86); ATRIL.rotation.y = -0.05; ATRIL.scale.setScalar(1.3); celR.scale.setScalar(1.6); celR.position.set(0.5, DESK.y + 0.196, -0.845); celR.rotation.set(-0.22, -0.05, 0); }
  if (nicoSi) {
    nico.raiz.visible = true; const pn = poseNico(t, pa); nico.poner(pn);
    if (pn._arriba) { const u = pn._arriba; pn.manoI = [lerp(0.29, 0.33, u), lerp(-0.06, 0.4, u), lerp(0.04, 0.26, u)]; pn.manoD = [-pn.manoI[0], pn.manoI[1], pn.manoI[2]]; pn.codoI = [1, -0.9, -0.2]; pn.codoD = [-1, -0.9, -0.2]; nico.poner(pn); const z = V3(0, 0, 1); ponerMano(MG.nI, nico, 0, V3(0.18, 1, 0.05), z, 0.92); ponerMano(MG.nD, nico, 1, V3(-0.18, 1, 0.05), z, 0.92); }
  }
}
function ponerCasa(t, pa) {
  rafa.raiz.visible = true; rafa.poner(poseRafa(t, pa)); celT.visible = !LIMPIO; celT.scale.setScalar(2.15);
  const vib = t < P2 ? en(t, T.p2, T.f4 - 0.05) : en(t, T.q4, T.f21 - 0.05); celT.position.set(CELP.x + (vib ? Math.sin(t * 150) * 0.0035 : 0), MESA.y + 0.098, CELP.z); celT.rotation.set(-0.62, 0, 0);
  llamas.forEach((f, i) => { f.scale.set(1 + 0.07 * Math.sin(t * 21 + i), 1 + 0.12 * Math.sin(t * 17 + i * 2), 1); f.rotation.z = 0.09 * Math.sin(t * 9 + i); });
}
// ================= RENDER =================
function renderAt(tIn) {
  AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lugar = LUGAR[pa] || "ofi", sp = PARTIDA.has(pa);
  const camFija = window.__cam || (VERM && VERM.startsWith("cam:") ? VERM.slice(4).split(",").map(Number) : null);
  const cp = pl[2] ? catmull(pl[2], t) : [0.4, 1.5, 1.7, 0.4, 1.2, -1.5, 46];
  verLugares([lugar]);
  for (const o of SUELTOS) o.visible = false;
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  dibujarR(t); dibujarT(t); dibujarMon(t, pa); CHAPAD.visible = false; calendario.visible = pa !== "C" && !LIMPIO;
  ARCH.visible = pa === "C"; ARCH.position.set(-0.5, 0, -2.08);
  if (pa === "C") { monitor.position.set(-0.5, 1.18, -2.02); monitor.rotation.y = 0.12; monitor.scale.setScalar(0.44); } else { monitor.position.set(MON.x, DESK.y, MON.z); monitor.rotation.y = MON.ry; monitor.scale.setScalar(1); }
  { const m = parte2 ? (t >= T.q2 ? 30 : 0) : t >= T.p3 ? 20 : 0, h = parte2 ? (t >= T.q2 ? 11 : 9) : t >= T.p3 ? 16 : 9; agujaM.rotation.z = -(m / 60) * Math.PI * 2; agujaH.rotation.z = -((h + m / 60) / 12) * Math.PI * 2; }
  const inserto = ["P2i", "Q1i", "Q2", "Q3i", "Q3c"].includes(pa);
  if (lugar === "ofi" && !inserto && !sp) ponerOficina(t, pa, !["P3r", "Q1r", "Q3r", "C"].includes(pa));
  if (lugar === "casa") ponerCasa(t, pa);
  if (inserto) termo.visible = false; reloj.visible = !(inserto || sp || pa === "C"); UTIL.visible = inserto && pa !== "Q3i";
  // ---- cámara ----
  ponerCam(cp, t);
  const ins = (llena, dy = 0, extra = 0) => camPantalla(monitor, monitor.userData.centro, V3(0, 0, 1), MON.H, llena, 36, t, extra, dy);
  if (pa === "P2i") ins(lerp(0.6, 0.64, eo(sg(t, T.p2i, T.p2c))), -0.04);
  if (pa === "Q1i") ins(lerp(0.6, 0.625, sg(t, T.q1i, T.q1r)), -0.05, 0.12 * (1 - eo(sg(t, T.q1i, T.q1i + 0.35))));
  if (pa === "Q2") ins(lerp(0.57, 0.585, sg(t, T.q2, T.q3)), 0.0, 0.12 * (1 - eo(sg(t, T.q2, T.q2 + 0.35))));
  if (pa === "Q3i") ins(lerp(0.6, 0.625, sg(t, T.q3i, T.q3b)), 0.035, 0.12 * (1 - eo(sg(t, T.q3i, T.q3i + 0.35))));
  if (camFija && !sp) ponerCam(camFija, t, true);
  const cB = [...CAM_B]; let cA = [...CAM_R];
  if (sp) {
    const conR = CON_RAFA.has(pa);
    if (!conR) {   // el monitor, de frente, ~92 % del ancho de la mitad de arriba
      monitor.updateMatrixWorld(true); const k = pa === "P1" ? 1 - 0.035 * eio(sg(t, 0.2, 2.4)) : pa === "P3s" ? 1 - 0.03 * eo(sg(t, T.vuelve, T.vuelve + 0.3)) : 1 - 0.03 * sg(t, T.q1, T.q1i), hv = 0.985 * k, d = hv / (2 * Math.tan(15 * D2R)), c = V3(0, 0.14 + MON.H + 0.05 - 0.985 / 2 - 0.01, 0.027), q = monitor.localToWorld(c.clone()), n = V3(0, 0, 1).transformDirection(monitor.matrixWorld), p = q.clone().addScaledVector(n, d); cA = [p.x, p.y, p.z, q.x, q.y, q.z, 30];
    } else { const k = pa === "Q4" ? sg(t, T.q4, T.q4p) : sg(t, T.p2, T.p3); cA[6] *= 1 - 0.05 * k; }
    const kB = pa === "P1" ? 0.5 * eio(sg(t, 0.2, 2.2)) + 0.5 * eio(sg(t, T.n3 - 0.05, T.n3 + 0.45)) : pa === "P2" ? eio(sg(t, T.r5 - 0.05, T.r5 + 0.6)) : pa === "Q4" ? eio(sg(t, T.r22 - 0.05, T.r22 + 0.6)) : pa === "P2c" ? 1 : 0.5;
    cB[6] *= 1 - 0.06 * kB; ponerCamX(camA, cA); ponerCamX(camB, cB); camera.position.set(0, 0, 0); camera.fov = 50; camera.updateProjectionMatrix(); camera.up.set(0, 1, 0); camera.lookAt(0, 0, -1);
  }
  camera.updateMatrixWorld(true);
  const verCara = (cam) => { for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(cam.position); bigoteSegunCamara(cam); };
  if (!sp) verCara(camera);
  if (sp) { ponerOficina(t, pa); if (CON_RAFA.has(pa)) { rafa.poner(poseRafa(t, pa)); } }

  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROTU) ROTU[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  ponerCostura(sp);
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti, m = 0.75) => (t < ti ? 0 : m + (1 - m) * bk(sg(t, ti, ti + 0.18)));
    const di = (k, per, ti, fn, orden = 1, dx = 0, minY = 285, maxY = 1600, sobre = 60, m = 0.75) => { if (t >= ti - 0.04 && t < fn) hablar(GL[k], per, ent(ti - 0.04, m), orden, dx, minY, maxY, sobre); };
    const dos = (k, per, ti, corte, fn, dx = 0, minY = 285, sobre = 60) => { if (t < ti + corte - 0.04) di(k + "a", per, ti, fn, 1, dx, minY, 1600, sobre); else di(k, per, ti + corte, fn, 1, dx, minY, 1600, sobre, 1); };
    const fijo = (k, x, y, ti, fn, obj = null, m = 0.75) => { if (t >= ti - 0.04 && t < fn) ponerGlobo(GL[k], x, y, ent(ti - 0.04, m), obj, 1); };
    const fijo2 = (k, x, y, ti, corte, fn, obj) => { if (t < ti + corte - 0.04) fijo(k + "a", 390, obj[1] + 6, ti, fn, obj); else fijo(k, x, y, ti + corte, fn, obj, 1); };
    const rot = (k, y, ti, fn, x = 540, obj = null) => { if (t >= ti && t < fn) ponerGlobo(ROTU[k], x, y, ent(ti), obj, 2); };
    // en la partida: Rubén y Nico hablan en la mitad de abajo; Rafa, en la columna izquierda de la de arriba, la cola a su boca
    const ab = (f) => { PROY = [camB, 1]; f(); PROY = null; };
    const SB = pa === "P1" && t < T.rubro ? 1066 : 992;
    const bR = () => { const [x, y] = enPantallaCam(bocaW(rafa), camA, 0); return [x - 90, y + 8, "lado"]; };
    if (pa === "P1") ab(() => { dos("n1", nico, T.n1 - 0.4, Math.max(CORTE.n1, T.rubro) + 0.45, T.r2 - 0.04, -150, SB, 30); di("r2", ruben, T.r2, T.n3 - 0.03, 1, 30, SB, 1700, 40); di("n3", nico, T.n3, T.p2, 1, -60, SB, 1700, 30); });
    if (pa === "P2") {
      fijo2("f4", 240, 496, T.f4, CORTE.f4, T.rotRafa, bR()); rot("rafa", 504, T.rotRafa, T.f6 - 0.06, 250);
      ab(() => dos("r5", ruben, T.r5, CORTE.r5, T.f6 - 0.04, 30, 992, 40)); fijo("f6", 240, 498, T.f6, T.p2i, bR());
    }
    if (pa === "P2c") ab(() => di("r7", ruben, T.r7, T.p2r, 1, 0, 992, 1700, 40));
    if (pa === "P2r") { { const p = enPantalla(rafa.gorro.localToWorld(V3(0, 0.36, 0))); fijo("f8", 540, p[1] - 125, T.f8, T.f9 - 0.06, [p[0], p[1] - 10]); } fijo("f9", 540, 1560, T.f9, T.p3, [enPantalla(bocaW(rafa))[0], 1200]); }
    if (pa === "P3") { rot("frenados", 540, T.rot1, T.p3s); rot("otro", 846, T.rot2, T.p3s); }
    if (pa === "P3s") ab(() => dos("n10", nico, T.n10, CORTE.n10, T.p3r, -60, 992, 30));
    if (pa === "P3r") di("r11", ruben, T.r11, P1);
    if (pa === "Q1") ab(() => { di("n13", nico, T.n13, T.r14 - 0.04, 1, -100, 992, 1700, 30); di("r14", ruben, T.r14, T.n15 - 0.04, 1, 30, 992, 1700, 40); di("n15", nico, T.n15, T.q1i, 1, 0, 992, 1700, 30); });
    if (pa === "Q1r") di("r16", ruben, T.r16, T.q2);
    if (pa === "Q2") rot("todos", 1590, T.rotTodos, T.q3);
    if (pa === "Q3") di("n17", nico, T.n17, T.q3i);
    if (pa === "Q3i") { rot("regla", 300, T.rotRegla, T.q3b); fijo("r18", 600, 1575, T.r18, T.q3b, [1200, 1575, "lado"]); }
    if (pa === "Q3b") { di("n19", nico, T.n19, T.q3c - 0.22); }
    if (pa === "Q3r") dos("r20", ruben, T.r20, CORTE.r20, T.q4);
    if (pa === "Q4") { fijo2("f21", 240, 498, T.f21, CORTE.f21, T.r22 - 0.05, bR()); ab(() => dos("r22", ruben, T.r22, CORTE.r22, T.q4p, 60, 992, 40)); }
    if (pa === "Q4p") { const p = enPantalla(rafa.gorro.localToWorld(V3(0, 0.36, 0))); fijo("f23", 540, p[1] - 130, T.f23, T.q4c, [p[0], p[1] - 10]); }
  }
  // ---- pasadas: el 3D (capa 0), las tarjetas pegadas a la cámara (capa 1) ----
  const tarjetas = () => { const bg = scene.background; scene.background = null; renderer.autoClear = false; camera.layers.set(1); renderer.clearDepth(); renderer.render(scene, camera); camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg; };
  if (sp) {
    camA.layers.set(0); camB.layers.set(0); renderer.setScissorTest(true);
    const mitad = (cam, y, l) => { ponerLuces(l, t); scene.background = new THREE.Color(FONDO[l]); renderer.setViewport(0, y, 1080, 960); renderer.setScissor(0, y, 1080, 960); renderer.render(scene, cam); };
    rafa.raiz.visible = false; verCara(camB); mitad(camB, 0, "ofi");
    for (const o of SUELTOS) o.visible = false; ruben.raiz.visible = nico.raiz.visible = false;
    if (CON_RAFA.has(pa)) { verLugares(["casa"]); ponerCasa(t, pa); verCara(camA); mitad(camA, 960, "casa"); }
    else { termo.visible = false; verLugares(["ofi"]); mitad(camA, 960, "ofi"); }
    renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920); rafa.raiz.visible = false; celT.visible = false; verLugares([]); tarjetas(); return;
  }
  ponerLuces(lugar, t); scene.background = new THREE.Color(FONDO[lugar]);
  camera.layers.set(0); renderer.render(scene, camera); camera.layers.enableAll();
  tarjetas();
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
