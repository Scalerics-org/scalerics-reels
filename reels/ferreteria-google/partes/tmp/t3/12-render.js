// =====================================================================================================
// RENDER
// =====================================================================================================
const _a = new THREE.Vector3();
const enManoDe = (obj, per, lado, off = V3(0, 0, 0), rot = null) => { const m = manoMundo(per, lado, _a); obj.position.copy(m).add(off); if (rot) obj.rotation.set(...rot); };
const BG = { banio: new THREE.Color(0xe9e6da), manana: new THREE.Color(0xe4dfcf), tarde: new THREE.Color(0xf0dcc4), obra: new THREE.Color(0xdde4e2), living: new THREE.Color(0xefe6d6) };
function luces(lugar) {
  scene.environmentIntensity = 0.5; cielo.groundColor.set(0x8a8678);
  scene.background = BG[lugar] ?? BG.manana;
  Object.assign(sol.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 }); sol.shadow.camera.updateProjectionMatrix();
  const S = (cx, cz, dx = 4, dy = 6.5, dz = 5) => { sol.position.set(cx + dx, dy, cz + dz); sol.target.position.set(cx, 0.6, cz); sol.target.updateMatrixWorld(); };
  if (lugar === "banio") { cielo.color.set(0xf7f4ea); cielo.intensity = 1.9; relleno.intensity = 0.85; rim.intensity = 0.4; sol.intensity = 1.1; sol.color.set(0xfff2de); S(XB, -0.4, 2.5, 5.5, 4); return; }
  if (lugar === "obra") { cielo.color.set(0xf4f6f2); cielo.intensity = 1.9; relleno.intensity = 0.75; rim.intensity = 0.5; sol.intensity = 1.3; sol.color.set(0xfff0d8); S(XT, -0.3, 3.5, 5.0, 4); return; }
  if (lugar === "living") { cielo.color.set(0xf8eedc); cielo.intensity = 1.8; relleno.intensity = 0.7; rim.intensity = 0.5; sol.intensity = 1.25; sol.color.set(0xffe2b8); S(XL, -0.5, 3.0, 4.5, 3.5); return; }
  Object.assign(sol.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 }); sol.shadow.camera.updateProjectionMatrix();
  if (lugar === "tarde") { cielo.color.set(0xf6e6d2); cielo.intensity = 1.7; relleno.intensity = 0.75; rim.intensity = 0.6; sol.intensity = 1.5; sol.color.set(0xffd9a8); sol.position.set(5.2, 4.6, 1.5); sol.target.position.set(1.8, 0.6, -1.8); sol.target.updateMatrixWorld(); return; }
  cielo.color.set(0xf7f4ea); cielo.intensity = 1.75; relleno.intensity = 0.8; rim.intensity = 0.45; sol.intensity = 1.35; sol.color.set(0xfff4e2);
  sol.position.set(3.2, 6.5, 5); sol.target.position.set(-0.4, 0.6, 0); sol.target.updateMatrixWorld();
}
const LUGAR = { P1: "banio", P1s: "banio", P2: "banio", Q1: "tarde", Q2: "obra", Q4: "living" };
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const p2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lugar = LUGAR[pa] ?? "manana";
  luces(lugar);
  // ---- cámara ----
  if (pl[2]) ponerCam(catmull(pl[2], t), t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (VER === "portada") ponerCam(CB1(0), t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  { const ps = poseSusana(t, pa); const ab = ps.boca.abierta; if (ab > 0.02) ps.boca.sonrisa = lerp(ps.boca.sonrisa, 0.04, cl(ab * 4)); susana.poner(ps); }
  gustavo.poner(poseGustavo(t, pa));
  const pr = poseRulo(t, pa); rulo.poner(pr);
  tito.poner(poseTito(t, pa));
  const enBanio = t < T.p3, enObra = pa === "Q2";
  susana.raiz.visible = enBanio && pa !== "P1i";
  rulo.raiz.visible = (enBanio && pa !== "P1i") || (!p2 && t >= T.p4 && !(pa === "P4g" || pa === "P4g2" || pa === "P4gc")) || enObra || (p2 && t >= T.q3 && t < T.q4 && !(pa === "Q3g" || pa === "Q3k"));
  gustavo.raiz.visible = !enBanio && !enObra && pa !== "Q4" && !(pa === "P4r" || pa === "P4rc" || pa === "Q3r") && !pa.endsWith("i") && pa !== "Q3k";
  tito.raiz.visible = enObra;
  mojarRulo(!p2 && t >= T.cara + 0.05 ? 1 : 0);
  // ---- el baño: los baldes, el trapo, el agua ----
  BALDE_RU.visible = BALDE_S.visible = enBanio;
  if (enBanio) {
    BALDE_RU.position.set(RB.x - 0.02, 0.34, RB.z + 0.02);
    BALDE_S.position.set(SB.x - 0.42, 0, SB.z - 0.28);
  }
  TRAPO.visible = enBanio && pa !== "P1i";
  if (TRAPO.visible) { enManoDe(TRAPO, susana, t >= T.trapo - 0.1 ? "I" : "D", V3(0, -0.02, 0)); TRAPO.rotation.set(0, susana.raiz.rotation.y, 0.2); }
  {
    const cubre = enBanio && pa !== "P1i";
    const res = sg(t, T.slip - 0.05, T.slip + 0.08) * (1 - sg(t, T.cara + 0.45, T.cara + 0.7));
    ponerAbanico(t, cubre ? (1 - 0.6 * res) * (pa === "P2" ? 0.85 : 1) : 0, PIPE.clone().add(V3(0, 0, 0.04)));
    rulo.raiz.updateMatrixWorld(true);
    const cara = rulo.cabeza.localToWorld(V3(0, 0.17, 0.27));
    const kc = cubre ? sg(t, T.slip, T.slip + 0.08) * (1 - sg(t, T.cara + 0.42, T.cara + 0.55)) : 0;
    ponerChorroCara(t, kc, cara);
    ponerSalpica(cubre ? sg(t, T.cara, T.cara + 0.6) : 0, cara);
  }
  // la gota de la nariz de Rulo mojado (P4)
  GOTA_N.visible = false;
  if (!p2 && t >= T.p4 && rulo.raiz.visible) { rulo.raiz.updateMatrixWorld(true); ponerGoteo(GOTA_N, t, rulo.cabeza.localToWorld(V3(0, 0.12, 0.33)), 0.6, 0.9, 0.011); }
  // el goteo del flexible de la obra (Q2)
  GOTEO_O.visible = false; BALDE_T.visible = enObra;
  if (enObra) { BALDE_T.position.copy(BALDE_T_POS); ponerGoteo(GOTEO_O, t, GOTEO, 0.12, 0.38, 0.01); }
  // ---- el celular de Rulo ----
  CELU_R.visible = (enBanio && pa !== "P1i") || enObra;
  if (CELU_R.visible) {
    const ry = rulo.raiz.rotation.y;
    if (enObra) { dibujarCel3(t >= T.pag ? "abierto" : "abierto"); const a = manoMundo(rulo, "I", new THREE.Vector3()), b = manoMundo(rulo, "D", new THREE.Vector3()); CELU_R.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(Math.sin(ry) * 0.05, 0.09, Math.cos(ry) * 0.05)); CELU_R.rotation.set(-0.55, ry, 0); }
    else {
      dibujarCel3(t >= T.nariz ? "llama" : "cerrado");
      enManoDe(CELU_R, rulo, "D", V3(0, 0.1, 0));
      // la pantalla mira a Rulo y un poco a la cámara (en P1 se alcanza a ver el "Cerrado")
      const hacia = rulo.cabeza.getWorldPosition(new THREE.Vector3()).lerp(camera.position, pa === "P1" ? 0.55 : 0.25);
      CELU_R.lookAt(hacia);
    }
  }
  // ---- el local ----
  ABIERTO.visible = !enBanio && !enObra && pa !== "Q4";
  // el mate: en la mano izquierda de Gustavo (P3, P4); en el mostrador el resto
  if (!p2 && t >= T.p3) { enManoDe(MATE, gustavo, "I", V3(0, -0.06, 0)); MATE.rotation.set(0, gustavo.raiz.rotation.y + 0.6, 0); }
  else { MATE.position.set(-2.2, Y, -0.12); MATE.rotation.set(0, 0, 0); }
  // las bolsas
  BOLSA_R.visible = !p2 && t >= T.p4 && !(pa === "P3");
  if (BOLSA_R.visible) {
    if (t < T.bolsa - 0.02) { enManoDe(BOLSA_R, rulo, "D", V3(0, -BOLSA_R.userData.manija - 0.01, 0)); BOLSA_R.rotation.set(0, rulo.raiz.rotation.y + Math.PI / 2, 0); }
    else { BOLSA_R.position.copy(BOLSA_POS); BOLSA_R.rotation.set(0, 0.35, 0); const reb = sg(t, T.bolsa, T.bolsa + 0.14); if (reb < 1) BOLSA_R.position.y += Math.sin(reb * Math.PI) * 0.01; }
  }
  BOLSA_N.visible = p2 && t >= T.q3 && t < T.q4;
  if (BOLSA_N.visible) {
    const kb = sg(t, T.levanta - 0.25, T.levanta) * (1 - sg(t, T.q3k - 0.3, T.q3k));
    BOLSA_N.position.copy(BOLSA_POS); BOLSA_N.rotation.set(0, 0.35, 0);
    if (kb > 0) { const m = manoMundo(gustavo, "D", new THREE.Vector3()).add(V3(0, -BOLSA_N.userData.manija - 0.01, 0)); BOLSA_N.position.lerp(m, eio(kb)); BOLSA_N.rotation.y = lerp(0.35, 0.05, kb); }
  }
  TEFLON.visible = !p2 && t >= T.p4; TEFLON.position.set(-0.85, Y, 0.18);
  // la tablet: acostada en el mostrador en Q1 (el editor); en el atril a un costado en el cierre (la página)
  TABLET.visible = pa === "Q1" || pa === "C";
  if (TABLET.visible) {
    if (pa === "Q1") { TABLET.position.copy(TAB_POS); TABLET.rotation.set(0, Math.PI - 0.15, 0); TABLET.userData.pivote.rotation.x = -1.35; ponerTablet3D(t, "ed"); }
    else { TABLET.position.copy(TAB_C); TABLET.rotation.set(0, 0.35, 0); TABLET.userData.pivote.rotation.x = -0.3; ponerTablet3D(t, "pag"); }
  }
  // ---- el living (Q4): el reloj en las 7:58, el vapor de la taza ----
  RELOJ.userData.poner(7, 58, (t * 1) % 60);
  VAPOR.visible = pa === "Q4"; if (VAPOR.visible) VAPOR.userData.actualizar(t, 1);
  // ---- insertos ----
  const INS = { P1i: INS_B, Q1i: INS_T, Q2i: INS_O, Q3k: INS_K }[pa];
  for (const I of [INS_B, INS_T, INS_O, INS_K]) I.g.visible = I === INS;
  if (INS) {
    if (INS === INS_T) dibujarTabInserto(t); else if (INS === INS_K) dibujarTicketInserto(t); else dibujarCelInserto(t, pa);
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t); camera.updateMatrixWorld(true);
    const k = sg(t, pl[1], pl[1] + 1.5), kk = halfK();
    INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(kk * PXK * lerp(1.0, INS === INS_K ? 1.06 : 1.04, eo(k)));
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
    const rot = (k, ti, cy = 1790, cx = 540) => { if (t >= ti) ponerGlobo(GL[k], cx, cy, ent(ti), null, 2); };
    if (pa === "P1") uno("r1", T.r1, 540, 1560, boca(rulo));
    if (pa === "P1i") { uno("r1", T.r1, 540, 200, null); if (t >= T.rotP1) { rot("rotP1", T.rotP1, 1790); ponerGuia(GUIAS[0], 540, 1700, 540, 1010 + (726 - 645) * 1.0, eo(sg(t, T.rotP1, T.rotP1 + 0.25))); } }
    if (pa === "P1s") uno("s2", T.s2, 600, 380, boca(susana));
    if (pa === "P2") { if (t >= T.v3 - 0.04) dos("v3", T.v3, 540, 330, objPx(CELU_R)); }
    if (pa === "P3") { rot("rotP3a", T.rotP3, 1430, 330); rot("rotP3b", T.rotP3 + 0.35, 1430, 760); }
    if (pa === "P4") uno("r4", T.r4, 560, 420, boca(rulo));
    if (pa === "P4g") uno("g5", T.g5, 560, 380, boca(gustavo));
    if (pa === "P4r") uno("r6", T.r6, 540, 360, boca(rulo));
    if (pa === "P4g2") uno("g7", T.g7, 540, 380, boca(gustavo));
    if (pa === "P4rc") uno("r8", T.r8, 540, 360, boca(rulo));
    if (pa === "P4gc") { uno("g9", T.g9, 540, 330, boca(gustavo)); if (t >= T.rotP4) { rot("rotP4", T.rotP4, 1720); const [ax, ay] = objPx(BOLSA_R, V3(0, 0.25, 0)); ponerGuia(GUIAS[0], 540, 1640, ax, ay, eo(sg(t, T.rotP4, T.rotP4 + 0.25))); } }
    if (pa === "Q1") dos("g11", T.g11, 560, 380, boca(gustavo));
    if (pa === "Q1i") { if (t < T.g12 - 0.05) dos("g11", T.g11, 540, 170, null); else uno("g12", T.g12, 540, 170, null); rot("rotQ1", T.rotQ1, 1800); }
    if (pa === "Q2") dos("t13", T.t13, 420, 400, boca(tito));
    if (pa === "Q2i") { if (t >= T.r14 - 0.04 && t < T.wa) dos("r14", T.r14, 540, 170, null); rot("rotQ2", T.rotQ2, 1800); }
    if (pa === "Q3") uno("g16", T.g16, 360, 520, boca(gustavo));
    if (pa === "Q3r") uno("r17", T.r17, 540, 360, boca(rulo));
    if (pa === "Q3k") { uno("r17", T.r17, 540, 170, null); rot("rotQ3", T.rotQ3, 1800); }
    if (pa === "Q3b") uno("r18", T.r18, 700, 420, boca(rulo));
    if (pa === "Q3g") uno("g19", T.g19, 540, 380, boca(gustavo));
    if (pa === "Q4") { rot("rotQ4", T.rotQ4, 1720); const [ax, ay] = objPx(TELEFONO, V3(0, 0.12, 0)); ponerGuia(GUIAS[0], 540, 1600, ax, ay, eo(sg(t, T.rotQ4, T.rotQ4 + 0.25))); }
  }
  renderer.render(scene, camera);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const hw = (per) => per.cabeza.getWorldPosition(new THREE.Vector3()).toArray().map(r2); return { plano: planoActual, cam: camera.position.toArray().map(r2), rulo: hw(rulo), gus: hw(gustavo), sus: hw(susana), tito: hw(tito) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
