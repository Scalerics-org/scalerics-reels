// ================= RENDER =================
// la mano que sostiene el celular (o la tablet) desde abajo: el puño debajo del borde inferior, el antebrazo sale por abajo
function sostener(mano, cel, s = 1.0, abajo = 0.07, lado = -0.035, zz = -0.012) {
  mano.visible = true; cel.updateMatrixWorld(true);
  mano.quaternion.copy(cel.getWorldQuaternion(new THREE.Quaternion())); mano.rotateZ(-0.15);
  mano.position.copy(cel.localToWorld(V3(lado, -abajo, zz))); mano.scale.setScalar(s);
}
const enManos = (obj, per, dy = 0.07, dz = 0.07, inc = -1.0, esc = 1.3) => { per.raiz.updateMatrixWorld(true); const a = per.brazos[0].mano.getWorldPosition(new THREE.Vector3()), b = per.brazos[1].mano.getWorldPosition(new THREE.Vector3()); obj.position.copy(a).add(b).multiplyScalar(0.5).add(V3(0, dy, 0)).add(V3(Math.sin(per.raiz.rotation.y), 0, Math.cos(per.raiz.rotation.y)).multiplyScalar(dz)); obj.rotation.set(inc, per.raiz.rotation.y, 0, "YXZ"); obj.scale.setScalar(esc); };
const enMano = (obj, per, i, off = V3(0, 0.06, 0)) => { per.raiz.updateMatrixWorld(true); obj.position.copy(per.brazos[i].mano.getWorldPosition(new THREE.Vector3())).add(off); };
// la hora del reloj de pared en cada momento
function horaReloj(t) {
  const hm = (a, b, u) => lerp(a, b, u);
  if (t < T.p2) return 9 * 60 + 40;
  if (t < T.p2g) return hm(10 * 60, 12 * 60 + 30, eio(sg(t, T.p2 + 0.05, T.p2g - 0.05)));
  if (t < T.p2d) return 12 * 60 + 30;
  if (t < T.p2r) return 15 * 60 + 40;
  if (t < T.p3) return hm(15 * 60 + 40, 18 * 60 + 5, eio(sg(t, T.p2r + 0.05, T.rot1 + 0.7)));
  if (t < P2) return 18 * 60 + 10;
  if (t < T.q2) return 9 * 60 + 40;
  if (t < T.q3) return 10 * 60;
  if (t < T.q4) return 10 * 60 + 42;
  return 18 * 60 + 10;
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const PORT = VERM === "portada";
  const pl = PORT ? PLANOS.find((p) => p[0] === "P1") : planoEn(t); planoActual = pl[0];
  const pa = PORT ? "P1" : planoActual;
  const tt = PORT ? 1.2 : t;   // (r1) la portada: el auto arriba, la rueda sacada, Maxi con la linterna
  const enOficina = ["P1v", "Q3i", "Q3w"].includes(pa);
  // ---- la luz: en la oficina el sol (y su sombra) siguen a la mesa ----
  if (enOficina) { sol.position.set(OFX + 3.5, 9, -9); sol.target.position.set(OFX + 0.3, 0.6, -0.5); } else { sol.position.set(4, 9, -11); sol.target.position.set(0.5, 0.6, -1.5); }
  // ---- autos y elevador ----
  const wArriba = !parte2 || ["Q1", "Q1p", "Q1o", "Q1f", "Q1t"].includes(pa);
  autoW.visible = pa !== "Q2"; autoW.rotation.set(0, 0, 0); autoW.userData.puerta.rotation.y = 0;
  if (wArriba) autoW.position.set(LX, CAR_Y, LZ); else autoW.position.set(CAR_P.x, 0, CAR_P.z);
  FRENO.visible = ARCO.visible = wArriba; autoW.userData.ruedaSacada.visible = !wArriba; RUEDA_SUELTA.visible = wArriba;
  const gArriba = parte2 && ["Q3t", "Q4", "Q4o", "Q4i", "Q4w", "Q4c", "C"].includes(pa);
  autoG.visible = gArriba || ["P2g", "Q2"].includes(pa);   // (en P2d Graciela ya se fue)
  if (gArriba) { autoG.position.set(LX, CAR_Y, LZ); autoG.rotation.set(0, 0, 0); } else { autoG.position.set(3.2, 0, -8.0); autoG.rotation.set(0, -Math.PI / 2, 0); }
  autoD.visible = pa === "P2d"; { const llega = eo(sg(tt, T.p2d - 0.35, T.p2d + 0.15)), sale = Math.pow(sg(tt, T.p2d + 0.45, T.p2r + 0.25), 2); autoD.position.set(lerp(-4.5, 1.9, llega) + 6 * sale, 0, -8.3); autoD.rotation.set(0, Math.PI / 2, 0); for (const r of autoD.userData.ruedas) r.rotation.x = autoD.position.x * 3.3; }
  ponerElevador(wArriba || gArriba ? H_ELEV : 0, wArriba || gArriba ? 0.85 : 0.0);
  // ---- el reloj ----
  { const m = horaReloj(tt); RELOJ.userData.poner(Math.floor(m / 60), m % 60, (tt * 60 * (en(tt, T.p2, T.p2g) || en(tt, T.p2r, T.p3) ? 0 : 1)) % 60); }
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  for (const o of [ORDEN, BOLETA, LINTERNA, HAZ, celO, celW, tabletO, manoW, manoM, manoO, BRILLO, PULGAR]) o.visible = false;
  manoW.userData.pulgar.visible = true;
  FOCO.intensity = 0;
  for (const m of [manoW, manoM, manoO]) m.scale.setScalar(1);
  sillaW.visible = sillasC[0].visible = sillasC[1].visible = true;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); } };
  const enTaller = !enOficina;
  if (enTaller) {
    if (["P1n", "P1e", "Q1o", "P3o", "P3w", "P3p", "P3l", "P3u", "Q4", "Q4o", "Q4i", "Q4c", "C", "Q4w"].includes(pa)) ponerP(oscar, poseOscar(tt, pa));
    if (["P1", "P1p", "P1m", "Q1", "Q1p", "Q1f", "Q1o", "P2g", "Q2", "P3o", "P3w", "P3p", "P3l", "P3u", "Q4", "Q4w", "Q4c"].includes(pa)) ponerP(maxi, poseMaxi(tt, pa));   // (r2) sin Maxi en el cierre (quedaba cortado en el borde)
    if (["FL", "P3", "P3o", "P3w", "P3p", "P3c", "P3l", "P3u", "Q4", "Q4o", "Q4w", "Q4c"].includes(pa)) ponerP(walter, poseWalter(tt, pa));
    if (pa === "P2g" || pa === "Q2") {
      const pr = BASE(GRA_V.x, GRA_V.z, 0.15, tt); pr.y = 0.12;
      Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0.2, y: 0, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.55, ang: 0.3 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.04 } });
      pr.cabeza = { giro: 0.12, asiente: 0.0, ladea: 0.08 };
      if (pa === "P2g" && tt > T.m6 + 0.2) Object.assign(pr, { boca: { sonrisa: 0.0, abierta: 0, ancho: 0.92 }, cejas: { alto: 0.35, ang: 0.5 } });   // (r1) no se da vuelta: pone cara de "uh"
      ponerP(graciela, pr);
    }
    // (final) sin Daniel adentro: la cabina con vidrios oscuros (ver t-mundo)
  } else {
    if (pa === "Q3w") {
      ponerP(walter, poseWalter(tt, pa));
      comp1.raiz.visible = comp2.raiz.visible = true;
      const c1 = BASE(OFX - 0.55, 0.62, Math.PI + 0.15, tt); c1.sentado = 1; c1.y = -0.1; c1.manoI = [0.24, 0.1, 0.36]; c1.manoD = [-0.24, 0.1, 0.36]; c1.codoI = [0.8, -0.7, -0.2]; c1.codoD = [-0.8, -0.7, -0.2]; comp1.poner(c1);
      const c2 = BASE(OFX + 0.55, 0.62, Math.PI - 0.15, tt); c2.sentado = 1; c2.y = -0.1; c2.manoI = [0.24, 0.1, 0.36]; c2.manoD = [-0.24, 0.1, 0.36]; c2.codoI = [0.8, -0.7, -0.2]; c2.codoD = [-0.8, -0.7, -0.2];
      if (pa === "Q3w") { const u = eio(sg(tt, T.w15 + 0.1, T.w15 + 0.35)); c2.cabeza = { giro: -0.55 * u, asiente: 0.05, ladea: 0.02 }; }
      comp2.poner(c2);
    }
  }
  // ---- utilería en las manos ----
  if (maxi.raiz.visible && ["P1", "P1p", "Q1", "Q1p", "P1m"].includes(pa) || (pa === "Q1o" && maxi.raiz.visible && tt < T.q1f - 0.4)) {
    // la linterna en la izquierda de Maxi; el haz y la luz focal sobre la pinza (en P1m la apaga)
    maxi.raiz.updateMatrixWorld(true);
    const h = maxi.brazos[0].mano.getWorldPosition(new THREE.Vector3());
    const fr = PASTILLA_W(); LINTERNA.visible = true;
    const dir = fr.clone().sub(h).normalize();
    LINTERNA.position.copy(h).addScaledVector(dir, 0.04); LINTERNA.quaternion.setFromUnitVectors(V3(0, 1, 0), dir);
    if (pa !== "P1m") {
      const a = LINTERNA.localToWorld(V3(0, 0.08, 0)), Lh = a.distanceTo(fr) * 0.98;
      HAZ.visible = true; HAZ.position.copy(a).addScaledVector(dir, Lh / 2); HAZ.quaternion.setFromUnitVectors(V3(0, -1, 0), dir); HAZ.scale.set(1, Lh, 1);
      FOCO.intensity = 1.3; FOCO.position.copy(a); FOCO.target.position.copy(fr); FOCO.target.updateMatrixWorld();
    }
  }
  if (oscar.raiz.visible && ["P1", "Q1"].includes(pa)) { ORDEN.visible = true; enMano(ORDEN, oscar, 0, V3(0.0, 0.07, 0.02)); ORDEN.rotation.set(-0.5, oscar.raiz.rotation.y - 0.2, 0.15, "YXZ"); }
  if (walter.raiz.visible && pa === "FL") { BOLETA.visible = true; enMano(BOLETA, walter, 1, V3(0, 0.12, 0.03)); BOLETA.rotation.set(0.05, walter.raiz.rotation.y, -0.06, "YXZ"); }
  // el celular de Óscar en la oreja (P1n, P3l, P3u)
  if (oscar.raiz.visible && (pa === "P1n" || pa === "P3l" || pa === "P3u")) {
    celO.visible = true; oscar.raiz.updateMatrixWorld(true); dibujarLlamaO();
    const sd = 1, ore = oscar.cabeza.localToWorld(V3(0.34 * sd, 0.27, 0.06)), mI = oscar.brazos[0].mano.getWorldPosition(new THREE.Vector3());   // (r2) la oreja del lado de cámara
    const k = sg(mI.distanceTo(ore), 0.12, 0.3); celO.position.copy(ore).lerp(mI.clone().add(V3(0, 0.05, 0)), k);
    // (r2) la pantalla hacia afuera de la oreja (se ve de frente, no de canto)
    { const hc = oscar.cabeza.localToWorld(V3(0, 0.27, 0)), zA = celO.position.clone().sub(hc).normalize(), yA = V3(0, 1, 0).addScaledVector(zA, -zA.y).normalize(), xA = new THREE.Vector3().crossVectors(yA, zA); celO.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xA, yA, zA)); celO.rotateX(-0.25); }
    celO.scale.setScalar(1.25);
  }
  // el celular de Walter en su mano derecha (P3l, P3u: vibra; corta)
  if (walter.raiz.visible && (pa === "P3l" || pa === "P3u") && tt >= T.vibW - 0.05 && tt < T.p3u + 0.45) {
    celW.visible = true; enMano(celW, walter, 1, V3(0, 0.08, 0.02)); celW.rotation.set(-0.7, walter.raiz.rotation.y, 0, "YXZ"); celW.scale.setScalar(1.3);
    if (en(tt, T.vibW, T.vibW + 0.5)) celW.rotation.z = 0.05 * Math.sin(tt * 90);
    dibujarEntrante(tt >= T.corta, -1);
  }
  // la tablet de mano: Maxi la levanta hacia la rueda (Q1f); Óscar la tiene y la gira (Q4)
  if (maxi.raiz.visible && (pa === "Q1f" || (pa === "Q1o" && tt > T.q1f - 0.4))) { tabletO.visible = true; enManos(tabletO, maxi, 0.0, 0.03, 0.05, 1.0); tabletO.rotation.y += Math.PI; dibujarVisor(tt >= T.foto ? 1 : 0); }
  if (oscar.raiz.visible && (pa === "Q4o" || pa === "Q4i" || pa === "Q4c" || (pa === "Q4" && tt >= T.q4o - 0.3))) {
    tabletO.visible = true; enManos(tabletO, oscar, pa === "Q4i" ? 0.27 : 0.12, 0.06, -0.25, 1.35);   // (r2) más grande; (final) en el inserto las manos quedan debajo del borde
    const gira = pa === "Q4i" ? 1 : pa === "Q4o" ? eio(sg(tt, T.o17 - 0.1, T.o17 + 0.12)) : pa === "Q4c" ? 1 - eio(sg(tt, T.o19 + 0.2, T.o19 + 0.6)) : 0;
    tabletO.rotation.y += Math.PI + gira * (-Math.PI * 0.62); dibujarRegistro();
  }
  // ---- la tablet del atril: solo en la parte 2 (en la parte 1 el sistema no existe) ----
  tabletBanco.position.set(BANCO.x - 0.32, BANCO.alto, BANCO.z + 0.1); tabletBanco.rotation.set(0, -0.3, 0);
  tabletBanco.visible = parte2;
  if (parte2 && pa !== "Q1t") { if (tt >= T.panel) dibujarPanel(3); else dibujarAprobadoBanco(sg(tt, T.dingT - 0.05, T.dingT + 0.25)); }
  // ---- la oficina: el celular de Walter en la mesa (boca abajo en P1v, boca arriba en Q3) ----
  if (pa === "P1v" || pa === "Q3i") {
    celW.visible = true; celW.scale.setScalar(1);
    const x0 = OFX + 0.12, z0 = -0.26;
    if (pa === "P1v") {
      // vibra de a saltitos y se corre solo: dos rachas (función del tiempo)
      const r1 = en(tt, T.vib, T.vib + 0.42), r2b = en(tt, T.vib + 0.6, T.vib + 1.02);
      const corre = 0.012 * sg(tt, T.vib, T.vib + 0.42) + 0.014 * sg(tt, T.vib + 0.6, T.vib + 1.02);
      const tiembla = r1 || r2b ? Math.sin(tt * 95) * 0.0025 : 0;
      celW.position.set(x0 + corre + tiembla, MESA.y + 0.025 + 0.0068, z0); celW.rotation.set(Math.PI / 2, 0, 0.1 + (r1 || r2b ? Math.sin(tt * 70) * 0.03 : 0) + corre * 3);
      BRILLO.visible = true; BRILLO.position.set(celW.position.x, MESA.y + 0.0262, z0); BRILLO.rotation.set(-Math.PI / 2, 0, -celW.rotation.z);
      BRILLO.material.opacity = r1 || r2b ? 0.8 + 0.2 * Math.sin(tt * 30) : 0.25;
    } else {
      celW.position.set(x0, MESA.y + 0.025 + 0.0068, z0); celW.rotation.set(-Math.PI / 2, 0, Math.PI + 0.08, "XYZ");
      if (false) { if (tt < T.notiW) { const { x } = pantWT.userData; if (!yaDib(pantWT, "apag")) { x.fillStyle = "#0b1220"; x.fillRect(0, 0, 600, 1200); pantWT.needsUpdate = true; } } else dibujarChat(0); }
      else dibujarChat(tt >= T.aprobado ? 2 : tt >= T.aprueba ? 1 : 0, pu(sg(tt, T.aprueba - 0.15, T.aprueba + 0.45)));
    }
  }
  // (final) Q3w: el celular en la mano de Walter sobre la mesa, inclinado hacia él (se ve el dorso: aprueba a escondidas)
  if (pa === "Q3w" && walter.raiz.visible) { celW.visible = true; celW.scale.setScalar(1.2); celW.position.set(OFX - 0.02, MESA.y + 0.025 + 0.0068, -0.12); celW.rotation.set(-Math.PI / 2, 0, Math.PI + 0.25, "XYZ"); dibujarChat(2); }   // (final) en la mesa, delante de él, con "Aprobado ✓"
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t);
  camera.updateMatrixWorld(true);
  const ent0 = (a) => 0.04 * (1 - eo(sg(t, a, a + 0.5)));
  if (pl[2] === "mesa") {
    const c = celW.position; const u = eo(sg(t, T.p1v, T.p1n));
    ponerCam([lerp(c.x + 0.08, c.x + 0.06, u), lerp(MESA.y + 0.49, MESA.y + 0.43, u), lerp(c.z + 0.2, c.z + 0.16, u), c.x, MESA.y + 0.02, c.z, 36], t, true);
  }
  if (pl[2] === "llamada") {
    celW.visible = true; celW.scale.setScalar(1); celW.position.set(WAL_3.x + 0.25, 1.0, WAL_3.z + 0.35); celW.rotation.set(-0.35, 0.3, 0, "YXZ");
    dibujarEntrante(t >= T.corta, -1);
    camPantalla(celW, V3(0, 0, 0.007), V3(0, 0, 1), 0.152, 0.64, 40, t, ent0(pl[1]));
    // (r1) la mano envuelve el borde izquierdo (atrás del celular) y el pulgar 3D entra y toca el rojo
    sostener(manoW, celW, 0.5, 0.035, -0.052, -0.016); manoW.userData.pulgar.visible = false;
    { celW.updateMatrixWorld(true); const btn = V3((BTN_ROJO.x / 600 - 0.5) * 0.071, (0.5 - BTN_ROJO.y / 1200) * 0.146, 0); const d = V3(0.8, 0.6, 0);
      const toca = eio(sg(t, T.corta - 0.3, T.corta)) * (1 - eio(sg(t, T.corta + 0.18, T.corta + 0.45)));
      const tip = btn.clone().addScaledVector(d, -0.032 * (1 - toca)); tip.z = 0.0075 + 0.011 + 0.008 * (1 - toca);
      PULGAR.visible = true; PULGAR.quaternion.copy(celW.getWorldQuaternion(new THREE.Quaternion())); PULGAR.rotateZ(Math.atan2(-d.x, d.y));
      PULGAR.position.copy(celW.localToWorld(tip)); PULGAR.position.sub(V3(0, 0.02, 0).applyQuaternion(PULGAR.quaternion)); }
  }
  if (pl[2] === "tabletO") {
    // (final) la orden aparece en la tablet del atril del banco (apoyada, no flota)
    dibujarOrden(t >= T.enviado ? 2 : t >= T.envia ? 1 : 0, sg(t, T.cargaFoto, T.cargaFoto + 0.35), pu(sg(t, T.envia - 0.15, T.envia + 0.45)), pantBancoT);
    tabletBanco.updateMatrixWorld(true); { const piv = tabletBanco.userData.pivote, [, H] = tabletBanco.userData.tam; camPantalla(piv, V3(0, H / 2 + 0.012, 0.0065), V3(0, 0, 1), H, 0.64, 40, t, 0.06 * (1 - eo(sg(t, pl[1], pl[1] + 0.6)))); }
    // (r2) sin mano: la del borde se leía como un palito con una bolita
  }
  if (pl[2] === "visor") {
    // (r1) por encima del hombro derecho de Maxi: la tablet con la pastilla en el visor llena la mitad del cuadro
    tabletO.updateMatrixWorld(true); maxi.raiz.updateMatrixWorld(true); const c = tabletO.localToWorld(V3(0, 0, 0)), g = maxi.raiz.rotation.y, h = maxi.cabeza.getWorldPosition(new THREE.Vector3());
    const der = V3(-Math.cos(g), 0, Math.sin(g)), atras = V3(-Math.sin(g), 0, -Math.cos(g));
    const k = eo(sg(t, pl[1], pl[1] + 0.6)), p = c.clone().addScaledVector(atras, lerp(0.86, 0.78, k)).addScaledVector(der, 0.04).add(V3(0, 0.12, 0));   // (final) detrás de la tablet, a la derecha de la cabeza (la cabeza queda fuera de cuadro)
    ponerCam([p.x, p.y, p.z, c.x, c.y, c.z, 34], t, true);
  }
  if (pl[2] === "chat") { celInsertoChat(t, pl[1]); }
  if (pl[2] === "banco") {
    tabletBanco.updateMatrixWorld(true);
    const piv = tabletBanco.userData.pivote, [, H] = tabletBanco.userData.tam;
    const k = eio(sg(t, T.panel - 0.1, T.panel + 0.3));
    camPantalla(piv, V3(0, H / 2 + 0.012, 0.0065), V3(0, 0, 1), H, lerp(0.56, 0.64, k), 40, t, 0.05 * (1 - eo(sg(t, pl[1], pl[1] + 0.4))));
  }
  if (pl[2] === "registro") {
    // (final) la tablet en las manos de verdad de Óscar (girada hacia Walter); la cámara sobre la pantalla, la tablet un poco más abajo
    camPantalla(tabletO, V3(0, 0.03, 0.0075), V3(0, 0, 1), 0.33 * 1.35, 0.6, 40, t, ent0(pl[1]));
  }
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
    const habla = (k, per, t0, { sobre = 110, dual = false, minY = 250, dx = 0, hasta = 99, desde = -99 } = {}) => { if (t >= t0 - 0.04 && t < hasta && t >= desde) { const [g, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(g, per, e, 1, dx, minY, 1860, sobre); } };
    const MINY1 = 560;   // con TALLERES MECÁNICOS arriba
    if (pa === "P1" || pa === "P1p") { habla("m1", maxi, T.m1, { minY: MINY1, hasta: T.pas - 0.18 }); if (t >= T.pas - 0.18 && t < T.m1 + LEN.m1 + 0.1) techo(GL.m1c, 1, null, 560); if (t >= T.pas) { rot("pas", T.pas, 1610); guia(0, T.pas, 540, 1610 - ROT_.pas.userData.H / 2 - 6, PASTILLA_W()); } }
    if (pa === "Q1" || pa === "Q1p") { habla("m1b", maxi, T.m1b, { hasta: T.pasb - 0.18 }); if (t >= T.pasb - 0.18 && t < T.m1b + LEN.m1 + 0.1) techo(GL.m1c, 1, null, 215); if (t >= T.pasb) { rot("pasb", T.pasb, 1610); guia(0, T.pasb, 540, 1610 - ROT_.pasb.userData.H / 2 - 6, PASTILLA_W()); } }
    if (pa === "P1n") habla("o2", oscar, T.o2, { sobre: 140 });
    if (pa === "P1m") habla("m3", maxi, T.m3, { sobre: 140 });
    if (pa === "FL") habla("w4", walter, T.w4, { sobre: 140 });
    if (pa === "P1e") habla("o5", oscar, T.o5, { sobre: 190 });
    if (pa === "P2g") { if (t < T.m6 - 0.02) habla("gr", graciela, T.gr, { sobre: 120 }); else habla("m6", maxi, T.m6, { sobre: 100 }); }
    if (pa === "P2d" && t >= T.dan - 0.04) { autoD.updateMatrixWorld(true); const ven = autoD.localToWorld(V3(-(autoD.userData.W / 2), 1.02, autoD.userData.zA - 0.38)); const [x1, y1] = enPantalla(ven); ponerGlobo(GL.dan, x1, y1 - 260, ent(T.dan - 0.04), [x1, y1 - 20], 1); }   // la cola a la ventanilla del conductor   // (r1) la camioneta de Daniel: "¿Hay lugar?"
    if (pa === "P2r") { rot("p2", T.rot1, 1560); guia(0, T.rot1, 540, 1560 - ROT_.p2.userData.H / 2 - 6, V3(COL[1], 1.15, LZ + 0.15)); }   // (r2) la guía a la columna del elevador
    if (pa === "P3") habla("w7", walter, T.w7, { dual: true, sobre: 140 });
    if (pa === "P3a") habla("w7", walter, T.w7, { dual: true });
    if (pa === "P3o") habla("o8", oscar, T.o8, { sobre: 140 });
    if (pa === "P3w") habla("w9", walter, T.w9, {});
    if (pa === "P3c") habla("w10", walter, T.w10, { sobre: 140 });
    if (pa === "P3i" && t >= T.w11 - 0.04) { const [g, e] = fase("w11", T.w11); techo(g, e, null, 200); }
    if (pa === "P3u") habla("w11", walter, T.w11, { dual: true });
    if (pa === "Q1o") habla("o13", oscar, T.o13, { sobre: 140 });
    if (pa === "Q1t") rot("q1", T.rotQ1, 275);
    if (pa === "Q2") { if (t < T.m14 - 0.02) habla("grb", graciela, T.grb, { sobre: 120 }); else habla("m14", maxi, T.m14, { sobre: 100 }); }
    if (pa === "Q3w") habla("w15", walter, T.w15, { sobre: 140 });
    if (pa === "Q3t") rot("q3", T.rotQ3, 1690);
    if (pa === "Q4") habla("w16", walter, T.w16, { dual: true });
    if (pa === "Q4o" && t >= T.o17 - 0.04) hablar(GL.o17a, oscar, ent(T.o17 - 0.04), 1, 0, 250, 1860, 140);   // (r2) en Q4o solo "Vos."
    if (pa === "Q4i") techo(GL.o17, 1, null, 150);   // (r2) la segunda línea entra con el corte
    if (pa === "Q4w") habla("w18", walter, T.w18, { dual: true, sobre: 140 });
    if (pa === "Q4c") habla("o19", oscar, T.o19, { sobre: 140 });
  }
  renderer.render(scene, camera);
}
// Q3i · el chat en el celular de Walter (boca arriba en la mesa): push-in, [Aprobar] → "Aprobado ✓"
function celInsertoChat(t, t0) {
  celW.visible = true; celW.updateMatrixWorld(true);
  camPantalla(celW, V3(0, 0, 0.007), V3(0, 0, 1), 0.152, 0.7, 40, t, 0.05 * (1 - eo(sg(t, t0, t0 + 0.6))));
}
const CAM_PORTADA = [-0.05, 1.35, 2.0, -2.05, 1.45, -2.3, 50];   // (r1) el auto arriba con la rueda sacada, Maxi con la linterna
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.getWorldPosition(new THREE.Vector3())).map((v) => Math.round(v)) : null; return { plano: planoActual, cam: camera.position.toArray().map((v) => +v.toFixed(2)), avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), past: enPantalla(PASTILLA_W()).map(Math.round) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
