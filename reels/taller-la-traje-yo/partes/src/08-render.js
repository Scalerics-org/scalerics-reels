// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const CAMV = () => camera.position.clone();
function palma(k, per, i, e, dir, frente) { const P = PALMAS[k], b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.setScalar(e); if (k.endsWith("I")) P.scale.x = -e; P.position.copy(manoPos(per, i)); orientar(P, dir, frente); P.translateY(-0.03 * e); }
const objW = (o, l) => { o.updateWorldMatrix(true, false); return o.localToWorld(l.clone()); };
fusionar(SET); fusionar(COC);
// ---- el freno en el mundo: F (centro), N (hacia afuera del auto), R (la derecha del cuadro) ----
const F_W = EW(S_AUTO * (autoW.userData.W / 2 + 0.03), H_ARR + 0.3 * S_AUTO, S_AUTO * (autoW.userData.L / 2 - 0.58)), N_F = V3(Math.cos(ELP.giro), 0, -Math.sin(ELP.giro)), R_F = V3(-Math.sin(ELP.giro), 0, -Math.cos(ELP.giro));
const enF = (r, u, n) => F_W.clone().addScaledVector(R_F, r).add(V3(0, u, 0)).addScaledVector(N_F, n);
const K_FW = K_F * S_AUTO;
// las manos de Maxi que sostienen el disco por el borde de abajo (dos: izquierda y derecha del cuadro)
const mkMI = (esp) => { const g = crearManoBorde(ELENCO.maxi.piel, MARCA.gd, esp); scene.add(g); return g; };
const MANO_DI = mkMI(false), MANO_DD = mkMI(true);
// (r1) el dedo de Maxi que toca "No le sirve" (Q2t): pegado a la cámara, por delante de la pantalla
const MANO_TQ = new THREE.Group(); camera.add(MANO_TQ); { const h = crearManoToque(ELENCO.maxi.piel), mg = mat(MARCA.gd, 0.7); MANO_TQ.add(h, mesh(new THREE.TorusGeometry(0.056, 0.02, 10, 26).rotateX(Math.PI / 2), mg, 0, -0.005, 0), mesh(new THREE.CylinderGeometry(0.058, 0.078, 0.9, 22), mg, 0, -0.455, 0)); MANO_TQ.traverse((o) => { o.renderOrder = 60; if (o.isMesh) { o.castShadow = o.receiveShadow = false; } }); }
function dedoEn(px, py) { const k = halfK() * 0.8, e = 1.55; MANO_TQ.visible = true; MANO_TQ.scale.setScalar(e); MANO_TQ.rotation.set(-0.25, 0, 0.32); const c = Math.cos(0.32), s = Math.sin(0.32), dx = -0.038 * e, dy = 0.222 * e; MANO_TQ.position.set((px - 540) * k - (dx * c - dy * s), (960 - py) * k - (dx * s + dy * c), -0.8); }
// la palma de Walter sobre la caja (Q3w)
const PALM_K = crearManoAgarra(ELENCO.walter.piel, true, 0.28, 0.3, 0.5); scene.add(PALM_K);
// el inserto de la llave (Q6k): set propio en x = 90
const LX9 = 90, FON_L = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshBasicMaterial({ color: 0xe9e6da })); FON_L.position.set(LX9, 0, -1.2); scene.add(FON_L); const FON_L2 = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 6), new THREE.MeshBasicMaterial({ color: 0x1b2c4b })); FON_L2.position.set(LX9 + 9, 0, -1.19); scene.add(FON_L2);
const MANO_LL = crearManoInserto(ELENCO.walter.piel, MARCA.cr2); scene.add(MANO_LL);
// el flash de la foto
const FLASH = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthTest: false, toneMapped: false })); FLASH.position.z = -1; FLASH.renderOrder = 100; camera.add(FLASH);
Object.assign(sol.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); sol.shadow.camera.updateProjectionMatrix();
function luces(pa, lugar) {
  const x0 = lugar === "coc" ? KX : lugar === "llave" ? LX9 : 0, z0 = lugar === "coc" ? 0 : lugar === "freno" ? -6 : -3.2, noche = lugar === "coc";
  sol.color.setHex(noche ? 0xffe2b4 : 0xfff6ea); sol.position.set(x0 + (noche ? 2.2 : 3.2), 7.2, z0 + 7.4); sol.target.position.set(x0, 0.8, z0); sol.intensity = 1.4;
  relleno.color.setHex(noche ? 0xdfe9ff : 0xeff4ff); relleno.position.set(x0 - 3, 2.2, z0 + 8); relleno.target.position.set(x0, 1.3, z0); relleno.intensity = 0.7; cielo.intensity = noche ? 1.35 : 1.5; rim.position.set(x0 + 2, 5, z0 - 6); rim.target.position.set(x0, 1, z0); rim.intensity = 0.5;
}
scene.add(rim.target);
// P1c: el brazo derecho de Óscar va POR DELANTE de la caja hasta la cinta (la cinemática del personaje pasaba por detrás)
const BRAZO_O = crearBrazoLibre(ELENCO.oscar.piel, MARCA.navy2);
const partesBrazo = (b) => [b.bola, b.sup1, b.codo, b.ante, b.puno, b.mano], VIS_O = partesBrazo(oscar.brazos[1]).map((o) => o.visible);
const PUNTA_C = V3(WAL_1.x + 0.13, 1.1, WAL_1.z + 0.56);
function ponerCajaEn(C_, per, pr) { const b = per.cuerpo; per.raiz.updateMatrixWorld(true); C_.visible = true; C_.position.copy(b.localToWorld(V3(...pr.caja.c))); C_.quaternion.copy(b.getWorldQuaternion(new THREE.Quaternion())).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(...pr.caja.rot))); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], tipo = typeof pl[2] === "string" ? pl[2] : null; planoActual = pa;
  const plana = tipo === "cel" || tipo === "tab", coc = ["Q1", "Q1g", "Q3w"].includes(pa), taller = !plana && !coc && tipo !== "llave"; luces(pa, coc ? "coc" : tipo);
  SET.visible = ELEV.g.visible = taller; COC.visible = coc; FON_L.visible = FON_L2.visible = tipo === "llave"; scene.background.setHex(0x1d2f50);
  const sinRueda = ["P2", "P2i", "P2m", "P3", "P3w", "P4", "Q4i"].includes(pa); ponerAuto(!taller || pa === "Q2o" || pa === "C" ? null : pa === "Q6" || pa === "Q6o" || pa === "Q6w" ? "abajo" : "arriba", !sinRueda); if (!taller) ELEV.g.visible = false;
  if (pa === "Q6w") { autoW.position.x += 0.75; SOMBRA_A.position.x += 0.75; }   // (r2) el faro asomaba entre el mentón y la llave
  autoW.userData.patentes.forEach((o) => (o.visible = !LIMPIO)); CARRO.visible = pa === "P2m"; CARRO.position.set(-0.46, 0, -3.6); CARRO.rotation.y = 0.35;
  // ---- cámara ----
  if (tipo === "freno") { const u = eio(sg(t, T[pa.toLowerCase()], T[pa.toLowerCase()] + 1.4)), p = pa === "P2" ? enF(-0.23, 0.08, lerp(1.95, 1.85, u)) : enF(-0.1, -0.12, lerp(1.86, 1.8, u)), m = pa === "P2" ? enF(0.07, -0.02, 0) : enF(0.0, -0.2, 0); ponerCam([p.x, p.y, p.z, m.x, m.y, m.z, 41], t, true); }
  else if (tipo === "llave") { const u = sg(t, T.q6k, T.q6w); ponerCam([LX9, 0, lerp(0.56, 0.53, u), LX9, 0, 0, 44], t, true); }
  else if (plana) ponerCam([0, 1.5, 3, 0, 1.5, 0, 40], t, true);
  else ponerCam(pa === "P4" ? lineal(pl[2], t) : catmull(pl[2], t), t);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- todo lo suelto, afuera ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  for (const k in PALMAS) PALMAS[k].visible = false; for (const o of [CAJA5, CAJA4, CAJA_AB, CELMANO, TAB_M, MAZA, DISCO5, DISCO4, DISCO5b, ...VIEJO, MANO_DI, MANO_DD, LLAVE_R, LLAVE_V, PALM_K, MANO_LL, ROTOS, MANO_TQ]) o.visible = false; CANDADO.visible = false;
  BRAZO_O.g.visible = false; partesBrazo(oscar.brazos[1]).forEach((o, i) => (o.visible = VIS_O[i]));
  FLASH.visible = (pa === "Q1f" || pa === "Q1g") && t >= T.flash && t < T.flash + 0.24; FLASH.material.opacity = cl(1 - (t - T.flash) / 0.24);
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); } return pr; };
  if (!tipo) {
    const po = ponerP(oscar, poseOscar(t, pa)), pm = ponerP(maxi, poseMaxi(t, pa)), pw = ponerP(walter, poseWalter(t, pa)), cv = CAMV(), haciaC = (per, i) => cv.clone().sub(manoPos(per, i));
    if (pw && pw.caja) ponerCajaEn(pa[0] === "Q" ? CAJA4 : CAJA5, walter, pw);
    if (pa === "P1c") {
      const v = eio(sg(t, T.mano, T.mano + 0.26)) * (1 - eio(sg(t, T.w4 + 0.28, T.w4 + 0.52))); if (v > 0.12) {
        const b = oscar.brazos[1]; oscar.raiz.updateMatrixWorld(true); const S = oscar.cuerpo.localToWorld(b.hombro.clone()), W0 = manoPos(oscar, 1), W1 = PUNTA_C.clone().add(V3(0.24, -0.02, 0.07)), W = W0.clone().lerp(W1, v).add(V3(0, 0, 0.1 * Math.sin(Math.PI * v))), dl = 0.26, m = S.clone().add(W).multiplyScalar(0.5), h = Math.sqrt(Math.max(0.0004, dl * dl - S.distanceToSquared(W) / 4)), E = m.add(V3(0.1, -0.85, 0.5).normalize().multiplyScalar(h));
        partesBrazo(b).forEach((o) => (o.visible = false)); ponerBrazoLibre(BRAZO_O, S, E, W, V3(-0.75, -0.65, 0.05).lerp(V3(-1, 0.05, -0.12), v), V3(0.1, 0.3, 1), 1.12);
      }
    }
    if (coc) { CAJA5.visible = true; CAJA5.position.set(KX, MESA_Y + CAJA_H / 2 + 0.002, -0.2); CAJA5.quaternion.setFromEuler(new THREE.Euler(0, pa === "Q3w" ? -0.08 : 0.07, 0)); }
    if (pa === "P2m") { CAJA_AB.visible = true; CAJA_AB.position.copy(CARRO.localToWorld(V3(-0.02, CAR_H, -0.07))); CAJA_AB.rotation.set(0, 0.35, 0); CAJA_AB.scale.setScalar(1); ROTOS.visible = true; ROTOS.position.copy(CARRO.localToWorld(V3(-0.03, CAR_H + 0.05, 0.2))); ROTOS.rotation.set(-1.05, 0.35, 0, "YXZ"); }
    if (pm && pm.disco) { const c = manoPos(maxi, 0).add(manoPos(maxi, 1)).multiplyScalar(0.5); DISCO5b.visible = true; DISCO5b.scale.setScalar(1.12); DISCO5b.position.copy(c).add(V3(0, 0.1, 0.05)); DISCO5b.quaternion.setFromEuler(new THREE.Euler(-0.12, 0.12, 0)); }
    if (po && po.disco) { const h = manoPos(oscar, 1); DISCO5b.visible = true; DISCO5b.scale.setScalar(1.0); DISCO5b.position.copy(h).add(V3(-0.03, 0.13, 0.055)); DISCO5b.quaternion.setFromEuler(new THREE.Euler(-0.05, 0.05, 0.12)); }
    if (pw && pw.palma > 0.5) palma("wI", walter, 0, 1.2, V3(0.45, 0.8, 0.35), haciaC(walter, 0));
    if (pw && pw.palmaCaja > 0.02) { const h = manoPos(walter, 0); if (pw.palmaCaja > 0.6) { walter.brazos[0].mano.visible = false; PALM_K.visible = true; PALM_K.scale.set(-1.15, 1.15, 1.15); PALM_K.position.copy(h); orientar(PALM_K, V3(-0.35, -0.12, 1), V3(0, -1, -0.1)); } }
    const cel = pw && pw.cel; walter.brazos[0].mano.children.forEach((o) => { if (Math.abs(o.scale.x - 0.004) < 1e-6) o.visible = !cel; });
    if (cel) {
      CELMANO.visible = true; CEL_P.material.map = cel === 4 ? MINI.foto : pa === "P4" ? (t < T.w9 + CORTE.w9 - 0.12 ? MINI.pedir : MINI.otra) : MINI.si;
      if (cel === 1) { CELMANO.position.copy(manoPos(walter, 0)).add(V3(0.0, 0.13, 0.055)); CELMANO.rotation.set(pa === "P1w" ? -0.05 : -0.35, pa === "P1w" ? 0.12 : 0.45, 0.04); CELMANO.scale.setScalar(pa === "P1w" ? 1.5 : 1.15); if (pa === "P1w") CELMANO.position.y += 0.03; }
      if (cel === 2) { CELMANO.position.copy(manoPos(walter, 0)).add(V3(-0.01, 0.09, 0.03)); CELMANO.rotation.set(-0.75, Math.PI + 0.2, 0); CELMANO.scale.setScalar(1.15); }
      if (cel === 4) { CELMANO.position.copy(manoPos(walter, 0)).add(V3(0.0, 0.12, 0.05)); CELMANO.rotation.set(-0.12, -0.12, -0.04); CELMANO.scale.setScalar(1.35); }
      if (cel === 3) { const c = manoPos(walter, 0).add(manoPos(walter, 1)).multiplyScalar(0.5); CELMANO.position.copy(c).add(V3(0, 0.05, 0.045)); CELMANO.rotation.set(0.35, Math.PI, Math.PI / 2); CELMANO.scale.setScalar(1.25); }
    }
    if (pm && pm.tab) { TAB_M.visible = true; const c = manoPos(maxi, 0).add(manoPos(maxi, 1)).multiplyScalar(0.5), f = V3(Math.sin(pm.giro), 0, Math.cos(pm.giro)); if (pm.dedoI) c.copy(manoPos(maxi, 1)).add(V3(0.17, 0, 0)); TAB_M.position.copy(manoPos(maxi, 1)).addScaledVector(V3(Math.cos(pm.giro), 0, -Math.sin(pm.giro)), 0.18).add(V3(0, 0.1, 0)).addScaledVector(f, 0.03); TAB_M.quaternion.setFromEuler(new THREE.Euler(-0.7, pm.giro + Math.PI, 0, "YXZ")); TAB_M.scale.setScalar(0.95); }
    if (pw && pw.llave) {
      const h = manoPos(walter, 0), L = LLAVE_R; L.visible = true; L.scale.setScalar(1.75); const col = L.userData.col;
      L.userData.led.material.color.setHex(pw.aprieta > 0.15 ? 0xff3b2f : 0x5a1f1a);
      if (pw.llave === "apunta") { L.scale.setScalar(2.3); L.position.copy(h).add(V3(-0.005, 0.1, 0.035)); L.quaternion.setFromEuler(new THREE.Euler(-0.1, 0.1, -0.3)); }
      else { L.position.copy(h).add(V3(0.0, 0.055, 0.06)); L.quaternion.setFromEuler(new THREE.Euler(0, 0, 0.35)); }
      L.updateMatrixWorld(true); const q = new THREE.Quaternion(); L.getWorldQuaternion(q).invert(); col.quaternion.copy(q.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.15, 0.12 * Math.sin((t - T.q6) * 7) * Math.exp(-Math.max(0, t - T.cl2) * 1.5)))));
      if (pw.llave === "dos" && pw.sale > 0.15) { const V = LLAVE_V, g = manoPos(walter, 1); V.visible = true; V.scale.setScalar(1.75); V.position.copy(g).add(V3(0.0, 0.055, 0.06)); V.quaternion.setFromEuler(new THREE.Euler(0, 0, -0.35)); V.updateMatrixWorld(true); const q2 = new THREE.Quaternion(); V.getWorldQuaternion(q2).invert(); V.userData.col.quaternion.copy(q2.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -0.15, 0)))); }
    }
  }
  // ---- el freno de cerca ----
  if (tipo === "freno") {
    const x3 = R_F.clone(), manos = (D) => { D.updateWorldMatrix(true, false); for (const [M_, a] of [[MANO_DI, -2.25], [MANO_DD, -0.89]]) { M_.visible = true; M_.position.copy(objW(D, V3(Math.cos(a) * RD, Math.sin(a) * RD, 0.0))); M_.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x3, V3(0, 1, 0), N_F)); M_.rotateZ(D.rotation.z + (a + Math.PI / 2) * 0.62); M_.scale.setScalar(1.75); } };
    if (pa === "P2") {
      const g = t - T.cae, sh = [T.g1, T.g2].reduce((a, h) => a + (t >= h ? Math.sin((t - h) * 90) * Math.exp(-(t - h) * 16) * 0.006 : 0), 0), as = t >= T.g1 ? 0.05 : 0;
      VIEJO.forEach((v, i) => { const s = i ? 1 : -1; v.visible = true; if (g < 0) { v.position.set(sh + (t >= T.g1 ? s * 0.0035 : 0), 0, 0.032); v.rotation.set(0, 0, as * (t >= T.g1 ? 1 : 0)); } else { const q = Math.max(0, g - 0.16); v.position.set(s * (0.02 + 0.09 * g), -1.9 * q * q * (i ? 1 : 1.25) - 0.004, 0.036 + 0.1 * g); v.rotation.set(0.6 * g, 0, 0.05 - s * (0.12 + 1.1 * g)); } if (g > 1.0) v.visible = false; });
      const A = 0.36; let th; if (t < T.g1) th = lerp(A, 0, Math.pow(sg(t, T.g1 - 0.14, T.g1), 2)); else if (t < T.g2) th = t < T.g2 - 0.13 ? lerp(0, A, eo(sg(t, T.g1 + 0.02, T.g1 + 0.18))) : lerp(A, 0, Math.pow(sg(t, T.g2 - 0.13, T.g2), 2)); else th = lerp(0, 1.0, eio(sg(t, T.g2 + 0.03, T.g2 + 0.4)));
      const u = eo(sg(t, T.g2 + 0.05, T.g2 + 0.5)); MAZA.visible = u < 0.98; MAZA.scale.setScalar(1.12); MAZA.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x3, V3(0, 1, 0), N_F)); MAZA.rotateZ(-th); const pun = V3(-0.195, 0.38, 0.045).multiplyScalar(1.12), piv = V3(0.12, -0.35, 0), q = new THREE.Vector3().subVectors(pun, piv);
      const c = Math.cos(-th), s = Math.sin(-th), rx = piv.x + (0 - piv.x) * c - (0 - piv.y) * s, ry = piv.y + (0 - piv.x) * s + (0 - piv.y) * c, o = enF(0.215 - pun.x + rx + 0.7 * u, 0.02 - pun.y + ry - 0.2 * u, 0.13); MAZA.position.copy(o);
    } else {
      const D = pa === "P2i" ? DISCO5 : DISCO4, Y0 = -0.262, Z0 = 0.13; D.visible = true; let y, z, r = 0;
      if (pa === "P2i") { const e = eo(sg(t, T.p2i, T.c1)); if (t < T.c1) { y = lerp(Y0 - 0.12, -0.02, e); z = 0.1; } else if (t < T.c2) { const u = (t - T.c1) / (T.c2 - T.c1); y = lerp(-0.02, 0.0, u); z = 0.1 + 0.05 * Math.sin(Math.PI * u); r = 0.35 * eio(u); } else { const u = eio(sg(t, T.c2 + 0.03, T.c2 + 0.26)); y = lerp(0, Y0, u); z = lerp(0.1, Z0, u); r = lerp(0.35, 0, u); } }
      else { const u = eio(sg(t, T.q4i + 0.14, T.entra - 0.07)), v = Math.pow(sg(t, T.entra - 0.07, T.entra), 2); y = lerp(Y0, 0, u); z = lerp(lerp(Z0, 0.1, u), 0.02, v); }
      D.position.set(0, y, z); D.rotation.set(0, 0, r); manos(D); if (pa === "Q4i") { const u = eio(sg(t, T.entra + 0.06, T.entra + 0.3)); for (const M_ of [MANO_DI, MANO_DD]) M_.position.y -= 1.1 * u; }
    }
  }
  if (tipo === "llave") {
    const L = LLAVE_R, w = 0.1 * Math.sin((t - T.q6k) * 9) * Math.exp(-(t - T.q6k) * 2.2); L.visible = true; L.scale.setScalar(1.75); L.position.set(LX9, 0.085, 0); L.quaternion.setFromEuler(new THREE.Euler(0, -0.12, 0)); L.userData.col.quaternion.setFromEuler(new THREE.Euler(0, 0.12, w));
    MANO_LL.visible = true; MANO_LL.scale.setScalar(1.45); MANO_LL.position.set(LX9 + 0.03, 0.155, 0.0); MANO_LL.quaternion.setFromEuler(new THREE.Euler(0, 0, 2.5));
  }
  // ---- pantallas ----
  ponerCelu(plana, plana ? lerp(1, pa === "Q5" ? 1.015 : pa === "Q2t" ? 1 : 1.025, eio(sg(t, pl[1], pl[1] + 1.5))) : 1);
  if (pa === "Q2") { scene.background.setHex(0xc9c6b8); CELU.scale.multiplyScalar(0.87); CELU.position.y = 125 * halfK(); }   // (r2) la tablet más chica y arriba: el recuadro de Maxi va en la franja libre de abajo
  if (pa === "P3i") dibujarTienda(eio(sg(t, T.baja, T.sed)), sg(t, T.sed, T.sed + 0.3));
  if (pa === "Q1i") dibujarPres(sg(t, T.q1i, T.q1i + 0.22), t >= T.toca + 0.04, pu(sg(t, T.toca - 0.02, T.toca + 0.32)), sg(t, T.pide, T.pide + 0.26));
  if (pa === "Q1f") dibujarCamara(sg(t, T.q1f, T.flash), sg(t, T.flash - 0.08, T.flash + 0.08));
  if (pa === "Q2t") { dibujarCompara(1, 1, 0, pu(sg(t, T.no - 0.02, T.no + 0.3))); const u = eo(sg(t, T.q2t - 0.04, T.no)), v = eio(sg(t, T.no + 0.1, T.no + 0.32)); dedoEn(752 + 200 * (1 - u) + 60 * v, 1500 + 420 * (1 - u) + 160 * v); }
  if (pa === "Q2") dibujarCompara(sg(t, T.f1, T.f1 + 0.2), sg(t, T.f2, T.f2 + 0.2), sg(t, T.f2 + 0.5, T.f2 + 0.8));
  if (pa === "Q3") dibujarResp(false, sg(t, T.nol, T.nol + 0.2), 0, -1);
  if (pa === "Q3f") dibujarResp(true, sg(t, T.sil, T.sil + 0.2), sg(t, T.tur, T.tur + 0.2), pu(sg(t, T.tur - 0.08, T.tur + 0.24)));
  if (pa === "Q5") dibujarPanel(sg(t, T.cero, T.cero + 0.24), sg(t, T.cob, T.cob + 0.2));
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false; GUIA.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  renderer.render(scene, camera);
}
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const habla = (k, per, t0, { sobre = 90, minY = 330, dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) hablar(GL[k], per, ent(t0 - 0.04), 1, dx, minY, 1860, sobre); };
  const inserto = (k, t0, cy, hasta = 99, cx = 540) => { if (t >= t0 - 0.03 && t < hasta) ponerGlobo(GL[k], cx, cy, ent(t0 - 0.03), null, 2); };
  if (pa === "P1") { const c = T.w1 + CORTE.w1; if (t < c - 0.04) hablar(GL.w1a, walter, 1, 1, 0, 628, 1860, 60); else habla("w1", walter, c, { minY: 440 }); }
  if (pa === "P1o") habla("o2", oscar, T.o2, { minY: 440 });
  if (pa === "P1w") habla("w3", walter, T.w3);
  if (pa === "P1c") { habla("w4a", walter, T.w4, { hasta: T.w4 + CORTE.w4 - 0.04 }); habla("w4", walter, T.w4 + CORTE.w4); }
  if (pa === "P2i") inserto("m5i", T.m5, 300);
  if (pa === "P2m") habla("m5", maxi, T.m5 + CORTE.m5);
  if (pa === "P3") { habla("o6", oscar, T.o6, { hasta: T.w7 - 0.04 }); habla("w7", walter, T.w7); }
  if (pa === "P3i") inserto("w7i", T.p3i, 775, T.baja);
  if (pa === "P3w") habla("w8", walter, T.w8);
  if (pa === "P4") {
    habla("w9a", walter, T.w9, { hasta: T.w9 + CORTE.w9 - 0.04 }); habla("w9", walter, T.w9 + CORTE.w9, { hasta: T.alza + 0.04 }); if (t >= T.o10 && t < T.w11 - 0.3) inserto("o10", T.o10 + 0.02, 420);
    habla("w11a", walter, T.w11, { hasta: T.w11 + CORTE.w11 - 0.04 }); habla("w11", walter, T.w11 + CORTE.w11);
    if (t >= T.rot) ponerGlobo(ROT_.p4, 540, 1470, ent(T.rot), null, 3);
  }
  if (pa === "Q1g") habla("w13", walter, T.w13);
  if (pa === "Q2") { const c = T.m5b + CORTE.m5; if (t < c) inserto("m5c", T.m5b, 1555); else ponerGlobo(GL.m5b, 540, 1555, 1, null, 2); }
  if (pa === "Q2o") habla("o14", oscar, T.o14);
  if (pa === "Q3w") { habla("w8", walter, T.w8b, { hasta: T.w4c - 0.04 }); habla("w4c", walter, T.w4c); }
  if (pa === "Q4") { habla("w1c", walter, T.w1c, { minY: 440, hasta: T.o2b - 0.04 }); habla("o2", oscar, T.o2b, { minY: 440 }); }
  if (pa === "Q4w") habla("w15", walter, T.w15);
  if (pa === "Q6") { habla("w16", walter, T.w16, { minY: 440 }); for (const c of [T.cl1, T.cl2]) if (t >= c + 0.03 && (c === T.cl2 || t < T.cl2)) { autoW.updateMatrixWorld(true); const [ax, ay] = enPantalla(autoW.localToWorld(V3(0.2, 1.05, 0.5))), z = Math.sin((t - c) * 55) * 16 * Math.exp(-(t - c) * 9); ponerGlobo(CANDADO, Math.min(ax, 880) + z, ay - 170, ent(c + 0.03), null, 2); } }
  if (pa === "Q6o") habla("o6", oscar, T.o6b);
  if (pa === "Q6w") habla("w8", walter, T.w8c);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); const gl = renderer.getContext(); gl.finish(); const ms = Math.round(performance.now() - a); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls, ms }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
