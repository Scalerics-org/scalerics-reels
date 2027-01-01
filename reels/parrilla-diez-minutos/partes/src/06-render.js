// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const haciaC = (p) => camera.position.clone().sub(p).normalize();
const frenteDe = (per) => (per.raiz.updateMatrixWorld(true), V3(0, 0, 1).transformDirection(per.cuerpo.matrixWorld));
// un celular en la mano (o entre las dos), la pantalla hacia `f`
function celEn(c, per, i, f, up = V3(0, 1, 0), sube = 0.05) { const h = i === 2 ? manoPos(per, 0).add(manoPos(per, 1)).multiplyScalar(0.5) : manoPos(per, i); c.visible = true; orientar(c, up, f); c.position.copy(h).addScaledVector(up, sube).addScaledVector(f, 0.045); }
const punoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.localToWorld(V3(0, -0.07, 0.012)); };
const CAJA_P = crearCaja(); scene.add(CAJA_P); const MUZ = crearMuzza([1, 2]); CAJA_P.add(MUZ); MUZ.position.y = 0.006; const POR = crearPorcionMano(); scene.add(POR); POR.scale.setScalar(1.25);
const UTIL = [SERVIDA, PINZA, CEL_W, TABLET, CABALLETE, BANCO_G, CAJA_P, POR, REPAS, ...POC, ...PLATITO];
const MANO5 = crearManoAbierta(leandro.cfg.piel, true); const MANO_S = crearManoAbierta(fabian.cfg.piel, true), MANO_J = crearManoAbierta(fabian.cfg.piel); for (const m of [MANO5, MANO_S, MANO_J]) { m.scale.multiplyScalar(1.15 / (m === MANO5 ? 1 : 1)); UTIL.push(m); scene.add(m); } const MANOS_C = [0, 1].map((i) => { const g = new THREE.Group(), p = mat(susana.cfg.piel, 0.55), b = mesh(new THREE.SphereGeometry(1, 20, 14), p, 0, -0.03, 0); b.scale.set(0.05, 0.05, 0.07); g.add(b); for (let k = 0; k < 4; k++) { const d = mesh(new THREE.CapsuleGeometry(0.0145, 0.05, 5, 12), p, (i ? 1 : -1) * 0.018, 0.022, -0.048 + k * 0.032); d.rotation.z = (i ? 1 : -1) * 1.15; g.add(d); } const m = mesh(new THREE.CylinderGeometry(0.05, 0.062, 0.5, 18), mat(0x7f9a6c, 0.7), (i ? -1 : 1) * 0.04, -0.3, 0.05); m.rotation.z = (i ? -1 : 1) * 0.15; g.add(m); sombras(g); scene.add(g); UTIL.push(g); return g; });   // "Somos cinco.": la mano abierta
const SALON = [SET, TECHO, PARED_ALTA, SAL, SILLAS_ABAJO, SILLAS_ARRIBA, LAMPG, COLGANTES, ATRAS, MESA5, CIERRE];
const MANOS_T = {}; for (const k of ["walter", "fabian"]) { const G = new THREE.Group(), mg = { walter: 0x4f78a8, fabian: 0xf7f7f2 }[k], h = crearManoToque(PJ[k].cfg.piel), pi = mat(mg, 0.7); camera.add(G); G.add(h, mesh(new THREE.CylinderGeometry(0.062, 0.078, 0.9, 22), pi, 0, -0.47, 0)); G.traverse((o) => { o.renderOrder = 60; if (o.isMesh) { o.castShadow = o.receiveShadow = false; o.material = o.material.clone(); o.material.transparent = true; } }); MANOS_T[k] = G; }
function dedoEn(k, px, py) { const M_ = MANOS_T[k], kk = halfK() * 0.8, e = 1.7, r = 0.3, c = Math.cos(r), s = Math.sin(r), dx = -0.038 * e, dy = 0.222 * e; M_.visible = true; M_.scale.setScalar(e); M_.rotation.set(-0.25, 0, r); M_.position.set((px - 540) * kk - (dx * c - dy * s), (960 - py) * kk - (dx * s + dy * c), -0.8); }
const S0 = { sol: 1.55, cielo: 2.0, relleno: 1.0, rim: 1.9 };
function luces(lugar) {
  const c = lugar === "calle" || lugar === "banco", n = lugar === "cierre";
  scene.background.set(c ? 0x0b1220 : 0x0f1a2e); scene.environmentIntensity = c ? 0.4 : 0.55;
  sol.intensity = c ? 1.75 : n ? 1.25 : S0.sol; sol.color.set(c ? 0xffe3b8 : 0xfff0d8); cielo.intensity = c ? 1.25 : n ? 1.5 : S0.cielo; cielo.color.set(c ? 0xaebfe6 : 0xfff4e4); cielo.groundColor.set(c ? 0x3a3f58 : 0x6a5a4c);
  relleno.intensity = c ? 1.15 : n ? 0.9 : S0.relleno; rim.intensity = c ? 0.5 : S0.rim;
  if (c) { const X = lugar === "banco" ? BANCO.x : XC; sol.position.set(X + (lugar === "banco" ? 0.4 : 1.6), 6.2, 7.5); sol.target.position.set(X, 0.7, 1.0); sol.target.updateMatrixWorld(); relleno.position.set(X - 1.5, 2.2, 9); relleno.target.position.set(X, 1.2, 0.5); rim.position.set(X - 3, 5, -3); rim.target.position.set(X, 1, 1); }
  else { relleno.position.set(2, 3, 8); relleno.target.position.set(0, 1, 0); rim.position.set(-3, 4, -9); rim.target.position.set(0, 0, 0); }
  relleno.target.updateMatrixWorld(); rim.target.updateMatrixWorld();
}
scene.add(rim.target);
// el pocillo en el puño `i` de `per` (el asa hacia la mano) o apoyado en su platito
function tazaEnMano(g, per, i, s) { const h = punoPos(per, i); g.visible = true; g.position.copy(h).add(V3(-s * 0.137, -0.05, 0.02)); g.rotation.set(0, s > 0 ? 0 : Math.PI, 0); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], inserto = typeof pl[2] === "string"; planoActual = pa;
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(pl[2].length === 1 ? pl[2][0].slice(1) : catmull(pl[2], t), t, EN_CALLE.has(pa));
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- lo que no está en plano no se dibuja ----
  const calle = EN_CALLE.has(pa), dentro = !calle && !inserto, mesa = ["P4z", "Q5", "Q5r", "Q5w"].includes(pa), parrilla = ["P4", "P4r", "C"].includes(pa), cierre = ["Q5", "Q5r", "Q5w"].includes(pa), p2 = t >= P2 - 0.001;
  for (const o of SALON) o.visible = false; LUCES.forEach((l) => (l.visible = false)); CALLE.visible = calle; LETRERO.visible = calle && MADRE.has(pa) && t >= (pa === "P1" && !LIMPIO ? T.sube : 0); PUERTAS_C.forEach((p) => (p.visible = calle && pa !== "Q3b"));
  if (dentro) { SET.visible = true; TECHO.visible = camera.position.y < 2.4; PARED_ALTA.visible = !TECHO.visible; MESA5.visible = mesa; COLGANTES.visible = mesa; SAL.visible = SILLAS_ABAJO.visible = LAMPG.visible = ATRAS.visible = mesa && !cierre; ATRAS.position.set(pa === "P4z" ? 3.15 : 0, 0, pa === "P4z" ? -0.35 : 0); LUCES.forEach((l) => (l.visible = LAMPG.visible)); CIERRE.visible = cierre; SILLAS_ARRIBA.visible = cierre; }
  // ---- luz, fuego, humo ----
  luces(pa === "Q3b" ? "banco" : calle ? "calle" : cierre ? "cierre" : "salon"); if (!calle) { if (parrilla) ponerSol(-0.6, -1.6); else ponerSol(0.1, 0.6); }
  brasaL.intensity = (2.2 + 0.3 * Math.sin(t * 11) + 0.2 * Math.sin(t * 17)) * (parrilla ? 0.26 : 0.4); brasaL.visible = dentro;
  HUMO.forEach((h, i) => { const f = ((t * 0.2 + i / HUMO.length) % 1 + 1) % 1; h.position.set(GRILL.x - 0.6 + i * 0.13 + Math.sin(t * 0.7 + i) * 0.05, GRILL.y + 0.12 + f * 0.75, GRILL.z + 0.05); h.material.opacity = 0.14 * Math.sin(Math.PI * f); h.lookAt(camera.position); h.visible = dentro && parrilla && pa !== "C"; });
  CHISPAS.forEach((c) => (c.visible = false));
  // ---- la puerta ----
  if (calle) { const ab = { P7: eo(sg(t, T.abre, T.abre + 0.22)), P7f: 1, P7w: 1, P7g: 1, Q4: eo(sg(t, T.abre4, T.abre4 + 0.22)), P6: 0, Q2: 1 }[pa]; abrirHoja(0, ab ?? 1); abrirHoja(1, ab ?? 0); }
  // ---- utilería ----
  for (const o of UTIL) o.visible = false; for (const k in MANOS_T) MANOS_T[k].visible = false;
  CABALLETE.visible = p2 && MADRE.has(pa); BANCO_G.visible = pa === "Q3b"; SERVIDA.visible = mesa && pa !== "Q5r"; REPAS.visible = cierre;
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  const ponerP = (k, pr) => { if (pr) { const per = PJ[k]; per.raiz.visible = true; per.poner(pr); } };
  if (pa === "Q3b") for (const k of ["walter", "susana"]) ponerP(k, poseBanco(k, t));
  else if (MADRE.has(pa) || pa === "Q1b" || pa === "P3f") { if (pa !== "P3f") for (const k of ["walter", "susana", "graciela", "hector", "leandro"]) ponerP(k, poseVereda(k, t, pa === "Q1b" ? "Q1" : pa)); ponerP("fabian", poseFabian(t, pa)); ponerP("raul", poseRaul(t, pa)); }
  else if (calle) { for (const k of ["walter", "susana"]) ponerP(k, pose7(k, t, pa)); ponerP("fabian", poseFabian(t, pa)); if (pa === "P6") ponerP("sabri", poseSabri(t)); }
  else if (dentro) { ponerP("fabian", poseFabian(t, pa)); ponerP("raul", poseRaul(t, pa)); if (pa === "P4z") ponerP("perez", poseMesa4("perez", t, pa)); if (cierre && pa !== "Q5r") for (const k of ["walter", "susana"]) ponerP(k, poseMesa4(k, t, pa)); }
  if (pa === "Q1b") { const pr = poseVereda("walter", t, "Q1"); perAct = walter; pr.manoI = [0.1, 0.34, 0.38]; pr.codoI = CODO_I; pr.cabeza.asiente = lerp(0.16, -0.14, eio(sg(t, T.w15 - 0.06, T.w15 + 0.14))); pr.ojos.y = lerp(-0.5, 0.35, eio(sg(t, T.w15 - 0.06, T.w15 + 0.14))); cara(pr, { ...E_.ilusion, ojos: { ...E_.ilusion.ojos, x: pr.ojos.x, y: pr.ojos.y } }); SPK(pr, [T.w15, "w15", 0.7]); walter.poner(pr); }
  // ---- lo que tienen en las manos ----
  if (pa === "P4" || pa === "P4r") { const h = manoPos(raul, 1); PINZA.visible = true; PINZA.position.copy(h).addScaledVector(haciaC(h), 0.02); orientar(PINZA, V3(0.42, -0.5, 0.6).normalize(), V3(0.2, 0.6, 0.8)); }
  if (pa === "Q2") { const h = manoPos(raul, 1); PINZA.visible = true; PINZA.position.copy(h).addScaledVector(haciaC(h), 0.02); orientar(PINZA, V3(-0.2, 1, 0.15), haciaC(h)); if (fabian.raiz.visible) { const f = frenteDe(fabian), c = punoPos(fabian, 0).add(punoPos(fabian, 1)).multiplyScalar(0.5); TABLET.visible = true; TABLET.scale.setScalar(0.95); orientar(TABLET, V3(0, 1, -0.05), f); TABLET.position.copy(c).addScaledVector(f, -0.035).add(V3(0, 0.03, 0)); } }
  leandro.brazos[0].mano.visible = pa !== "P3"; if (pa === "P3") { leandro.raiz.updateMatrixWorld(true); const b = leandro.brazos[0], h = b.mano.getWorldPosition(new THREE.Vector3()); MANO5.visible = true; MANO5.position.copy(h).add(V3(0, -0.02, 0)); MANO5.rotation.set(-0.15, 0.05, -0.12); }
  // (r1) Fabián: la palma apoyada en el marco y, en Q1, la mano abierta hacia el caballete
  const marco = fabian.raiz.visible && (["P1", "P2", "P3", "P3f", "P5", "Q1b"].includes(pa) || pa === "Q1"), sen = pa === "Q1" && t > T.f14 - 0.14; fabian.brazos[1].mano.visible = !marco; fabian.brazos[0].mano.visible = !sen;
  if (marco) { MANO_J.visible = true; fabian.raiz.updateMatrixWorld(true); const h = fabian.brazos[1].mano.getWorldPosition(new THREE.Vector3()); orientar(MANO_J, V3(-1, 0.3, -0.12), V3(0, 0.1, -1)); MANO_J.position.copy(h).add(V3(0.02, -0.01, 0.01)); }
  if (sen) { MANO_S.visible = true; fabian.raiz.updateMatrixWorld(true); const b = fabian.brazos[0], h = b.mano.getWorldPosition(new THREE.Vector3()), d = h.clone().sub(b.codo.getWorldPosition(new THREE.Vector3())).normalize(); orientar(MANO_S, d, V3(0, 0.25, 1)); MANO_S.position.copy(h).addScaledVector(d, -0.01); }
  if (pa === "P5") { CEL_W.visible = true; pant(CEL_W, LISTA_T); const h = punoPos(walter, 1), f = frenteDe(walter); orientar(CEL_W, V3(0, 1, -0.1), V3(1, 0, -0.55)); CEL_W.position.copy(h).add(V3(0.05, 0.07, 0.02)); }
  if (pa === "Q1b") { CEL_W.visible = true; pant(CEL_W, LISTA_T); const f = frenteDe(walter); celEn(CEL_W, walter, 0, f.clone().multiplyScalar(-1).add(V3(0, 0.5, 0)).normalize(), V3(0, 1, 0), 0.08); }
  if (pa === "Q3b") { CEL_W.visible = true; pant(CEL_W, AVISO_T); const par = t > T.w19 - 0.1, h = punoPos(walter, 1), v = t < T.q3b + 0.5 ? 0.012 * Math.sin(t * 90) : 0; orientar(CEL_W, V3(0, 1, -0.25), par ? V3(0, 0, 1) : V3(0.15, 0.55, 1)); CEL_W.position.copy(h).add(V3(v, 0.08, 0.05)); }
  if (pa === "P6") { const h = punoPos(sabri, 0).add(punoPos(sabri, 1)).multiplyScalar(0.5), f = frenteDe(sabri); CAJA_P.visible = true; CAJA_P.userData.bis.rotation.x = 0; MUZ.visible = false; CAJA_P.position.copy(h).addScaledVector(f, 0.12).add(V3(0, 0.03, 0)); CAJA_P.rotation.set(0.12, sabri.raiz.rotation.y, 0, "YXZ"); }
  if (["P7", "P7w", "P7g", "P7f"].includes(pa)) {
    CAJA_P.visible = MUZ.visible = true; CAJA_P.userData.bis.rotation.x = -4.1;   // la tapa cuelga hacia adelante: se ven la pizza y la cara de Susana
    if (pa === "P7f") { CAJA_P.position.set(XC - 0.36, 0.9, 1.75); CAJA_P.rotation.set(-0.5, Math.PI + 0.16, 0, "YXZ"); susana.raiz.visible = walter.raiz.visible = false; CAJA_P.updateMatrixWorld(true); MANOS_C.forEach((m, i) => { m.visible = true; m.position.copy(CAJA_P.localToWorld(V3(i ? 0.245 : -0.245, 0.02, i ? 0.13 : 0.05))); m.rotation.set(0.3, 0.16, 0); }); }
    else { const h = punoPos(susana, 0).add(punoPos(susana, 1)).multiplyScalar(0.5), f = frenteDe(susana); CAJA_P.position.copy(h).addScaledVector(f, 0.13).add(V3(0, 0.02, 0)); CAJA_P.rotation.set(-0.34, susana.raiz.rotation.y + Math.PI, 0, "YXZ");
      POR.visible = true; const p = punoPos(walter, 1), b = walter.cabeza.localToWorld(V3(0.02, 0.14, 0.34)), d = b.clone().sub(p).normalize(), dir = d.clone().lerp(V3(0.75, 0.35, 0.3), pa === "P7" ? 1 - Math.sin(Math.PI * sg(t, T.masca - 0.1, T.masca + 0.34)) : 1).normalize(); const x = dir, z0 = haciaC(p), y = z0.clone().multiplyScalar(0.75).add(V3(0, 0.6, 0)); y.addScaledVector(x, -y.dot(x)).normalize(); const z = new THREE.Vector3().crossVectors(x, y); POR.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); POR.position.copy(p).addScaledVector(x, 0.0).addScaledVector(y, 0.035); POR.userData.bis.rotation.z = -0.22; }
  }
  if (pa === "P4z" || pa === "Q5" || pa === "Q5w") { // la mesa 4: el pocillo del lugar de Walter y, en Q5, el de Susana
    PLATITO[0].visible = true; PLATITO[0].position.set(0.2, TY, 1.62); tazaEnMano(POC[0], pa === "P4z" ? perez : walter, 0, 1);
    if (pa === "Q5") { PLATITO[1].visible = POC[1].visible = true; PLATITO[1].position.set(-0.2, TY, 1.62); tazaEnMano(POC[1], susana, 1, -1); }
  }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.raiz.visible) p.ojoLejano(camera.position);
  // ---- insertos, globos y rótulos ----
  for (const k in INSERTOS) INSERTOS[k].g.visible = false;
  if (inserto) {
    ponerCam([0, 1.5, 30, 0, 1.5, 20, 40], t, true); camera.updateMatrixWorld(true);
    ponerInserto(pl[2], DIB[pl[2]], t, (pl[2] === "tablet" ? 0.955 : 1) + 0.02 * eio(sg(t, pl[1], pl[1] + 1.8)));
    const dedo = (k, n, X, Y, t0, t1, sale) => { const [x, y] = aPant(n, X, Y), a = eio(sg(t, t0, t1)), v = eio(sg(t, t1 + 0.08, t1 + 0.34)); if (t > t0 && v < 1) dedoEn(k, lerp(lerp(900, x, a), sale ? 980 : x, v), lerp(lerp(2000, y, a), sale ? 2250 : y, v)); };
    if (pa === "Q1i") { const [x2, y2] = aPant("celular", BOT[1][1], 850), [xa, ya] = aPant("celular", 560, 1110); if (t < T.tocN + 0.1) dedo("walter", "celular", BOT[1][1], 850, T.q1i + 0.1, T.tocN); else { const u = eio(sg(t, T.tocN + 0.1, T.tocA)), v = eio(sg(t, T.tocA + 0.08, T.tocA + 0.3)); if (v < 1) dedoEn("walter", lerp(lerp(x2, xa, u), 980, v), lerp(lerp(y2, ya, u), 2250, v)); } }
    if (pa === "Q3i") dedo("fabian", "tablet", 560, 1150, T.q3i + 0.4, T.avisa, true);
  }
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false; AVISO.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (ti < 0.1 ? 1 : t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (g, ti, cy, cx = 540, hasta = 99) => { if (t >= ti && t < hasta) ponerGlobo(g, cx, cy, ent(ti), null, 3); };
    const habla = (k, per, t0, { sobre = 70, minY = 262, dx = 0, hasta = 99 } = {}) => { if ((t >= t0 - 0.04 || t0 < 0.2) && t < hasta) hablar(GL[k], per, ent(t0 - 0.04), 1, dx, minY, 1860, sobre); };
    // burbuja en un lugar fijo, con la cola a la boca del que habla (por el costado de su cabeza)
    const suelta = (k, per, t0, cx, cy, hasta = 99, lado = 0) => { if ((t >= t0 - 0.04 || t0 < 0.2) && t < hasta) { const [hx, hy] = coronillaPx(per); ponerGlobo(GL[k], cx, cy, ent(t0 - 0.04), [hx + lado, hy + 20], 2); } };
    if (pa === "P1") { suelta("falta", walter, T.w1, 360, 610, T.f2 - 0.05, -40); suelta("diez", fabian, T.f2, 400, 600); }
    if (pa === "P2") { suelta("faltaG", graciela, T.g3, 690, 600, T.f2b - 0.05); suelta("diez", fabian, T.f2b, 400, 600); }
    if (pa === "P3") { if (t >= T.p3 + 0.02 && t < T.w4 + 0.45) hablarAbajo(GL.cinco, leandro, ent(T.p3 + 0.02), 1530, -60); suelta("w4", walter, T.w4, 330, 600, 99, -40); }
    if (pa === "P3f") habla("f5", fabian, T.f5);
    if (pa === "P4") { habla("f6a", fabian, T.f6, { hasta: T.f6 + 0.44 }); habla("f6", fabian, T.f6 + 0.48, { dx: -80 }); }
    if (pa === "P4z") habla("cafe", perez, T.p4z + 0.1, { dx: -120 });
    if (pa === "P4r") habla("r7", raul, T.r7);
    if (pa === "P5") suelta("muzza", walter, T.p5 + 0.3, 330, 610, 99, -40);
    if (pa === "P6") { habla("sa8", sabri, T.sa8, { hasta: T.w9 - 0.05, dx: -120 }); habla("w9", walter, T.w9); }
    if (pa === "P7") habla("f10", fabian, T.f10, { hasta: T.masca + 0.1 });
    if (pa === "P7f") habla("f11", fabian, T.f11);
    if (pa === "P7w") habla("w12", walter, T.w12, { dx: 60 });
    if (pa === "P7g") rot(ROT_.plata, T.rot, 1480);
    if (pa === "Q1") { suelta("falta", walter, T.w1b, 360, 610, T.f14 - 0.05, -40); suelta("f14", fabian, T.f14, 400, 600); }
    if (pa === "Q1b") { suelta("w15", walter, T.w15, 340, 500, T.f16 - 0.05, -40); suelta("f16", fabian, T.f16, 440, 500); rot(ROT_.ve, T.f16 + 0.05, 1560); }
    if (pa === "Q2") { suelta("r17", raul, T.r17, 320, 600, T.f18 - 0.05); suelta("f18", fabian, T.f18, 720, 600); }
    if (pa === "Q3b") { if (t < T.w19 - 0.1) { ponerGlobo(AVISO, 540, 545, ent(T.q3b), null, 2); } else habla("w19", walter, T.w19, { dx: 60 }); }
    if (pa === "Q4") { habla("f10", fabian, T.f10b, { hasta: T.w9b - 0.05 }); habla("w9", walter, T.w9b); rot(ROT_.esp, T.rot4, 1480); }
    if (pa === "Q5") { const c = T.r20 + 0.74; habla("r20a", raul, T.r20, { hasta: c }); habla("r20", raul, c + 0.04, { hasta: T.w21 - 0.05 }); habla("w21", walter, T.w21, { dx: -60 }); }
    if (pa === "Q5r") habla("r22", raul, T.r22);
    if (pa === "Q5w") habla("w23", walter, T.w23, { dx: -160 });
  }
  renderer.render(scene, camera);
}
{ const v = new Set(); const pon = (o) => o.traverse((m) => { if (m.isMesh) [].concat(m.material).forEach((q) => { if (q.isMeshStandardMaterial && !v.has(q)) { v.add(q); q.envMap = ENTORNO; q.envMapIntensity = 0.55; q.needsUpdate = true; } }); }); [...TODOS.map((p) => p.raiz), MESA5, PARR, ...Object.values(MANOS_T), ...UTIL].forEach(pon); }
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); const g = renderer.getContext(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); const ms = Math.round(performance.now() - a); const c = {}; for (const [k, p] of Object.entries(PJ)) if (p.raiz.visible) c[k] = enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)); return { plano: planoActual, ms, tri: Math.round(renderer.info.render.triangles / 1000), calls: renderer.info.render.calls, avisos: AVISOS.slice(), c }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
window.__tresE = { sol, relleno, rim, scene, renderer };   // partes/rend.mjs
