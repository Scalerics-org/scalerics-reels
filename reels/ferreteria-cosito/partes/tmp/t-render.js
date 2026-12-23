// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const CAMV = () => camera.position.clone();
function palma(P, per, i, k, dir, frente) { const b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.set(P.userData.izq ? -k : k, k, k); P.position.copy(b.mano.getWorldPosition(new THREE.Vector3())); orientar(P, dir, frente); P.translateY(-0.03 * k); }
PALMA_S[1].userData.izq = true;
// el flotador agarrado por la varilla: `d` hacia la bocha, los dedos hacia `y`; `ag` = altura de la varilla que queda en el puño
function poseFlot(p, d, fr, k, ag) { orientar(FLOT, d, fr); FLOT.scale.setScalar(k); FLOT.position.copy(p).sub(V3(0.03 * k, ag * k, 0).applyQuaternion(FLOT.quaternion)); }
function flotEn(H, per, i, d, y, k, ag, fr = CAMV().sub(manoPos(per, i))) { const p = agarrar(H, per, i, d, y, 0.0085, 1.0); FLOT.visible = true; poseFlot(p, d, fr, k, ag); return p; }
const FL_G = { k: 0.95, ag: 0.27 };
// lleva la mano hasta `p` (el punto que queda en el puño) y agarra ahí la varilla de dirección d
function llevar(H, per, i, p, d, y, r) { const D = d.clone().normalize(), X = i === 0 ? D.clone().negate() : D, Y = y.clone().addScaledVector(D, -y.dot(D)).normalize(), Z = new THREE.Vector3().crossVectors(X, Y), w = p.clone().addScaledVector(Y, -0.1).addScaledVector(Z, -(0.022 + r)); const pr = per._pr; pr[i === 0 ? "manoI" : "manoD"] = manoMundo(per, pr, w); per.poner(pr); return agarrar(H, per, i, d, y, r); }
// lo de adentro de la 115 no se dibuja fuera de su caja (al bajar asomaba por abajo)
renderer.localClippingEnabled = true; { const pl = [new THREE.Plane(V3(0, 1, 0), -(G115.y - CH / 2 + 0.03))]; GAV.userData.g.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.clippingPlanes = pl; } }); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const inserto = typeof pl[2] === "string", cons = ["P2", "P2g", "P2d", "Q3", "Q3c", "Q3i", "Q3p"].includes(pa);
  FERR.visible = !cons; CONS.visible = cons;
  if (cons) { sol.position.set(CX + 2.4, 5, 5.5); sol.target.position.set(CX, 0.9, -0.3); } else { sol.position.set(2.6, 6, 6.5); sol.target.position.set(0, 0.8, -0.5); } sol.target.updateMatrixWorld();
  // ---- la gaveta 115 ----
  ponerGaveta(pa === "P4g" ? eo(sg(t, T.abre, T.abre + 0.32)) : pa === "P4m" ? 1 : pa === "Q1g" ? lerp(0.35, 1, eo(sg(t, T.q1g, T.sale + 0.2))) * (1 - eio(sg(t, T.apoya + 0.1, T.apoya + 0.32))) : 0);
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(pl[3] === "lin" ? lineal(pl[2], t) : catmull(pl[2], t), t);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  for (const o of [...PALMA_S, ...Object.values(MG), SONDA, manoC, CHORRO, manoG, manoS, FLOT, MATE, TUBO, LIBRETA, MESA_P4, CEL, TABLET, ARO, MANCHA]) o.visible = false;
  dormido(!["C"].includes(pa)); LAPIZ.visible = false;   // (r2) de frente asomaba de punta y parecía un ojo
  const ponerP = (per, pr) => { per._pr = pr; if (pr) { per.raiz.visible = true; per.poner(pr); } return pr; };
  if (!inserto) {
    ponerP(susana, poseSusana(t, pa)); ponerP(nahuel, poseNahuel(t, pa));
    const pg = ponerP(gustavo, poseGustavo(t, pa)), pd = ponerP(dentista, poseDentista(t, pa));
    if (pd) { const e = pd._b ?? 0; BARB.userData.tela.scale.set(R0 * 1.045, R0 * (1.03 + 0.05 * e), R0 * (1.03 + 0.03 * e)); }
    if (pa === "P4m") { // el mate: la bombilla en la boca, después baja; el hilo por la comisura hasta el babero
      const m = gustavo.cabeza.localToWorld(V3(-0.012, 0.187, 0.288)), k = 1.0, u = pg._mate; MATE.visible = true; MATE.scale.setScalar(k); MATE.rotation.set(0.1 * u, Math.PI * 0.5, 0); MATE.position.set(0, 0, 0); MATE.updateMatrixWorld(true);
      const arr = m.clone().sub(MATE.localToWorld(V3(0.079, 0.325, 0))), aba = V3(-1.09, 0.98, -0.8); MATE.position.copy(aba).lerp(arr, u); MATE.updateMatrixWorld(true);
      // la mano rodea el mate desde el costado: la muñeca queda detrás de los dedos
      const y = V3(0.75, 0.05, 0.35).normalize(), eje = MATE.position.clone().add(V3(0, 0.068, 0)), Z = new THREE.Vector3().crossVectors(V3(0, 1, 0), y).normalize(), w = eje.clone().addScaledVector(y, -0.1).addScaledVector(Z, -(0.022 + 0.062));
      pg.manoD = manoMundo(gustavo, pg, w); pg.codoD = [-1, -0.7, 0]; gustavo.poner(pg); agarrar(MG.mate, gustavo, 1, V3(0, 1, 0), y, 0.062);
      const xc = lerp(-0.062, -0.046, u), az0 = Math.asin(xc / 0.285), w0 = (v) => gustavo.cabeza.localToWorld(v), cae = gustavo.cuerpo.localToWorld(V3(-0.075, 0.36, 0.262));
      const cur = new THREE.CatmullRomCurve3([w0(supC(az0, -0.37, 1.0)), w0(supC(az0 - 0.01, -0.55, 1.012)), w0(supC(az0 - 0.015, -0.75, 1.014)), w0(supC(az0 - 0.015, -0.85, 1.02)).lerp(cae, 0.18), w0(supC(az0 - 0.015, -0.85, 1.02)).lerp(cae, 0.55), cae]);
      const a = sg(t, T.chorro, T.chorro + 0.38), b = 0; if (a > 0.03 && b < 1) { const n = 40, pts = []; for (let i = 0; i <= n; i++) pts.push(cur.getPoint(a * (i / n))); CHORRO.material.opacity = 0.9 * (1 - b); CHORRO.geometry.dispose(); CHORRO.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.0065 * (1 - 0.5 * b), 10); CHORRO.visible = true; }
      MANCHA.visible = t > T.chorro + 0.34; const q = eo(sg(t, T.chorro + 0.34, T.chorro + 0.95)); MANCHA.position.set(-0.075, 0.36 - 0.035 * q, 0.262); MANCHA.scale.set(0.016 + 0.024 * q, 0.016 + 0.05 * q, 0.009);
    }
  }
  // ---- utilería en las manos ----
  if (["P1", "Q1"].includes(pa)) { const d = CAMV().sub(manoPos(susana, 0)).normalize(); for (const i of [0, 1]) { const o = manoPos(susana, 1 - i).sub(manoPos(susana, i)).normalize(); palma(PALMA_S[i], susana, i, 1.15, V3(0, 1, 0).addScaledVector(o, 0.25), o.multiplyScalar(0.8).addScaledVector(d, 0.6)); } }
  const DIRC = (x, y, z) => V3(x, y, z).applyQuaternion(camera.quaternion);   // direcciones de pantalla: x derecha, y arriba, z hacia la cámara
  if (pa === "P1s") ponerMano(MG.pinza, susana, 1, DIRC(0.12, 1, 0.25), DIRC(0.9, 0, 0.45), 1.15);
  if (pa === "Q1s") ponerMano(MG.indS, susana, 0, DIRC(-1, 0.22, 0.45), DIRC(0.2, 0.25, -1), 1.1);
  if (pa === "P2" || pa === "P2g" || pa === "P2d" || pa === "Q3") { const h = agarrar(MG.sonda, dentista, 1, DIRC(-0.45, 0.9, 0.15), DIRC(-0.6, 0.0, 0.8), 0.0055, 0.95); SONDA.visible = true; SONDA.position.copy(h); orientar(SONDA, DIRC(-0.45, 0.9, 0.15), DIRC(0, 0, 1)); }
  if (pa === "Q3c") { const pd = dentista._pr ?? {}; if (pd._s > 0.03) ponerMano(MG.indD, dentista, 0, DIRC(1, -0.12, 0.35).lerp(DIRC(-0.3, -0.8, 0.6), 1 - (pd._s ?? 0)), DIRC(-0.1, -0.9, -0.3), 0.95); if (pd._s0 > 0.03) ponerMano(MG.indD2, dentista, 1, DIRC(-0.25, -0.75, 0.6), DIRC(0.2, -0.5, -0.8), 0.95); }
  if (pa === "P2k" || pa === "P2l") { // el tubo pegado a la oreja; la mano va hasta el mango y lo envuelve
    TUBO.visible = true; TUBO.position.copy(nahuel.cabeza.localToWorld(V3(0.345, 0.2, 0.05))); TUBO.quaternion.copy(nahuel.cabeza.getWorldQuaternion(new THREE.Quaternion())); TUBO.rotateY(-1.35); TUBO.rotateX(0.25);
    const d = V3(0, 1, 0).applyQuaternion(TUBO.quaternion), y0 = DIRC(-0.55, 0.1, 0.85), y = y0.addScaledVector(d, -y0.dot(d)).normalize(), z = new THREE.Vector3().crossVectors(d.clone().negate(), y), c = TUBO.localToWorld(V3(0, 0, -0.02)), w = c.clone().addScaledVector(y, -0.1).addScaledVector(z, -(0.022 + 0.022));
    const pn = nahuel._pr; pn.manoI = manoMundo(nahuel, pn, w); pn.codoI = [1, -0.9, 0]; nahuel.poner(pn); agarrar(MG.tubo, nahuel, 0, d, y, 0.022);
  }
  // el celular: en la bandeja (vibra), en la mano como altavoz, quieto en la bandeja (Q3)
  if (cons && pa !== "Q3i") {
    CEL.visible = true; const enB = V3(BAND_P.x + CEL_B.x, BAND_P.y + 0.026, BAND_P.z + CEL_B.z), mano = (pa === "P2" && t >= T.toma) || ["P2g", "P2d", "Q3p"].includes(pa); CEL.scale.setScalar(1.35);
    CEL.rotation.set(-Math.PI / 2, 0, 0.35); const qb = CEL.quaternion.clone(); CEL.position.copy(enB);
    if (mano) { // en la mano, de altavoz: la palma atrás, los dedos por el borde; la muñeca en la punta del brazo
      const u = pa === "P2" ? eio(sg(t, T.toma, T.g5 - 0.04)) : 1, T_ = manoPos(gustavo, 1), cq = gustavo.cuerpo.getWorldQuaternion(new THREE.Quaternion()), cara_ = gustavo.cabeza.localToWorld(V3(0, 0.12, 0.3));
      const Y = V3(0.12, 1, 0.12).applyQuaternion(cq), Z = cara_.sub(T_); orientar(CEL, Y, Z); CEL.quaternion.copy(qb.clone().slerp(CEL.quaternion, u));
      CEL.position.copy(T_).sub(V3(0.006, -0.112, -0.03).multiplyScalar(1.35).applyQuaternion(CEL.quaternion)); gustavo.brazos[1].mano.visible = false; manoC.visible = true; manoC.scale.setScalar(1.35); manoC.quaternion.copy(CEL.quaternion); manoC.position.copy(CEL.position);
    }
    const vb = pa === "P2" && !mano && (en(t, T.vib, T.vib + 0.32) || en(t, T.vib + 0.36, T.vib + 0.64)) ? 1 : 0;
    if (vb) { CEL.position.x += 0.005 * Math.sin(t * 150); CEL.rotation.z += 0.06 * Math.sin(t * 130); CEL.position.y += 0.004 * Math.abs(Math.sin(t * 90)); }
    if (["P2", "P2g", "P2d"].includes(pa)) dibujarLlamada(t); else dibujarApagado();
  }
  // ---- el aro: en el exhibidor, en el mostrador (P3), en el hombro de Susana (Q2t) ----
  if (pa === "P3" || pa === "P3s") { ARO.visible = true; const c = sg(t, T.p3, T.cae), r = sg(t, T.cae, T.quieto), y = t < T.cae ? 0.9 * (1 - c * c) : 0.13 * Math.sin(Math.PI * Math.min(1, r * 1.35)) * (r < 0.74 ? 1 : 0); const sq = t >= T.cae ? Math.exp(-r * 6) * Math.cos(r * 16) * 0.16 : 0; ARO.position.copy(ARO_M).add(V3(0, y - 0.0, 0)); ARO.rotation.set(-Math.PI / 2 + 0.25 * (1 - c) + (r > 0 && r < 1 ? 0.06 * Math.sin(r * 12) * (1 - r) : 0), 0, 0.35); ARO.scale.set(1 + sq * 0.5, 1 + sq * 0.5, 1 - sq); }
  else if (pa === "Q2t") { ARO.visible = true; ARO.scale.setScalar(1); const b = susana.brazos[0], e = b.codo.getWorldPosition(new THREE.Vector3()), h = manoPos(susana, 0), f = h.clone().sub(e).normalize(), m = e.clone().lerp(h, 0.62); orientar(ARO, V3(0, 1, 0).addScaledVector(f, -f.y), f); ARO.position.copy(m).addScaledVector(V3(0, 1, 0).applyQuaternion(ARO.quaternion), -(ARO_R - ARO_r - 0.062)); ARO.rotateZ(0.35); }
  else if (!cons && pa !== "C" && pa !== "P4" && !(pa === "P2l")) { ARO.visible = true; ARO.scale.setScalar(1); ARO.position.copy(ARO_C); ARO.rotation.set(0, Math.PI / 2, 0.2); }
  // ---- el flotador de cisterna ----
  if (pa === "Q1g") { // la gaveta se termina de abrir y él ya tiene el flotador en la mano; lo baja al mostrador y no lo suelta
    const c = nahuel._pr._c, v = eio(sg(c, 0.3, 1)), d = V3(-0.12, 1, 0.12).lerp(V3(-1, 0.09, 0.06), v).normalize(), y = DIRC(-0.45, 0.5, -0.55).lerp(DIRC(0.1, -0.9, 0.35), v);
    const p = V3(-0.5, 1.56, -1.0).lerp(V3(-0.42, 1.34, -0.5), sg(c, 0, 0.6)).lerp(V3(-0.02, MOS.h + 0.075, -0.13), eio(sg(c, 0.3, 1))); const g = llevar(MG.flotN, nahuel, 1, p, d, y, 0.0085); FLOT.visible = true; poseFlot(g, d, V3(0.5 * (1 - v), 0, 1), FL_G.k, FL_G.ag);
  }
  if (pa === "P4g") { // el flotador está acostado adentro: lo saca por arriba del frente con la válvula atrás y recién afuera lo para
    const op = eo(sg(t, T.abre, T.abre + 0.28)), en_ = eio(sg(t, T.abre + 0.05, T.saca - 0.1)), a1 = eio(sg(t, T.saca - 0.1, T.saca + 0.05)), a = eio(sg(t, T.saca - 0.01, T.saca + 0.2)), b = eio(sg(t, T.saca + 0.1, T.saca + 0.42));
    const D0 = V3(-0.05, 0.12, 1), D1 = V3(-0.32, 1, 0.12), k = lerp(FL_G.k, 1.2, b), d = D0.clone().lerp(D1, b).normalize(), Q0 = V3(G115.x + 0.01, G115.y + 0.075, G115.z - 0.3 + 0.32 * op);   // la bocha queda atrás del frente hasta que la mano la sube
    const p = Q0.clone().lerp(V3(G115.x, G115.y + 0.25, Q0.z), a1).lerp(V3(G115.x - 0.03, G115.y + 0.25, G115.z + 0.6), a).lerp(V3(-0.42, 1.44, -0.88), b), y = DIRC(0.75, 0.2, -0.45).lerp(DIRC(0.75, 0.35, -0.2), b), fr = V3(0.35, 0, 1).lerp(V3(0.2, 1, 0), 1 - b);
    FLOT.visible = true; if (en_ > 0.97) poseFlot(p.clone().lerp(llevar(MG.flotG, gustavo, 0, p, d, y, 0.0085), a), d, fr, k, FL_G.ag);   // adentro de la gaveta el brazo no llega: la pieza sigue su camino y la mano la alcanza al subir
     else { poseFlot(Q0, D0, V3(0.2, 1, 0), FL_G.k, FL_G.ag); llevar(MG.gav, gustavo, 0, V3(G115.x - 0.05, G115.y - 0.062, G115.z + 0.03 + 0.32 * op).lerp(Q0, en_), DIRC(-1, 0, 0).lerp(D0, en_), DIRC(0.3, 0.85, -0.45).lerp(y, en_), 0.012); }
  }
  if (pa === "Q2x") { FLOT.visible = true; FLOT.scale.setScalar(1.1); orientar(FLOT, V3(1, 0.07, 0.35), V3(-0.35, 0, 1)); FLOT.position.set(-0.05, MOS.h + 0.05, 0.02); }
  if (pa === "Q2t") flotEn(MG.flotS, susana, 1, DIRC(-0.1, 1, 0), DIRC(-0.25, 0.35, 0.9), 1.0, 0.2);
  if (pa === "C") flotEn(MG.flotG, gustavo, 1, DIRC(-0.1, 1, 0), DIRC(-0.25, 0.35, 0.9), 0.95, 0.24);
  // ---- la tablet (solo parte 2) ----
  if (parte2 && !cons) {
    TABLET.visible = pa !== "C"; TABLET.position.copy(pa === "Q1s" ? V3(0.415, MOS.h, 0.145) : TAB_POS); const g0 = Math.PI - 0.35; TABLET.rotation.set(0, pa === "Q1" ? g0 : pa === "Q1n" ? lerp(g0, 0.62, eio(sg(t, T.q1n + 0.02, T.q1n + 0.42))) : pa === "Q1b" || pa === "Q1f" ? 0 : pa === "Q1s" ? Math.atan2(-0.5, -0.85) : 0.62, 0);
    if (pa === "Q1b") dibujarBuscador(Math.min(6, Math.max(2, Math.floor(sg(t, T.escribe, T.escribe + 0.5) * 6.99))), t < T.salen ? 0 : Math.min(3, 1 + Math.floor((t - T.salen) / 0.1)));
    else if (t < T.q1b) dibujarBuscador(0, 0); else if (pa === "Q1n") dibujarBuscador(6, 3); else if (pa === "Q1s") dibujarBuscador(6, 3, t > T.s16 + 0.35 ? 0 : -1); else if (pa === "Q1f") dibujarFicha(sg(t, T.q1f + 0.02, T.q1f + 0.26)); else dibujarFicha(1);
  }
  if (inserto) {
    const d = pl[1];
    if (pa === "P4") { LIBRETA.visible = MESA_P4.visible = true; FERR.visible = false; LIBRETA.position.set(0, MOS.h, 0); LIBRETA.rotation.set(0, 0.03, 0); dibujarLibreta(Math.min(4, Math.floor((t - d) / 0.16) + 1)); const k = lerp(1.22, 1.17, eio(sg(t, d, T.p4g))); camera.fov = 40; camera.updateProjectionMatrix(); camera.position.set(0.0, MOS.h + k, 0.05); camera.up.set(0, 0, -1); camera.lookAt(0.0, MOS.h, 0.05); }
    else if (pa === "Q3i") {
      dibujarCel(t < T.busca2 ? 0.2 : Math.max(0.2, sg(t, T.busca2, T.busca2 + 0.36))); CEL.visible = true; CEL.scale.setScalar(1.35); CEL.position.set(CX - 0.1, 1.2, 0.55); CEL.rotation.set(-0.25, 0.25, 0.03);
      camPantalla(CEL, V3(0, 0.006, 0.0068), V3(0, 0, 1), 0.174 * 1.35, lerp(0.76, 0.8, eio(sg(t, d, d + 1.4))), 40, t, 0.03 * (1 - eo(sg(t, d, d + 0.4))));
      manoG.visible = true; manoG.quaternion.copy(CEL.quaternion); manoG.scale.setScalar(1.35); manoG.position.copy(CEL.position);
    } else {
      TABLET.updateMatrixWorld(true); const piv = TABLET.userData.pivote, [W, H] = TABLET.userData.tam; void W;
      camPantalla(piv, V3(0, H / 2 + (pa === "Q1b" ? -0.016 : 0.02), 0.0065), V3(0, 0, 1), H, (pa === "Q1b" ? 0.9 : 1) * lerp(0.66, 0.69, eio(sg(t, d, d + 1.8))), 40, t, 0.05 * (1 - eo(sg(t, d, d + 0.4))));
    }
  }
  // ---- la canilla que gotea, la bandeja, la lámpara ----
  if (cons) {
    LAMP.visible = CUADRO.visible = pa !== "Q3i";
    CANI.position.set(PILETA.x - CX, PILETA.y, PILETA.z); BAND.position.set(BAND_P.x - CX, BAND_P.y, BAND_P.z); LAMP.position.set(-0.55, 2.02, -0.35); LAMP.rotation.set(0.35, 0.5, -0.25);
    const g = ((t - (T.q3c + 0.18)) % 0.62 + 0.62) % 0.62, u = g / 0.62; GOTA.visible = !["P2", "P2g", "P2d", "Q3p"].includes(pa) || (pa === "Q3p" && t < T.d21 + LEN.d21); if (u < 0.32) { GOTA.position.set(0, -0.01 - 0.29 * Math.pow(u / 0.32, 2), 0); GOTA.scale.setScalar(0.022); } else { const k = (u - 0.32) / 0.68; GOTA.position.set(0, -0.012, 0); GOTA.scale.setScalar(0.022 * Math.max(0.05, k)); }
  }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  TICKET.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
    const habla = (k, per, t0, { sobre = 90, dual = false, minY = 240, dx = 0, hasta = 99, fija = false } = {}) => { if (t >= t0 - 0.04 && t < hasta) { const [gg, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; if (fija) hablarFija(gg, per, e, dx, minY, sobre); else hablar(gg, per, e, 1, dx, minY, 1860, sobre); } };
    const off = (g, e, y, x = 540) => ponerGlobo(g, x, y, e, null, 1);
    const voff = (k, t0, y, x) => { if (t >= t0 - 0.04) off(GL[k], ent(t0 - 0.04), y, x); };
    if (pa === "P1") habla("s1", susana, T.s1, { minY: t < 1.5 ? 500 : 330, sobre: 70 });
    if (pa === "P1n") { habla("n2", nahuel, T.n2); rot("g144", T.p1n + 0.22, 1560); }
    if (pa === "P1s") habla("s3", susana, T.s3);
    if (pa === "P2") habla("g5", gustavo, T.g5, { minY: 330 });
    if (pa === "P2g") { if (t < T.g7 - 0.06) voff("n6", T.n6, 330); else habla("g7", gustavo, T.g7, { sobre: 60 }); }
    if (pa === "P2k") habla("n8", nahuel, T.n8);
    if (pa === "P2d") habla("d9", dentista, T.d9, { sobre: 60, fija: true });
    if (pa === "P2l") habla("n10", nahuel, T.n10, { sobre: 70 });
    if (pa === "P3s") { habla("s11", susana, T.s11, { hasta: T.s12 - 0.1 }); habla("s12", susana, T.s12); }
    if (pa === "P4") { rot("p4a", T.rot1, 1215); rot("p4b", T.rot2, 1515); }
    if (pa === "P4g") habla("g13", gustavo, T.g13, { sobre: 70 });
    if (pa === "Q1") habla("s1", susana, T.s1b, { minY: 330, sobre: 70 });
    if (pa === "Q1b") { rot("q1", T.rotQ1, 1585); }
    if (pa === "Q1n") habla("n15", nahuel, T.n15, { sobre: 70 });
    if (pa === "Q1b") { if (t >= T.n15 - 0.04) off(GL.n15l, ent(T.n15 - 0.04), 262); }
    if (pa === "Q1s") habla("s16", susana, T.s16);
    if (pa === "Q1f") voff("n17", T.n17, 250);
    if (pa === "Q1g" && t < T.n17 + LEN.n17 + 0.15) habla("n17", nahuel, T.n17, { sobre: 70 });
    if (pa === "Q2") habla("s18", susana, T.s18);
    if (pa === "Q2t" && t >= T.ticket) ponerGlobo(TICKET, 540, 1450, ent(T.ticket), null, 3);
    if (pa === "Q3") rot("q3", T.rotQ3, 1600);
    if (pa === "Q3c") habla("d20", dentista, T.d20, { dual: true, sobre: 50, fija: true });
    if (pa === "Q3p") { habla("d21", dentista, T.d21, { sobre: 60, fija: true, hasta: T.g22 - 0.62 }); habla("g22", gustavo, T.g22, { sobre: 120, fija: true, dx: 40, hasta: T.d23 - 0.05 }); habla("d23", dentista, T.d23, { sobre: 60, fija: true, hasta: T.guino + 0.02 }); }
  }
  renderer.render(scene, camera);
}
const BAND_P = V3(CX + 0.04, 0.84, 0.52);
function dibujarLlamada() { if (yaDib(celT, "tel")) return; const { x } = celT.userData; x.fillStyle = "#16243d"; x.fillRect(0, 0, 720, 1440); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(360, 430, 170, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 200); x.fillText("N", 360, 440); x.fillStyle = "#efeee5"; x.font = F(900, 130); x.fillText("Nahuel", 360, 730); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(360, 1150, 120, 0, 7); x.fill(); celT.needsUpdate = true; }
function dibujarApagado() { if (yaDib(celT, "off")) return; const { x } = celT.userData; x.fillStyle = "#0b1220"; x.fillRect(0, 0, 720, 1440); celT.needsUpdate = true; }
// la cola apunta a la coronilla, fija al cuerpo (no salta cuando gira la cabeza ni cae sobre los ojos)
function hablarFija(g, per, s, dx, minY, sobre) { per.raiz.updateMatrixWorld(true); const [hx, hy] = enPantalla(per.cuerpo.localToWorld(V3(0, 1.24, 0))), H = g.userData.H; ponerGlobo(g, hx + dx, cl(hy - sobre - H / 2, H / 2 + minY, 1600), s, [hx, hy], 1); }
const CEL_B = { x: 0.1, z: 0.0 };
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => (p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null); return { plano: planoActual, avisos: AVISOS.slice(), gus: cab(gustavo), sus: cab(susana), nah: cab(nahuel), den: cab(dentista) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
