// ================= RENDER =================
// la mano que sostiene el celular (o la tablet) desde abajo: el puño debajo del borde inferior, el antebrazo sale por abajo
function sostener(mano, cel, s = 1.0, abajo = 0.07, lado = -0.035, zz = -0.012) {
  mano.visible = true; cel.updateMatrixWorld(true);
  mano.quaternion.copy(cel.getWorldQuaternion(new THREE.Quaternion())); mano.rotateZ(-0.15);
  mano.position.copy(cel.localToWorld(V3(lado, -abajo, zz))); mano.scale.setScalar(s);
}
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
// el celular en la oreja izquierda del personaje (de quien-autorizo)
function celEnOreja(cel, per, k = 1.25) {
  per.raiz.updateMatrixWorld(true);
  const ore = per.cabeza.localToWorld(V3(0.34, 0.27, 0.06)), mI = manoPos(per, 0);
  const u = sg(mI.distanceTo(ore), 0.12, 0.3); cel.position.copy(ore).lerp(mI.clone().add(V3(0, 0.05, 0)), u);
  const hc = per.cabeza.localToWorld(V3(0, 0.27, 0)), zA = cel.position.clone().sub(hc).normalize(), yA = V3(0, 1, 0).addScaledVector(zA, -zA.y).normalize(), xA = new THREE.Vector3().crossVectors(yA, zA);
  cel.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xA, yA, zA)); cel.rotateX(-0.25);
  cel.scale.setScalar(k); cel.visible = true;
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const PORT = VERM === "portada";
  const pl = PORT ? PLANOS.find((p) => p[0] === "P2c") : planoEn(t); planoActual = pl[0];
  const pa = PORT ? "P2c" : planoActual;
  const tt = PORT ? T.o9 + 0.5 : t;
  const enOficina = ["Q2w", "Q2p"].includes(pa), enHugo = pa === "P3h";
  // ---- la luz: el sol (y su sombra) sigue al lugar ----
  if (enOficina) { sol.position.set(OFX + 3.5, 9, -9); sol.target.position.set(OFX + 0.3, 0.6, -0.5); }
  else if (enHugo) { sol.position.set(HX + 3.5, 9, 6); sol.target.position.set(HX, 0.6, 0); }
  else { sol.position.set(4, 9, -11); sol.target.position.set(0.5, 0.6, -1.5); }
  // ---- autos y elevador ----
  ponerElevador(0, 0);
  const uw = autoW.userData;
  const armado = parte2 && ["Q4", "Q4d", "Q4a", "Q4m", "Q4b", "C"].includes(pa);
  autoW.visible = true; autoW.rotation.set(0, 0, 0); uw.puerta.rotation.y = 0;
  let zW = CARW.z;
  let xW = CARW.x;
  if (pa === "Q4a") { zW = lerp(CARW.z, -9.5, Math.pow(sg(tt, T.q4a + 0.05, T.entraG - 0.05), 1.6)); xW = CARW.x + 1.5 * sg(zW, CARW.z, -5.2); }
  autoW.visible = !["Q4a", "Q4m", "Q4b", "C"].includes(pa);   // (r1) en Q4a el de Walter ya se fue
  autoW.position.set(xW, 0, zW);
  for (const r of uw.ruedas) r.rotation.x = -zW * 3.3;
  uw.capot.rotation.x = armado ? 0 : -1.05; uw.vano.visible = !armado; uw.varilla.visible = !armado;
  SIN_RAD.visible = !armado; RAD_PUESTO.visible = armado; SIN_RAD.userData.papel.visible = !armado; SIN_RAD.userData.papel2.visible = false;
  // el de Graciela entra al lugar (Q4a) y queda (Q4m, Q4b, C)
  autoG.visible = (pa === "Q4a" && tt >= T.entraG - 0.15) || ["Q4m", "Q4b", "C"].includes(pa);
  { const k = pa === "Q4a" ? eo(sg(tt, T.entraG - 0.15, T.q4m - 0.05)) : 1; { const zg = lerp(-9.5, CARW.z, k); autoG.position.set(CARW.x + 1.5 * sg(zg, CARW.z, -5.2), 0, zg); } autoG.rotation.set(0, 0, 0); for (const r of autoG.userData.ruedas) r.rotation.x = autoG.position.z * 3.3; }
  // ---- la caja, el banquito, la tablet ----
  CAJA.visible = !parte2 && !["P1", "P1o", "P1m", "P1x", "P1p", "P1c", "P1g"].includes(pa); CAJA.position.set(CAJA_POS.x, 0, CAJA_POS.z); CAJA.rotation.set(0, 0, 0);
  CAJA2.visible = parte2 && ["Q2", "Q2t", "Q3", "Q4", "Q4d"].includes(pa);
  if (pa === "Q2") { const c = cajaHugo(tt); CAJA2.position.copy(c); CAJA2.rotation.set(0, 0, 0); } else { CAJA2.position.set(CAJA_BANCO.x, BANCO.alto, CAJA_BANCO.z); CAJA2.rotation.set(0, 0, 0); }
  BANQ.visible = parte2 && ["Q4m", "Q4b", "C"].includes(pa); BANQ.position.set(CAJA_POS.x, 0, CAJA_POS.z + 0.02);
  tabletBanco.position.set(BANCO.x - 0.62, BANCO.alto, BANCO.z + 0.06); tabletBanco.rotation.set(0, -0.35, 0);
  tabletBanco.visible = parte2;
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  for (const o of [celO, celW, celH, manoO, manoOD, MATE, SOMBRILLA, HELADERA, TRAPO, LECTOR, HAZ_L, LINEA_L, LLAVE, CAJA_PLANA]) o.visible = false;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); } };
  const enTaller = !enOficina && !enHugo;
  MOCHILA.visible = !parte2 && ["P1", "P1g", "P2a"].includes(pa);
  LENTES.visible = parte2 || ["P2c", "P3w", "P3r"].includes(pa);
  const inserto = typeof pl[2] === "string";
  if (enTaller && !inserto) {
    if (pa !== "Q2" && pa !== "Q4m" && pa !== "P3h" && pa !== "P3m" && pa !== "Q4a") ponerP(oscar, poseOscar(tt, pa));
    if (pa !== "P3p" && pa !== "P3k") ponerP(maxi, poseMaxi(tt, pa));
    if (["P1", "P1g", "P2a", "P2c", "P3w", "Q4", "Q4d"].includes(pa)) ponerP(walter, poseWalter(tt, pa));
    if (pa === "Q2") ponerP(hugo, poseHugo(tt, pa));
  } else if (enOficina) ponerP(walter, poseWalter(tt, pa));
  else ponerP(hugo, poseHugo(tt, pa));
  // ---- utilería en las manos ----
  // el mate de Óscar (izquierda de pie en P1/Q1/Q4; derecha sentado)
  if (oscar.raiz.visible && !["P3k", "P3w", "P3r", "P3s"].includes(pa)) {
    const izq = P1_O.includes(pa) || ["Q1", "Q1d", "Q3", "Q4", "Q4d", "Q4a"].includes(pa);
    const h = manoPos(oscar, izq ? 0 : 1); MATE.visible = true; MATE.position.copy(h).add(V3(0, -0.07, 0.0)); MATE.rotation.set(0, oscar.raiz.rotation.y + (izq ? -0.6 : 0.6), 0);
  }
  if (pa === "P3s" && oscar.raiz.visible) { MATE.visible = true; MATE.position.set(BANCO.x - 0.6, BANCO.alto, BANCO.z + 0.1); MATE.rotation.set(0, 0.4, 0); }
  if (pa === "P3k" || pa === "P3w" || pa === "P3r") { MATE.visible = true; MATE.position.set(BANCO.x - 0.6, BANCO.alto, BANCO.z + 0.1); MATE.rotation.set(0, 0.4, 0); }
  // el celular de Óscar en la oreja (P3: llama a Hugo); en la pausa lo baja
  if (oscar.raiz.visible && ["P3", "P3p", "P3m"].includes(pa)) { celEnOreja(celO, oscar); dibujarLlamaO(); }
  if (hugo.raiz.visible && pa === "P3h") {   // (r1) el celular de Hugo en la mano, contra la oreja, con la pantalla hacia la cámara
    const h = manoPos(hugo, 0), ore = hugo.cabeza.localToWorld(V3(0.3, 0.27, 0.05)); celH.visible = true; celH.scale.setScalar(1.5);
    celH.position.copy(h).lerp(ore, 0.45).add(V3(0, 0.03, 0.06)); celH.lookAt(CAM_HS[0], celH.position.y, CAM_HS[2]); celH.rotateZ(-0.25); dibujarLlamaH(); }
  // el trapo de Maxi (P1)
  if (maxi.raiz.visible && ["P1", "P1m", "P1p", "P1g"].includes(pa)) { TRAPO.visible = true; TRAPO.position.copy(manoPos(maxi, 1)); TRAPO.rotation.set(0.2, maxi.raiz.rotation.y, 0.3); }
  // Walter: la sombrilla al hombro (o arriba) y la heladerita
  if (walter.raiz.visible && ["P2c", "P3w", "P3r", "Q4", "Q4d"].includes(pa)) {
    SOMBRILLA.visible = true; const izqM = pa === "P2c" || pa === "P3w" || pa === "P3r"; const h = manoPos(walter, izqM ? 0 : 1), g = walter.raiz.rotation.y;
    const fwd = V3(Math.sin(g), 0, Math.cos(g)), izq = V3(Math.cos(g), 0, -Math.sin(g));
    const arriba = pa === "Q4d" ? eio(sg(tt, T.w23 - 0.15, T.w23 + 0.2)) : 0;
    // al hombro: el palo sube hacia atrás y afuera (no cruza la cabeza); levantada: casi vertical, inclinada afuera
    const atr = pa === "Q4" || pa === "Q4d" ? -0.12 : pa === "P3r" ? 0.12 : -0.6, lat = pa === "Q4" || pa === "Q4d" ? -0.42 : -0.22;   // (r1) en P3r (desde atrás) inclinada hacia adelante: no tapa la cámara   // (r1) en Q4 más vertical y afuera: no toca la nuca
    const dir = V3(0, 0.78, 0).addScaledVector(fwd, lerp(atr, 0.12, arriba)).addScaledVector(izq, lerp(izqM ? 0.3 : lat, -0.06, arriba));
    SOMBRILLA.position.copy(h); orientar(SOMBRILLA, dir, izqM ? izq.clone() : izq.clone().negate());
    if (!(pa === "Q4d" && tt > T.llave - 0.3)) { HELADERA.visible = true; HELADERA.position.copy(manoPos(walter, izqM ? 1 : 0)).add(V3(0, 0.02, 0)); HELADERA.rotation.set(0, g, 0); }
    else { HELADERA.visible = true; HELADERA.position.set(WAL_4.x + 0.35, 0.31, WAL_4.z - 0.1); HELADERA.rotation.set(0, 0.3, 0); }
  }
  // Q4d: la llave pasa de Óscar a Walter
  if (pa === "Q4d") { const k = sg(tt, T.llave + 0.15, T.llave + 0.35); LLAVE.visible = true; LLAVE.scale.setScalar(2.2); LLAVE.position.copy(manoPos(k < 0.5 ? oscar : walter, k < 0.5 ? 1 : 0)).add(V3(0, 0.05, 0)); LLAVE.rotation.set(0, 0.3, 0.2); }
  // Q2: el lector de Maxi (la luz roja sobre la etiqueta)
  if (maxi.raiz.visible && pa === "Q2") {
    LECTOR.visible = true; const h = manoPos(maxi, 1), cj = V3(CAJA_BANCO.x - 0.1, BANCO.alto + CAJA_D.h, CAJA_BANCO.z);
    LECTOR.scale.setScalar(2.2); LECTOR.position.copy(h).add(V3(0, 0.05, 0)); orientar(LECTOR, V3(0, 1, 0), cj.clone().sub(LECTOR.position).setY(0));
    LECTOR.lookAt(cj); LECTOR.rotateY(0);
    if (en(tt, T.scan - 0.05, T.scan + 0.3)) { const a = LECTOR.localToWorld(V3(0, 0, 0.12)); const d = cj.clone().sub(a); HAZ_L.visible = true; HAZ_L.position.copy(a).addScaledVector(d, 0.5); HAZ_L.scale.set(1, d.length(), 1); HAZ_L.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); LINEA_L.visible = true; LINEA_L.position.copy(cj).add(V3(0, 0.004, 0)); LINEA_L.rotation.set(-Math.PI / 2, 0, 0.3); }
  }
  // Q4m / Q4b: la caja aplastada bajo el brazo de Maxi
  if (maxi.raiz.visible && pa === "Q4m") { CAJA_PLANA.visible = true; const g = maxi.raiz.rotation.y, h = manoPos(maxi, 0).add(manoPos(maxi, 1)).multiplyScalar(0.5); CAJA_PLANA.position.copy(h).add(V3(0, 0.02, 0)).addScaledVector(V3(Math.sin(g), 0, Math.cos(g)), 0.04); CAJA_PLANA.rotation.set(-0.12, g, 0, "YXZ"); }   // (r1) en las dos manos, adelante
  // ---- las pantallas de la tablet del atril ----
  if (parte2) {
    if (pa === "Q1" || pa === "Q1t" || pa === "Q1d") dibujarOrden(tt >= T.espera ? 3 : tt >= T.tarjeta ? 2 : tt >= T.pide ? 1 : 0, pu(sg(tt, T.pide - 0.15, T.pide + 0.45)));
    else if (pa === "Q2" || pa === "Q2t") dibujarRecibido(sg(tt, T.recibido - 0.05, T.recibido + 0.25), tt >= T.av2 ? 2 : tt >= T.av1 ? 1 : 0);
    else if (pa === "Q3" || pa === "Q4" || pa === "Q4d" || pa === "Q4a") dibujarPanel(tt >= T.avisado ? 2 : tt >= T.toca ? 1 : 0, pa === "Q3" && tt < T.toca ? 0.5 + 0.5 * Math.sin(tt * 9) : 0, pu(sg(tt, T.toca - 0.15, T.toca + 0.45)));
    else dibujarPanelCorto();
  }
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t);
  camera.updateMatrixWorld(true);
  const ent0 = (a) => 0.04 * (1 - eo(sg(t, a, a + 0.5)));
  if (pl[2] === "chatH") {
    // el celular de Óscar en su mano (inserto): el chat con Hugo
    celO.visible = true; celO.scale.setScalar(1); celO.position.set(1.3, 1.1, -1.4); celO.rotation.set(-0.3, 0.25, 0.04, "YXZ"); dibujarChatHugo();
    camPantalla(celO, V3(0, 0, 0.007), V3(0, 0, 1), 0.152, 0.66, 40, t, ent0(pl[1]));
    sostener(manoO, celO, 0.5, 0.035, -0.05, -0.016);
  }
  if (pl[2] === "orden" || pl[2] === "recibido" || pl[2] === "panel") {
    tabletBanco.updateMatrixWorld(true); const piv = tabletBanco.userData.pivote, [, H] = tabletBanco.userData.tam;
    const llena = pl[2] === "panel" ? lerp(0.6, 0.7, eio(sg(t, pl[1], pl[1] + 2.2))) : 0.64;
    camPantalla(piv, V3(0, H / 2 + 0.012, 0.0065), V3(0, 0, 1), H, llena, 40, t, 0.06 * (1 - eo(sg(t, pl[1], pl[1] + 0.6))));
  }
  if (pl[2] === "avisoW") {
    // el celular de Walter boca arriba en el escritorio: se prende con el aviso; push-in
    celW.visible = true; celW.scale.setScalar(1); celW.position.set(OFX + 0.22, MESA.y + 0.025 + 0.0068, 0.05); celW.rotation.set(-Math.PI / 2, 0, Math.PI + 0.1, "XYZ");
    dibujarAvisoW(tt >= T.notiW ? 1 : 0, tt);
    camPantalla(celW, V3(0, 0, 0.007), V3(0, 0, 1), 0.152, lerp(0.74, 0.9, eio(sg(t, pl[1], pl[1] + 1.4))), 40, t);
  }
  if (pa === "Q2p" && walter.raiz.visible) { celW.visible = true; celW.scale.setScalar(1.25); celW.position.set(OFX + 0.22, MESA.y + 0.025 + 0.0068, 0.05); celW.rotation.set(-Math.PI / 2, 0, Math.PI + 0.1, "XYZ"); dibujarAvisoW(1); }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  if (PORT) ponerCam(CAM_PORTADA, t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2) && !PORT) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, fin = 99, cx = 540) => { if (t >= ti && t < fin) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const guia = (i, ti, x0, y0, w) => { if (t >= ti) { const [x1, y1] = enPantalla(w); ponerGuia(GUIAS[i], x0, y0, x1, y1, eo(sg(t, ti, ti + 0.2))); } };
    const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
    const techo = (g, e, obj = null, y = 215) => ponerGlobo(g, 540, y + g.userData.H / 2, e, obj, 1);
    const habla = (k, per, t0, { sobre = 110, dual = false, minY = 250, dx = 0, hasta = 99, desde = -99, g = null } = {}) => { if (t >= t0 - 0.04 && t < hasta && t >= desde) { const [gg, e] = dual ? fase(k, t0) : [g ?? GL[k], ent(t0 - 0.04)]; hablar(gg, per, e, 1, dx, minY, 1860, sobre); } };
    const MINY1 = 560;   // con TALLERES MECÁNICOS arriba
    if (pa === "P1") habla("w1", walter, T.w1, { dual: true, minY: MINY1 });
    if (pa === "P1o") habla("o2", oscar, T.o2, { sobre: 140 });
    if (pa === "P1m") habla("m3", maxi, T.m3, { sobre: 140 });
    if (pa === "P1x") habla("o4", oscar, T.o4, { sobre: 140 });
    if (pa === "P1g") habla("o5", oscar, T.o5, { sobre: 120 });
    if (pa === "P2a") { habla("w6", walter, T.w6, { hasta: T.o7 - 0.05 }); habla("o7", oscar, T.o7, { sobre: 100 }); }
    if (pa === "P2c") { habla("w8", walter, T.w8, { hasta: T.o9 - 0.05, dx: 200 }); habla("o9", oscar, T.o9, { sobre: 100, hasta: fin("o9") + 0.1 }); rot("p2", T.rot1, 1700, 99, 380); guia(0, T.rot1, 380, 1700 - ROT_.p2.userData.H / 2 - 6, V3(CARW.x + 0.2, 0.85, CARW.z + 1.3)); }   // (r1) el rótulo abajo a la izquierda, sobre el auto: no tapa la caja · (r2) la burbuja de "Mañana." vive hasta el fin de la línea
    if (pa === "P3") habla("o10", oscar, T.o10, { dual: true, sobre: 130 });
    if (pa === "P3h") habla("h11", hugo, T.h11, { sobre: 130 });
    if (pa === "P3m") habla("m12", maxi, T.m12, { dual: true, sobre: 130 });
    if (pa === "P3w") habla("w6b", walter, T.w6b, { sobre: 130 });
    if (pa === "P3r") habla("o13", oscar, T.o13, { dual: true, sobre: 120 });
    if (pa === "Q1") habla("o15", oscar, T.o15, { dual: true, sobre: 120 });
    if (pa === "Q1t") { if (t < T.o15 + LEN.o15 + 0.05) techo(GL.o15, 1, null, 200); rot("q1", T.rotQ1, 1700); }
    if (pa === "Q1d") { habla("m16", maxi, T.m16, { hasta: T.o17 - 0.05, sobre: 120 }); habla("o17", oscar, T.o17, { dual: true, sobre: 120 }); }
    if (pa === "Q2") habla("h18", hugo, T.h18, { sobre: 190 });   // (r2) arriba de la cabeza
    if (pa === "Q2p") habla("w19", walter, T.w19, { sobre: 130 });
    if (pa === "Q3") rot("q3", T.rotQ3, 250);   // (r1) arriba: no tapa el renglón de Daniel
    if (pa === "Q4") habla("w21", walter, T.w21, { dual: true, sobre: 120 });
    if (pa === "Q4d") { habla("o22", oscar, T.o22, { hasta: T.w23 - 0.05, sobre: 120 }); habla("w23", walter, T.w23, { sobre: 120, dx: 280 }); }
    if (pa === "Q4a") { rot("q4", T.rotQ4, 1560); guia(0, T.rotQ4, 540, 1560 - ROT_.q4.userData.H / 2 - 6, V3(CARW.x, 0.9, CARW.z + 0.8)); }
    if (pa === "Q4m") habla("m24", maxi, T.m24, { dual: true, sobre: 120 });
    if (pa === "Q4b") habla("o25", oscar, T.o25, { dual: true, sobre: 120 });
  }
  renderer.render(scene, camera);
}
const fin = (k) => T[k] + LEN[k];
const CAM_PORTADA = [0.6, 1.65, 0.6, 1.5, 0.95, -3.4, 48];   // (r2) Walter con la sombrilla arriba y Óscar entero sentado en la caja   // jueves: Walter con la sombrilla en el portón y Óscar sentado en la caja con el mate
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.getWorldPosition(new THREE.Vector3())).map((v) => Math.round(v)) : null; return { plano: planoActual, cam: camera.position.toArray().map((v) => +v.toFixed(2)), avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), hugo: cab(hugo) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
