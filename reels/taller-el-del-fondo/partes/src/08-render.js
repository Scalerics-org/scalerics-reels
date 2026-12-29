// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const CAMV = () => camera.position.clone();
function palma(k, per, i, e, dir, frente) { const P = PALMAS[k], b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.setScalar(e); if (k.endsWith("I")) P.scale.x = -e; P.position.copy(manoPos(per, i)); orientar(P, dir, frente); P.translateY(-0.03 * e); }
const MADRE = ["P1", "P5", "Q1", "Q2", "Q3", "Q5"], ARRIBA = ["P3", "P4b", "Q1a", "Q2a", "Q4", "Q5a"], TARDE = ["Q5", "Q5m", "Q5a", "C"];
const ENLACES = [oscar, maxi, walter, graciela];
function luces(pa, alto) {   // alto: 0 abajo, 1 la grúa arriba
  const tarde = TARDE.includes(pa), g = pa === "Q2g", c = g ? 60 : 0, zc = alto > 0.02 ? -9 : pa === "P4" || pa === "P4o" ? ZL[3] + 3 : g ? 0 : 1;
  sol.color.setHex(tarde ? 0xffc98a : 0xfff6e6); sol.intensity = tarde ? 1.9 : 2.0; if (tarde) sol.position.set(c - 9, 8, zc + 8); else sol.position.set(c - 5, 12, zc + 7); if (g) sol.position.set(c - 3, 6, 9); sol.target.position.set(c, 0, zc);
  const R = alto > 0.02 ? 17 : 6; if (sol.shadow.camera.right !== R) { Object.assign(sol.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 0.5, far: 60 }); sol.shadow.camera.updateProjectionMatrix(); }
  relleno.position.set(c + 3, 3.5, zc + 12); relleno.target.position.set(c, 1, zc); relleno.color.setHex(tarde ? 0xffe6c8 : 0xf4f6ff); relleno.intensity = tarde ? 1.05 : 0.85;
  cielo.color.setHex(tarde ? 0xffe9cf : 0xf8faf6); cielo.intensity = tarde ? 1.65 : 1.6; scene.background.setHex(tarde ? 0xf6d9a8 : 0xa9cdea);
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], tab = pl[2] === "tab"; planoActual = pa;
  // ---- cámara ----
  if (!tab) ponerCam(["P1", "P5", "Q5"].includes(pa) ? lineal(pl[2], t) : catmull(pl[2], t), t, MADRE.includes(pa) || ARRIBA.includes(pa));
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  if (pa === "P3b") { camera.position.x += 0.62 * (t - T.p3b); }
  camera.updateMatrixWorld(true);
  const alto = cl((camera.position.y - 4) / 12); luces(pa, alto);
  // ---- el patio ----
  SET.visible = !tab && pa !== "Q2g"; PINTADO.visible = SET.visible && pa.startsWith("Q") || pa === "C"; GAN.visible = pa === "Q2g"; PAPEL.visible = pa === "P3b"; SET.userData.cartel.visible = SET.visible && alto < 0.3 && !ARRIBA.includes(pa);
  const P = tab || pa === "Q2g" ? {} : patio(t, pa); for (const k in AUTOS) ponerAuto(k, P[k]);
  FARO_O.emissiveIntensity = pa === "Q5a" && t >= T.faros ? 3 : 0.4; HAZ.visible = pa === "Q5a" && t >= T.faros;
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) for (const o of [b.mano, b.puno, b.sup1, b.codo, b.ante, b.bola]) o.visible = true; } BRAZO_T.g.visible = false; walter.campera.children[2].visible = !["P3b", "P4", "P4o", "Q3m", "Q3w"].includes(pa);
  for (const k in PALMAS) PALMAS[k].visible = false; for (const o of [LL_1, LL_1M, LL_W, LL_O, LL_M, LATA, TABM, PINZAS.o, PINZAS.m, PINZAS.w, PULGAR_O, MANO_G]) o.visible = false;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.raiz.rotation.set(0, 0, 0); per.poner(pr); } return pr; };
  if (!tab) {
    const po = ponerP(oscar, poseOscar(t, pa)), pm = ponerP(maxi, poseMaxi(t, pa)), pw = ponerP(walter, poseWalter(t, pa)); ponerP(graciela, poseGraciela(t, pa));
    MOCHILA.visible = TIRAS.visible = !!(pm && pm.mochila);
    // (r1) la llave: la argolla pinzada entre el índice y el pulgar; cuelga de ahí
    for (const [per, pr, k] of [[oscar, po, "o"], [maxi, pm, "m"], [walter, pw, "w"]]) if (pr && pr.llave) {
      const H = PINZAS[k], L = pr.llave, w = manoPos(per, 0), e = 1.3, c = CAMV().sub(w).setY(0).normalize(), der = V3(-c.z, 0, c.x).negate(); per.brazos[0].mano.visible = false; H.visible = true; H.scale.setScalar(e);
      const fx = V3(c.z, 0, -c.x).negate().multiplyScalar(0.94).add(V3(0, 0.34, 0)).normalize(), z = c.clone(), y = new THREE.Vector3().crossVectors(z, fx).normalize(); H.scale.set(e, y.y < 0 ? -e : e, e); H.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(fx, y, new THREE.Vector3().crossVectors(fx, y))); if (y.y < 0) H.scale.z = -e;
      H.position.set(0, 0, 0); H.updateMatrixWorld(true); { const q0 = H.localToWorld(PINZA_M.clone()); H.position.copy(w).sub(q0); } H.updateMatrixWorld(true);
      const p = H.localToWorld(V3(0.002, -0.002, 0.002)), osc = 0.1 * Math.sin(t * 5.5) * (per === maxi ? 0.4 : 1), r0 = 0.024 * L.scale.x, gi = Math.atan2(c.x, c.z) + (per === maxi ? 1.6 * Math.sin((t - T.p2) * 4.2) * (1 - sg(t, T.m3 + 0.4, T.m3 + 0.7)) : 0); L.visible = true; L.rotation.set(0, gi, osc, "YXZ"); L.position.copy(p).add(V3(0, -r0, 0));
    }
    if (po && po.pulgar > 0.3) { oscar.brazos[1].mano.visible = false; PULGAR_O.visible = true; PULGAR_O.scale.set(1.25, 1.25, 1.25); PULGAR_O.position.copy(manoPos(oscar, 1)); orientar(PULGAR_O, V3(-0.45, 0.8, -0.6), V3(0.15, 0.2, 1)); }
    if (po && po.tab) { const p = manoPos(oscar, 1), v = Math.max(0, po.tab - 1); oscar.brazos[1].mano.visible = oscar.brazos[1].puno.visible = false; TABM.visible = true; TABM.position.copy(p).add(V3(0, 0.3, 0)); TABM.lookAt(camera.position.x - 1.2 * v, camera.position.y, camera.position.z); TABM.rotateX(-0.12); TABM.position.set(0, 0, 0); TABM.updateMatrixWorld(true); { const q0 = TABM.localToWorld(TAB_M.clone()); TABM.position.copy(p).sub(q0); } { const b = oscar.brazos[1], L = (x, y, z) => oscar.cuerpo.localToWorld(V3(x, y, z)); for (const o of [b.sup1, b.codo, b.ante, b.bola]) o.visible = false; ponerBrazoLibre(BRAZO_T, L(-0.215, 0.44, 0), pa === "Q1o" ? L(-0.4, -0.02, 0.12) : L(-0.31, -0.13, 0.08), p, V3(0, 1, 0), V3(0, 0, 1)); BRAZO_T.mano.visible = BRAZO_T.puno.visible = false; } }   // (r1) la muñeca de la tablet, en la del brazo
    if (pm && pm.lata) { const p = manoPos(maxi, 1); maxi.brazos[1].mano.visible = false; LATA.visible = true; LATA.rotation.set(0.3, 0.0, 0.0); LATA.position.set(0, 0, 0); LATA.updateMatrixWorld(true); { const q0 = LATA.localToWorld(LATA_M.clone()); LATA.position.copy(p).sub(q0); } }   // (r1) la mano, por afuera
    if (pw && pw.empuja) { palma("wI", walter, 0, 1.3, V3(0, 1, 0), V3(1, 0, 0)); palma("wD", walter, 1, 1.3, V3(0, 1, 0), V3(1, 0, 0)); }
    if (pw && pw.capo > 0.6) { palma("wI", walter, 0, 1.3, V3(1, -0.02, -0.15), V3(0, -1, 0)); palma("wD", walter, 1, 1.3, V3(1, -0.02, 0.15), V3(0, -1, 0)); }
    else if (pw && pw.arriba > 0.3) { const h = CAMV(); palma("wI", walter, 0, 1.3, V3(0.15, 1, 0), h.clone().sub(manoPos(walter, 0))); palma("wD", walter, 1, 1.3, V3(-0.15, 1, 0), h.clone().sub(manoPos(walter, 1))); }
    if (pa === "Q2g") {   // la mano trae la llave 1, la cuelga y se va
      const a = eio(sg(t, T.q2g - 0.15, T.cuelga)), b = eio(sg(t, T.cuelga + 0.06, T.cuelga + 0.4)), G = V3(60 + GX(0), 1.5 + 0.085, 0.045), p = G.clone().add(V3(lerp(0.12, 0, a), lerp(0.06, 0.0, a) + 0.05 * Math.sin(Math.PI * a), lerp(0.4, 0, a))); LL_1.visible = true; LL_1.position.copy(p); const w = Math.max(0, t - T.cuelga); LL_1.rotation.set(0, 0, 0.22 * Math.exp(-w * 5) * Math.sin(w * 20));
      MANO_G.visible = b < 1; MANO_G.scale.set(-1.9, 1.9, 1.9); MANO_G.position.copy(p).add(V3(0.0 - 0.35 * b, -0.13 - 0.9 * b, 0.05 + 0.2 * b)); MANO_G.rotation.z = -0.35;
    }
  }
  // ---- pantallas ----
  ponerCelu(tab);
  if (tab) { ponerCam([0, 1.5, 3, 0, 1.5, 0, 40], t, true); camera.updateMatrixWorld(true); ponerCelu(true); if (pa === "Q1t") dibujarTapa(sg(t, T.tapa, T.tapa + 0.2)); else dibujarPatio(t - T.q2t, sg(t, T.uno, T.uno + 0.22)); }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  for (const L of [GL, ROT_, ET_H, ET_OK]) for (const k in L) L[k].visible = false; GUIA.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa, P);
  renderer.render(scene, camera);
}
// los faros del azul (Q5a): un cono de luz en el piso
// (r2) el brazo de la tablet: el codo abajo y la manga que llega a la mano
const BRAZO_T = crearBrazoLibre(ELENCO.oscar.piel, MARCA.navy2);
const HAZ_T = lienzo(128, 256, (x, w, h) => { x.fillStyle = "#000"; x.fillRect(0, 0, w, h); x.filter = "blur(9px)"; const g = x.createLinearGradient(0, h, 0, 0); g.addColorStop(0, "#fff"); g.addColorStop(0.45, "#999"); g.addColorStop(1, "#000"); x.fillStyle = g; x.beginPath(); x.moveTo(w * 0.32, h); x.lineTo(w * 0.68, h); x.lineTo(w * 0.94, 0); x.lineTo(w * 0.06, 0); x.fill(); });
const HAZ = new THREE.Mesh((() => { const s = new THREE.Shape(); s.moveTo(-0.7, 0); s.lineTo(0.7, 0); s.lineTo(1.5, 7); s.lineTo(-1.5, 7); s.closePath(); const g = new THREE.ShapeGeometry(s), q = g.attributes.position; for (let i = 0; i < q.count; i++) g.attributes.uv.setXY(i, 0.5 + q.getX(i) / 3.2, q.getY(i) / 7); return g; })(), new THREE.MeshBasicMaterial({ color: 0xfff0b0, transparent: true, opacity: 0.7, depthWrite: false, side: THREE.DoubleSide, alphaMap: HAZ_T })); HAZ.rotation.x = Math.PI / 2; HAZ.position.set(0, 0.03, ZL[4] + 2.05); scene.add(HAZ);
function globos(t, pa, P) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const habla = (k, per, t0, { sobre = 90, minY = 330, dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) hablar(GL[k], per, ent(t0 - 0.04), 1, dx, minY, 1860, sobre); };
  const dos = (k, per, t0, c, o = {}) => { habla(k + "a", per, t0, { ...o, hasta: t0 + c }); if (t >= t0 + c) { const e = 0.94 + 0.06 * bk(sg(t, t0 + c, t0 + c + 0.18)); if (t < (o.hasta ?? 99)) hablar(GL[k], per, e, 1, o.dx ?? 0, o.minY ?? 330, 1860, o.sobre ?? 90); } };
  // la etiqueta de la grúa: el dueño del auto del fondo, con guía al techo
  const etiqueta = (k, auto, ti) => { if (t < ti) return; const c = P[auto], [x, y] = enPantalla(V3(c.x + 0.2, 1.26 * S_AUTO, c.z)); const u = eo(sg(t, ti + 0.02, ti + 0.2)); ponerGuia(GUIA, 760, 372, x, y, u); ponerGlobo(ROT_[k], 1000, 372, ent(ti), null, 3); };
  if (pa === "P1") { habla("w1", walter, 0.0, { minY: lerp(560, 330, eio(sg(t, T.sube, T.sube + 0.16))), hasta: T.o2 - 0.05 }); habla("o2a", oscar, T.o2, { hasta: T.fr }); rot("fondo", T.fr, 1555); etiqueta("walter", "w", T.et); }
  if (pa === "P2") habla("m3", maxi, T.m3);
  if (pa === "P2o") habla("o4", oscar, T.o4);
  if (pa === "P3b") dos("w5", walter, T.w5, CORTE.w5);
  if (pa === "P4") habla("w6", walter, T.w6);
  if (pa === "P4o") habla("o7", oscar, T.o7);
  if (pa === "P4b") { rot("plata", T.rot, 640, 830); rot("plata2", T.plata2, 1040, 830); }
  if (pa === "P5") { dos("g8", graciela, T.g8, CORTE.g8, { hasta: T.g8 + LEN.g8 + 0.32 }); habla("o2a", oscar, T.o2b, { hasta: T.fr2 }); rot("fondo", T.fr2, 1555); etiqueta("graciela", "g", T.et2); }
  if (pa === "Q1") habla("w6", walter, T.w6b);
  if (pa === "Q1o") habla("o10", oscar, T.o10);
  if (pa === "Q2") { habla("w11", walter, T.w11, { hasta: T.o12 - 0.05 }); habla("o12", oscar, T.o12); }
  // (r1) cada hora, pegada al costado de SU auto; en Q4 se va con él
  if (pa === "Q2a" || pa === "Q4") ["w", "g", "s", "d", "o"].forEach((k, i) => {
    const c = P[k]; if (!c || c.z > 1.4) return; const q = AWc(c, 0.84, 0.75, 0.1), [x, y] = enPantalla(q), ts = pa === "Q4" ? { w: T.s1, g: T.s2, s: T.s3 }[k] ?? 99 : 99, ok = t >= ts + 0.04, g = ok ? ET_OK[k] : ET_H[k]; ponerGlobo(g, x + 6 + g.userData.W / 2, y, pa === "Q2a" ? ent(T.q2a + 0.02 + i * 0.04) : ok ? 0.94 + 0.06 * bk(sg(t, ts + 0.04, ts + 0.22)) : 1, null, 2);
  });
  if (pa === "Q3") { habla("w1", walter, T.w1b, { hasta: T.o2c - 0.05 }); habla("o2a", oscar, T.o2c); }
  if (pa === "Q3m") habla("w13", walter, T.w13);
  if (pa === "Q3k") habla("o14", oscar, T.o14);
  if (pa === "Q4") { rot("cero", T.rot2, 780, 890); rot("min", T.min, 1130, 890); }
  if (pa === "Q5") { habla("w1", oscar, T.o15, { hasta: T.m16 - 0.05 }); dos("o2", maxi, T.m16, CORTE.m16, { hasta: T.m16 + LEN.m16 + 0.15 }); }
  if (pa === "Q5m") habla("m17", maxi, T.m17);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); const gl = renderer.getContext(); gl.finish(); const ms = Math.round(performance.now() - a); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null; return { plano: planoActual, avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), gra: cab(graciela), dibujos: renderer.info.render.calls, ms }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
