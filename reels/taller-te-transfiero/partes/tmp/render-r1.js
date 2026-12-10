// ---- manos de inserto: el dedo que toca un punto de una pantalla (la punta exacta sobre el botón) ----
function tocar(mano, obj, local, u, sal, off, rz = 0.4) {
  if (u <= 0 || sal >= 1) return;
  mano.visible = true; obj.updateMatrixWorld(true);
  const btn = obj.localToWorld(local.clone());
  mano.quaternion.copy(camera.quaternion); mano.rotateZ(rz);
  const punta = mano.userData.punta.clone().applyQuaternion(mano.quaternion);
  const q = obj.getWorldQuaternion(new THREE.Quaternion());
  mano.position.copy(btn).sub(punta).addScaledVector(off.clone().applyQuaternion(q), (1 - u) + sal * 1.2);
}
// la mano que sostiene el celular desde abajo (el puño debajo del borde inferior, el antebrazo sale por abajo)
function sostener(mano, cel, s = 1.0) {
  mano.visible = true; cel.updateMatrixWorld(true);
  mano.quaternion.copy(cel.getWorldQuaternion(new THREE.Quaternion())); mano.rotateZ(-0.15);
  mano.position.copy(cel.localToWorld(V3(-0.035, -0.07, -0.012))); mano.scale.setScalar(s);
}
const celLocal = (yLienzo, xLienzo = 300) => V3((xLienzo / 600 - 0.5) * 0.071, (0.5 - yLienzo / 1200) * 0.146, 0.0075);
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const PORT = VERM === "portada";
  const pl = planoEn(t); planoActual = pl[0];
  const pa = PORT ? "P1b" : planoActual;
  const tt = PORT ? T.agarra + 0.35 : t;
  // ---- pizarra ----
  dibujarPizarra(...pizEstado(tt));
  // ---- autos ----
  autoW.visible = ["P1", "P1o", "P1b", "P1k", "P1r", "P2a", "Q1", "Q1t", "Q1b", "Q1w", "Q1p", "Q1k", "Q1r"].includes(pa);
  autoW.position.set(CAR_P.x, 0, CAR_P.z); autoW.rotation.set(0, Math.PI, 0); autoW.userData.puerta.rotation.y = 0;
  if (pa === "P2a") { const u = sg(tt, T.p2a - 0.1, T.p2b + 0.2); const z = lerp(CAR_P.z, -9.6, eio(u) * 0.55 + u * 0.45); autoW.position.set(CAR_P.x, 0, z); autoW.rotation.y = Math.PI + 0.9 * sg(z, -6.5, -9.2); for (const r of autoW.userData.ruedas) r.rotation.x = -tt * 12; }
  autoG.visible = pa === "P2c"; autoG.position.set(3.2, 0, -8.0); autoG.rotation.set(0, -Math.PI / 2, 0);
  autoD.visible = pa === "P2e" || pa === "Q2d"; autoD.position.set(0.0, 0, -8.0); autoD.rotation.set(0, -Math.PI / 2, 0);
  furgon.visible = ["P4", "P4h"].includes(pa); furgon.position.set(1.2, 0, -8.0); furgon.rotation.set(0, Math.PI / 2, 0);
  ponerElevador(0, 0.85);
  silla.visible = false;
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; }
  for (const o of [LLAVE, ORDEN, FACTURA, CARPETA, MARCADOR, MATE, LIBRETA, BIROME, celO, celW, celD, celH, tabletO, manoDedoO, manoDedoW, manoDedoD, manoW, manoD, manoO, manoH, manoM]) o.visible = false;
  for (const m of [manoW, manoD, manoO, manoH, manoM]) m.scale.setScalar(1);
  LIB_BOLS.visible = true;
  const conO = ["P1", "P1o", "P1b", "P1r", "P3o", "P4", "P4h", "P4o", "Q1", "Q1b", "Q1r", "Q3t", "Q4", "C"].includes(pa);
  const conW = ["P1", "P1o", "P1b", "P1r", "Q1", "Q1b", "Q1r"].includes(pa);
  const conH = ["P4", "P4h", "P4l", "P4u", "Q4", "Q4h"].includes(pa);
  const conM = ["P3", "Q3"].includes(pa);
  if (conO) { oscar.raiz.visible = true; oscar.poner(poseOscar(tt, pa)); }
  if (conW) { walter.raiz.visible = true; walter.poner(poseWalter(tt, pa)); }
  if (conH) { hugo.raiz.visible = true; hugo.poner(poseHugo(tt, pa)); }
  if (conM) { maxi.raiz.visible = true; maxi.poner(poseMaxi(tt, pa)); }
  if (pa === "P2c") { graciela.raiz.visible = true; const pr = BASE(GRA_V.x, GRA_V.z, 0.25, tt); pr.y = 0.12; Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.45 }, cejas: { alto: 0.45, ang: 0.15 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.08 } }); pr.manoD = [-0.36, 0.5, 0.18]; pr.codoD = [-1, -0.2, 0]; pr.cabeza = { giro: 0.05, asiente: 0.0, ladea: 0.06 }; bocaVoz(pr, tt, T.g5, ENV.g5, 0.7); graciela.poner(pr); }
  if (pa === "P2e") { daniel.raiz.visible = true; const pr = BASE(DAN_V.x, DAN_V.z, -0.25, tt); pr.y = 0.12; Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.4 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.65, abierta: 0, ancho: 1.06 } }); pr.manoI = [0.4, 0.55, 0.16]; pr.codoI = [1, -0.2, 0]; bocaVoz(pr, tt, T.d6, ENV.d6, 0.7); daniel.poner(pr); }
  // ---- la llave en el plano a dos: un solo objeto (llave · piolín · cartón) que no salta ----
  if (walter.raiz.visible && oscar.raiz.visible) {
    const q = pa.startsWith("Q1");
    oscar.raiz.updateMatrixWorld(true); walter.raiz.updateMatrixWorld(true);
    const hO = oscar.brazos[1].mano.getWorldPosition(new THREE.Vector3()).add(V3(0, -0.02, 0));
    const hW = walter.brazos[1].mano.getWorldPosition(new THREE.Vector3()).add(V3(0, -0.02, 0));
    const tA = q ? T.da : T.agarra, tS = q ? T.da + 0.05 : T.suelta;
    const cuelga = hO.clone().add(V3(-0.035, -0.1, 0));   // el cartón cuelga de la llave
    const g = eio(sg(tt, tA - 0.15, tA)), r = eio(sg(tt, tS, tS + 0.15));
    const pT = cuelga.clone().lerp(hW, g);
    const pK = hO.clone().lerp(hW.clone().add(V3(0.0, -0.1, 0)), r);   // suelta: la llave cae colgando del cartón
    LLAVE.visible = true; ponerLlave(pK, pT.clone().lerp(hW, r), PORT ? 2.3 : 1.15);
    if (!q && tt < T.p1k) { ORDEN.visible = true; const hI = oscar.brazos[0].mano.getWorldPosition(new THREE.Vector3()); ORDEN.position.copy(hI).add(V3(0.0, 0.06, 0.02)); ORDEN.rotation.set(-0.5, oscar.raiz.rotation.y - 0.2, 0.15, "YXZ"); }
  }
  // ---- Hugo: la factura, la libreta y la birome ----
  if (hugo.raiz.visible) {
    hugo.raiz.updateMatrixWorld(true);
    const conLib = ["P4l", "P4u"].includes(pa);
    const t9 = pa === "Q4" ? T.h9b : T.h9;
    if ((pa === "P4h" || pa === "Q4") && tt >= t9 - 0.25) {
      FACTURA.visible = true;
      const hD = hugo.brazos[1].mano.getWorldPosition(new THREE.Vector3()), hOI = oscar.brazos[0].mano.getWorldPosition(new THREE.Vector3());
      const k = pa === "Q4" ? 0 : eio(sg(tt, t9 + 0.3, t9 + 0.5));
      FACTURA.position.lerpVectors(hD.clone().add(V3(0, 0.08, 0)), hOI.clone().add(V3(0, 0.08, 0.02)), k);
      FACTURA.rotation.set(-0.3, lerp(hugo.raiz.rotation.y, oscar.raiz.rotation.y, k), 0, "YXZ");
    }
    if (conLib) {
      LIB_BOLS.visible = false; LIBRETA.visible = true; BIROME.visible = true;
      const hI = hugo.brazos[0].mano.getWorldPosition(new THREE.Vector3()), hD = hugo.brazos[1].mano.getWorldPosition(new THREE.Vector3());
      LIBRETA.position.copy(hI).add(V3(0, 0.07, 0.0)); LIBRETA.rotation.set(-0.55, hugo.raiz.rotation.y - 0.25, 0, "YXZ");
      BIROME.position.copy(hD).add(V3(0, 0.05, 0)); BIROME.rotation.set(-0.6, hugo.raiz.rotation.y, 0.6, "YXZ");
      dibujarLibreta(pa === "P4u" ? 1 : 0, 0);
    }
  }
  // ---- Maxi: el mate ----
  if (maxi.raiz.visible) { maxi.raiz.updateMatrixWorld(true); MATE.visible = true; MATE.position.copy(maxi.brazos[0].mano.getWorldPosition(new THREE.Vector3())).add(V3(0, 0.02, 0)); MATE.rotation.set(0, maxi.raiz.rotation.y, 0); MATE.scale.setScalar(1.1); }
  // ---- el celular de Óscar en Q4 (en la mano, se ve antes del inserto) ----
  if (oscar.raiz.visible && pa === "Q4") { celO.visible = true; oscar.raiz.updateMatrixWorld(true); celO.position.copy(oscar.brazos[1].mano.getWorldPosition(new THREE.Vector3())).add(V3(0, 0.08, 0)); celO.rotation.set(-0.45, oscar.raiz.rotation.y - 0.3, 0, "YXZ"); celO.scale.setScalar(1.25); dibujarTransferir(0); } else celO.scale.setScalar(1);
  // ---- la tablet del banco (en el atril) ----
  tabletBanco.position.set(BANCO.x - 0.32, BANCO.alto, BANCO.z + 0.1); tabletBanco.rotation.set(0, -0.3, 0);
  if (parte2) {
    if (pa === "Q1" || pa === "Q1t") dibujarOrdenTablet(tt >= T.tap + 0.25 ? 2 : tt >= T.tap ? 1 : 0);
    else if (["Q1b", "Q1w"].includes(pa)) dibujarOrdenTablet(tt >= T.recibido ? 3 : 2);
    else if (["Q1p", "Q1k", "Q1r"].includes(pa)) dibujarOrdenTablet(3);
    else dibujarCeroTablet();
  } else dibujarOrdenTablet(0);
  tabletBanco.visible = parte2 && pa !== "Q3b";
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t);
  camera.updateMatrixWorld(true);
  // el tironcito / la llave que pasa (inserto): dos manos de inserto enfrentadas, la llave rígida entre las dos
  if (pl[2] === "llave") {
    const q = pa === "Q1k", M0 = puntoLlave().add(V3(0, 0, 0.35));
    ponerCam([M0.x, M0.y + 0.05, M0.z + 0.95, M0.x, M0.y - 0.02, M0.z, 36], t, true); camera.updateMatrixWorld(true);
    const tir = q ? 0 : 0.03 * eio(sg(t, T.agarra, T.agarra + 0.12)) + 0.018 * Math.abs(Math.sin((t - T.agarra) * 13)) * sg(t, T.agarra + 0.1, T.agarra + 0.2) * (1 - sg(t, T.suelta - 0.08, T.suelta));
    const entraW = q ? 1 : eio(sg(t, T.p1k, T.agarra)), entraO = q ? eio(sg(t, T.q1k, T.da)) : 1;
    const sale = eio(sg(t, q ? T.da + 0.05 : T.suelta, (q ? T.da + 0.05 : T.suelta) + 0.22));
    const hW = M0.clone().add(V3(-0.1 - tir - 0.25 * (1 - entraW), -0.01, 0));
    const hO = M0.clone().add(V3(0.1 - tir * 0.35 + 0.3 * (1 - entraO) + 0.35 * sale, 0.01, 0));
    for (const [m, p, rz] of [[manoW, hW, -Math.PI / 2], [manoO, hO, Math.PI / 2]]) { m.visible = true; m.quaternion.copy(camera.quaternion); m.rotateZ(rz); m.scale.setScalar(1.25); m.position.copy(p); }
    manoW.position.add(V3(0.02, 0.06, -0.02)); manoO.position.add(V3(-0.02, 0.06, -0.02));
    const ring = hO.clone().add(V3(-0.045, -0.005, 0.03)), hole = hW.clone().add(V3(0.04, -0.005, 0.03));
    const tA = q ? T.da : T.agarra, tS = q ? T.da + 0.05 : T.suelta;
    const cuelga = ring.clone().add(V3(-0.02, -0.09, 0));
    const g = q ? 1 : eio(sg(t, tA - 0.12, tA)), r = eio(sg(t, tS, tS + 0.15));
    const pT = (q ? (t < T.da ? ring.clone().add(V3(-0.02, -0.09, 0)) : hole) : cuelga.clone().lerp(hole, g));
    const pK = ring.clone().lerp(hole.clone().add(V3(0, -0.11, 0)), r);
    LLAVE.visible = true; ponerLlave(pK, pT, 1.6);
  }
  if (pl[2] === "piz") {
    // Maxi escribe (o borra): la cámara sigue el renglón, la mano de inserto con el marcador sobre la letra
    const esc = escrituraEn(t), w = pizW(esc.u, esc.v);
    const cx = lerp(PIZ.x - 0.45, PIZ.x + 0.45, sg(esc.u, 0.12, 0.88));
    let c = [cx, w.y + 0.06, PIZ.z + 1.35, cx, w.y - 0.02, PIZ.z, 50];
    if (pa === "P2f") c = L(c, CAM_PIZ, eio(sg(t, T.ancho, T.ancho + 0.45)));
    ponerCam(c, t, true); camera.updateMatrixWorld(true);
    const borra = pa === "Q3b", activo = esc.activo || (pa === "P2f" && t < T.ancho + 0.2);
    if (activo || borra) {
      manoM.visible = true; manoM.quaternion.copy(camera.quaternion); manoM.rotateZ(0.5); manoM.scale.setScalar(borra ? 1.4 : 1.25);
      if (!borra) {
        MARCADOR.visible = true; MARCADOR.rotation.set(Math.PI / 2 - 0.45, 0.35, 0); MARCADOR.updateMatrixWorld();
        const tipo = V3(0, -0.078, 0).applyEuler(MARCADOR.rotation); MARCADOR.position.copy(w).add(V3(0, 0, 0.004)).sub(tipo);
        manoM.position.copy(MARCADOR.position).add(V3(0.03, -0.04, 0.03));
      } else manoM.position.copy(w).add(V3(0.04, -0.03, 0.05));
    }
  }
  if (pl[2] === "tablet") {
    tabletBanco.updateMatrixWorld(true);
    const piv = tabletBanco.userData.pivote, [, H] = tabletBanco.userData.tam;
    camPantalla(piv, V3(0, H / 2 + 0.012, 0.0065), V3(0, 0, 1), H, 0.62, 40, t, 0.06 * (1 - eo(sg(t, pl[1], pl[1] + 0.5))));
    if (pa === "Q1t") tocar(manoDedoO, piv, V3(0, H / 2 - 0.06, 0.012), eio(sg(t, T.tap - 0.3, T.tap)), eio(sg(t, T.tap + 0.15, T.tap + 0.4)), V3(0.16, -0.06, 0.1), 0.6);
  }
  const celInserto = (cel, llena = 0.7) => { cel.updateMatrixWorld(true); camPantalla(cel, V3(0, 0, 0.007), V3(0, 0, 1), 0.152, llena, 40, t, 0.04 * (1 - eo(sg(t, pl[1], pl[1] + 0.5)))); };
  if (pl[2] === "celO") {
    celO.visible = true; celO.position.set(3.3, 1.15, -1.25); celO.rotation.set(-0.3, 0.25, 0, "YXZ");
    if (pa === "P3i") {
      // tres tirones del dedo de arriba para abajo: el contenido baja y el circulito gira
      const ti = [T.p3i + 0.12, T.p3i + 0.47, T.p3i + 0.82];
      let baja = 0, k = -1; ti.forEach((a, i) => { const v = cl((t - a) / 0.34); if (v > 0 && v < 1) k = i; baja = Math.max(baja, Math.sin(Math.PI * v) * 120); });
      dibujarBanco((t - T.p3i) * 9, baja);
      celInserto(celO);
      sostener(manoO, celO);
      const v = k >= 0 ? cl((t - ti[k]) / 0.34) : (t < ti[0] ? 0 : 1);
      const y = lerp(330, 560, Math.sin(Math.PI * 0.5 * Math.min(1, v * 1.3)));
      const pegado = k >= 0 && v > 0.05 && v < 0.85 ? 1 : 0.35;
      tocar(manoDedoO, celO, celLocal(y, 330), 1, 0, V3(0.03, -0.03, 0.03 * (1 - pegado)), 0.5);
    } else {
      dibujarTransferir(t >= T.transf + 0.2 ? 2 : t >= T.transf ? 1 : 0);
      celInserto(celO);
      sostener(manoO, celO);
      tocar(manoDedoO, celO, celLocal(BTN.conf), eio(sg(t, T.transf - 0.3, T.transf)), eio(sg(t, T.transf + 0.15, T.transf + 0.4)), V3(0.06, -0.14, 0.08), 0.45);
    }
  }
  if (pl[2] === "celW") {
    celW.visible = true; celW.position.set(2.0, 1.15, -1.3); celW.rotation.set(-0.3, 0.2, 0, "YXZ");
    dibujarWalter(t >= T.recibido ? 2 : t >= T.paga ? 1 : 0);
    celInserto(celW);
    sostener(manoW, celW);
    tocar(manoDedoW, celW, celLocal(BTN.pagarW), eio(sg(t, T.paga - 0.3, T.paga)), eio(sg(t, T.paga + 0.15, T.paga + 0.4)), V3(0.06, -0.14, 0.08), 0.45);
  }
  if (pl[2] === "celD") {
    // Daniel, el sábado, al lado de su camioneta: el recordatorio
    celD.visible = true; celD.position.set(0.4, 1.2, -6.35); celD.rotation.set(-0.25, 0.15, 0, "YXZ");
    dibujarDaniel(t >= T.dpaga + 0.25 ? 2 : t >= T.dpaga ? 1 : 0);
    celInserto(celD);
    sostener(manoD, celD);
    tocar(manoDedoD, celD, celLocal(BTN.pagarD), eio(sg(t, T.dpaga - 0.3, T.dpaga)), eio(sg(t, T.dpaga + 0.15, T.dpaga + 0.4)), V3(0.06, -0.14, 0.08), 0.45);
  }
  if (pl[2] === "celH") {
    celH.visible = true; celH.position.set(2.0, 1.25, -1.4); celH.rotation.set(-0.2, 0.25, 0, "YXZ");
    dibujarHugo(t >= T.noti ? 1 : 0);
    celInserto(celH, 0.68);
    sostener(manoH, celH);
  }
  if (pl[2] === "libreta") {
    LIBRETA.visible = true; BIROME.visible = true; LIB_BOLS.visible = false;
    LIBRETA.position.set(2.0, 1.12, -1.4); LIBRETA.rotation.set(-0.35, 0.35, 0, "YXZ");
    const q = pa === "Q4l";
    const u = q ? 1 : eio(sg(t, T.escribe, T.escribe + 0.7)), ta = q ? eio(sg(t, T.q4l + 0.2, T.q4l + 0.6)) : 0;
    dibujarLibreta(u, ta);
    LIBRETA.updateMatrixWorld(true);
    camPantalla(LIBRETA, V3(0, -0.005, 0.001), V3(0, 0, 1), LIB.H, 0.6, 40, t, 0.05 * (1 - eo(sg(t, pl[1], pl[1] + 0.5))));
    // la punta de la birome sobre el renglón 5 (el que se escribe o se tacha), la mano la agarra
    const yR = (0.5 - (238 + 4 * 86 - 24) / 820) * LIB.H;
    const xR = q ? (lerp(40, 340, ta) / 600 - 0.5) * LIB.W : (lerp(46, 46 + 470, u) / 600 - 0.5) * LIB.W;
    const tip = LIBRETA.localToWorld(V3(xR, yR + (q ? 0 : 0.002 * Math.sin(t * 40)), 0.002));
    BIROME.quaternion.copy(LIBRETA.getWorldQuaternion(new THREE.Quaternion())); BIROME.rotateZ(-0.55); BIROME.rotateX(-0.75);
    BIROME.updateMatrixWorld(true);
    const off = V3(0, -0.0895, 0).applyQuaternion(BIROME.quaternion);
    BIROME.position.copy(tip).sub(off);
    manoH.visible = true; manoH.scale.setScalar(0.85); manoH.quaternion.copy(camera.quaternion); manoH.rotateZ(0.5);
    manoH.position.copy(BIROME.localToWorld(V3(0, -0.03, 0))).add(V3(0.02, -0.035, 0.02));
  }
  if (pa === "Q3t" && oscar.raiz.visible) {
    tabletO.visible = true; tabletO.scale.setScalar(1.5); ponerEnManos(tabletO, oscar, 0.3, 0.06); tabletO.rotation.set(-0.08, oscar.raiz.rotation.y, 0, "YXZ");
    const n = [0.12, 0.27, 0.42, 0.57].filter((d) => t >= T.q3t + d).length; dibujarPorCobrar(n);
    tabletO.updateMatrixWorld(true); camPantalla(tabletO, V3(0, 0, 0.0075), V3(0, 0, 1), 0.33 * 1.5, lerp(0.35, 0.62, eio(sg(t, T.q3t, T.q3t + 0.5))), 38, t);
  }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  if (PORT) ponerCam(CAM_PORTADA, t, true);
  camera.updateMatrixWorld(true);
  // la llave del plano a dos, de frente a la cámara final
  if (LLAVE.visible && walter.raiz.visible && oscar.raiz.visible) {
    const q = pa.startsWith("Q1");
    const hO = oscar.brazos[1].mano.getWorldPosition(new THREE.Vector3()).add(V3(0, -0.02, 0));
    const hW = walter.brazos[1].mano.getWorldPosition(new THREE.Vector3()).add(V3(0, -0.02, 0));
    const tA = q ? T.da : T.agarra, tS = q ? T.da + 0.05 : T.suelta;
    const cuelga = hO.clone().add(V3(-0.035, -0.1, 0));
    const g = eio(sg(tt, tA - 0.15, tA)), r = eio(sg(tt, tS, tS + 0.15));
    const pT = cuelga.clone().lerp(hW, g), pK = hO.clone().lerp(hW.clone().add(V3(0.0, -0.1, 0)), r);
    ponerLlave(pK, pT.clone().lerp(hW, r), PORT ? 2.3 : 1.15);
  }
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2) && !PORT) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, fin = 99, cx = 540) => { if (t >= ti && t < fin) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
    const techo = (g, e, obj = null, y = 215) => ponerGlobo(g, 540, y + g.userData.H / 2, e, obj, 1);
    const habla = (k, per, t0, { sobre = 110, dual = false, minY = 250, dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) { const [g, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(g, per, e, 1, dx, minY, 1860, sobre); } };
    const MINY1 = 560;   // con TALLERES MECÁNICOS arriba
    if (pa === "P1" || pa === "P1b") { if (t < T.o2 - 0.02) habla("w1", walter, T.w1, { minY: MINY1 }); else if (t < T.w3 - 0.02) habla("o2", oscar, T.o2, { minY: MINY1 }); else habla("w3", walter, T.w3, { minY: MINY1 }); }
    if (pa === "P1o") habla("o2", oscar, T.o2, { minY: MINY1, sobre: 90 });
    if (pa === "P1k" && t < T.w3 + LEN.w3 + 0.05) techo(GL.w3, 1, null, 230);
    if (pa === "P1r") habla("o4", oscar, T.o4, { dual: true, hasta: T.o4 + LEN.o4 + 0.3 });
    if (pa === "P2c") habla("g5", graciela, T.g5, { sobre: 140 });
    if (pa === "P2e") habla("d6", daniel, T.d6, { sobre: 140 });
    if (pa === "P2f") { rot("rep", T.rotRep, 1560); if (t >= T.rotRep) { const p = pizW(0.66, 1.0); const [x1, y1] = enPantalla(p); ponerGuia(GUIAS[0], 540, 1400, x1, y1, eo(sg(t, T.rotRep, T.rotRep + 0.2))); } }
    if (pa === "P3" || pa === "Q3") habla(pa === "P3" ? "m7" : "m7b", maxi, pa === "P3" ? T.m7 : T.m7b, { sobre: 100 });
    if (pa === "P3o") habla("o8", oscar, T.o8, { sobre: 100 });
    if (pa === "P4h") { habla("h9", hugo, T.h9, { hasta: T.rotCta + 0.1 }); rot("cta", T.rotCta, 1560, T.mira + 0.05); }
    if (pa === "P4o") habla("o10", oscar, T.o10, { sobre: 100 });
    if (pa === "P4u") habla("h11", hugo, T.h11, { sobre: 100 });
    if (pa === "Q1b") { if (t < T.o13 - 0.02) habla("w1b", walter, T.w1b, {}); else habla("o13", oscar, T.o13, {}); }
    if (pa === "Q1w" || pa === "Q1p") rot("q1", T.rotQ1, 1600);
    if (pa === "Q1k" && t >= T.o4b - 0.04) techo(GL.o4b, ent(T.o4b - 0.04), null, 230);
    if (pa === "Q1r") habla("o4b", oscar, T.o4b, { hasta: T.o4b + LEN.o4b + 0.3 });
    if (pa === "Q2d") { if (t >= T.d14 - 0.04) { const [g, e] = fase("d14", T.d14); techo(g, e, null, 160); } rot("q2", T.rotQ2, 1600); }
    if (pa === "Q3t" && t >= T.o15 - 0.04) { const [g, e] = fase("o15", T.o15); techo(g, e, null, 170); }
    if (pa === "Q4") { if (t < T.o10b - 0.02) habla("h9b", hugo, T.h9b, {}); else habla("o10b", oscar, T.o10b, {}); }
    if (pa === "Q4t" && t < T.o10b + LEN.o10 + 0.05) techo(GL.o10b, 1, null, 160);
    if (pa === "Q4h") habla("h16", hugo, T.h16, { dual: true, sobre: 100 });
  }
  renderer.render(scene, camera);
}
const CAM_PORTADA = [2.55, 1.2, 0.35, 2.68, 1.0, -1.9, 40];
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.getWorldPosition(new THREE.Vector3())).map((v) => Math.round(v)) : null; return { plano: planoActual, cam: camera.position.toArray().map((v) => +v.toFixed(2)), avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), hugo: cab(hugo) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
