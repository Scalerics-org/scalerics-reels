
// =====================================================================================================
// RENDER
// =====================================================================================================
const _a = new THREE.Vector3();
const enManoDe = (obj, per, lado, off = V3(0, 0, 0), rot = null) => { const m = manoMundo(per, lado, _a); obj.position.copy(m).add(off); if (rot) obj.rotation.set(...rot); };
const TARDE_BG = new THREE.Color(0xf0dcc4), DIA_BG = new THREE.Color(0xe4dfcf), CALLE_BG = new THREE.Color(0xdde4e2);
function luces(lugar) {
  scene.environmentIntensity = 0.5; cielo.groundColor.set(0x8a8678);
  if (lugar === "calle") {
    scene.background = CALLE_BG; cielo.color.set(0xf7f4ea); cielo.intensity = 1.9; relleno.intensity = 0.7; rim.intensity = 0.45; sol.intensity = 1.5; sol.color.set(0xfff4e2);
    Object.assign(sol.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); sol.shadow.camera.updateProjectionMatrix();
    sol.position.set(XC + 5, 9, 9); sol.target.position.set(XC, 0.6, 11.5); sol.target.updateMatrixWorld();
    return;
  }
  Object.assign(sol.shadow.camera, { left: -4.5, right: 4.5, top: 4.5, bottom: -4.5 }); sol.shadow.camera.updateProjectionMatrix();
  if (lugar === "manana") {
    scene.background = DIA_BG; cielo.color.set(0xf7f4ea); cielo.intensity = 1.75; relleno.intensity = 0.8; rim.intensity = 0.45; sol.intensity = 1.35; sol.color.set(0xfff4e2);
    sol.position.set(3.2, 6.5, 5); sol.target.position.set(-0.8, 0.6, 0); sol.target.updateMatrixWorld();
    return;
  }
  // fin de mes, de tarde: el sol bajo y cálido entra de costado; cielo durazno por el portón
  scene.background = TARDE_BG; cielo.color.set(0xf6e6d2); cielo.intensity = 1.6; relleno.intensity = 0.75; rim.intensity = 0.6; sol.intensity = 1.55; sol.color.set(0xffd9a8);
  sol.position.set(4.6, 3.6, 4.2); sol.target.position.set(-0.6, 0.6, -0.2); sol.target.updateMatrixWorld();
}
const LUGAR = { Q1: "manana", Q1g: "manana", Q2m: "calle" };
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const p2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lugar = LUGAR[pa] ?? "tarde";
  luces(lugar);
  // ---- el cuaderno (antes de la cámara: los planos cenitales lo usan) ----
  const conCuaderno = !p2;
  CUAD.visible = BIR.visible = conCuaderno;
  if (conCuaderno) {
    const cu = cuaEn(t); CUAD.position.set(cu.x, Y + 0.012, cu.z); CUAD.rotation.set(0, cu.ry, 0);
    const e = { circ: T.circ.map((a) => (t < T.p2 ? 0 : q(sg(t, a, a + 0.32), 8))), tacha: q(sg(t, T.tacha, T.tacha + 0.32), 8), fila5: t >= T.p6i ? 1 : 0, firma5: q(sg(t, T.firma2, T.firma2 + 0.8), 16) };
    if (t < T.p2) e.circ = [];
    dibujarCuaderno(e);
  }
  CUAD_C.visible = p2; CUAD_C.position.set(0.47, 1.23 + 0.0, ZF + 0.32); CUAD_C.rotation.set(0, 0.05, 0);
  // ---- cámara ----
  if (pl[2]) ponerCam(catmull(pl[2], t), t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (VER === "portada") ponerCam([-0.72, 1.6, 2.5, -0.42, 1.18, -0.02, 46], t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  ponerCajon(0);
  MATE.visible = TERMO.visible = true; MATE.position.set(-1.72, Y, -0.14); TERMO.position.set(-1.95, Y, -0.18);
  // la tablet: solo en la parte 2, en el atril del mostrador
  TABLET.visible = p2 && lugar !== "calle";
  if (TABLET.visible) {
    TABLET.position.set(-0.3, Y, 0.0);
    TABLET.rotation.y = t >= T.q3b && t < T.q4 ? Math.PI - 0.45 : t >= T.q3 && t < T.q4 ? Math.PI - 0.45 : t < T.q3 ? 0.75 : -0.4;
    ponerTablet3D(t);
  }
  // ---- personajes ----
  tito.poner(poseTito(t));
  { const ps = poseMonica(t); const ab = ps.boca.abierta; if (ab > 0.02) ps.boca.sonrisa = lerp(ps.boca.sonrisa, 0.1, cl(ab * 4)); monica.poner(ps); }
  gustavo.poner(poseGustavo(t));
  {
    const ps = posePepe(t); pepe.raiz.visible = ps.x < 40 || (ps.x > XC - 10 && ps.x < XC + 10);
    pepe.raiz.visible = Math.abs(ps.x - LEJOS.x - 2) > 0.01;
    pepe.poner(ps);
    const lev = carretillaDePepe(t, ps);
    if (lev !== null && lev > 0.02) {
      const c = CARR.visible ? CARR : CARR_L; const [pi, pd] = punos(c);
      const ola = (p2 && t >= T.m13 && t < T.q3) || (p2 && t >= T.saludo - 0.1 && t >= T.q4m);
      if (!ola) manoA(pepe, ps, pi, lev, "I");
      manoA(pepe, ps, pd, lev, "D");
      pepe.poner(ps);
    }
    // P6i · firma: la mano derecha con la birome
    if (!p2 && t >= T.p6i - 0.3) {
      const u = sg(t, T.firma2, T.firma2 + 0.8);
      const [bx, by] = u > 0 && u < 1 ? puntaResorte(2265, FILA5_Y + 2, u, 8) : u >= 1 ? [2265 + 260, FILA5_Y - 20] : [2265 - 260, FILA5_Y + 30];
      birFirmando(bx, by, CUAD.rotation.y + Math.PI);
      manoA(pepe, ps, birCola().add(V3(0.0, -0.02, 0)), sg(t, T.p6i - 0.3, T.p6i), "D"); pepe.poner(ps);
    }
  }
  if (conCuaderno && !(t >= T.p6i - 0.3)) birEnReposo();
  if (conCuaderno) { CUAD.updateMatrixWorld(true); ponerPiolin(CUAD.localToWorld(CUA_NUDO.clone()), birCola(), true); } else ponerPiolin(null, null, false);
  tito.raiz.visible = t >= T.q3 && t < T.q4;
  gustavo.raiz.visible = lugar !== "calle";
  monica.raiz.visible = Math.abs(monica.raiz.position.x - LEJOS.x) > 0.01;
  // lo que llevan en la mano
  { // la carpeta de Mónica: abierta en la mesada hasta que la cierra; después bajo el brazo
    const cierra = eio(sg(t, T.carpeta - 0.05, T.carpeta + 0.2));
    CARPETA.visible = !p2 && t < P1;
    if (CARPETA.visible) {
      if (t < T.carpeta + 0.35) { CARPETA.position.copy(CARP_POS); CARPETA.rotation.set(-Math.PI / 2, 0, 0.5); CARPETA.userData.tapa.rotation.y = lerp(-Math.PI + 0.05, 0, cierra); }
      else { enManoDe(CARPETA, monica, "D", V3(0.0, 0.08, 0.0)); CARPETA.rotation.set(0, monica.raiz.rotation.y + Math.PI / 2, 0.1); CARPETA.userData.tapa.rotation.y = 0; }
    }
  }
  CASCO_M.visible = p2 && pa === "Q2m"; if (CASCO_M.visible) { CASCO_M.position.set(MT.x - 1.25, 0.12, MT.z + 0.35); CASCO_M.rotation.set(0, 0.6, 0); }
  CELU_M.visible = p2 && ((t >= T.q2m && t < T.q3) || t >= T.q4) && monica.raiz.visible;
  if (CELU_M.visible) {
    dibujarCelM(t >= T.q4 ? "estado" : t >= T.ok ? "ok" : "aviso");
    const a = manoMundo(monica, "I", new THREE.Vector3()), b = manoMundo(monica, "D", new THREE.Vector3()); const ry = monica.raiz.rotation.y;
    const enUna = t >= T.saludo && t >= T.q4m;
    if (enUna) { CELU_M.position.copy(a).add(V3(0, 0.08, 0)); } else CELU_M.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(Math.sin(ry) * 0.05, 0.08, Math.cos(ry) * 0.05));
    CELU_M.rotation.set(-0.55, ry, 0); CELU_M.scale.setScalar(1.3);
  }
  LAPIZ_M.visible = !p2 && t >= T.tacha - 0.3 && t < T.rotD + 0.4; LAPIZ.visible = !LAPIZ_M.visible && pa !== "C" ? true : !LAPIZ_M.visible;
  if (LAPIZ_M.visible) { enManoDe(LAPIZ_M, gustavo, "D", V3(0, -0.02, 0)); LAPIZ_M.rotation.set(0.5, CUAD.rotation.y, -0.3); }
  BILLE.visible = t >= T.billetera && t < T.q4; if (BILLE.visible) { enManoDe(BILLE, tito, "D", V3(0, 0.02, 0)); BILLE.rotation.set(0.3, TITO0.giro, 0.2); }
  // ---- insertos ----
  const INS = { Q1t: INS_T, Q1f: INS_T, Q3t: INS_T, Q2c: INS_O, Q3c: INS_O, Q4c: INS_C }[pa];
  for (const I of [INS_T, INS_C, INS_O]) I.g.visible = I === INS;
  if (INS) {
    if (INS === INS_T) dibujarTabInserto(t, pa); else dibujarCelInserto(t, pa);
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t); camera.updateMatrixWorld(true);
    const k = sg(t, pl[1], pl[1] + 1.4), kk = halfK();
    INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(kk * PXK * lerp(1.0, 1.035, eo(k)));
  }
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);

  // ---- tarjetas ----
  for (const k in GL) GL[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const boca = (per) => bocaPx(per);
    const uno = (k, ti, cx, cy, obj, hasta = 99) => { if (t >= ti - 0.04 && t < hasta) ponerGlobo(GL[k], cx, cy, ent(ti - 0.04), obj, 1); };
    const dos = (k, ti, cx, cy, obj, kc = k) => { if (t < ti - 0.04) return; const tc = ti + CORTE[kc]; if (t < tc) ponerGlobo(GL[k + "a"], cx, cy, ent(ti - 0.04), obj, 1); else ponerGlobo(GL[k], cx, cy, 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18)), obj, 1); };
    if (pa === "P1") dos("m1", T.m1, 700, 1180, boca(monica));
    if (pa === "P1g") uno("g2", T.g2, 560, 470, boca(gustavo));
    if (pa === "P1m") uno("m3", T.m3, 560, 470, boca(monica));
    if (pa === "P2" && t >= T.rotR) ponerGlobo(GL.rotR, 540, 1640, ent(T.rotR), null, 1);
    if (pa === "P3") uno("g4", T.g4, 560, 400, boca(gustavo));
    if (pa === "P3i") uno("m5", T.m5, 540, 300, null);
    if (pa === "P4") { uno("g6", T.g6, 560, 380, boca(gustavo)); if (t >= T.rotD) { const [ax, ay] = enPantalla(cuaPunto(1150, TOTAL_Y)); ponerGlobo(GL.rotD, 540, 1640, ent(T.rotD), null, 2); ponerGuia(GUIAS[0], 540, 1580, ax, ay, eo(sg(t, T.rotD, T.rotD + 0.25))); } }
    if (pa === "P5") { if (t < T.m8 - 0.04) dos("p7", T.p7, 600, 420, boca(pepe)); uno("m8", T.m8, 420, 1250, boca(monica), T.p9 - 0.02); uno("p9", T.p9, 640, 420, boca(pepe)); }
    if (pa === "P6") { uno("g10", T.g10, 420, 420, boca(gustavo)); uno("mudo", T.p6 + 0.1, 860, 520, boca(monica)); }
    if (pa === "P6i") { if (t < T.g10 + LEN.g10 + 0.2) ponerGlobo(GL.g10, 420, 420, 1, null, 1); ponerGlobo(GL.rotD, 540, 1700, 1, null, 2); }
    if (pa === "Q1") dos("p7", T.p7b, 600, 420, boca(pepe));
    if (pa === "Q1g") { uno("g12", T.g12, 380, 420, boca(gustavo), T.p9b - 0.02); uno("p9", T.p9b, 700, 420, boca(pepe)); }
    if (pa === "Q1t" && t >= T.rotQ1) ponerGlobo(GL.rotQ1, 540, 1790, ent(T.rotQ1), null, 1);
    if (pa === "Q1f") { uno("g10", T.g10b, 540, 250, null, T.g10b + LEN.g10 + 0.3); if (t >= T.rotQ1b) ponerGlobo(GL.rotQ1b, 540, 1790, ent(T.rotQ1b), null, 1); }
    if (pa === "Q2c" && t >= T.rotQ2) ponerGlobo(GL.rotQ2, 540, 1790, ent(T.rotQ2), null, 1);
    if (pa === "Q2m") dos("m13", T.m13, 560, 480, boca(monica));
    if (pa === "Q3") dos("t14", T.t14, 400, 440, boca(tito));
    if (pa === "Q3t") uno("g15", T.g15, 540, 250, null);
    if (pa === "Q3c" && t >= T.rotQ3) ponerGlobo(GL.rotQ3, 540, 1790, ent(T.rotQ3), null, 1);
    if (pa === "Q3b") dos("t16", T.t16, 400, 440, boca(tito));
    if (pa === "Q4") uno("g17", T.g17, 560, 470, boca(gustavo));
    if (pa === "Q4c" && t >= T.rotQ4) ponerGlobo(GL.rotQ4, 540, 1790, ent(T.rotQ4), null, 1);
    if (pa === "Q4m") dos("m18", T.m18, 560, 430, boca(monica));
  }
  renderer.render(scene, camera);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, gustavo: bocaPx(gustavo), monica: bocaPx(monica), pepe: bocaPx(pepe) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
