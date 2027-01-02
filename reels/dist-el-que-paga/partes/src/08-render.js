// ================= RENDER =================
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
// la mano que toca la pantalla (capa 1, con su luz): 0 = el Ruso (brazo desnudo), 1 = Héctor (manga crema, puño navy)
const MANO_L = crearManoToque(PIEL.clara), PUNO = []; { MANO_L.add(mesh(new THREE.CylinderGeometry(0.043, 0.047, 0.2, 20), mat(PIEL.clara, 0.55), 0, -0.09, -0.004)); for (const [c, a_] of [[PIEL.clara, null], [HEC_CAMP, HEC_CUE]]) { const q = new THREE.Group(), m = mat(c, 0.65); q.add(mesh(new THREE.CylinderGeometry(a_ === null ? 0.047 : 0.062, 0.078, 1.0, 24), m, 0, -0.66, -0.004)); if (a_ !== null) { const a = mesh(new THREE.TorusGeometry(0.056, 0.016, 10, 28), mat(a_, 0.7), 0, -0.17, -0.004); a.rotation.x = Math.PI / 2; q.add(a); } MANO_L.add(q); PUNO.push(q); } camera.add(MANO_L); MANO_L.traverse((o) => { if (o.isMesh) { o.layers.set(1); o.castShadow = o.receiveShadow = false; } }); }
{ const h = new THREE.HemisphereLight(0xfdfbf4, 0xa39a88, 2.3), d = new THREE.DirectionalLight(0xfff6ea, 1.3); d.position.set(-0.5, 1, 1.5); camera.add(d, d.target); d.target.position.set(0, 0, -1); scene.add(h); h.layers.set(1); d.layers.set(1); }
const pegar = (o, cy = 960, cx = 540) => { const k = halfK(); o.position.set((cx - 540) * k, (960 - cy) * k, -1); o.scale.setScalar(k); };
const FONDO = { dep: 0x5f7eab, cal: 0xdfe9f0, cam: 0xdfe9f0 };
const SUELTOS = [...PILA, CART_H, CART_R, BOL_L, HALO, RAYAS, CEL_U, CEL_H, SOS_U, SOS_H, MUN, TAPM, MANO_L]; scene.add(BOL_L);
const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); per.raiz.updateMatrixWorld(true); } return pr; };
const cabW = (per, y = 0.27) => per.cabeza.localToWorld(V3(0, y, 0));
const mirarCam = (o, px) => { const v = o.getWorldPosition(V3(0, 0, 0)).sub(camera.position), z = -v.clone().applyQuaternion(camera.quaternion.clone().invert()).z; o.scale.setScalar(px * z * halfK()); o.quaternion.copy(camera.quaternion); };
// un celular en la mano, con la palma atrás
function ponerCel(per, i, CEL_, SOS, mira, e = 1.5) { const m = manoPos(per, i); CEL_.visible = true; CEL_.scale.setScalar(e); CEL_.position.copy(m).add(V3(0, 0.1, 0.03)); CEL_.lookAt(mira); CEL_.updateMatrixWorld(true); SOS.visible = true; SOS.scale.set(Math.sign(SOS.scale.x) * e * 0.9, e * 0.9, e * 0.9); SOS.position.copy(CEL_.localToWorld(V3(0, -0.035, 0))); SOS.quaternion.copy(CEL_.quaternion); SOS.updateMatrixWorld(true); per.brazos[i].mano.visible = false;
  { const a = per.brazos[i].puno.getWorldPosition(V3(0, 0, 0)), b = SOS.localToWorld(V3(0.006, -0.075, -0.034)), L = a.distanceTo(b); MUN.visible = TAPM.visible = true; TAPM.position.copy(a); TAPM.scale.setScalar(per === hector ? 1 : 0.84); MUN.position.copy(a).lerp(b, 0.5); MUN.scale.set(1, Math.max(0.05, L), 1); MUN.quaternion.setFromUnitVectors(V3(0, 1, 0), b.clone().sub(a).normalize()); } }
const PZ = Z_S + 0.34;                                  // la pila, siempre en el mismo lugar
const CAJAS = { P1: 12, P2: 6, P2b: 6, P2i: 6, P3: 0, Q1: 0, Q1v: 0, Q2: 0, Q4: 12 };
// ---- la vereda del súper ----
function enVereda(t, pa) {
  for (const h of hojasSuper) h.rotation.y = 0; cartelSuper.visible = false; CART_H.visible = !LIMPIO; CART_H.position.set(VX, VER + SG_Y, SG_Z);
  ponerPila(CAJAS[pa] ?? 0, VX, VER, PZ); if (pa === "P2i") return;
  const ph = ponerP(hector, poseHector(t, pa)); if (pa === "P3") ponerP(ruben, poseRuben(t, pa)); else if (pa !== "Q2") ponerP(ruso, poseRuso(t, pa));
  if (pa === "Q1" || pa === "Q1v") ponerCel(ruso, 1, CEL_U, SOS_U, cabW(ruso).lerp(camera.position, 0.1));
  if (pa === "Q2") ponerCel(hector, 0, CEL_H, SOS_H, cabW(hector), 1.5);
  if (pa === "Q1v" && t >= T.vib) {   // el bolsillo: asoma, vibra (onda fija en t) y se prende
    const u = bk(sg(t, T.vib, T.vib + 0.16)), fin = 1 - suave(sg(t, T.h11 - 0.3, T.h11)), on = t < T.vib + 1.15 ? 1 : 0, v = on * Math.sin(t * 95) * 0.0045; BOLP.updateWorldMatrix(true, false); BOL_L.visible = fin > 0.02; BOL_L.position.copy(BOLP.localToWorld(V3(v, lerp(-0.035, 0.0, u * fin), 0))); BOLP.getWorldQuaternion(BOL_L.quaternion); BOL_L.rotateZ(v * 9); BOL_L.scale.setScalar(1.03);
    const c = BOLP.localToWorld(V3(0, 0.02, 0.03)), lat = 0.75 + 0.25 * Math.sin((t - T.vib) * 16); HALO.visible = fin > 0.02; HALO.position.copy(c); mirarCam(HALO, 230 * u * fin); HALO.material.opacity = 0.85 * lat * fin; RAYAS.visible = on === 1 && fin > 0.5; RAYAS.position.copy(c); mirarCam(RAYAS, (250 + 26 * Math.sin(t * 40)) * u); RAYAS.material.opacity = 1;
  }
}
function enDeposito(t, pa) { CART_R.visible = true; CART_R.position.set(pa === "C" ? 0.13 : 0, SG_Y, -2.9 + 0.02); ponerPila(6, 0, 0, PZ, true); if (pa === "C") PILA.forEach((c) => (c.visible = false)); ponerP(ruben, poseRuben(t, pa)); if (pa === "Q5") ponerP(prove, poseProve(t)); }
function enCamion(t, pa) { ponerP(ruben, poseRuben(t, pa)); ponerP(ruso, poseRuso(t, pa)); }
const LUGAR = { cal: enVereda, dep: enDeposito, cam: enCamion };
const lugarDe = (pa) => (pa === "P4" ? "cam" : pa === "Q5" || pa === "C" ? "dep" : "cal");
function verLugar(l) { DEP.visible = l === "dep"; CAL.visible = l === "cal"; CAMG.visible = l === "cam"; ponerLuces(l); scene.background.setHex(FONDO[l]); }
const limpiar = () => { for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; } for (const o of SUELTOS) o.visible = false; };
const pasada3D = (cam) => { for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(cam.position); renderer.render(scene, cam); };
// la mano en la pantalla: la yema en (px, py) de la pantalla; s = 0 afuera, 1 apoyada
function tocar(px, py, s, quien) { if (s < 0.01) return; const z = 0.8, k = halfK() * z, e = 1.0; MANO_L.visible = true; PUNO.forEach((p, i) => (p.visible = i === quien)); MANO_L.scale.setScalar(e); MANO_L.rotation.set(-0.25, 0, 0.5); const pt = MANO_L.userData.punta.clone().multiplyScalar(e).applyEuler(MANO_L.rotation); MANO_L.position.set((px - 540 + 260 * (1 - s)) * k - pt.x, (960 - py - 1150 * (1 - s)) * k - pt.y, -z - pt.z); }
const toqueEn = (t, tt, y, quien) => { const s = eio(sg(t, tt - 0.34, tt - 0.02)) * (1 - eio(sg(t, tt + 0.1, tt + 0.34))); if (s > 0.01) tocar(OX + CE * 560, OY + CE * y, s, quien); };
function pantallas(t, pa) {
  ponerPant(CELU, true);
  if (pa === "Q1c") { dibujarQuien(Math.round(NUM.length * sg(t, T.tipea, T.tipea + 0.5)), sg(t, T.toc1, T.toc1 + 0.35), pu(sg(t, T.toc1, T.toc1 + 0.34))); toqueEn(t, T.toc1, 1424, 0); }
  if (pa === "Q2c") { dibujarTotal(sg(t, T.q2c + 0.06, T.q2c + 0.26), pu(sg(t, T.toc2, T.toc2 + 0.3)), sg(t, T.pago, T.pago + 0.3)); if (t < T.q2c + 0.3) CELU.position.x += Math.sin(t * 90) * 5 * halfK() * (1 - sg(t, T.q2c, T.q2c + 0.3)); toqueEn(t, T.toc2, 1232, 1); }
  if (pa === "Q3") { dibujarReparto(sg(t, T.q3, T.q3 + 0.4), sg(t, T.fila, T.fila + 0.25)); const e = 1 + 0.035 * sg(t, T.q3, T.q4); CELU.scale.x *= e; CELU.scale.y *= e; }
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
  const rot = (k, ti, cy, cx = 540, guia = null) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), guia, 3); };
  const habla = (k, per, t0, { hasta = 99, ya = false, dx = 0, sobre = per === hector ? 74 : 46, minY = 372 } = {}) => { if ((t < t0 - 0.04 && !ya) || t >= hasta) return; hablar(GL[k], per, ya && t < t0 + 0.2 ? 1 : ent(t0 - 0.04), 1, dx, minY, 1860, sobre); };
  const piso = (x0, y0) => enPantalla(V3(x0, y0 + 0.02, PZ + KB.z));
  const cajas = (k, ti) => { const [x, y] = piso(...LUG.cal); rot(k, ti, y + 56, x); };
  if (pa === "P1") { habla("u1", ruso, T.u1, { hasta: T.h2 - 0.04, ya: true, minY: 430 }); habla("h2", hector, T.h2, { hasta: T.u3 - 0.04 }); habla("u3", ruso, T.u3, { hasta: T.h4 - 0.04 }); habla("h4", hector, T.h4); cajas("c12", T.tit + 0.1); }
  if (pa === "P2") { habla("u1", ruso, T.u1b, { hasta: T.h2b - 0.04 }); habla("h2", hector, T.h2b); cajas("c6", T.p2 + 0.1); }
  if (pa === "P2b") { habla("h5", hector, T.h5); cajas("c6", T.p2 + 0.1); }
  if (pa === "P3") { habla("r6", ruben, T.r6, { hasta: T.h2c - 0.3 }); habla("h2", hector, T.h2c, { hasta: T.r7 - 0.04 }); habla("r7", ruben, T.r7, { hasta: T.h8 - 0.04 }); habla("h8", hector, T.h8); cajas("c0", T.p3 + 0.1); }
  if (pa === "P4") rot("plata", T.plata, 1420);
  if (pa === "Q1") habla("u10", ruso, T.u10);
  if (pa === "Q1v") habla("h11", hector, T.h11);
  if (pa === "Q4") { habla("u12", ruso, T.u12, { hasta: T.h2d - 0.04 }); habla("h2", hector, T.h2d, { hasta: T.u3d - 0.04 }); habla("u3", ruso, T.u3d, { hasta: T.h13 - 0.04 }); habla("h13", hector, T.h13); rot("cobrado", T.rotv, 1548); }
  if (pa === "Q5") { habla("u1", prove, T.p14, { hasta: T.r15 - 0.04 }); habla("h2", ruben, T.r15, { hasta: T.p16 - 0.04 }); habla("u3", prove, T.p16, { hasta: T.r17 - 0.3 }); habla("r17", ruben, T.r17); if (t < T.r17 - 0.5) { const [x, y] = objPx(prove.cuerpo, V3(0.02, 0.05, 0.3)); rot("prov", T.q5 + 0.25, y + 200, 830, [x, y]); } }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); renderer.getContext().finish(); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls, ms: Math.round(performance.now() - a) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
