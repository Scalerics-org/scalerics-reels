// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const CAMV = () => camera.position.clone();
// una llave agarrada por la caña: la mano tapa el tramo de abajo; la chapa con el número y la boca quedan arriba, de cara a cámara
function llaveEnMano(ll, per, i, { k = 1, dir = V3(0, 1, 0), sube = 0.13, adel = 0.05 } = {}) {
  const h = manoPos(per, i), f = CAMV().sub(h).normalize(); ll.visible = true; ll.scale.setScalar(k); orientar(ll, dir, f);
  ll.position.copy(h).addScaledVector(dir.clone().normalize(), sube * k).addScaledVector(f, adel);
}
function palma(P, per, i, k, dir, frente) { const b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.set(k, k, k); P.position.copy(b.mano.getWorldPosition(new THREE.Vector3())); orientar(P, dir, frente); P.translateY(-0.03 * k); }
const GOLPES = [T.cl1, T.cl2, T.cl3];
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const inserto = typeof pl[2] === "string";
  if (pa === "P2") { sol.position.set(CX + 2, 6, -2.5); sol.target.position.set(CX, 0, 0); } else { sol.position.set(4, 9, -11); sol.target.position.set(0.5, 0.6, -1.5); }
  // ---- autos y elevador ----
  ponerElevador(H_ELEV, 0); autoG.position.set(LX, Y_GRAC, LZ);
  const uw = autoW.userData; let zW = CARW.z, yW = 0, rx = 0, rz = 0;
  autoW.visible = parte2 || t >= T.p3;
  if (pa === "P3") {
    zW = lerp(-9.6, CARW.z, eo(sg(t, T.p3 - 0.5, T.cl3 + 0.1)));
    for (const [i, g] of GOLPES.entries()) { const u = sg(t, g, g + 0.3); if (u > 0 && u < 1) { const e = Math.exp(-u * 3.5) * Math.sin(u * 26); yW += 0.03 * e; rx += 0.016 * e; rz += 0.02 * e * (i % 2 ? -1 : 1); } }
  }
  if (pa === "Q5") zW = lerp(CARW.z, Z_SALE, eio(sg(t, T.q5 - 0.05, T.frena)));
  if (["Q5v", "Q5p", "Q5w", "Q5o"].includes(pa)) zW = Z_SALE;
  if (pa === "Q5s") zW = lerp(Z_SALE, -13, Math.pow(sg(t, T.q5s - 0.05, T.c - 0.1), 1.5));
  autoW.visible = autoW.visible && pa !== "C";
  autoW.position.set(CARW.x, yW, zW); autoW.rotation.set(rx, 0, rz);
  for (const r of uw.ruedas) r.rotation.x = zW * 2.7;
  // el capó: abierto desde P3h (parte 1), en Q2m (Maxi trabajando), baja en Q3 y vuelve a subir en Q3w
  const AB = -1.12; let capo = 0;
  if (pa === "P3h") capo = lerp(-0.2, -0.66, eo(sg(t, T.capo - 0.08, T.capo + 0.36)));
  else if (["P3i", "P3m", "P3c", "P3n", "P3x"].includes(pa) || pa === "Q2m") capo = AB;
  else if (pa === "Q3") capo = lerp(AB, 0, Math.pow(sg(t, T.baja, T.baja + 0.26), 1.8));
  else if (pa === "Q3w") capo = lerp(0, AB, eo(sg(t, T.q3w - 0.25, T.q3w + 0.25)));
  uw.capot.rotation.x = capo; uw.capot.visible = !["P3i", "P3m", "P3c", "P3n", "P3x", "Q3m"].includes(pa);   // en esos planos la cámara está donde iría el capó levantado
  uw.vano.visible = (pa === "Q3" ? capo < -0.76 : capo < -0.3) && pa !== "P3h" && pa !== "Q3w"; BOCA_V.visible = pa === "P3h"; uw.cab.visible = !["P3h", "P3i", "P3m", "P3c", "P3n", "P3x", "Q3m"].includes(pa); uw.varilla.visible = capo < -1.0 && uw.capot.visible && pa !== "P3h";
  MOTOR_LL.visible = !parte2; if (uw.vano.visible && !parte2) ponerSiete(t);
  const ventana = ["P3w", "P3v", "Q3w", "Q5v", "Q5w"].includes(pa);
  uw.puerta.children[1].visible = !ventana; VIDRIO_W.forEach((v) => (v.visible = !ventana));
  // ---- el panel: la 10 vacía toda la parte 1; en la parte 2 sale 9:31 (Q1) y vuelve en Q4 ----
  const s10 = SLOT[10]; let diezEnPanel = parte2 && (["Q3d", "Q4", "Q5", "Q5v", "Q5p", "Q5w", "Q5o", "Q5s"].includes(pa) || (pa === "Q1" && t < T.saca));
  s10.llave.visible = diezEnPanel; s10.chapita.visible = diezEnPanel;
  for (const c of CHAPS) if (c !== s10.chapita) c.visible = parte2;
  // ---- el reloj ----
  { const m = pa === "P2b" ? lerp(580, 668, eio(sg(t, T.p2b + 0.05, T.p2m - 0.02))) : !parte2 ? (t < T.p2b ? 580 : 670) : t < T.q2 ? 570 : t < T.q3 ? 580 : 595; RELOJ.userData.poner(Math.floor(m / 60), m % 60, 0); }
  // ---- cámara (antes de la utilería, que se orienta a ella) ----
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  if (pa === "P3i") { camera.up.set(1, 0, 0); camera.lookAt(0.74, 0.9, FRENTE_W - 0.6); }
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  for (const o of [PALMA_O, PALMA_M, manoMD, manoC1, manoC2, LECTOR, HAZ_L, LINEA_L, LL_NUEVA, LL_COD]) o.visible = false;
  const ponerP = (per, pr, k = 1) => { if (pr) { per.raiz.visible = true; per.raiz.scale.setScalar(k); per.poner(pr); } };
  const conCasco = pa === "P2m"; cascoCab.visible = conCasco; peloMaxi.forEach((o) => (o.visible = !conCasco));
  if (!inserto && pa !== "P2") {
    ponerP(oscar, poseOscar(t, pa)); ponerP(maxi, poseMaxi(t, pa));
    walter.raiz.scale.setScalar(pa === "P3n" ? 1 : ESC_W); ponerP(walter, poseWalter(t, pa, zW), pa === "P3n" ? 1 : ESC_W);
  }
  // ---- utilería en las manos ----
  if (["P1", "Q2"].includes(pa)) palma(PALMA_O, oscar, 0, 1.75, V3(0.12, -0.42, 0.85), V3(0.0, 0.8, 0.6));
  if (pa === "Q5o") palma(PALMA_O, oscar, 0, 1.3, V3(0.16 * Math.sin(t * 13), 1, 0), CAMV().sub(manoPos(oscar, 0)));
  if (pa === "Q3m") palma(PALMA_M, maxi, 1, 1.35, V3(0.05, 1, 0.05), CAMV().sub(manoPos(maxi, 1)));
  if (pa === "P2m") llaveEnMano(LL_NUEVA, maxi, 1, { k: 1.25, dir: V3(0.12, 1, 0), sube: 0.15 });
  if (["P3c", "P3n", "P3x"].includes(pa)) llaveEnMano(LL_NUEVA, oscar, 0, { k: pa === "P3n" ? 1.0 : 1.05, dir: V3(-0.1, 1, 0), sube: 0.15 });
  LL_NUEVA.userData.etiqueta.rotation.set(0, 0, 0.1 * Math.sin(t * 5));
  if (pa === "Q1" && t >= T.saca) {
    const u = eio(sg(t, T.saca, T.saca + 0.4)); LL_COD.visible = true; const h = manoPos(maxi, 0);
    LL_COD.scale.setScalar(s10.k); const f = CAMV().sub(h).normalize();
    const p0 = V3(s10.x, s10.y, s10.z), p1 = h.clone().addScaledVector(f, 0.06).add(V3(0, 0.03, 0)); LL_COD.position.copy(p0).lerp(p1, u); orientar(LL_COD, V3(0.25 * u, 1, 0), V3(0, 0, 1).lerp(f, u));
    LECTOR.visible = true; const hl = manoPos(maxi, 1), c = LL_COD.localToWorld(V3(0, -LL.L / 2 - LL.re - 0.07, 0.02));
    LECTOR.position.copy(hl).add(V3(0, 0.06, 0)); LECTOR.lookAt(c);
    if (en(t, T.scan - 0.06, T.scan + 0.32)) { const a = LECTOR.localToWorld(V3(0, 0, 0.12)), d = c.clone().sub(a); HAZ_L.visible = true; HAZ_L.position.copy(a).addScaledVector(d, 0.5); HAZ_L.scale.set(1, d.length(), 1); HAZ_L.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); LINEA_L.visible = true; LINEA_L.position.copy(c).addScaledVector(f, 0.015); LINEA_L.quaternion.copy(camera.quaternion); }
  } else if (pa === "Q1") { LECTOR.visible = true; const hl = manoPos(maxi, 1); LECTOR.position.copy(hl).add(V3(0, 0.06, 0)); LECTOR.lookAt(s10.x, s10.y - 0.2, s10.z); }
  if (pa === "Q2m") llaveEnMano(LL_COD, maxi, 0, { k: 1.25, dir: V3(-0.1, 1, 0), sube: 0.15 });
  if (pa === "Q3") { const v = uw.vano; v.updateMatrixWorld(true); const c = v.localToWorld(V3(0.4, 0.245, -0.1)); LL_COD.visible = capo < -0.76; LL_COD.scale.setScalar(1.22); LL_COD.position.copy(c); LL_COD.rotation.set(-Math.PI / 2, 0, 0.3, "YXZ"); }
  if (pa === "Q3o") llaveEnMano(LL_COD, oscar, 0, { k: 1.15, dir: V3(-0.12, 1, 0), sube: 0.15 });
  if (pa === "C") llaveEnMano(LL_COD, oscar, 1, { k: 1.15, dir: V3(0.1, 1, 0), sube: 0.15 });
  if (pa === "Q3w") { // la mano de Maxi le muestra la llave (primer término, abajo a la derecha)
    const f = camera.getWorldDirection(new THREE.Vector3()), r = V3(1, 0, 0).applyQuaternion(camera.quaternion), u = V3(0, 1, 0).applyQuaternion(camera.quaternion), q = 1 - eo(sg(t, T.q3w, T.q3w + 0.3));
    const o = CAMV().addScaledVector(f, 1.15).addScaledVector(r, 0.12).addScaledVector(u, -0.3 - 0.4 * q); LL_COD.visible = true; LL_COD.scale.setScalar(0.62); LL_COD.position.copy(o); LL_COD.quaternion.copy(camera.quaternion); LL_COD.rotateZ(0.35);
    manoC1.visible = true; manoC1.quaternion.copy(camera.quaternion); manoC1.rotateZ(0.1); manoC1.scale.setScalar(1.0); manoC1.position.copy(LL_COD.localToWorld(V3(0.0, -0.12, 0.02))); manoC1.translateX(-0.03);
  }
  if (pa === "P2") { // las manos de Maxi revuelven: las llaves se corren
    const f = t - T.p2;
    SUELTAS.forEach(({ l, x, z, g, i }) => { const a = Math.sin(f * 7 + i * 1.7); l.position.x = x + 0.025 * a; l.position.z = z + 0.02 * Math.sin(f * 6 + i); l.rotation.set(-Math.PI / 2, 0, g + 0.14 * a, "YXZ"); });
    manoC1.visible = manoC2.visible = true;
    manoC1.position.set(CX + 0.2 + 0.05 * Math.sin(f * 7), 0.17, 0.44 + 0.05 * Math.cos(f * 6)); manoC1.rotation.set(-1.15, 0, 0.35 + 0.15 * Math.sin(f * 7)); manoC1.scale.setScalar(2.3);
    manoC2.position.set(CX - 0.2 + 0.05 * Math.sin(f * 6 + 2), 0.17, 0.5 + 0.04 * Math.cos(f * 7)); manoC2.rotation.set(-1.15, 0, -0.35 + 0.15 * Math.sin(f * 6 + 1)); manoC2.scale.set(-2.3, 2.3, 2.3);
  }
  // ---- la tablet del atril (solo parte 2) ----
  tabletBanco.position.set(BANCO.x - 0.35, BANCO.alto, BANCO.z + 0.06); tabletBanco.rotation.set(0, -0.2, 0); tabletBanco.visible = parte2;
  if (parte2) {
    if (pa === "Q1t") dibujarFicha(sg(t, T.ficha - 0.02, T.ficha + 0.2)); else if (t < T.q3) dibujarFicha(1);
    else if (t < T.q3d) { const e = t >= T.falta ? 2 : t >= T.toca ? 1 : 0; dibujarCierre(e, e === 2 ? sg(t, T.falta, T.falta + 0.22) : 1); }
    else if (t < T.q4) dibujarCierre(t >= T.cerrada ? 4 : t >= T.pip2 ? 3 : 2, t >= T.pip2 ? sg(t, T.pip2, T.pip2 + 0.2) : 1);
    else dibujarAfuera(t >= T.dos ? 2 : 3, t >= T.dos ? sg(t, T.dos, T.dos + 0.25) : 1);
  }
  if (inserto) {
    tabletBanco.updateMatrixWorld(true); const piv = tabletBanco.userData.pivote, [W, H] = tabletBanco.userData.tam;
    const d = pl[1], llena = pa === "Q4" ? lerp(0.62, 0.7, eio(sg(t, d, d + 1.5))) : 0.67;
    camPantalla(piv, V3(0, H / 2 + (pa === "Q1t" || pa === "Q4" ? 0.035 : pa === "Q2t" ? 0.045 : 0.004), 0.0065), V3(0, 0, 1), H, llena, 40, t, 0.05 * (1 - eo(sg(t, d, d + 0.5))));
    if (pa === "Q3t") { // el índice de Maxi en [Cerrar orden]
      const q = Math.min(eio(sg(t, T.q3t, T.toca)), 1 - eio(sg(t, T.toca + 0.06, T.falta + 0.16))); manoMD.visible = q > 0.01;
      const p = piv.localToWorld(V3(0.045, H * 0.06 + H * 0.88 * (1 - 1010 / 1280), 0.012 + 0.05 * (1 - q))); const up = V3(0, 1, 0).transformDirection(piv.matrixWorld);
      manoMD.quaternion.copy(piv.getWorldQuaternion(new THREE.Quaternion())); manoMD.rotateZ(0.2); manoMD.scale.setScalar(0.85); manoMD.position.copy(p); const pt = manoMD.userData.punta; manoMD.updateMatrixWorld(true); const off = manoMD.localToWorld(pt.clone()).sub(manoMD.position); manoMD.position.sub(off).addScaledVector(up, -0.2 * (1 - q));
    }
  }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  for (const g of [...GUIAS, ...CLINC, ...NUMC]) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const guia = (i, ti, x0, y0, w) => { if (t >= ti) { const [x1, y1] = enPantalla(w); ponerGuia(GUIAS[i], x0, y0, x1, y1, eo(sg(t, ti, ti + 0.2))); } };
    const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
    const habla = (k, per, t0, { sobre = 110, dual = false, minY = 240, dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) { const [gg, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(gg, per, e, 1, dx, minY, 1860, sobre); } };
    const off = (g, e, y) => ponerGlobo(g, 540, y, e, null, 1);
    if (pa === "P1") { if (t < T.push + 0.12) habla("o1", oscar, T.o1, { minY: 575, sobre: 30, dx: 210 }); }
    if (pa === "P1m") habla("m2", maxi, T.m2, { sobre: 100 });
    if (pa === "P1o") habla("o3", oscar, T.o3, { sobre: 100 });
    if (pa === "P2") off(GL.m4, ent(T.m4 - 0.04), 330);
    if (pa === "P2b" && t < fin("m4") + 0.05) off(GL.m4, 1, 330);
    if (pa === "P2m") habla("m6", maxi, T.m6, { sobre: 60, minY: 330 });
    if (pa === "P2r") { rot("p2", T.rot1, 1440); guia(0, T.rot1, 540, 1440 - ROT_.p2.userData.H / 2 - 6, V3(LX + 0.1, 2.2, -1.2)); }
    if (pa === "P3") GOLPES.forEach((g, i) => { if (t >= g && t < g + (i === 2 ? 0.6 : 0.26)) { const [x, y] = enPantalla(autoW.localToWorld(V3([-0.55, 0.62, -0.5][i], 0.8, 1.4))); ponerGlobo(CLINC[i], x, y + 190, ent(g), [x, y], 1); } });
    if (pa === "P3w") habla("w7", walter, T.w7, { dual: true, sobre: 80 });
    if (pa === "P3o") habla("o8", oscar, T.o8, { sobre: 100 });
    if (pa === "P3v") habla("w9", walter, T.w9, { sobre: 80 });
    if (pa === "P3i") { const n = Math.min(7, Math.floor((t - T.cuenta) / 0.09) + 1); if (n >= 1) ponerGlobo(NUMC[n - 1], 540, 290, n === 7 ? 0.9 + 0.35 * bk(sg(t, T.cuenta + 0.54, T.cuenta + 0.74)) : 1, null, 2); }
    if (pa === "P3m") habla("m10", maxi, T.m10, { dual: true, sobre: 100 });
    if (pa === "P3c") habla("o11", oscar, T.o11, { sobre: 100 });
    if (pa === "P3n") habla("w12", walter, T.w12, { sobre: 90 });
    if (pa === "Q1") rot("q1", T.rotQ1, 1640);
    if (pa === "Q2") habla("o1", oscar, T.o1b, { sobre: 60, dx: 210, minY: 330 });
    if (pa === "Q2m") habla("m14", maxi, T.m14, { dual: true, sobre: 100 });
    if (pa === "Q2t") off(GL.m14, 1, 250);
    if (pa === "Q2r") rot("q2", T.rotQ2, 1480);
    if (pa === "Q3m") habla("m16", maxi, T.m16, { dual: true, sobre: 100 });
    if (pa === "Q3w") habla("w17", walter, T.w17, { sobre: 80 });
    if (pa === "Q3o") habla("o18", oscar, T.o18, { sobre: 100 });
    if (pa === "Q4") rot("q4", T.rotQ4, 230);
    if (pa === "Q5v") habla("w19", walter, T.w19, { dual: true, sobre: 80 });
    if (pa === "Q5w") habla("w20", walter, T.w20, { sobre: 80 });
    if (pa === "Q5o") habla("o21", oscar, T.o21, { sobre: 100 });
    if (pa === "Q5s") { rot("q5", T.rotQ5, 1480); guia(0, T.rotQ5, 400, 1480 - ROT_.q5.userData.H / 2 - 6, V3(SLOT[10].x, SLOT[10].y - 0.1, SLOT[10].z)); }
  }
  renderer.render(scene, camera);
}
const fin = (k) => T[k] + LEN[k];
// los vidrios de la ventanilla del conductor (se bajan cuando Walter asoma)
const VIDRIO_W = []; autoW.userData.cab.children.forEach((o) => { if (o.isMesh && o.material === ML.vidrio && o.position.x > 0.5) VIDRIO_W.push(o); });
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null; return { plano: planoActual, cam: camera.position.toArray().map((v) => +v.toFixed(2)), avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
