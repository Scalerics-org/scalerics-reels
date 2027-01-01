// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
function orientar(obj, dir, frente) { const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z); obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); }
const objW = (o, l) => { o.updateWorldMatrix(true, false); return o.localToWorld(l.clone()); };
const partesBrazo = (b) => [b.bola, b.sup1, b.codo, b.ante, b.puno, b.mano];
const PUNO_VIS = TODOS.map((p) => p.brazos.map((b) => b.puno.visible));
fusionar(SET);
const CEL_A = crearCelMano(MANO_A, ELENCO.walter.piel), CEL_B = crearCelMano(MANO_B, ELENCO.walter.piel); scene.add(CEL_A, CEL_B);
const CEL_W = crearCelMano(MANO_C, ELENCO.walter.piel), CEL_CU = crearCelMano(MANO_C, ELENCO.daniel.piel), CEL_K = crearCelMano(MANO_T, ELENCO.walter.piel), CEL_M = crearCelMano(MANO_V, ELENCO.maxi.piel);
const BRAZO_O = crearBrazoLibre(ELENCO.oscar.piel, CAMISA_O); BRAZO_O.g.remove(BRAZO_O.mano); BRAZO_O.mano = crearManoAgarra(ELENCO.oscar.piel, false, 1.1, 1.2); BRAZO_O.g.add(BRAZO_O.mano);   // (r1) cerrada sobre la manija
const MANO_MX = [crearManoAgarra(ELENCO.maxi.piel), crearManoAgarra(ELENCO.maxi.piel, true)];
const ANTE_MX = [0, 1].map(() => { const o = mesh(new THREE.CylinderGeometry(1, 0.86, 1, 22), mat(ELENCO.maxi.piel, 0.55)); scene.add(o); return o; });
const BANCO_T = caja(1.6, 0.06, 0.8, M.madera, 0, 0, 0, 0.02); scene.add(BANCO_T); tablet.position.set(120, 1.0, 0); BANCO_T.position.set(120, 0.97, 0.05);
const SUELTOS = [LLAVE, MATE, CEL_A, CEL_B, CEL_W, CEL_CU, CEL_K, CEL_M, BAT_V, BAT_N, ALT, BUR, TESTER, ...PUNTAS, ...CABLES, PINZA, CABLE_P, TAB_O, CUERDA, PARL, BRAZO_O.g, ...MANO_MX, ...ANTE_MX]; for (const o of [CEL_W, CEL_CU, CEL_K, CEL_M, ...MANO_MX]) scene.add(o);
const LUGAR = (pa) => (pa === "Q3" ? "coc" : pa === "P2i" ? "mot" : pa === "Q1t" ? "tab" : ["Q3c", "Q4", "Q4b"].includes(pa) ? "cel" : "tal");
// n = la noche del apagón (0 día .. 1 a oscuras): es noche de dibujo, las caras se leen
const COL_D = { pared: new THREE.Color(CEL_C), paredN: new THREE.Color(0x1b2740), rel: new THREE.Color(0xf4f6ff), relN: new THREE.Color(0x7f9cff), cie: new THREE.Color(0xf8faf6), cieN: new THREE.Color(0x5b78c8), sue: new THREE.Color(0x8a8678), sueN: new THREE.Color(0x1b2544) };
function luces(l, pa, n, verde, t) {
  const X = l === "coc" ? KX + 0.4 : l === "mot" ? MX : ["P5m", "P5o", "Q5m"].includes(pa) ? MX2 : 0, Z = pa === "C" ? 0.6 : 0;
  sol.position.set(X + 3.0, l === "mot" ? 3.2 : 5.4, Z + (l === "coc" ? 5 : 7.5)); sol.target.position.set(X, l === "mot" ? 0 : 0.9, Z - 0.3); sol.intensity = lerp(l === "coc" ? 1.7 : 1.6, 0.22, n);
  relleno.position.set(X - 3, 1.6, Z + 7); relleno.target.position.set(X, 1.2, Z); relleno.intensity = lerp(l === "coc" ? 0.5 : 0.75, 0.72, n); relleno.color.copy(COL_D.rel).lerp(COL_D.relN, n);
  cielo.intensity = lerp(1.6, 0.82, n); cielo.color.copy(COL_D.cie).lerp(COL_D.cieN, n); cielo.groundColor.copy(COL_D.sue).lerp(COL_D.sueN, n); rim.intensity = lerp(0.5, 0.12, n); scene.environmentIntensity = lerp(0.45, 0.1, n);
  PARED.color.copy(COL_D.pared).lerp(COL_D.paredN, n);
  LUZ_V.intensity = LUZ_C.intensity = 0; LUZ_C.color.setHex(pa === "P5" ? 0xa9bcff : 0xa6e884); LUZ_V.color.setHex(pa === "P5i" ? 0x9be86e : 0x5ce611);
  if (!n) return;
  if (pa === "P5") { LUZ_V.position.set(0.1, 1.6, 0.16); LUZ_V.intensity = 0.5 * verde; LUZ_C.position.set(0.1, 1.75, 3.6); LUZ_C.intensity = 6.5 * n; }
  else if (pa === "P5i") { LUZ_V.position.set(0, 1.5, 3.2); LUZ_V.intensity = 5.5 * verde; }
  else if (pa === "P5w" || pa === "P5v") { LUZ_V.position.set(0.45, 1.25, 0.5); LUZ_V.intensity = 0.8 * verde; LUZ_C.position.set(0.5, 1.35, 1.9); LUZ_C.intensity = 2.0 * verde; }
  else { LUZ_C.color.setHex(0xe4e4f4); LUZ_C.position.set(MX2 + 0.2, 1.8, 3.7); LUZ_C.intensity = pa === "P5o" ? 7 : 9; LUZ_V.position.set(MX2 - 1.7, 1.2, 1.2); LUZ_V.intensity = 0.9 * verde; rim.intensity = 1.5; }
}
const PLANO_MATE = { P1: 1, P3: 1, P4: 1, Q5: 1, Q5m: 1, Q6: 1, C: 1, PORT: 1 };
let CUERDA_X = 0.25, CUERDA_Y0 = 1.45, CUERDA_Z = 0.65;
{ maxi.poner(poseMaxi(T.off - 0.3, "P5")); const h = manoPos(maxi, 0); CUERDA_X = h.x; CUERDA_Y0 = h.y - 0.13; CUERDA_Z = h.z + 0.035; }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), VID = VERM === "vid", PORT = VERM && VERM.startsWith("cam:"), pa = PORT ? "PORT" : VID ? "VID" : pl[0]; planoActual = pa;
  const L = PORT || VID ? "tal" : LUGAR(pa), tal = L === "tal";
  const n = ["P5i", "P5w", "P5m", "P5v", "P5o"].includes(pa) ? 1 : pa === "P5" ? eio(sg(t, T.off, T.off + 0.12)) : 0, verde = pa === "P5i" ? 0.9 : pa === "P5" ? late(t, T.off + 0.3) * sg(t, T.off + 0.25, T.off + 0.45) : n ? late(t, T.off + 0.3) : 0;
  luces(L, pa, n, pa === "P5i" ? 1 : n && pa !== "P5" ? 0.72 + 0.28 * verde : verde, t);
  SET.visible = tal; PERSIANA.visible = tal && pa.startsWith("P5"); COC.visible = L === "coc"; MOTOR.visible = L === "mot"; tablet.visible = BANCO_T.visible = L === "tab"; scene.background.setHex(L === "coc" ? 0xe8e3d2 : n > 0.5 ? 0x1b2740 : CEL_C);
  // ---- la cámara ----
  let cam = Array.isArray(pl[2]) ? catmull(pl[2], t) : CAM_0;
  ponerCam(cam, t, true);
  if (PORT) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  if (VID) ponerCam([0, 1.15, 4.9, 0, 1.02, 0, 40], t, true);
  if (window.__cam) ponerCam(window.__cam, t, true);
  camera.updateMatrixWorld(true);
  for (const o of SUELTOS) o.visible = false; for (const k in PALMAS) PALMAS[k].visible = false;
  // ---- el auto, el baúl y el parlante ----
  const gris = pa === "Q6" || pa === "C", abierto = pa === "P5i" ? eio(sg(t, T.abre - 0.04, T.abre + 0.38)) * (1 + 0.03 * Math.sin(Math.PI * sg(t, T.abre + 0.38, T.abre + 0.6))) : ["P5w", "P5v", "Q2", "Q5", "VID"].includes(pa) ? 1 : 0;
  autoW.visible = autoG.visible = false;
  if (tal) {
    const cerrado = !["P5w", "P5v", "Q2", "Q5", "VID"].includes(pa) && !(pa === "P5i" && t > T.abre + 0.12), pr6 = gris ? late(t, T.luz6 + 0.05) * sg(t, T.luz6, T.luz6 + 0.12) : 0;
    ponerAuto({ abierto, gris, mate: n > 0, claro: pa === "P5" ? n : pa === "P5i" ? 1 : gris ? sg(t, T.luz6 - 0.1, T.luz6 + 0.1) : 0 });
    const luz = pa === "Q5" ? 0 : pa === "P5i" ? 0.9 : pa === "P5" ? Math.max(0.12 * (1 - n), 0.95 * verde) : gris ? pr6 : n ? 0.75 + 0.25 * verde : pa === "VID" ? 1 : pa === "Q2" ? 0.7 + 0.3 * late(t, T.q2) : PORT ? 0 : 0.06 + 0.04 * late(t, 0);
    ponerParlante(luz, pa === "P5i" ? 1 - sg(t, T.abre - 0.02, T.abre + 0.12) : cerrado ? 1 : 0, !n);
  }
  for (const p of UW.patentes) p.visible = !PORT;
  // ---- personajes ----
  TODOS.forEach((p, i) => { p.raiz.visible = false; p.brazos.forEach((b, j) => { for (const o of partesBrazo(b)) o.visible = true; b.puno.visible = PUNO_VIS[i][j]; }); });
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.raiz.rotation.set(0, 0, 0); per.poner(pr); } return pr; };
  ponerP(oscar, poseOscar(t, pa)); const pw = ponerP(walter, poseWalter(t, pa)), pm = ponerP(maxi, poseMaxi(t, pa)); ponerP(cunado, poseCunado(t, pa));
  // ---- lo que tienen en la mano ----
  if (PLANO_MATE[pa] && oscar.raiz.visible) { const h = manoPos(oscar, 1), f = V3(0, 0, 1).applyQuaternion(oscar.raiz.quaternion); MATE.visible = true; MATE.position.copy(h).addScaledVector(f, 0.075).add(V3(0, -0.035, 0)); MATE.rotation.set(0.1, oscar.raiz.rotation.y + 0.4, 0); }
  const celEn = (o, per, i, rot, k) => { const h = manoPos(per, i); per.brazos[i].mano.visible = per.brazos[i].puno.visible = false; o.visible = true; o.scale.setScalar(k); o.rotation.set(...rot, "YXZ"); o.position.set(0, 0, 0); const w = objW(o, o.userData.muneca); o.position.copy(h).sub(w); };
  if (["P1", "P3", "P4", "Q1", "PORT"].includes(pa)) celEn(pa === "P3" ? CEL_A : pa === "P4" ? CEL_B : CEL_W, walter, 0, [-0.05, 0.3, -0.08], 1.2);
  if (pa === "Q6") { celEn(CEL_CU, cunado, 0, [-0.05, 0.3, -0.08], 1.2); }
  if (pa === "Q3") celEn(CEL_K, walter, 0, [-0.3, Math.PI + 0.75, 0], 1.2);
  if (pa === "Q5") { const h = objW(walter.brazos[0].mano, V3(0, -0.118, 0.03)); LLAVE.visible = true; LLAVE.position.copy(h).add(V3(0.0, -0.022, 0.012)); LLAVE.rotation.set(0, 0.2, 0.25 * Math.sin((t - T.q5) * 6.5) * Math.exp(-(t - T.q5) * 0.5)); }
  const palma = (k, per, i, dir, frente, esc = 1.05) => { const m = PALMAS[k]; per.brazos[i].mano.visible = false; m.visible = true; m.position.copy(manoPos(per, i)); orientar(m, dir, frente); m.scale.set(i === 0 ? -esc : esc, esc, esc); };
  if (pa === "P5w" || pa === "P5v") palma("wI", walter, 0, V3(1, 0.25, -0.1), V3(0, 0.5, 1));
  if (pa === "P2" && t > T.w5 - 0.02) palma("wI", walter, 0, V3(0.45, 1, 0.1), V3(0.4, 0, 1));
  if (pa === "Q6" && pw?.saluda > 0.3) palma("wI", walter, 0, V3(0.15, 1, 0), V3(0, 0, 1));
  if (pa === "P2") { // el tester: el cuerpo en la izquierda, las dos puntas en la derecha
    const h = manoPos(oscar, 0), q = manoPos(oscar, 1); TESTER.visible = true; TESTER.position.copy(h).add(V3(-0.02, 0.1, 0.085)); TESTER.rotation.set(-0.15, -0.2, 0);
    PUNTAS.forEach((p, i) => { p.visible = true; p.position.copy(q).add(V3((i ? 1 : -1) * 0.022, 0.03, 0.045)); p.rotation.set(0.1, 0, (i ? -1 : 1) * 0.24); const a = objW(p, V3(0, -0.05, 0)), b = objW(TESTER, V3((i ? 1 : -1) * 0.035, -0.12, 0.02)); ponerCable(CABLES[i], [a, a.clone().add(V3(0, -0.13, 0.03)), a.clone().lerp(b, 0.5).add(V3(0, -0.26, 0.06)), b.clone().add(V3(0, -0.07, 0.03)), b]); }); }
  if (pa === "Q1") { const a = manoPos(oscar, 0), b = manoPos(oscar, 1), c = a.clone().add(b).multiplyScalar(0.5); TAB_O.visible = true; TAB_O.position.copy(c).add(V3(0, 0.07, 0.03)); TAB_O.rotation.set(0.95, oscar.raiz.rotation.y + Math.PI, 0, "YXZ"); TAB_O.rotation.x = -0.75; }
  // ---- las piezas ----
  if (pa === "P3" || pa === "P4" || pa === "P5") {
    ponerPieza(BAT_V, FILA.bat);
    const llevar = (o, v, tp, dy) => { const s = t - tp; o.visible = true; if (s >= 0) { ponerPieza(o, v); o.position.y += 0.02 * Math.abs(Math.sin(cl(s / 0.16) * Math.PI)); } else { const c = manoPos(maxi, 0).add(manoPos(maxi, 1)).multiplyScalar(0.5), u = eio(sg(t, tp - 0.2, tp)), ux = u; o.position.set(lerp(c.x, v[0], ux), lerp(c.y + dy, v[1], u), lerp(c.z + 0.06, v[2], u)); o.rotation.set(0, v[3], 0); } };
    if (pa === "P3") llevar(ALT, FILA.alt, T.pone3, 0.06); else { ponerPieza(ALT, FILA.alt); if (pa === "P4") llevar(BUR, FILA.bur, T.pone4, -0.1); else ponerPieza(BUR, FILA.bur); }
  }
  if (pa === "P5m" || pa === "P5o") { ponerPieza(BAT_V, [MX2 - 0.63, 0, 1.15, 0.18]); ponerPieza(ALT, [MX2 - 0.07, 0.19, 1.2, 0.35]); ponerPieza(BUR, [MX2 + 0.52, 0, 1.15, -0.2]); }
  if (pa === "PORT") { const c = manoPos(maxi, 0).add(manoPos(maxi, 1)).multiplyScalar(0.5); BAT_N.visible = true; BAT_N.position.copy(c).add(V3(0, -0.18, 0.05)); BAT_N.rotation.set(0, 0, 0); BAT_N.scale.setScalar(1.3); }
  if (pa === "P2i") { // la batería nueva baja a la bandeja, con las dos manos
    const u = sg(t, T.p2i - 0.05, T.clac), y = 0.5 * (1 - u * u), b = t > T.clac ? 0.02 * Math.exp(-(t - T.clac) * 14) * Math.cos((t - T.clac) * 50) : 0, f = sg(t, T.clac + 0.14, T.clac + 0.32) ** 1.5; BAT_N.visible = true; BAT_N.scale.setScalar(1); BAT_N.position.copy(LUGAR_BAT).add(V3(0, y + b, 0)); BAT_N.rotation.set(0, 0, 0);
    MANO_MX.forEach((m, i) => { // (r1) desde la cámara: los antebrazos entran por abajo y las manos toman los costados
      const s = i ? 1 : -1, W = BAT_N.position.clone().add(V3(s * (0.285 + 0.06 * f), 0.16 + 0.35 * f, 0.22 + 1.3 * f)), H = W.clone().add(V3(i ? 0.02 : -0.12, 0.38, 0.95)); m.visible = ANTE_MX[i].visible = f < 0.98; m.position.copy(W); orientar(m, V3(-s * 0.1, -0.12, -1), V3(-s, -0.25, 0.1)); const k = 1.75; m.scale.set((i ? 1 : -1) * k, k, k); ponerHueso(ANTE_MX[i], W.clone().add(V3(0, 0, -0.03)), H, 0.085); }); }
  // ---- la cuerda de la luz ----
  if (pa === "P5") { const h = manoPos(maxi, 0), y0 = CUERDA_Y0, su = t > T.off + 0.14; CUERDA.visible = true; if (!su) CUERDA.position.set(h.x, h.y - 0.13, h.z + 0.035); else { const e = t - T.off - 0.14; CUERDA.position.set(CUERDA_X + 0.02 * Math.sin(e * 9) * Math.exp(-e * 1.5), y0 + 0.03 * Math.exp(-e * 5) * Math.sin(e * 22), CUERDA_Z); } }
  // ---- Óscar levanta el portón (P5i): solo el brazo, desde la derecha ----
  if (pa === "P5i") { // (r2) tira de la manija y la suelta enseguida: la mano sale del arco del portón (r mayor que su borde) y se va abajo a la derecha
    const th = T_ABIERTO * abierto, sale = eo(sg(t, T.abre + 0.075, T.abre + 0.15)), va = eio(sg(t, T.abre + 0.085, T.abre + 0.27)), c = Math.cos(th), q = Math.sin(th), r = 1.2, A = V3(0.31, 1.95 - r * c + 0.085 * q, -0.098 + r * q + 0.085 * c);
    if (sale > 0) { const a = T_ABIERTO * eio(0.115 / 0.42); A.set(0.31, 1.95 - (1.2 + 0.36 * sale) * Math.cos(a), -0.098 + 1.2 * Math.sin(a) + 0.085 + 0.3 * sale); }
    const W = A.lerp(V3(1.75, 0.25, 1.5), va), S = V3(1.55, 0.95, 1.35).lerp(V3(2.4, 0.2, 1.6), va), E = S.clone().lerp(W, 0.5).add(V3(0.05, -0.16, 0.1)), e = lerp(1, 0, sale); ponerBrazoLibre(BRAZO_O, S, E, W, V3(-0.12, lerp(0.9, c, e), lerp(-0.2, -q, e)), V3(0, lerp(-0.2, -q, e), lerp(-1, -c, e)), 1.35); }
  // ---- la pinza y el celular de Maxi (Q2) ----
  if (pa === "Q2") { CABLE_P.visible = true; PINZA.visible = true; PINZA.scale.setScalar(1.25); PINZA.position.copy(APICE); PINZA.rotation.set(0.05, -0.15, 0.06); celEn(CEL_M, maxi, 0, [-0.08, -0.32, -0.06], 1.15); }
  // ---- pantallas ----
  ponerCelu(L === "cel");
  if (pa === "Q1t") { dibujarOrden(sg(t, T.pidio, T.pidio + 0.2), sg(t, T.falta, T.falta + 0.2), 0.5 - 0.5 * Math.cos((t - T.falta) * 9), pu(sg(t, T.graba - 0.04, T.graba + 0.24))); tablet.updateMatrixWorld(true); const [, H] = tablet.userData.tam; camPantalla(tablet.userData.pivote, V3(0, H / 2 + 0.012, 0.0065), V3(0, 0, 1), H, lerp(0.69, 0.71, sg(t, T.q1t, T.q2)), 40, t); }
  if (pa === "Q3c") dibujarMsj(sg(t, T.enc - 0.02, T.enc + 0.2), sg(t, T.q3b, T.q3b + 0.3), pu(sg(t, T.comp - 0.04, T.comp + 0.24)));
  if (pa === "Q4") dibujarChat(sg(t, T.envia, T.envia + 0.2), en(t, T.esc1, T.nada) || en(t, T.esc2, T.dije) ? 1 : 0, t >= T.dije ? 0.55 + 0.45 * sg(t, T.dije, T.dije + 0.14) : 0);
  if (pa === "Q4b") dibujarElige(pu(sg(t, T.elige - 0.04, T.elige + 0.14)), sg(t, T.conf, T.conf + 0.18));
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false; for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  renderer.render(scene, camera);
}
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const arriba = (g, per, t0, { minY = 270, dx = 0, sobre = 70, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) hablar(GL[g], per, ent(t0 - 0.04), 1, dx, minY, 1860, sobre); };
  const doble = (a, b, per, t0, c, o) => { if (t < t0 + c) arriba(a, per, t0, o); else if (t < (o?.hasta ?? 99)) arriba(b, per, t0 + c + 0.04, o); };
  const guia = (i, x0, y0, w, t0) => { const [x1, y1] = enPantalla(w); ponerGuia(GUIAS[i], x0, y0, x1, y1, eo(sg(t, t0, t0 + 0.2))); };
  const etiqueta = (r, x, y, w, t0) => { if (t < t0) return; guia(0, x, y, w, t0); ponerGlobo(ROT_[r], x, y, ent(t0), null, 3); };
  if (pa === "P1") { if (t < T.o2 - 0.04) hablar(GL.w1b, walter, 1, 1, 130, 250, 1860, 80); else if (t < T.w3 - 0.04) arriba("o2", oscar, T.o2, { dx: -90 }); else arriba("w3", walter, T.w3, { dx: 60 }); }
  if (pa === "P2") { if (t < T.w5 - 0.04) arriba("o4", oscar, T.o4, { dx: -60 }); else arriba("w5", walter, T.w5, { dx: 60 }); }
  if (pa === "P2i") { if (t >= T.clac + 0.06) { guia(0, 540, 1420, LUGAR_BAT.clone().add(V3(-0.05, 0.2, 0.1)), T.clac + 0.06); ponerGlobo(ROT_.bat, 540, 1440, ent(T.clac + 0.06), null, 3); } }
  if (pa === "P3") { arriba("w6b", walter, T.w6, { dx: 130 }); etiqueta("alt", 830, 1440, V3(FILA.alt[0] + 0.16, 0.22, FILA.alt[2] + 0.1), T.pone3 + 0.14); }
  if (pa === "P4") { arriba("w7b", walter, T.w7, { dx: 130 }); etiqueta("bur", 850, 1440, V3(FILA.bur[0] + 0.02, 0.3, FILA.bur[2] + 0.1), T.pone4 + 0.14); }
  if (pa === "P5" && t > T.off + 0.1) doble("m8a", "m8b", maxi, T.m8, CORTE.m8, { dx: 0 });
  if (pa === "P5i" && t >= T.o9 - 0.04) ponerGlobo(GL.o9, 700, 360, ent(T.o9 - 0.04), [1040, 560], 1);
  if (pa === "P5w") arriba("w10", walter, T.w10, { dx: 90, minY: 250 });
  const plata = () => { if (t >= T.rot) ponerGlobo(ROT_.plata, 540, 280, ent(T.rot), null, 3); };
  if (pa === "P5m") plata();
  if (pa === "P5v") { plata(); arriba("w11", walter, T.w11, { dx: 330, minY: 480, sobre: 60 }); }
  if (pa === "P5o") plata();
  if (pa === "Q1") { if (t < T.o13 - 0.04) hablar(GL.w1b, walter, ent(T.w1b - 0.04), 1, 130, 270, 1860, 80); else doble("o13a", "o13b", oscar, T.o13, CORTE.o13, { dx: -90 }); }
  if (pa === "Q2") { doble("m14a", "m14b", maxi, T.m14, CORTE.m14, { dx: 110, minY: 270 }); if (t >= T.visor) { guia(0, 760, 1480, objW(PINZA, V3(0, -0.17, 0.04)), T.visor); ponerGlobo(ROT_.visor, 690, 1510, ent(T.visor), null, 3); } }
  if (pa === "Q5") arriba("w15b", walter, T.w15, { dx: 130 });
  if (pa === "Q5m") { if (t >= T.rotv) ponerGlobo(ROT_.cobrado, 540, 280, ent(T.rotv), null, 3); arriba("o16", oscar, T.o16, { dx: 0, minY: 440, sobre: 74 }); }
  if (pa === "Q6") { if (t < T.o2b - 0.04) hablar(GL.w1b, cunado, ent(T.c17 - 0.04), 1, 130, 270, 1860, 80); else if (t < T.atras + 0.02) arriba("o2", oscar, T.o2b, { dx: -90 }); else if (t >= T.c18 - 0.04) arriba("w3", cunado, T.c18, { dx: 30, hasta: T.luz6 });
    if (t >= T.c17 + 0.1 && t < T.asoma) etiqueta("cun", 300, 1480, W3(WAL_0, 0.78).add(V3(0.02, 0, 0.2)), T.c17 + 0.1); }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null; return { plano: planoActual, avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), cunado: cab(cunado), dibujos: renderer.info.render.calls }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
