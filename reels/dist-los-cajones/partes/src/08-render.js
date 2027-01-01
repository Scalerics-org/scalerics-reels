// ================= RENDER =================
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
// la mano que toca la pantalla (capa 1, con su luz): sirve para Graciela y para Héctor (la misma piel), con el puño de cada uno
const MANO_L = crearManoToque(PIEL.clara), PUNO = []; { const p = mat(PIEL.clara, 0.55); MANO_L.add(mesh(new THREE.CylinderGeometry(0.043, 0.047, 0.2, 20), p, 0, -0.09, -0.004)); for (const c of [MARCA.cr, 0xdfe6ee]) { const q = new THREE.Group(), m = mat(c, 0.75); q.add(mesh(new THREE.CylinderGeometry(0.062, 0.078, 1.0, 24), m, 0, -0.66, -0.004)); const a = mesh(new THREE.TorusGeometry(0.056, 0.016, 10, 28), m, 0, -0.17, -0.004); a.rotation.x = Math.PI / 2; q.add(a); MANO_L.add(q); PUNO.push(q); } camera.add(MANO_L); MANO_L.traverse((o) => { if (o.isMesh) { o.layers.set(1); o.castShadow = o.receiveShadow = false; } }); }
{ const h = new THREE.HemisphereLight(0xfdfbf4, 0xa39a88, 2.3), d = new THREE.DirectionalLight(0xfff6ea, 1.3); d.position.set(-0.5, 1, 1.5); camera.add(d, d.target); d.target.position.set(0, 0, -1); scene.add(h); h.layers.set(1); d.layers.set(1); }
const pegar = (o, cy = 960, cx = 540) => { const k = halfK(); o.position.set((cx - 540) * k, (960 - cy) * k, -1); o.scale.setScalar(k); };
const FONDO = { dep: 0xcfd6de, cal: 0xdfe9f0, gra: 0xe9eef0, bar: 0xe3ebe6 };
const SUELTOS = [EXHI, FRUTA, ASIENTO, LIBRE, MESA, TIESTO_G, TABLA, MACETA, ZORRA, PAREDC, PILAN, CREMA, CREMA2, CEL_U, CEL_W, CEL_L, SOS_U, SOS_W, mate, MANO_L, ...COLS, ...BANQ, ...NUMS];
const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); per.raiz.updateMatrixWorld(true); } return pr; };
const cabW = (per, y = 0.27) => per.cabeza.localToWorld(V3(0, y, 0));
// la palma abierta en el lugar de la mano: dir = hacia dónde van los dedos; pal = hacia dónde mira la palma
function palma(k, per, i, dir, pal, e = 1.1) { const o = PALMAS[k]; o.visible = true; o.scale.set((k[1] === "I" ? -1 : 1) * e, e, e); per.brazos[i].mano.visible = false; const f = per.brazos[i].mano; f.updateWorldMatrix(true, false); o.position.copy(f.getWorldPosition(V3(0, 0, 0))); orientar(o, dir, pal); o.updateMatrixWorld(true); return o; }
const enMundo = (per, x, y, z) => V3(x, y, z).transformDirection(per.cuerpo.matrixWorld);

// el mate apoyado en la mano (l = I / D); cuando se pasa, queda entre las dos manos
function ponerMate(per, l, e = 1.2) { const s = l === "I" ? -1 : 1, g = per.raiz.rotation.y; mate.visible = true; mate.scale.setScalar(e); mate.position.copy(manoPos(per, l === "I" ? 0 : 1)).add(V3(s * 0.085 * Math.cos(g), -0.055, 0.03)); mate.rotation.set(0, s > 0 ? 0 : Math.PI, 0); }
// los dos sentados: `da` (mano l1) le pasa el mate a `rec` (mano l2)
function pase(da, pd, l1, rec, pr, l2, M) { const s = l1 === "I" ? -1 : 1; pasaMate(pd, l1, M, da, s, pd.da); da.poner(pd); pasaMate(pr, l2, M, rec, -s, pr.rec); rec.poner(pr); mate.visible = true; mate.scale.setScalar(1.2); mate.position.copy(manoPos(da, l1 === "I" ? 0 : 1)).add(V3(-s * 0.1, -0.06, 0.02)); mate.rotation.set(0, s > 0 ? Math.PI : 0, 0); }
// la patadita: la pierna de adentro (I = Héctor, D = Rubén)
const patear = (pr, l, k) => { pr.monta[l] = [pr.monta[l][0] + 0.18 * k, pr.monta[l][1], pr.monta[l][2] + 0.25 * k, 0.55 * k]; return pr; };
const mirarCam = (o, px) => { const v = o.getWorldPosition(V3(0, 0, 0)).sub(camera.position), z = -v.clone().applyQuaternion(camera.quaternion.clone().invert()).z; o.scale.setScalar(px * z * halfK()); o.quaternion.copy(camera.quaternion); };
// un celular en la mano, con la palma atrás
function ponerCel(per, i, CEL_, SOS, mira, e = 1.5) { const m = manoPos(per, i); CEL_.visible = true; CEL_.scale.setScalar(e); CEL_.position.copy(m).add(V3(0, 0.1, 0.03)); CEL_.lookAt(mira); CEL_.updateMatrixWorld(true); SOS.visible = true; SOS.scale.set(Math.sign(SOS.scale.x) * e * 0.9, e * 0.9, e * 0.9); SOS.position.copy(CEL_.localToWorld(V3(0, -0.035, 0))); SOS.quaternion.copy(CEL_.quaternion); per.brazos[i].mano.visible = false; }
// ---- la vereda del súper ----
function enVereda(t, pa) {
  for (const h of hojasSuper) h.rotation.y = 0; cartelSuper.visible = false; EXHI.visible = FRUTA.visible = ASIENTO.visible = LIBRE.visible = true; ASIENTO.pon(0, AS_V.x, AS_V.y, AS_V.z, 0.0).listo();
  const q = pa === "Q1", u = t > T.pie + 0.18 ? 1 : Math.sin(Math.PI * sg(t, T.pie - 0.06, T.pie + 0.42)); if (q) LIBRE.pon(0, SX - 1.56, VER, -0.45, 0.1).listo(); else if (pa === "P1s") LIBRE.pon(0, AS_V2.x, VER, AS_V2.z, 0).listo(); else LIBRE.pon(0, lerp(SX + 0.285, AS_V2.x, u), VER, Z_S + 0.02, lerp(0.07, -0.03, u)).listo();
  const ph = poseHector(t, pa), pr = q ? null : poseRuben(t, pa), pu = q ? poseRuso(t, pa) : null;
  if (ph.patea > 0) patear(ph, "I", ph.patea); ponerP(hector, ph); if (pr) ponerP(ruben, pr);
  if (pa === "P1") ponerMate(hector, "I"); if (pa === "P1s") pase(hector, ph, "I", ruben, pr, "D", V3(SX + 0.02, VER + 0.72, Z_S + 0.42));
  if (pu) { ponerP(ruso, pu); ponerCel(ruso, 1, CEL_U, SOS_U, cabW(ruso).lerp(camera.position, 0.15)); }
  if (q && !LIMPIO) {
    const sale = 1 - suave(sg(t, T.vuelve - 0.12, T.vuelve)); for (let i = 0; i < 11; i++) { const e = bk(sg(t, T.cuenta + i * T.pn, T.cuenta + i * T.pn + 0.16)) * sale, m = NUMS[i]; if (e < 0.25) continue; m.visible = true; const p = i < 10 ? EXH[i] : [SX - 1.56, VER, -0.45]; m.position.set(p[0] - KJ.W / 2 + 0.06, p[1] + KJ.H - 0.05, p[2] + KJ.D / 2 + 0.02); mirarCam(m, 108 * e); }
    const e = bk(sg(t, T.doce, T.doce + 0.2)); if (e > 0.25) { const m = NUMS[11]; m.visible = true; m.position.set(AS_V.x + 0.52, VER + 0.5, AS_V.z + 0.25); mirarCam(m, 300 * e); }
  }
}
// ---- la rotisería ----
function enRotis(t, pa) {
  // (r1) la tabla está suelta: se hunde del lado de Rubén (~5°), rebota y queda apenas torcida; la fuente se corre y la empanada de arriba se cae
  const m = t - T.mueve, ang = m <= 0 ? 0 : -0.088 * (m < 0.09 ? suave(m / 0.09) : Math.exp(-(m - 0.09) * 3.2) * (0.55 + 0.45 * Math.cos((m - 0.09) * 15))) - 0.012 * suave(sg(m, 0.1, 0.6)), px = 0.24, py = 2 * KJ.H;
  MESA.visible = TIESTO_G.visible = true; MESA.position.set(MES.x, 0, MES.z); TAPA.rotation.z = ang; TAPA.position.set(px - (px * Math.cos(ang) - py * Math.sin(ang)), py - (px * Math.sin(ang) + py * Math.cos(ang)), 0);
  { const { fu, e } = TAPA.userData, c = suave(sg(m, 0.04, 0.3)), k = sg(m, 0.06, 0.42); fu.position.x = -0.2 + 0.09 * c; e.position.set(fu.position.x + 0.24 * suave(k), MES.top + 0.022 + lerp(0.085, 0.034, k * k) + 0.05 * Math.sin(Math.PI * k) * (1 - k), 0.02 + 0.13 * k); e.rotation.z = -Math.PI * suave(k); }
  const pg = ponerP(graciela, poseGraciela(t, pa)), pr = ponerP(ruben, poseRuben(t, pa));
  { TAPA.updateMatrixWorld(true); const w = TAPA.localToWorld(V3(0.43, MES.top + 0.055, -0.1)), q = aCuerpo(ruben, w), a = pr.apoya, sube = suave(sg(a, 0, 0.5)), va = suave(sg(a, 0.3, 0.85)), cae = suave(sg(a, 0.72, 1)); pr.manoI = [lerp(0.29, q[0], va), lerp(lerp(-0.02, q[1] + 0.2, sube), q[1], cae), lerp(0.12, q[2], va)]; pr.codoI = [1, -0.1, -0.4]; ruben.poner(pr); if (a > 0.6) palma("rI", ruben, 0, V3(-0.12, lerp(0.5, -0.1, cae), 1), V3(0, -1, lerp(0.5, -0.1, cae)), 1.05); }
  { const q = aCuerpo(graciela, V3(GX - 0.62, 0.92, 1.2)), r = aCuerpo(graciela, V3(MES.x - 0.08, MES.top + 0.24, MES.z + 0.12)); pg.manoD = lerpV([-0.27, 0.05, 0.14], q, pg.planta); pg.codoD = [-1, -0.3, -0.2]; pg.manoI = lerpV([0.27, 0.05, 0.14], r, pg.avisa); pg.codoI = [1, -0.5, -0.2]; graciela.poner(pg); if (pg.avisa > 0.4) palma("gI", graciela, 0, V3(0.35, 0.25, 0.9), V3(0, -1, 0.3), 1.0); }
}
// ---- el bar ----
function acodar(per, pr, dx = 0) {   // los antebrazos sobre la barra; 1 = solo el izquierdo de la pantalla (D) sobre la última columna; 3 = con el celular
  pr.alza ??= 0; const top = pr.acoda === 1 ? BAR.top : BAR.top + 0.045, y = top + 0.062, z = BAR.z - 0.05; per.poner({ ...pr });
  const I = aCuerpo(per, V3(WAL.x + dx + 0.1, y + 0.01, z + 0.05)), D = aCuerpo(per, V3(WAL.x + dx - 0.1, y + (pr.acoda === 1 ? pr.alza : 0.05), z + 0.02)); pr.codoI = [0.9, -0.25, 0.25]; pr.codoD = [-0.9, -0.25, 0.25];
  if (pr.acoda === 1) { pr.manoD = D; pr.manoI = [0.2, 0.02, -0.16]; pr.codoI = [1, -0.3, -0.5]; } else { pr.manoI = I; pr.manoD = D; } if (pr.acoda === 3) { pr.manoI = [0.13, 0.34, 0.36]; pr.codoI = [0.8, -0.8, 0.3]; } per.poner(pr); return pr;
}
function enBar(t, pa) {
  const q3 = pa === "Q3", queda = (!q3 ? [0, 1, 2, 3, 4] : [1, 2]).filter((i) => !(q3 && ((i === 2 && t >= T.z2) || (i === 1 && t >= T.saca)))); COLS.forEach((c, i) => (c.visible = queda.includes(i)));
  // la tabla: sobre la barra; en Q3, parada en el umbral y recostada contra el dintel (r1)
  TABLA.visible = true; if (!q3) { TABLA.position.set(BX, BAR.top + 0.0225, BAR.z); TABLA.rotation.set(0, 0, 0); } else { const L = TABLA.userData.L, in_ = 0.25; TABLA.position.set(BX - 1.3, UMB + (L / 2) * Math.cos(in_), 0.92 - (L / 2) * Math.sin(in_)); TABLA.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3(0, Math.cos(in_), -Math.sin(in_)), V3(0, Math.sin(in_), Math.cos(in_)), V3(1, 0, 0))); }
  BANQ.forEach((b) => (b.visible = !q3)); MACETA.visible = !q3; MACETA.position.set(BX + BAR.x[0] - 0.02, BAR.top + 0.045, BAR.z); MACETA.scale.setScalar(1);
  if (pa === "P3r") { ponerP(ruben, poseRuben(t, pa)); const w = poseWalter(t, "P3"); w.x += 0.2; ponerP(walter, w); acodar(walter, w, 0.2); return; }
  const pw = poseWalter(t, pa); if (q3) pw.alza = 0.13 * suave(sg(t, T.saca - 0.06, T.saca + 0.1)); ponerP(walter, pw); acodar(walter, pw); if (pa === "Q2w") ponerCel(walter, 0, CEL_W, SOS_W, cabW(walter).lerp(camera.position, 0.2), 1.45);
  if (pa === "P3" && t > T.retro - 0.05) ponerP(ruben, poseRuben(t, pa));
  if (q3) { const z = zorraEn(t), pu = ponerP(ruso, poseRuso(t, pa)); ZORRA.visible = true; PILA_Z.visible = !!z.carga; ZORRA.position.set(z.x, 0, BAR.z); ZORRA.rotation.set(0, 0, -0.16 * z.inc); ZORRA.updateMatrixWorld(true); const h = (s) => ZORRA.localToWorld(V3(0.13, 1.1, s * 0.11));
    for (let n = 0; n < 2; n++) { for (const [i, sg_] of [[0, 1], [1, -1]]) { const w = h(sg_), f = n ? ruso.brazos[i].mano.localToWorld(V3(0, -0.07, 0.02)).sub(ruso.brazos[i].mano.getWorldPosition(V3(0, 0, 0))) : V3(0, 0, 0); pu[i ? "manoD" : "manoI"] = aCuerpo(ruso, w.sub(f)); } pu.codoI = [0.7, -0.9, -0.1]; pu.codoD = [-0.7, -0.9, -0.1]; ruso.poner(pu); ruso.raiz.updateMatrixWorld(true); } }   // (r1) el puño cierra SOBRE el travesaño, también con la zorra inclinada
}
// ---- el depósito ----
function enDeposito(t, pa) {
  const Q = pa !== "P4"; ponerPared(Q ? () => 1 : (k) => giroFila(t, k));
  CREMA.visible = Q && (pa !== "Q5" || t > T.baja5 - 0.02); CREMA.pon(0, AS_D.x, 0, AS_D.z, 0).listo(); const pr = poseRuben(t, pa);
  if (pa === "P4") { const pn = poseNico(t, pa); ponerP(ruben, pr); ponerMate(ruben, "D"); ponerP(nico, pn); PILAN.visible = true; const g = eio(sg(t, T.gira1, T.gira1 + 0.34)); const g1 = giroFila(t, 1), g0 = giroFila(t, 0); PILAN.pon(0, PIL.x, 0, PIL.z, Math.PI * (1 - g0) + 0.05).pon(1, PIL.x, KJ.H, PIL.z, Math.PI * (1 - g1) - 0.06).pon(2, PIL.x, 2 * KJ.H, PIL.z, Math.PI * (1 - g) + 0.04).listo();
    const w = aCuerpo(nico, V3(PIL.x - 0.02, 3 * KJ.H + 0.075, PIL.z - 0.08)); pn.manoD = lerpV([-0.29, -0.04, 0.07], w, pn.palma); pn.codoD = [-0.55, 0.5, -0.5]; nico.poner(pn); if (pn.palma > 0.6) palma("nD", nico, 1, V3(0.3 - 0.9 * Math.sin(g * Math.PI), -0.08, 1), V3(0, -1, 0), 1.1); return; }
  if (pa === "Q5") { const ph = poseHector(t, pa); if (pr.patea > 0) patear(pr, "D", pr.patea); ponerP(ruben, pr); ponerMate(ruben, "D"); ponerP(hector, ph); const u = t > T.pie5 + 0.15 ? 1 : Math.sin(Math.PI * sg(t, T.pie5 - 0.1, T.pie5 + 0.4)); CREMA2.visible = t > T.baja5 + 0.2; CREMA2.pon(0, lerp(-0.285, AS_D2.x, u), 0, AS_D2.z + 0.02, lerp(-0.07, 0.03, u)).listo(); return; }
  if (pa === "Q5s") { const ph = poseHector(t, pa); ponerP(ruben, pr); ponerP(hector, ph); CREMA2.visible = true; CREMA2.pon(0, AS_D2.x, 0, AS_D2.z, 0).listo(); pase(ruben, pr, "D", hector, ph, "I", V3(-0.02, 0.72, AS_D.z + 0.42)); return; }
  ponerP(ruben, pr);
}
const LUGAR = { cal: enVereda, gra: enRotis, bar: enBar, dep: enDeposito };
const lugarDe = (pa) => (["P1", "P1s", "Q1"].includes(pa) ? "cal" : pa === "P2" ? "gra" : ["P3", "P3r", "Q2w", "Q3"].includes(pa) ? "bar" : "dep");
function verLugar(l) { DEP.visible = l === "dep"; BARL.visible = l === "bar"; CAL.visible = l === "cal"; GRAL.visible = l === "gra"; ponerLuces(l); scene.background.setHex(FONDO[l]); }
const limpiar = () => { for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; } for (const k in PALMAS) PALMAS[k].visible = false; for (const o of SUELTOS) o.visible = false; };
const pasada3D = (cam) => { for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(cam.position); renderer.render(scene, cam); };
// la mano en la pantalla: la yema en (px, py) de la pantalla; s = 0 afuera, 1 apoyada
function tocar(px, py, s, quien) { if (s < 0.01) return; const z = 0.8, k = halfK() * z, e = 1.0; MANO_L.visible = true; PUNO.forEach((p, i) => (p.visible = i === quien)); MANO_L.scale.setScalar(e); MANO_L.rotation.set(-0.25, 0, 0.5); const pt = MANO_L.userData.punta.clone().multiplyScalar(e).applyEuler(MANO_L.rotation); MANO_L.position.set((px - 540 + 260 * (1 - s)) * k - pt.x, (960 - py - 1150 * (1 - s)) * k - pt.y, -z - pt.z); }
function pantallas(t, pa) {
  if (pa === "Q1c") { ponerPant(CELU, true); dibujarTenes(sg(t, T.q1c, T.q1c + 0.2), sg(t, T.toc1, T.toc1 + 0.4), pu(sg(t, T.toc1, T.toc1 + 0.34))); const s = eio(sg(t, T.toc1 - 0.38, T.toc1 - 0.02)) * (1 - eio(sg(t, T.toc1 + 0.1, T.toc1 + 0.34))); if (s > 0.01) tocar(OX + CE * 560, OY + CE * 1600, s, 0); }
  if (pa === "Q2") { ponerPant(CELU, true); dibujarAviso(sg(t, T.aviso, T.aviso + 0.2), sg(t, T.q2 + 0.46, T.q2 + 0.66)); if (t < T.aviso + 0.3) CELU.position.x += Math.sin(t * 90) * 5 * halfK() * (1 - sg(t, T.aviso, T.aviso + 0.3)); }
  if (pa === "Q3c") { ponerPant(CELU, true); dibujarEntrega(sg(t, T.q3c + 0.2, T.q3c + 0.4)); }
  if (pa === "Q4") { ponerPant(CELU, true); dibujarSemana(sg(t, T.q4, T.q4 + 0.4), sg(t, T.cero, T.cero + 0.2)); CELU.scale.multiplyScalar(1 + 0.03 * sg(t, T.q4, T.q5)); }
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034); AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], q = pl[2], cel = q === "cel"; planoActual = pa; limpiar();
  camera.aspect = 1080 / 1920;
  if (cel) ponerCam([0, 0, 0, 0, 0, -1, 50], t, true); else ponerCam(lineal(q, t), t, true);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  const lugar = lugarDe(pa); if (!cel) LUGAR[lugar](t, pa);
  ponerPant(CELU, false); ponerPant(CELU2, false); if (cel) pantallas(t, pa);
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  camera.updateMatrixWorld(true);
  // ---- pasadas: la escena (capa 0) y las tarjetas pegadas a la cámara (capa 1) ----
  camera.layers.set(0); if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa); if (!cel) { verLugar(lugar); pasada3D(camera); }
  const bg = scene.background; if (!cel) scene.background = null; renderer.autoClear = cel; if (cel) renderer.clear(); else renderer.clearDepth();
  camera.layers.set(1); renderer.render(scene, camera); camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg;
}
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const habla = (k, per, t0, { sobre = 60, dual = false, minY = 390, dx = 0, hasta = 99, maxY = 1860, ya = false, gl = k, desde = 0 } = {}) => {
    if ((t < t0 + desde - 0.04 && !ya) || t >= hasta) return; let g = GL[gl], e = ya && t < t0 + 0.2 ? 1 : ent(t0 + desde - 0.04); if (dual) { const tc = t0 + CORTE[k]; if (t < tc) g = GL[k + "a"]; else e = 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18)); }
    hablar(g, per, e, 1, dx, minY, maxY, sobre);
  };
  if (pa === "P1") { habla("r1", ruben, T.r1, { hasta: T.h2 - 0.04, ya: true, minY: 450, sobre: 24 }); habla("h2", hector, T.h2, { hasta: T.h3 - 0.3 }); habla("h3", hector, T.h3); }
  if (pa === "P2") { habla("r1b", ruben, T.r1b, { hasta: T.mueve + 0.06 }); habla("g4", graciela, T.g4, { dual: true, hasta: T.baja2 + 0.06 }); }
  if (pa === "P3") { habla("w5", walter, T.w5, { gl: "w5a", hasta: T.w5 + CORTE.w5 - 0.04 }); habla("w5", walter, T.w5, { desde: CORTE.w5 }); }
  if (pa === "P3r") habla("r6", ruben, T.r6);
  if (pa === "P4") { habla("n7", nico, T.n7, { dual: true, hasta: T.r8 - 0.04 }); habla("r8", ruben, T.r8, { dx: 90, sobre: 90, hasta: T.n9 - 0.04 }); habla("n9", nico, T.n9, { hasta: T.filas + 0.12 }); rot("plata", T.plata, 400); }
  if (pa === "Q1") { habla("u11", ruso, T.u11, { hasta: T.cuenta - 0.24 }); habla("h12", hector, T.h12, { hasta: T.vuelve + 0.1 }); habla("u13", ruso, T.u13, { hasta: T.doce + 0.3 }); }
  if (pa === "Q2w") habla("w14", walter, T.w14, { dual: true });
  if (pa === "Q3") { habla("w15", walter, T.w15, { hasta: T.u16 - 0.04 }); habla("u16", ruso, T.u16, { hasta: T.saca + 0.58 }); }
  if (pa === "Q5") { habla("h17", hector, T.h17, { hasta: T.r18 - 0.04 }); habla("r18", ruben, T.r18, { dx: 60, hasta: T.baja5 + 0.1 }); habla("r19", ruben, T.r19, { dx: 70 }); }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); renderer.getContext().finish(); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls, ms: Math.round(performance.now() - a) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
