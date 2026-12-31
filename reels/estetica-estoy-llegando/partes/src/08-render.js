const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
function orientar(obj, dir, frente) {   // +y hacia `dir`, +z lo más cerca posible de `frente`
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
function palma(k, per, i, e, dir, frente, G = PALMAS) { const P = G[k], b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.setScalar(e); if (k.endsWith("I")) P.scale.x = -e; P.position.copy(manoPos(per, i)); orientar(P, dir, frente); P.translateY(-0.03 * e); }
// un objeto en el espacio del cuerpo de `per`: p = lugar, rx = inclinación (0: su +z mira para adelante)
const _q = new THREE.Quaternion(), _e = new THREE.Euler();
function enCuerpo(obj, per, p, rx, ry = 0, k = 1, rz = 0) { per.raiz.updateMatrixWorld(true); obj.visible = true; obj.scale.setScalar(k); obj.position.copy(per.cuerpo.localToWorld(V3(...p))); per.cuerpo.getWorldQuaternion(_q); obj.quaternion.copy(_q).multiply(new THREE.Quaternion().setFromEuler(_e.set(rx, ry, rz, "YXZ"))); }
const POSES = [[lorena, poseLorena], [vale, poseVale], [caro, poseCaro], [caroT, poseCaroT], [loreT, poseLoreT], ...BANCO.map((b) => [b[0], (t, pa, c) => poseBanco(b, t, pa, c)])];
const HORA = { P1: [15, 0], P3: [15, 25], P4: [16, 25], P4b: [16, 25], P4s: [16, 25], P5: [16, 26], Q3: [15, 25], Q4: [15, 58], Q4b: [15, 58], Q4c: [16, 0] };
// el celular en la oreja: la mano va al costado de la cara y el celular queda entre la mano y la oreja, con el lomo hacia afuera y adelante
const _qa = new THREE.Quaternion(), _qb = new THREE.Quaternion(), _mx = new THREE.Matrix4();
const base = (y, z) => { const Y = y.clone().normalize(), Z = z.clone().addScaledVector(Y, -z.dot(Y)).normalize(), X = new THREE.Vector3().crossVectors(Y, Z); return new THREE.Quaternion().setFromRotationMatrix(_mx.makeBasis(X, Y, Z)); };
function ponerTel(per, pr) {
  const { cel, lado, u, r } = pr.tel, s = lado === "I" ? 1 : -1, C0 = CEL[cel], ext = per.toalla ? 0.045 : per === noel ? 0.03 : 0;
  per.raiz.updateMatrixWorld(true); const hw = (v) => per.cabeza.localToWorld(v);
  const Hm = aCuerpo(per, hw(V3(s * (0.4 + ext), 0.13, 0.1))); pr["mano" + lado] = lerpV(r, Hm, u); pr["codo" + lado] = per === mario ? [s * 0.15, -1, 0.6] : [s * 0.6, -1, 0.2]; per.poner(pr); per.raiz.updateMatrixWorld(true);
  _qa.copy(base(V3(0, 1, -0.5), V3(-s * 0.35, 0.4, -1))); const lib = V3(0, 0.075, 0.06).applyQuaternion(_qa);   // (r2) en reposo el celular queda DETRÁS de la mano: los dedos, enteros, sobre el lomo
  const m = per.brazos[lado === "I" ? 0 : 1].mano.getWorldPosition(new THREE.Vector3()), oido = hw(V3(s * (0.375 + ext), 0.235, 0.075)), q = per.cabeza.getWorldQuaternion(new THREE.Quaternion());
  C0.visible = true; C0.scale.setScalar([noel, mario, carmen].includes(per) ? 1.55 : 1.3); C0.position.copy(m).add(lib.clone().lerp(oido.clone().sub(hw(V3(s * (0.4 + ext), 0.13, 0.1))), u));   // (r1) cuelga de la mano en todo el recorrido
   _qb.copy(base(V3(s * 0.16, 1, -0.28).applyQuaternion(q), V3(-s * 0.85, 0, -0.55).applyQuaternion(q))); C0.quaternion.slerpQuaternions(_qa, _qb, u);
}
// la raya que parte P1 en dos
const RAYA = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.cr, depthTest: false, toneMapped: false })); RAYA.layers.set(1); RAYA.renderOrder = 20; camera.add(RAYA);
let PROY = { cam: camera, y0: 0, h: 1920 };
const enPantalla = (v) => { _v.copy(v).project(PROY.cam); return [(_v.x + 1) * 540, PROY.y0 + ((1 - _v.y) / 2) * PROY.h]; };
function fijarCam(c, v) { c.position.set(v[0], v[1], v[2]); c.fov = v[6]; c.up.set(0, 1, 0); c.lookAt(v[3], v[4], v[5]); c.updateProjectionMatrix(); c.updateMatrixWorld(true); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const pantalla = pl[2] === "pantalla", split = pa === "P1" && !(VERM && VERM.startsWith("cam:")), esq = ["P2", "P2e"].includes(pa) ? "casa" : ["P2s", "Q5", "Q5e"].includes(pa) ? "local" : null, casa = ["P1", "Q1", "Q1r"].includes(pa), casaL = pa[0] === "Q" && (pa === "Q5s" || pa === "Q5f"), sala = !pantalla && !esq && !casaL && !["Q1", "Q1r"].includes(pa);
  for (const o of [SET, HOJA, VIDRIO, CAMPANA]) o.visible = sala; MESITA.visible = ["P4b", "P5", "Q4b", "Q4c"].includes(pa); LAM.visible = sala && pa !== "Q2r"; ALFOMBRA.visible = pa === "C"; MOSTR.visible = pa === "C"; RELOJ.visible = sala && HORA[pa] !== undefined;
  ESQ.casa.visible = esq === "casa"; ESQ.local.visible = esq === "local"; CASA_C.visible = casa; CASA_L.visible = casaL;
  ESQ.pers.visible = pa !== "P2s"; ESQ.osc.visible = pa !== "P2s"; ESQ.sala.visible = pa === "P2s"; HOJAL.rotation.y = pa === "P2s" ? 1.75 : 0;
  scene.background.setHex(esq ? CELESTE : 0xece9dc);
  // ---- cámara ----
  if (!pantalla) { if (pl[2].abre) ponerCam(lineal(pl[2].C, t), t); else ponerCam(catmull(pl[2], t), t, ["P5", "C"].includes(pa)); }
  if (pa === "P1") { const k = 0.03 * sg(t, 0, T.p2); fijarCam(camA, push(CAM_P1A, k, 0)); fijarCam(camB, push(CAM_P1B, k, 0)); }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  const luz = () => (esq ? lucesCalle(XE[esq]) : luces(casaL ? XL : ["Q1", "Q1r"].includes(pa) ? XC : ["P3", "Q3"].includes(pa) ? XS : ["P4", "Q4", "P4s", "P1"].includes(pa) ? XG : 0.7)); luz();
  const [h, mi] = HORA[pa] || [15, 0]; RELOJ.userData.poner(h, mi, 0);
  // ---- las puertas ----
  HOJA.rotation.y = -2.0 * (pa === "P4" ? eio(sg(t, T.abreG, T.abreG + 0.34)) : pa === "Q4" ? eio(sg(t, T.abreG2, T.abreG2 + 0.34)) : ["P1", "Q4c", "P4b", "Q4b", "P4s"].includes(pa) ? 1 : 0);
  { const a = pa === "P3" ? T.p3 : pa === "Q3" ? T.q3 : null; VIDRIO.rotation.y = a === null ? 0 : -1.35 * eio(sg(t, a - 0.16, a + 0.12)); const u = a === null ? -1 : t - a - 0.02; CAMPANA.rotation.z = u > 0 ? 0.42 * Math.exp(-u * 1.6) * Math.sin(u * 17) : 0; }
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  for (const o of [...Object.values(MANO), ...Object.values(PALMA), ...Object.values(DEDO), ...Object.values(CEL), SECADOR, LLAVES, TABLET, MATE, TERMO]) o.visible = false;
  humedo(pa[0] === "P" && pa !== "P4" && pa !== "P4b"); MATE.scale.setScalar(1); TERMO.scale.setScalar(1); MATE.rotation.set(0, 0, 0); TERMO.rotation.set(0, 0, 0);
  const PR = new Map();
  if (!pantalla) for (const [per, f] of POSES) {
    const cp = pa === "P1" && split ? (per === caroT ? camB : camA) : camera, cam = cp.position.toArray(), pr = f(t, pa, cam); if (!pr) continue;
    if (per === lorena && pa[0] !== "P" && pr.cejas) pr.cejas = { ...pr.cejas, ang: (pr.cejas.ang ?? 0) - 0.42 };   // (r1) sin cejas de preocupada en la parte 2
    PR.set(per, pr); per.raiz.visible = true; per.poner(pr); if (pr.mundoI) { const [x, y, z, g] = pr.mundoI; pr.manoI = lerpV([0.28, -0.05, 0.06], aCuerpo(per, V3(x, y, z)), g); per.poner(pr); } if (pr.tel) ponerTel(per, pr);
    const aCam = (i) => cp.position.clone().sub(manoPos(per, i));
    if (pr.seca > 0.01) { const m = manoPos(per, 1); SECADOR.visible = true; SECADOR.scale.setScalar(1.35); SECADOR.position.copy(m).add(V3(0.0, 0.2, 0.02)); SECADOR.rotation.set(0, -2.6, 0.12); }
    if (pr.celD) { const m = manoPos(per, 1), c = CEL[pr.cel]; c.visible = true; c.scale.setScalar(1.3); c.quaternion.copy(base(V3(0, 1, -0.45), V3(0.3, 0.4, -1))); c.position.copy(m).add(V3(0, 0.085, 0.06).applyQuaternion(c.quaternion)); }
    if (pr.llave) { const w = enOchava("casa", OCH.pu0 + 0.1, 0.93, 0.13), mm = aCuerpo(per, w); pr.manoI = mm; pr.codoI = [0.7, -1, -0.2]; if (pr.tel) ponerTel(per, pr); else per.poner(pr); LLAVES.visible = true; LLAVES.position.copy(enOchava("casa", OCH.pu0 + 0.1, 0.93, 0.0)); LLAVES.rotation.set(0, -Math.PI / 4, 0); }
    if (pr.tab) enCuerpo(TABLET, per, [0, pr.manoI[1] + 0.05, 0.345], 0.85, Math.PI, 0.9);
    if (pr.mate) { const m = manoPos(per, 1); MATE.visible = true; MATE.scale.setScalar(1.15); MATE.position.copy(m).add(V3(0.0, -0.03, 0.06)); palmaDe(MANO.lD, per, 1, 1.15, V3(0.35, 0.35, 0.6), V3(0, -0.4, 1)); }
    if (pr.mateV) { const m = manoPos(per, 1), n = manoPos(per, 0); MATE.visible = TERMO.visible = true; MATE.scale.setScalar(1.15); MATE.position.copy(m).add(V3(0, -0.03, 0.07)); TERMO.scale.setScalar(1.15); TERMO.position.copy(n).add(V3(0.02, -0.14, 0.06)); }
    if (pr.toca > 0.25) palmaDe(PALMA.tD, per, 1, 1.25, V3(0.3, 1, -0.05), aCam(1));
    if (pr.tocaI > 0.6) palmaDe(PALMA.cI, per, 0, 1.25, V3(-0.3, 1, -0.05), aCam(0));
    if (pr.senala > 0.3) palmaDe(DEDO.lI, per, 0, 1.3, V3(XS + 1.0, 2.44, ZP).sub(manoPos(per, 0)), aCam(0));
    if (pr.muestra > 0.8) palmaDe(PALMA.lD, per, 1, 1.2, V3(-1, 0.45, 0.1), aCam(1));   // (r1) recién al final: antes la manga atravesaba la palma
  }
  if (pa === "Q5f") { MATE.visible = true; MATE.scale.setScalar(1.15); MATE.position.set(XL - 0.52, 0.93, -0.58); }
  RAYA.visible = split; if (split) { const k = halfK(); RAYA.position.set(0, 0, -1); RAYA.scale.set(1080 * k, 12 * k, 1); }
  // ---- pantallas ----
  ponerPant(pantalla);
  if (pa === "Q1c") dibujarPregunta(bk(sg(t, T.q1c + 0.02, T.q1c + 0.2)), eo(sg(t, T.q1c + 0.28, T.q1c + 0.46)), false, -1);
  else if (pa === "Q1d") {
    if (t < T.hora) dibujarPregunta(1, 1, t >= T.toca1 + 0.03, pu(sg(t, T.toca1 - 0.04, T.toca1 + 0.3)));
    else if (t < T.entra) dibujarHora(lerp(0.4, 1, sg(t, T.hora, T.hora + 0.2)), t >= T.toca2 + 0.03, pu(sg(t, T.toca2 - 0.04, T.toca2 + 0.3)));
    else dibujarEntra(lerp(0.45, 1, sg(t, T.entra, T.entra + 0.22)), t >= T.toca3 + 0.03, pu(sg(t, T.toca3 - 0.04, T.toca3 + 0.3)), bk(sg(t, T.ok, T.ok + 0.2)));
  } else if (pa === "Q2i") dibujarDia([0, 1, 2, 3, 4, 5].map((i) => sg(t, T.cambia + 0.1 + i * 0.08, T.cambia + 0.26 + i * 0.08)), sg(t, T.cambia, T.cambia + 0.24));
  camera.updateMatrixWorld(true);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  const ojosA = (c) => { for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(c.position); };
  if (split && VERM === "portada") {   // el fondo de la portada: las dos mitades en los 1240 px de arriba
    RAYA.visible = false; renderer.setScissorTest(true); const ban = (c, lx, y0, h, v) => { fijarCam(c, v); c.aspect = 1080 / h; c.updateProjectionMatrix(); ojosA(c); luces(lx); renderer.setViewport(0, 1920 - y0 - h, 1080, h); renderer.setScissor(0, 1920 - y0 - h, 1080, h); renderer.render(scene, c); };
    ban(camA, XG, 0, 640, [XG - 0.64, 1.6, 2.7, XG - 0.64, 1.74, 0, 31]); ban(camB, XC, 652, 1268, [XC + 0.05, 1.35, 3.75, XC + 0.02, 0.79, 0, 38]); renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
  } else if (split) {
    camera.layers.disableAll(); const bg = scene.background;
    renderer.setScissorTest(true);
    ojosA(camA); luces(XG); renderer.setViewport(0, 960, 1080, 960); renderer.setScissor(0, 960, 1080, 960); renderer.render(scene, camA);
    ojosA(camB); luces(XC); renderer.setViewport(0, 0, 1080, 960); renderer.setScissor(0, 0, 1080, 960); renderer.render(scene, camB);
    renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
    camera.layers.set(1); scene.background = null; renderer.autoClear = false; renderer.clearDepth(); renderer.render(scene, camera); renderer.autoClear = true; scene.background = bg; camera.layers.set(0); camera.layers.enable(1);
  } else { ojosA(camera); renderer.render(scene, camera); }
}
function palmaDe(P, per, i, e, dir, frente) { const b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.setScalar(e); if (i === 0) P.scale.x = -e; P.position.copy(manoPos(per, i)); orientar(P, dir, frente); P.translateY(-0.03 * e); }
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const habla = (k, per, t0, { sobre = 90, minY = 338, dx = 0, hasta = 99, orden = 1, sin = false } = {}) => { if (t >= t0 - (sin ? 0 : 0.04) && t < hasta) hablar(GL[k], per, sin ? 0.94 + 0.06 * bk(sg(t, t0, t0 + 0.16)) : ent(t0 - 0.04), orden, dx, minY, 1860, sobre); };
  const off = (k, t0, cx, cy, obj = null, hasta = 99) => { if (t >= t0 - 0.04 && t < hasta) ponerGlobo(GL[k], cx, cy, ent(t0 - 0.04), obj, 2); };
  if (pa === "P1") {
    PROY = { cam: camB, y0: 960, h: 960 }; if (t < T.baja + 0.1) ponerGlobo(GL.c1, 235, 1330, t < 0.25 ? 1 : 0.94 + 0.06 * 1, enPantalla(bocaW(caroT)).map((v, i) => v - [95, 10][i]), 1);
    PROY = { cam: camA, y0: 0, h: 960 }; if (t >= T.l2 - 0.04 && t < T.baja + 0.5) ponerGlobo(GL.l2, 640, 408, ent(T.l2 - 0.04), coronillaPx(lorena).map((v, i) => v + [60, 10][i]), 2);
    PROY = { cam: camera, y0: 0, h: 1920 };
  }
  if (pa === "P2") habla("c3", caro, T.c3); if (pa === "Q5") habla("c3", caro, T.c3b);
  if (pa === "P2s") off("l4", T.l4, 540, 1340, enPantalla(bocaW(lorena)).map((v, i) => v + 45 * i));
  if (pa === "P2e") habla("c5", caro, T.c5, { dx: 0, sobre: 36 }); if (pa === "Q5e") { habla("c19", caro, T.c19, { dx: 0, sobre: 6 }); rot("q5", T.rotq5, 1480, 760); }
  if (pa === "P3" || pa === "Q3") { const q = pa === "Q3", v = q ? T.c6b : T.c6, c = v + CORTE.c6; habla("c6", caro, v, { dx: -60, hasta: q ? T.l15 - 0.04 : 99 }); if (q) { const d = T.l15 + CORTE.l15; const bo = enPantalla(bocaW(lorena)); bo[1] += 45; off("l15a", T.l15, 640, 1330, bo, d - 0.04); off("l15", d, 680, 1330, bo); } }
  if (pa === "P4") { const c = T.c7 + CORTE.c7; habla("c7a", caro, T.c7, { hasta: c - 0.04 }); habla("c7", caro, c); } if (pa === "Q4") habla("c16", caro, T.c16);
  if (pa === "P5") { habla("n8", noel, T.n8, { hasta: T.m9 - 0.06 }); habla("m9", mario, T.m9, { hasta: T.k10 - 0.06 }); habla("k10", carmen, T.k10, { hasta: T.rot + 0.5 }); for (const [e, k, a] of [["en", "n8", T.n8], ["em", "m9", T.m9], ["ek", "k10", T.k10]]) if (GL[k].visible) { const [cx, cy] = GL[k].userData.px, B = GL[k].userData, E = ROT_[e].userData; ponerGlobo(ROT_[e], cx - B.W / 2 + E.W / 2 + 14, cy - B.H / 2 - E.H / 2 - 14, ent(a - 0.04), null, 4); }
    if (t < T.rot + 0.3) rot("plata1", T.rot, 1490); else ponerGlobo(ROT_.plata, 540, 1450, 0.9 + 0.1 * bk(sg(t, T.rot + 0.3, T.rot + 0.46)), null, 3); }
  if (pa === "Q1r") { habla("c12", caroT, T.c12, { minY: 260 }); rot("q1", T.rotq1, 1480); }
  if (pa === "Q2i") rot("q2", T.rotq2, 1550);
  if (pa === "Q2r") { habla("l14", lorena, T.l14); rot("q2", -1, 1560); }
  if (pa === "Q1d" && t >= T.hora && t < T.c13 + LEN.c13 + 0.15) off("c13", t < T.entra ? T.hora + 0.04 : -1, 540, 1580);
  if (pa === "Q4b") habla("l17", lorena, T.l17); if (pa === "Q4c") habla("n18", noel, T.n18);
  if (pa === "Q5s") habla("l4", loreT, T.l4b, { minY: 338 }); if (pa === "Q5f") habla("l20", loreT, T.l20, { minY: 338 });
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
