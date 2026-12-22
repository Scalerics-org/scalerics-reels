// =====================================================================================================
// RENDER
// =====================================================================================================
const _a = new THREE.Vector3();
const MAZA_Q3 = V3(HX - 0.62, 0.058, HZ + 0.1);   // al lado del pie de Pepe, a mano
const enManoDe = (obj, per, lado, off = V3(0, 0, 0)) => { const m = manoMundo(per, lado, _a); obj.position.copy(m).add(off); };
const DIA_BG = new THREE.Color(0xe4dfcf), TARDE_BG = new THREE.Color(0xf0dcc4), CASA_BG = new THREE.Color(0x1b2c4a);
function luces(luz) {
  scene.environmentIntensity = 0.5; cielo.groundColor.set(0x8a8678); rim.color.set(0xfff6e6);
  Object.assign(sol.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 }); sol.shadow.camera.updateProjectionMatrix();
  if (luz === "local") {
    scene.background = TARDE_BG; cielo.color.set(0xf6ecdc); cielo.intensity = 1.65; relleno.intensity = 0.8; rim.intensity = 0.5; sol.intensity = 1.45; sol.color.set(0xffe6c4);
    relleno.position.set(1.5, 3.6, 9); relleno.target.position.set(0, 1, 0); relleno.target.updateMatrixWorld(); rim.position.set(-4, 5, -10);
    sol.position.set(4.2, 5.0, 5.2); sol.target.position.set(-0.6, 0.6, 0); sol.target.updateMatrixWorld(); return;
  }
  scene.background = CASA_BG; rim.position.set(XL - 2, 4, -6); rim.intensity = 0.7;
  relleno.position.set(XL + 1.5, 3.2, 8); relleno.target.position.set(XL, 0.8, 0); relleno.target.updateMatrixWorld();
  sol.target.position.set(XL, 0.3, 0.3); sol.target.updateMatrixWorld(); sol.position.set(XL + 3.4, 6.2, 4.6);
  if (luz === "tarde") { cielo.color.set(0xf8f3ea); cielo.intensity = 1.75; relleno.intensity = 0.7; sol.intensity = 1.6; sol.color.set(0xffecd2); }
  else if (luz === "manana") { cielo.color.set(0xf2f4f6); cielo.intensity = 1.8; relleno.intensity = 0.75; sol.intensity = 1.4; sol.color.set(0xfffaf0); }
  else { cielo.color.set(0xfff4e2); cielo.intensity = 1.65; relleno.intensity = 0.7; sol.intensity = 1.45; sol.color.set(0xffe2b8); }   // la lámpara
}
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = (planoActual = pl[0]), local = !!LOCAL[pa], casa = !local && !INSERTOS[pa], am = AMUEB.has(pa);
  luces(local ? "local" : am ? "lampara" : pa.startsWith("Q1") ? "manana" : "tarde");
  if (CAMS[pa]) ponerCam(CAMS[pa](sg(t, pl[1], pl[2])), t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (VER === "portada") ponerCam(CAM_PORTADA, t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  // ---- el galpón ----
  SET.visible = CAJON.visible = PIZ_L.visible = local; ESTIBA.visible = local; TERMO.visible = local && pa !== "P1c"; MATE.visible = local && pa !== "P1c";
  ponerCajon(0);
  MATE.position.set(-1.72, Y, -0.14); MATE.scale.setScalar(1.15); TERMO.position.set(-1.95, Y, -0.18);
  PILA13.visible = pa === "Q2"; PILA13.position.set(P13.x, 0, P13.z);
  TABLET.visible = pa === "C"; if (TABLET.visible) { ponerTablet3D(t); TABLET.position.set(pa === "C" ? 0.2 : 0.3, Y, 0.05); TABLET.rotation.y = pa === "C" ? -0.5 : -0.12; TABLET.scale.setScalar(pa === "C" ? 0.8 : 1.25); }
  // el cartón de la cuenta: P1c (se da vuelta y Gustavo lo subraya) · Q3g, Q3h: de posavasos del mate
  CARTON.visible = pa === "P1c" || pa === "Q3g" || pa === "Q3h"; LAPIZ_I.visible = MANO_G.visible = pa === "P1c";
  if (pa === "P1c") {
    const u = 1; CARTON.position.set(-0.55, Y + 0.012 + Math.sin(u * Math.PI) * 0.16, 0); CARTON.rotation.set(-Math.PI / 2 + (1 - u) * Math.PI, 0, -0.03); CARTON.scale.setScalar(1);
    const a = eio(sg(t, T.raya1, T.raya1 + 0.14)), b = eio(sg(t, T.raya2, T.raya2 + 0.14)); const kk = q(a, 10) + "," + q(b, 10);
    if (kk !== CARTON.userData.k) { CARTON.userData.k = kk; dibujarCarton(cartonT.userData.x, 1400, 1000, q(a, 10), q(b, 10)); cartonT.needsUpdate = true; }
    const px = t < T.raya2 - 0.04 ? 420 + 560 * a : 440 + 540 * b, py = t < T.raya2 - 0.04 ? 900 : 936; CARTON.updateMatrixWorld(true);
    const en0 = 1 - eo(sg(t, T.p1c + 0.1, T.raya1)); const w = CARTON.localToWorld(V3((px / 1400 - 0.5) * 0.42, (0.5 - py / 1000) * 0.3, 0.008)); if (u < 1) w.set(-0.6, Y + 0.02, 0.12); w.add(V3(0.1 * en0, 0.03 * en0, 0.14 * en0));
    LAPIZ_I.position.copy(w); LAPIZ_I.rotation.set(1.15, 0, -0.35); LAPIZ_I.updateMatrixWorld(true); const h = LAPIZ_I.localToWorld(V3(0, 0.075, 0)); MANO_G.position.copy(h); MANO_G.rotation.set(-1.3, 0.0, 0.15); MANO_G.scale.setScalar(1.0);
  } else if (CARTON.visible) { if (CARTON.userData.k !== "fin") { CARTON.userData.k = "fin"; dibujarCarton(cartonT.userData.x, 1400, 1000, 1, 1); cartonT.needsUpdate = true; }
    CARTON.position.set(-0.68, Y + 0.006, 0.17); CARTON.rotation.set(-Math.PI / 2, 0, 0.12); CARTON.scale.setScalar(1); MATE.position.set(-0.83, Y + 0.012, 0.1); MATE.scale.setScalar(1.05); }
  // ---- el living ----
  LIV.visible = casa; MUEB.visible = casa && am;
  const contra = pa.startsWith("Q1"), etq = pa === "P2e";
  CONTRA.visible = casa && contra; PISO.visible = JUNTA.visible = casa && !contra; HUECO.visible = casa && !contra;
  COSAS.visible = casa && !am && pa !== "P2e";
  B_PRIMA.visible = casa && (PUESTA.has(pa) || pa === "P2"); B_PRIMA.position.set(HX, -0.006, HZ); B_PRIMA.rotation.set(0, 0, 0); if (pa === "P2") { B_PRIMA.position.copy(balPos(t, T.clac)); const k = enFalda(t, T.clac); B_PRIMA.rotation.set(0.5 * k, 0, -0.35 * k); }
  const q3p = pa.startsWith("Q3") || pa === "Q4" || pa === "Q4p" || pa === "Q4m"; B_CREMA.visible = casa && q3p; B_CREMA.position.set(HX, -0.006, HZ); B_CREMA.rotation.set(0, 0, 0); if (pa === "Q3") { B_CREMA.position.copy(balPos(t, T.clac2)); const k = enFalda(t, T.clac2); B_CREMA.rotation.set(0.5 * k, 0, -0.35 * k); }
  for (const r of REPUESTO) r.visible = casa && pa.startsWith("Q3");
  ETIQ.visible = etq; ETIQ.position.set(XL, 0.0, -0.1);
  // ---- personajes ----
  const enCasa = { monica: ["P1", "P1m", "P2", "P2r", "P2m", "P3k", "P4m", "Q1", "Q1m", "Q3", "Q3m", "Q4m"], pepe: ["P1", "P2", "P2r", "P3", "P3k", "P4", "P4p", "P4q", "Q1", "Q1p", "Q3", "Q4p"], tito: ["P4", "Q4"], gus: ["P1g", "P2", "P2g", "P2r", "P2q", "P3k", "Q2", "Q3g", "Q3h", "C"] };
  gustavo.raiz.visible = enCasa.gus.includes(pa); monica.raiz.visible = enCasa.monica.includes(pa); pepe.raiz.visible = enCasa.pepe.includes(pa); tito.raiz.visible = enCasa.tito.includes(pa);
  if (gustavo.raiz.visible) gustavo.poner(poseGustavo(t, pa));
  if (monica.raiz.visible) monica.poner(poseMonica(t, pa));
  if (pepe.raiz.visible) pepe.poner(posePepe(t, pa));
  if (tito.raiz.visible) tito.poner(poseTito(t, pa));
  CASCO_P.visible = pa !== "Q4p"; CASCO_S.visible = pa === "Q4p";
  // ---- lo que llevan en la mano y lo de alrededor ----
  TUBO.visible = pa === "P1g" || pa === "Q3g" || pa === "Q3h"; if (TUBO.visible) { enManoDe(TUBO, gustavo, "I", V3(0, 0.06, 0)); TUBO.rotation.set(0.1, gustavo.raiz.rotation.y + 0.3, 0.15); }
  CAJA_AB.visible = ["P2", "P2g", "P2r", "P2q"].includes(pa); if (CAJA_AB.visible) { const a = manoMundo(gustavo, "I", V3(0, 0, 0)), b = manoMundo(gustavo, "D", V3(0, 0, 0)); const ry = gustavo.raiz.rotation.y; CAJA_AB.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(Math.sin(ry) * 0.04, 0.03, Math.cos(ry) * 0.04)); CAJA_AB.rotation.set(0, ry, 0); }
  CEL_MO.visible = monica.raiz.visible && ["P1", "P1m", "Q1", "Q1m", "Q3", "Q3m", "Q4m"].includes(pa);
  if (CEL_MO.visible) { celular3D(t, pa); const ry = monica.raiz.rotation.y;
    if (pa.startsWith("Q1") || pa === "Q4m") { const a = manoMundo(monica, "I", V3(0, 0, 0)), b = manoMundo(monica, "D", V3(0, 0, 0)); CEL_MO.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(Math.sin(ry) * 0.085, 0.09, Math.cos(ry) * 0.085)); CEL_MO.rotation.set(-0.7, ry + Math.PI, 0, "YXZ"); CEL_MO.rotation.set(0.55, ry + Math.PI, 0, "YXZ"); }
    else { enManoDe(CEL_MO, monica, "D", V3(Math.sin(ry) * 0.03, 0.075, Math.cos(ry) * 0.03)); CEL_MO.rotation.set(-0.45, ry + 0.35, 0.0, "YXZ"); }
    CEL_MO.scale.setScalar(1.35); }
  const cen = pa === "P1z" || pa === "P2z"; BALDE.visible = casa && !am && pa !== "P2e" && !contra && !cen; BALDE.position.set(PE_S.x + (pa === "P2r" ? 0.03 : 0), 0.36, PE_S.z - (pa === "P2r" ? 0.5 : 0));
  LLANA.visible = casa && !am && !contra && pa !== "P2e" && pa !== "Q3m" && !cen; LLANA.position.set(HX + 0.52, 0, HZ + 0.18); LLANA.rotation.y = 0.5;
  // la maza de goma: en la mano derecha de Pepe (P1, Q3) o en el piso
  MAZA.visible = casa && !am && !contra && pa !== "P1m" && pa !== "P2r" && pa !== "P2e" && pa !== "P3b" && pa !== "Q3m" && !cen; if (MAZA.visible) {
    const enM = pa === "P1" || (pa === "Q3" && t > T.clac2 + 0.2), sube = pa === "Q3" ? eio(sg(t, T.clac2 + 0.2, T.clac2 + 0.3)) : 1;
    if (enM) { enManoDe(MAZA, pepe, "D"); const g = pa === "Q3" ? (t < T.maza ? 1 - ei(sg(t, T.maza - 0.16, T.maza)) : 0) : 0; MAZA.rotation.set(pa === "Q3" && t < T.maza + 0.35 ? 0.2 : 0.5, 0, pa === "Q3" && t < T.maza + 0.35 ? -1.75 + g * 0.9 : -0.35); }
    else if (pa === "Q3") { MAZA.position.copy(MAZA_Q3); MAZA.rotation.set(Math.PI / 2, 0, 0.5); }
    else { MAZA.position.set(HX + 0.36, 0.058, HZ + 0.46); MAZA.rotation.set(Math.PI / 2, 0, -1.2); }
    if (enM && sube < 1) { MAZA.position.lerp(MAZA_Q3, 1 - sube); MAZA.rotation.x = lerp(Math.PI / 2, MAZA.rotation.x, sube); } }
  // la cinta métrica, de pared a pared (Q1), y se enrolla sola (Q1p)
  CINTA.visible = pa === "Q1" || pa === "Q1p"; HOJA.visible = CINTA.visible;
  if (CINTA.visible) { enManoDe(CINTA, pepe, "I", V3(0.0, 0.03, 0.05)); CINTA.rotation.y = 0; const x0 = CINTA.position.x + 0.04, u = pa === "Q1p" ? eio(sg(t, T.enrolla, T.enrolla + 0.5)) : 0, x1 = lerp(XL + 2, x0 + 0.03, u); const caida = Math.sin(u * Math.PI) * 0.1;
    HOJA.scale.x = Math.max(0.01, x1 - x0); HOJA.position.set((x0 + x1) / 2, CINTA.position.y - 0.02 - caida * 0.5, CINTA.position.z); HOJA.rotation.z = -Math.atan2(caida, x1 - x0 + 0.01) * 0.6; }
  // las botas (insertos a ras del piso)
  const puestas = pa === "P3k" || pa === "P4" || pa === "P4p" || pa === "P4q"; PIERNAS_P.forEach((g) => (g.visible = !puestas)); BOTAS.visible = puestas || pa === "P3b" || pa === "P4b"; if (BOTAS.visible) {
    BOTA.forEach((b, i) => { const s = b.userData.s; let y = 0, z = 0, rx = 0, dx = 0;
      if (pa === "P3b" && i === 0) { const tt = T.pisa2, u = sg(t, tt - 0.4, tt); y = 0.2 * Math.sin((0.35 + 0.65 * u) * Math.PI) * 1.05; z = -0.5 * (1 - eio(u)); dx = -0.1 * (1 - u); rx = 0.3 * (1 - u); const g = sg(t, tt, tt + 0.12); y += t >= tt ? Math.sin(g * Math.PI) * 0.012 : 0; }
      else if (pa === "P4b" && i === 1) { const u = eio(sg(t, T.sube, T.sube + 0.22)) * (1 - eio(sg(t, T.baja, T.baja + 0.14))); y = 0.26 * u; rx = -0.12 * u; dx = 0.05 * u; z = -0.05 * u; }
      if (puestas) b.children[b.children.length - 2].scale.y = 0.2, b.children[b.children.length - 2].position.y = 0.48; else b.children[b.children.length - 2].scale.y = 1, b.children[b.children.length - 2].position.y = 0.93;
      b.scale.set(1.1, puestas ? 0.8 : 0.95, 1.1); b.position.set(HX + s * 0.152 + dx, y, HZ + 0.0 + z); b.rotation.set(rx, 0, 0); });
  }
  PUF.visible = pa === "Q4p"; PUF.position.set(XL + 1.04, 0, SOF.z + 0.16); PUF.scale.y = 1.12;
  BANDEJA.visible = pa === "P4" || pa === "Q4"; if (BANDEJA.visible) { const a = manoMundo(tito, "I", V3(0, 0, 0)), b = manoMundo(tito, "D", V3(0, 0, 0)); const ry = tito.raiz.rotation.y; BANDEJA.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(Math.sin(ry) * 0.05, 0.02, Math.cos(ry) * 0.05)); BANDEJA.rotation.set(0, ry, 0); }
  MATE_P.visible = pepe.raiz.visible && (am || pa === "Q4p"); if (MATE_P.visible) { enManoDe(MATE_P, pepe, "D", V3(0, 0, 0)); const ry = pepe.raiz.rotation.y; MATE_P.position.add(V3(Math.sin(ry) * 0.06, -0.06, Math.cos(ry) * 0.06)); MATE_P.rotation.set(0, ry + 0.4, 0); }
  // ---- insertos ----
  const INS = { Q1i: INS_L, Q1j: INS_L, Q4i: INS_L, Q2t: INS_T }[pa];
  for (const I of [INS_T, INS_L]) I.g.visible = I === INS;
  if (INS) {
    dibujarInsertos(t, pa); INS_L.piso.material.color.set(pa === "Q4i" ? 0xefeee5 : 0xa6a7a2);
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t); camera.updateMatrixWorld(true);
    const k = sg(t, pl[1], pl[1] + 1.4), kk = halfK(); INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(kk * PXK * lerp(1.0, 1.035, eo(k)) * (pa === "Q1i" ? 1.12 : 1)); if (pa === "Q1i") INS.g.position.y = -30 * kk;
  }
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- tarjetas ----
  for (const k in GL) GL[k].visible = false; GUIA.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18))), boca = bocaPx;
    const uno = (k, cx, cy, obj, kt = k) => { const ti = T[kt]; if (t >= ti - 0.04) ponerGlobo(GL[k], cx, cy, ent(ti - 0.04), obj, 1); };
    const dos = (k, cx, cy, obj, kt = k) => { const ti = T[kt]; if (t < ti - 0.04) return; const tc = ti + CORTE[k]; if (t < tc) ponerGlobo(GL[k + "a"], cx, cy, ent(ti - 0.04), obj, 1); else ponerGlobo(GL[k], cx, cy, 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18)), obj, 1); };
    const rot = (k, ti, cy) => { if (t >= ti) ponerGlobo(GL[k], 540, cy, ent(ti), null, 1); };
    if (pa === "P1") ponerGlobo(GL.m1, 540, 470, 1, boca(monica), 1);   // desde el cuadro 0
    if (pa === "P1g") uno("g2", 540, 235, boca(gustavo));
    if (pa === "P1m") uno("m3", 560, 235, boca(monica));
    if (pa === "P1z") rot("rot1", T.rot1, 300);
    if (pa === "P2g") uno("g4", 540, 235, boca(gustavo));
    if (pa === "P2m") uno("m5", 540, 235, boca(monica));
    if (pa === "P2e") uno("g6", 540, 1660, null);
    if (pa === "P2q") ponerGlobo(GL.g6, 540, 240, 1, boca(gustavo), 1);
    if (pa === "P3") uno("p7", 560, 260, boca(pepe));
    if (pa === "P4") dos("t8", 440, 335, boca(tito));
    if (pa === "P4m") uno("m9", 540, 235, boca(monica));
    if (pa === "P4b" || pa === "P4q") { rot("rot4", T.rot4, 1620); if (pa === "P4b" && t >= T.rot4) { const [ax, ay] = enPantalla(V3(HX + 0.18, 0, HZ + 0.24)); ponerGuia(GUIA, 540, 1420, ax, ay, eo(sg(t, T.rot4 + 0.1, T.rot4 + 0.35))); } }
    if (pa === "Q1") uno("p11", 420, 356, boca(pepe));
    if (pa === "Q1i") uno("m12a", 540, 1760, null, "m12");
    if (pa === "Q1m") dos("m12", 540, 250, boca(monica));
    if (pa === "Q1p") uno("p13", 540, 235, boca(pepe));
    if (pa === "Q1j") rot("rotQ1", T.rotQ1, 1690);
    if (pa === "Q2") dos("g14", 560, 215, boca(gustavo));
    if (pa === "Q3") uno("m15", 540, 320, boca(monica));
    if (pa === "Q3g") uno("g16", 540, 235, boca(gustavo));
    if (pa === "Q3m") uno("m17", 540, 235, boca(monica));
    if (pa === "Q3h") uno("g18", 540, 250, boca(gustavo));
    if (pa === "Q4") dos("t8", 440, 335, boca(tito), "t8b");
    if (pa === "Q4p") uno("p19", 540, 240, boca(pepe));
    if (pa === "Q4m") uno("m20", 540, 235, boca(monica));
    if (pa === "Q4i") rot("rotQ4", T.rotQ4, 1690);
  }
  renderer.render(scene, camera);
}
const CAM_PORTADA = [XL + 0.12, 3.5, 6.35, XL + 0.12, -0.36, 0.5, 50];
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const hw = (per) => per.cabeza.getWorldPosition(new THREE.Vector3()).toArray().map(r2); return { plano: planoActual, cam: camera.position.toArray().map(r2), pepe: hw(pepe), monica: hw(monica), tito: hw(tito), gus: hw(gustavo) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
