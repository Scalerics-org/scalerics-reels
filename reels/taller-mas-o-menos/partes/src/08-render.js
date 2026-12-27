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
const PUNO_VIS = TODOS.map((p) => p.brazos.map((b) => b.puno.visible));
fusionar(SET);
const MANO_T = crearManoToque(ELENCO.oscar.piel); scene.add(MANO_T); { const mg = mat(MARCA.navy3, 0.7); MANO_T.add(mesh(new THREE.TorusGeometry(0.056, 0.02, 10, 26).rotateX(Math.PI / 2), mg, 0, -0.005, 0)); MANO_T.add(mesh(new THREE.CylinderGeometry(0.058, 0.078, 0.9, 22), mg, 0, -0.455, 0)); }   // la mano de Óscar que toca la tablet (Q1t)
// Q1t: la tablet va en las manos de Óscar (sin atril): atrás, su mameluco; el pulgar izquierdo en el marco
const TAB_FONDO = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), new THREE.MeshBasicMaterial({ map: lienzo(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#24395c"); g.addColorStop(1, "#16243d"); x.fillStyle = g; x.fillRect(0, 0, w, h); }) })); scene.add(TAB_FONDO);
const PULGAR = new THREE.Group(); scene.add(PULGAR); { const m = mat(ELENCO.oscar.piel, 0.55), u = mat(new THREE.Color(ELENCO.oscar.piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4); PULGAR.add(mesh(new THREE.CapsuleGeometry(0.017, 0.05, 6, 16), m, 0, 0, 0)); PULGAR.add(mesh(new THREE.SphereGeometry(1, 14, 10).scale(0.011, 0.014, 0.004), u, 0, 0.026, 0.0155)); PULGAR.add(mesh(new THREE.SphereGeometry(0.034, 18, 14), m, 0.002, -0.052, -0.012)); }
const HOJA_P = V3(0.62, 2.18, ZF + 0.03);                              // dónde está clavada la hoja de 2021 (parte 1)
sol.shadow.camera.left = sol.shadow.camera.bottom = -5; sol.shadow.camera.right = sol.shadow.camera.top = 5; sol.shadow.camera.updateProjectionMatrix();
const TARDE = ["P3", "P3o", "P3w", "P4", "Q4", "Q4w", "Q5", "C"];
function luces(pa) {   // fresca a las 9 y a las 14, cálida a las 17:30
  const w = TARDE.includes(pa); sol.color.setHex(w ? 0xffd9a0 : 0xfff6ea); sol.position.set(w ? -5 : 3.5, w ? 5.5 : 7.5, 4.5); sol.target.position.set(0, 0.8, -3.2); sol.intensity = w ? 1.55 : 1.35;
  relleno.color.setHex(w ? 0xfff0dc : 0xeff4ff); relleno.position.set(w ? 3 : -3, 2.2, 5); relleno.target.position.set(0, 1.3, -3); relleno.intensity = 0.75; cielo.intensity = 1.45; rim.position.set(2, 5, -9); rim.intensity = 0.5;
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], tipo = typeof pl[2] === "string" ? pl[2] : null; planoActual = pa; luces(pa);
  const q = pa[0] === "Q", taller = tipo !== "cel";
  SET.visible = TUBO.visible = taller; scene.background.setHex(0x1d2f50);
  ponerAuto(taller && tipo !== "hoja" && tipo !== "tablet", !TARDE.includes(pa)); autoW.userData.patentes.forEach((o) => (o.visible = !LIMPIO));
  // ---- la hoja de 2021 (solo la parte 1) y la boleta ----
  HOJA.visible = pa[0] === "P" && t >= T.p2 && pa[1] === "2" && !LIMPIO; HOJA.position.copy(HOJA_P); HOJA.rotation.z = 0.03; BOLETA.visible = tipo === "hoja" && t >= T.bol - 0.05;
  if (BOLETA.visible) { const u = eo(sg(t, T.bol - 0.05, T.bol + 0.16)); BOLETA.position.set(HOJA_P.x, lerp(HOJA_P.y + 0.12, HOJA_P.y - 0.29, u), HOJA_P.z + lerp(0.35, 0.03, u)); BOLETA.rotation.set(lerp(-0.7, 0, u), 0, lerp(-0.25, -0.045, u)); }
  // ---- el atril (Q1t, Q3o) ----
  { const on = tipo === "tablet" || pa === "Q3o"; CARRO.visible = on && !tipo; tablet.visible = on; TAB_FONDO.visible = PULGAR.visible = tipo === "tablet"; tablet.children.forEach((o) => (o.visible = o === tablet.userData.pivote || !tipo)); if (on) { CARRO.position.set(CAR_A.x, 0, CAR_A.z); CARRO.rotation.y = pa === "Q3o" ? 0.1 : 0; CARRO.updateMatrixWorld(true); tablet.position.copy(CARRO.localToWorld(V3(0, CAR_H, -0.02))); tablet.rotation.set(0, CARRO.rotation.y, 0); tablet.scale.setScalar(pa === "Q3o" ? 1.24 : 1); } }
  // ---- cámara ----
  if (tipo === "hoja") { const u = eio(sg(t, T.p2, T.p2m)); ponerCam([HOJA_P.x, HOJA_P.y + 0.0, HOJA_P.z + lerp(1.2, 1.13, u), HOJA_P.x, HOJA_P.y + 0.0, HOJA_P.z, 56], t, true); }
  else if (!tipo) ponerCam(catmull(pl[2], t), t);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  TODOS.forEach((p, i) => p.brazos.forEach((b, j) => (b.puno.visible = PUNO_VIS[i][j])));
  for (const k in PALMAS) PALMAS[k].visible = false; for (const o of [BOMBA, TRAPO, BILLETE, CELMANO, TAB_M, MANO_T]) o.visible = false;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; for (const b of per.brazos) { b.y0 ??= b.hombro.y; b.hombro.y = b.y0 + 0.055 * (pr.encoge ?? 0); b.bola.position.copy(b.hombro); } per.poner(pr); } return pr; };
  if (!tipo && pa !== "P1t") {
    const po = ponerP(oscar, poseOscar(t, pa)), pm = ponerP(maxi, poseMaxi(t, pa)), pw = ponerP(walter, poseWalter(t, pa)), cv = CAMV(), haciaC = (per, i) => cv.clone().sub(manoPos(per, i));
    if (po && po.trapo) { const a = manoPos(oscar, 0), b = manoPos(oscar, 1); TRAPO.visible = true; TRAPO.position.copy(a).add(b).multiplyScalar(0.5).add(V3(0, 0.02, 0.055)); TRAPO.rotation.set(-0.1, po.giro, Math.atan2(a.y - b.y, a.x - b.x) * 0.6); }
    if (po && po.tab) {   // la tablet en las dos manos; al girar, la pantalla pasa de mirarlo a él a mirar a Walter y a cámara
      TAB_M.visible = true; const g = po.tab - 1, a = manoPos(oscar, 0), b = manoPos(oscar, 1), c = a.clone().add(b).multiplyScalar(0.5), fr = V3(Math.sin(po.giro), 0, Math.cos(po.giro));
      TAB_M.position.copy(c).add(V3(0, 0.1 + 0.1 * g, 0)).addScaledVector(fr, 0.03 + 0.05 * g);
      const A = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.75, po.giro + Math.PI, 0, "YXZ")), Z = V3(-0.28, 0.12, 1).normalize(), X = new THREE.Vector3().crossVectors(V3(0, 1, 0), Z).normalize(), Bq = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, new THREE.Vector3().crossVectors(Z, X), Z)); TAB_M.quaternion.copy(A).slerp(Bq, g); TAB_M.scale.setScalar(lerp(0.95, 1.25, g)); dibujarPres(true, -1, 4, 1, 1);
    }
    if (po && po.billete) { BILLETE.visible = true; const c = manoPos(oscar, 0).add(manoPos(oscar, 1)).multiplyScalar(0.5); BILLETE.position.copy(c).add(V3(0, 0.05, 0.06)); BILLETE.rotation.set(Math.PI / 2 - 0.12, 0, 0); BILLETE.scale.setScalar(1.25); }
    if (po && po.palma > 0.5) palma("oD", oscar, 1, 1.2, V3(-0.5, 0.8, 0.3), haciaC(oscar, 1));
    if (pw && pw.palma > 0.5) palma("wI", walter, 0, 1.2, pa === "P1x" ? V3(0.9, 0.35, 0.2) : V3(0.5, 0.8, 0.3), haciaC(walter, 0));
    if (pm && pm.bomba) { BOMBA.visible = true; BOMBA.position.copy(manoPos(maxi, 1)).add(V3(0.01, 0.12, 0.05)); BOMBA.rotation.set(-0.1, 0.55 + 0.18 * Math.sin(t * 3), 0.1); BOMBA.scale.setScalar(1.55); }
    walter.brazos[0].mano.children.forEach((o) => { if (Math.abs(o.scale.x - 0.004) < 1e-6) o.visible = !(pw && pw.cel); });   // (r2) los pliegues de los dedos asomaban como garras delante del celular
    if (pw && pw.cel) { CELMANO.visible = true; CELMANO.position.copy(manoPos(walter, 0)).add(V3(pw.cel === 2 ? -0.01 : 0.0, pw.cel === 2 ? 0.17 : 0.135, pw.cel === 2 ? 0.0 : 0.05)); CELMANO.rotation.set(pw.cel === 2 ? -0.05 : -0.4, pw.cel === 2 ? 0.0 : 0.5, 0.05); CELMANO.scale.setScalar(pw.cel === 2 ? 1.5 : 1.15); }
  }
  // ---- pantallas ----
  ponerCelu(false);
  if (tipo === "tablet") {
    const n = t < T.f1 ? 0 : t < T.f2 ? 1 : t < T.f3 ? 2 : t < T.f4 ? 3 : 4, ti = [0, T.f1, T.f2, T.f3, T.f4][n]; dibujarPres(t >= T.toca + 0.03, pu(sg(t, T.toca - 0.03, T.toca + 0.3)), n, n ? sg(t, ti, ti + 0.18) : 1, sg(t, T.tot, T.tot + 0.26));
    tablet.updateMatrixWorld(true); const [, H] = tablet.userData.tam; camPantalla(tablet.userData.pivote, V3(0, H / 2, 0.0065), V3(0, 0, 1), H, lerp(0.7, 0.73, eio(sg(t, T.q1t, T.q1o))), 40, t);
    { const P = tablet.userData.pivote, n = V3(0, 0, 1).transformDirection(P.matrixWorld); TAB_FONDO.position.copy(objW(P, V3(0, H / 2, -0.35))); TAB_FONDO.quaternion.copy(P.getWorldQuaternion(new THREE.Quaternion())); PULGAR.position.copy(objW(P, V3(-0.171, 0.075, 0.018))); orientar(PULGAR, V3(0.75, 0.66, 0).transformDirection(P.matrixWorld), n); }
    const s = eio(sg(t, T.toca - 0.34, T.toca - 0.02)) * (1 - eio(sg(t, T.toca + 0.12, T.toca + 0.4))); if (s > 0.01) { const P = tablet.userData.pivote; MANO_T.visible = true; const d = objW(P, V3(0.06 + 0.12 * (1 - s), H / 2 + 0.108 - 0.34 * (1 - s), 0.03 + 0.03 * (1 - s))); MANO_T.scale.setScalar(0.62); orientar(MANO_T, V3(-0.25, 1, 0).transformDirection(P.matrixWorld), V3(0, 0, 1).transformDirection(P.matrixWorld)); MANO_T.updateMatrixWorld(true); const pt = MANO_T.localToWorld(MANO_T.userData.punta.clone()); MANO_T.position.add(d.sub(pt)); }
  } else if (tipo === "cel") { ponerCam([0, 1.5, 3, 0, 1.5, 0, 40], t, true); ponerCelu(true); dibujarCel(sg(t, T.abre, T.abre + 0.22), sg(t, T.q2 - 0.05, T.q2 + 0.12), t >= T.apr + 0.05, pu(sg(t, T.apr - 0.04, T.apr + 0.36))); }
  if (pa === "Q3o") dibujarFila(sg(t, T.fila, T.fila + 0.24));
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  renderer.render(scene, camera);
}
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
  const habla = (k, per, t0, { sobre = 90, dual = false, minY = 330, dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) { const [gg, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(gg, per, e, 1, dx, minY, 1860, sobre); } };
  if (pa === "P1") { if (t < T.o2 - 0.05) hablar(GL.w1, walter, 1, 1, 0, 628, 1860, 90); habla("o2", oscar, T.o2, { minY: 640, sobre: 185 }); }
  if (pa === "P1w") habla("w3", walter, T.w3, { sobre: 125 });
  if (pa === "P1c" && t >= T.o4 - 0.04) { const [cx, cy] = coronillaPx(oscar); ponerGlobo(GL.o4, 600, 400, ent(T.o4 - 0.04), [cx, cy], 1); GL.o4.userData.cola.scale.y = Math.max(1, (cy - 400 - GL.o4.userData.H / 2 - 20) / 104); }
  if (pa === "P1m") habla("m5", maxi, T.m5, { sobre: 155 });
  if (pa === "P1x") habla("w6", walter, T.w6);
  if (pa === "P2m") habla("m7", maxi, T.m7, { minY: 418 });
  if (pa === "P2o") habla("o8", oscar, T.o8, { sobre: 130 });
  if (pa === "P3") { habla("o9", oscar, T.o9, { hasta: T.w10 - 0.05 }); habla("w10", walter, T.w10); }
  if (pa === "P3o") habla("o11", oscar, T.o11, { minY: 418 });
  if (pa === "P3w") habla("w12", walter, T.w12, { dual: true, minY: 418 });
  if (pa === "P4") { if (t < T.rot2) rot("p4a", T.rot, 1400); rot("p4b", T.rot2, 1425); habla("o13", oscar, T.o13, { hasta: T.m14 - 0.05, minY: 225 }); habla("m14", maxi, T.m14, { hasta: T.sting, minY: 225 }); habla("o15", oscar, T.o15, { minY: 225 }); }
  if (pa === "Q1") habla("w1", walter, T.w1b, { minY: 425 });
  if (pa === "Q1o") habla("o18", oscar, T.o18, { dual: true });
  if (pa === "Q1w") { habla("w3", walter, T.w3b, { hasta: T.o19 - 0.05, sobre: 125 }); habla("o19", oscar, T.o19, { dual: true }); }
  if (pa === "Q3") habla("m7", maxi, T.m7b, { minY: 418 });
  if (pa === "Q3o") habla("o20", oscar, T.o20, { minY: 418 });
  if (pa === "Q4") { habla("o9", oscar, T.o9b, { hasta: T.w21 - 0.05 }); habla("w21", walter, T.w21, { hasta: T.o15b - 0.05 }); habla("o15", oscar, T.o15b, { sobre: 55, dx: 14, minY: 370 }); rot("q4", T.rot3, 1500); }
  if (pa === "Q4w") { habla("w17", walter, T.w17); rot("q4", T.rot3, 1500); }
  if (pa === "Q5") { habla("m22", maxi, T.m22, { hasta: T.o2b - 0.05 }); habla("o2", oscar, T.o2b, { hasta: T.m23 - 0.1, sobre: 175 }); habla("m23", maxi, T.m23, { sobre: 150 }); }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); const gl = renderer.getContext(); gl.finish(); const ms = Math.round(performance.now() - a); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null; return { plano: planoActual, avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), dibujos: renderer.info.render.calls, ms }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
