// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
function orientar(obj, dir, frente) { const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z); obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); }
const objW = (o, l) => { o.updateWorldMatrix(true, false); return o.localToWorld(l.clone()); };
const partesBrazo = (b) => [b.bola, b.sup1, b.codo, b.ante, b.puno, b.mano];
const PUNO_VIS = TODOS.map((p) => p.brazos.map((b) => b.puno.visible));
fusionar(SET);
const PINZA_W = crearManoPinza(ELENCO.walter.piel); scene.add(PINZA_W);
const CEL_W = crearCelMano(MANO_W, ELENCO.walter.piel); scene.add(CEL_W);
const BANCO_T = caja(1.6, 0.06, 0.8, M.madera, 0, 0, 0, 0.02); scene.add(BANCO_T); tablet.position.set(120, 1.0, 0); BANCO_T.position.set(120, 0.97, 0.05);
const SUELTOS = [LINT, LLAVE, MATE, CEL_W, PINZA_W, AUX, ...REPO, OTROS];
const COCINA = ["Q1", "Q1g"], MOT = ["P4i", "Q2i"], TAB = ["Q2t", "Q3"];
const LUGAR = (pa) => (COCINA.includes(pa) ? "coc" : MOT.includes(pa) ? "mot" : TAB.includes(pa) ? "tab" : pa === "Q1t" ? "cel" : "tal");
function luces(l, pa) {
  const X = l === "coc" ? KX + 0.4 : l === "mot" ? MX : ["P5", "C", "Q4f"].includes(pa) ? 1.0 : 0, Z = ["P5", "C", "Q4f"].includes(pa) ? 1.6 : 0;
  sol.position.set(X + 3.0, l === "mot" ? 3.2 : 5.4, Z + (l === "coc" ? 5 : 7.5)); sol.target.position.set(X, l === "mot" ? 0 : 0.9, Z - 0.3); sol.intensity = l === "coc" ? 1.7 : 1.6;
  relleno.position.set(X - 3, 1.6, Z + 7); relleno.target.position.set(X, 1.2, Z); relleno.intensity = l === "coc" ? 0.5 : 0.75;
}
const saltoDe = Object.fromEntries(SALTOS);
const PLANO_MATE = { P1: 1, P3: 1, P5: 1, Q2: 1, Q2o: 1, Q4: 1, Q4r: 1, Q4f: 1, C: 1 };
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const L = LUGAR(pa), tal = L === "tal"; luces(L, pa);
  const trampa = pa === "P5" && t < T.atras + 0.22;   // en P5a nada del taller: ni la trompa, ni el tablero. El fondo es del mismo color que la pared
  SET.visible = tal && !trampa; COC.visible = L === "coc"; MOTOR.visible = L === "mot"; tablet.visible = BANCO_T.visible = L === "tab"; scene.background.setHex(L === "coc" ? 0xe8e3d2 : CEL_C);
  // ---- la cámara ----
  const giro = eio(sg(t, T.q4f, T.llega)), atr = eio(sg(t, T.atras, T.frena));
  let cam = null;
  if (Array.isArray(pl[2])) cam = catmull(pl[2], t);
  else if (pl[2] === "playa") { const a = push(CAM_5A, 0.05 * sg(t, T.p5, T.atras), 0), b = push(CAM_5B, 0.05 * eio(sg(t, T.frena - 0.3, P1)), 0); cam = lerpV(a, b, atr); }
  else if (pl[2] === "giro") cam = lerpV(CAM_0, push(CAM_5Q, 0.06 * sg(t, T.llega, T.c), 0), giro);
  else cam = CAM_0;
  ponerCam(cam, t, true);
  if (L === "mot") { camera.up.set(0.5, 0.866, 0); camera.lookAt(_m.set(cam[3], cam[4], cam[5])); }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- lo que hay en el taller en cada momento ----
  const lleno = ["P1", "P2", "P2w", "Q4", "Q4e", "Q4r", "Q4f", "C"].includes(pa), piso = ["P4", "P4o", "P4f"].includes(pa), playa = pa === "P5", ido = pa === "Q4f" && giro > 0.5;
  autoW.visible = tal && !trampa;
  if (tal) ponerAuto({ abierto: 1, trompa: playa, piso: pa === "P3" ? eio(sg(t, T.s3 + 0.12, T.rueda)) : piso || pa === "Q2" ? 1 : 0 });
  for (const o of SUELTOS) o.visible = false; for (const k in PALMAS) PALMAS[k].visible = false;
  for (const k of ORDEN) CARGA[k].o.visible = false;
  if (tal && lleno) ponerCarga(() => -1, pa === "C" ? ["somb", "rep1", "rep2", "pel"] : pa === "Q4r" || pa === "Q4f" ? ["somb", "rep2"] : []);
  else if (pa === "P3") ponerCarga((k) => { const s = t - saltoDe[k]; if (k !== "rol" || s < 0) return s; const e = t - saltoDe.bol - 0.16; return e < 0 ? null : e; })   // el rollo cae encima del bolso, después que él
 ;
  else if (piso) ponerCarga(() => 9, pa === "P4o" ? ["rol", "hel"] : []);
  const abre = (tf) => { const u = sg(t, tf, tf + 0.2); return u <= 0 ? 0 : u >= 1 ? 1 + 0.07 * Math.exp(-(t - tf - 0.2) * 9) * Math.sin((t - tf - 0.2) * 34) : bk(u); };
  if (pa === "P4f") CARGA.somb.o.userData.abrir(abre(T.flop));
  const so = CARGA.somb.o;
  if (playa || pa === "C" || (pa === "Q4f" && ido)) { so.visible = true; so.position.set(SOMB_P.x, 0, SOMB_P.z); so.rotation.set(-0.03, 0.2, 0.04); so.userData.estirar(pa === "Q4f" ? 0.22 : 0); so.userData.base.visible = true; so.userData.abrir(pa === "Q4f" ? abre(T.flop2 + 0.04) : 1); so.scale.setScalar(1);
    const n = pa === "P5" ? ["w", "g"] : pa === "C" ? ["g", "w"] : ["g"]; n.forEach((k, i) => { const r = REPO[i]; r.visible = true; r.position.set(CH[k].x, 0, CH[k].z); r.rotation.y = pa === "C" && k === "w" ? 0 : CH[k].g; });
    if (playa || pa === "Q4f") { const h = CARGA.hel.o; if (playa) { h.scale.setScalar(1); h.visible = true; h.position.set(HEL_P.x, 0, HEL_P.z); h.rotation.set(0, -0.1, 0); } }
    if (playa) { const b = CARGA.bol.o; b.visible = true; b.userData.asas.forEach((a) => (a.visible = true)); b.position.set(0.62, 0, 3.0); b.rotation.set(0, 0.35, 0); }
  }
  // ---- personajes ----
  TODOS.forEach((p, i) => { p.raiz.visible = false; p.brazos.forEach((b, j) => { for (const o of partesBrazo(b)) o.visible = true; b.puno.visible = PUNO_VIS[i][j]; }); });
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.raiz.rotation.set(0, 0, 0); per.poner(pr); } return pr; };
  ponerP(oscar, poseOscar(t, pa)); ponerP(walter, poseWalter(t, pa)); ponerP(maxi, poseMaxi(t, pa)); if (pa === "P3" && t >= T.s2) { const q = t >= T.s3; ponerP(q ? otro2 : otro1, poseOtro(t, (q ? T.s3 : T.s2) + 0.1)); } const pg = ponerP(graciela, poseGraciela(t, pa));
  FALDA.visible = !!pg?.sentado; POLL_G.forEach((o) => (o.visible = !pg?.sentado)); LEN_G.visible = !!pg; LEN_W.visible = CEL_O.visible = pa === "P5";
  // ---- lo que tienen en la mano ----
  if (PLANO_MATE[pa] && oscar.raiz.visible) { const h = manoPos(oscar, 1), f = V3(0, 0, 1).applyQuaternion(oscar.raiz.quaternion); MATE.visible = true; MATE.position.copy(h).addScaledVector(f, 0.075).add(V3(0, -0.035, 0)); MATE.rotation.set(0.1, oscar.raiz.rotation.y + 0.4, 0); }
  if (["P1", "Q4", "Q4r", "Q4f"].includes(pa)) { const h = objW(walter.brazos[0].mano, V3(0, -0.118, 0.03)); LLAVE.visible = true; LLAVE.position.copy(h).add(V3(0.0, -0.022, 0.012)); LLAVE.rotation.set(0, 0.2, 0.25 * Math.sin((t - (pa === "P1" ? 0 : T.q4)) * 6.5) * Math.exp(-(t - (pa === "P1" ? 0 : T.q4)) * 0.5)); }
  if (pa === "P2") { const h = manoPos(maxi, 0), u = eio(sg(t, T.m3 + 0.05, T.m3 + 0.35)); LINT.visible = true; LINT.position.copy(h).add(V3(0.02, 0.01, 0.03)); orientar(LINT, V3(0.75 + 0.12 * Math.sin(t * 5) * (1 - u), 0.12, -0.7), V3(0, 1, 0)); }
  if (MOT.includes(pa)) { LINT.visible = true; LINT.position.set(MX - 0.42, 0.62, 0.72); orientar(LINT, CORREA_W.clone().sub(LINT.position), V3(0, 1, 0)); LINT.scale.setScalar(1.15); } else LINT.scale.setScalar(1);
  if (pa === "P5") {   // (r2) el teléfono entre la oreja y la palma abierta: los dedos por afuera, el pulgar sobre el canto
    const m = PALMAS.wI, o = CEL_O; walter.raiz.updateMatrixWorld(true); m.visible = true; walter.brazos[0].mano.visible = false; const c = o.getWorldQuaternion(new THREE.Quaternion()); m.position.copy(o.localToWorld(V3(0.042, -0.13, 0.0))); m.quaternion.copy(c).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -Math.PI / 2, 0))); m.scale.set(-1.05, 1.05, 1.05); }
  // ---- la rueda de auxilio ----
  if (pa === "P3" && t >= T.rueda) { const c = t - T.rueda, u = cl(c / 0.2), w = c - 0.2; AUX.visible = true;   // (r1) asoma del pozo, y CAE en su lugar: no cruza a nadie
    if (w < 0) { AUX.position.set(0.12, lerp(0.75, 1.15, eo(u)), -0.5); AUX.rotation.set(0, Math.PI / 2 - 0.25, 0); } else { const q = cl(w / 0.13); AUX.position.set(AUX_4[0], AUX_4[1] + 0.22 * (1 - q * q) + (w > 0.13 ? 0.03 * Math.sin(Math.PI * cl((w - 0.13) / 0.14)) : 0), AUX_4[2]); AUX.rotation.set(0, Math.PI / 2 - 0.25, 0); } }
  if (pa === "P4") { AUX.visible = true; const g = 0.03 * Math.exp(-Math.max(0, t - T.palmada) * 7) * Math.sin((t - T.palmada) * 40) * (t > T.palmada ? 1 : 0); AUX.position.set(AUX_4[0], AUX_4[1] + g * 0.3, AUX_4[2]); AUX.rotation.set(0, Math.PI / 2 - 0.25, g); }
  if (pa === "P4f") { AUX.visible = true; AUX.position.set(...AUX_4); AUX.rotation.set(0, Math.PI / 2 - 0.25, 0); if (pa === "P4f") AUX.position.set(1.1, 0.325, 0.1); }
  if (pa === "Q2") { const u = eio(sg(t, T.alza, T.alza + 0.42)); AUX.visible = true; const h = manoPos(maxi, 1); AUX.position.set(lerp(-0.78, h.x, u), lerp(0.325, h.y + 0.3, u), lerp(0.62, h.z + 0.13, u)); AUX.rotation.set(0, Math.PI / 2 - 0.1, 0.1 * u); }
  if (pa === "Q1") { const h = manoPos(walter, 0); walter.brazos[0].mano.visible = walter.brazos[0].puno.visible = false; CEL_W.visible = true; CEL_W.scale.setScalar(1.2); CEL_W.rotation.set(-0.3, Math.PI + 0.75, 0, "YXZ"); CEL_W.position.set(0, 0, 0); { const q = objW(CEL_W, CEL_W.userData.muneca); CEL_W.position.copy(h).sub(q); } }
  if (pa === "Q1g") { const h = CARGA.hel.o; h.visible = true; h.scale.setScalar(0.82); h.position.set(CH_K.x - 0.03, 0.4, CH_K.z + 0.17); h.rotation.set(0, CH_K.g, 0); const r = REPO[0]; r.visible = true; r.position.set(CH_K.x, 0, CH_K.z); r.rotation.y = CH_K.g; }
  // ---- pantallas ----
  if (pa === "Q2t") dibujarRevision(2 + Math.floor(cl((t - T.q2t - 0.02) / 0.22) * 4.001), sg(t, T.cor, T.cor + 0.2), sg(t, T.pron, T.pron + 0.22));
  if (pa === "Q3") dibujarSemana((t - T.q3 - 0.04) / 0.13, sg(t, T.q3 + 0.6, T.q3 + 0.8));
  ponerCelu(pa === "Q1t");
  if (L === "tab") { tablet.updateMatrixWorld(true); const [, H] = tablet.userData.tam; camPantalla(tablet.userData.pivote, V3(0, H / 2 + 0.012, 0.0065), V3(0, 0, 1), H, lerp(0.675, 0.7, sg(t, T.q2t, T.q4)), 40, t); }
  if (pa === "Q1t") dibujarCel({ m: sg(t, T.q1t - 0.1, T.q1t + 0.2), q: sg(t, T.q, T.q + 0.18), d: sg(t, T.sab, T.sab + 0.18), t: sg(t, T.turno, T.turno + 0.3), r: sg(t, T.res + 0.14, T.res + 0.34), p1: pu(sg(t, T.tsi - 0.04, T.tsi + 0.2)), p2: pu(sg(t, T.res - 0.06, T.res + 0.16)) });
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false; for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  renderer.render(scene, camera);
}
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const arriba = (g, per, t0, { minY = 250, dx = 0, sobre = 80, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) hablar(GL[g], per, ent(t0 - 0.04), 1, dx, minY, 1860, sobre); };
  const doble = (a, b, per, t0, c, o) => { if (t < t0 + c) arriba(a, per, t0, o); else if (t < (o?.hasta ?? 99)) arriba(b, per, t0 + c + 0.04, o); };
  // la de Graciela va ARRIBA de la sombrilla, con la cola hasta sus rulos: la playa queda a la vista
  const sobreSomb = (g, t0) => { if (t < t0 - 0.04) return; const [cx, cy] = coronillaPx(graciela), [, ty] = enPantalla(V3(SOMB_P.x, pa === "Q4f" ? 2.42 : 2.2, SOMB_P.z)); ponerGlobo(GL[g], cx - 40, ty - 24 - GL[g].userData.H / 2, ent(t0 - 0.04), [cx, cy + 12], 1); };
  if (pa === "P1") { if (t < T.w1 + CORTE.w1) hablar(GL.w1a, walter, 1, 1, 60, 250, 1860, 84); else if (t < T.o2 - 0.06) arriba("w1b", walter, T.w1 + CORTE.w1 + 0.04, { dx: 60, sobre: 84 }); else arriba("o2", oscar, T.o2, { dx: -60, sobre: 60 }); }
  if (pa === "P2") arriba("m3", maxi, T.m3); if (pa === "P2w") arriba("w4", walter, T.w4);
  if (pa === "P3") { if (t >= T.s2 + 0.1 && t < T.s3) arriba("x1", otro1, T.s2 + 0.14, { minY: 300, sobre: 40, dx: 90 }); if (t >= T.s3 + 0.1) arriba("x2", otro2, T.s3 + 0.14, { minY: 300, sobre: 40, dx: 90 }); }
  if (pa === "P4") arriba("m5", maxi, T.m5); if (MOT.includes(pa)) { const t0 = pa === "P4i" ? T.m6 : T.m6b; if (t >= t0 - 0.04) { ponerGlobo(GL.m6, 540, 330, ent(t0 - 0.04), null, 2); } }
  if (pa === "P4o") doble("o7a", "o7b", oscar, T.o7, CORTE.o7, { minY: 285, sobre: 45 }); 
  if (pa === "P5") { if (t < T.atras) arriba("w8", walter, T.w8, { minY: 280 }); else { if (t >= T.g9 - 0.04) sobreSomb("g9", T.g9); if (t >= T.rot) ponerGlobo(ROT_.plata, 540, 1600, ent(T.rot), null, 3); } }
  if (pa === "Q1") arriba("w11", walter, T.w11, { minY: 285, sobre: 60 }); if (pa === "Q1g") arriba("g12", graciela, T.g12, { minY: 285, sobre: 34 });
  if (pa === "Q2") { if (t < T.m14 - 0.06) arriba("o13", oscar, T.o13, { dx: -80, sobre: 60 }); else arriba("m14", maxi, T.m14, { sobre: 60 }); }
  if (pa === "Q2o") arriba("o15", oscar, T.o15);
  if (pa === "Q4") { if (t < T.w1b + CORTE.w1) arriba("w1a", walter, T.w1b, { dx: 60, sobre: 84 }); else arriba("w1b", walter, T.w1b + CORTE.w1 + 0.04, { dx: 60, sobre: 84 }); }
  if (pa === "Q4e") { if (t < T.o16 - 0.05) { if (t >= T.ojos + 0.3) ponerGlobo(ROT_.mirada, 540, 1540, ent(T.ojos + 0.3), null, 3); } else { doble("o16a", "o16b", oscar, T.o16, CORTE.o16, { sobre: 40 }); ponerGlobo(ROT_.mirada, 540, 1540, 1, null, 3); } }
  if (pa === "Q4f" && t >= T.g9b - 0.04) sobreSomb("g9b", T.g9b);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null; return { plano: planoActual, avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), graciela: cab(graciela), dibujos: renderer.info.render.calls }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
