// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
function orientar(obj, dir, frente) {   // +y hacia `dir`, +z lo más cerca posible de `frente`
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
function palma(k, per, i, e, dir, frente, G = PALMAS) { const P = G[k], b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.setScalar(e); if (k.endsWith("I")) P.scale.x = -e; P.position.copy(manoPos(per, i)); orientar(P, dir, frente); P.translateY(-0.03 * e); }
// un objeto en el espacio del cuerpo de `per`: p = lugar, rx = inclinación (0: su +z mira para adelante)
const _q = new THREE.Quaternion(), _e = new THREE.Euler();
function enCuerpo(obj, per, p, rx, ry = 0, k = 1, rz = 0) { per.raiz.updateMatrixWorld(true); obj.visible = true; obj.scale.setScalar(k); obj.position.copy(per.cuerpo.localToWorld(V3(...p))); per.cuerpo.getWorldQuaternion(_q); obj.quaternion.copy(_q).multiply(new THREE.Quaternion().setFromEuler(_e.set(rx, ry, rz, "YXZ"))); }
const POSES = [[lorena, poseLorena], [vale, poseVale], [jose, (t, pa, c) => poseMaria(jose, 1, ["j2", "j6"], t, pa, c)], [noel, (t, pa, c) => poseMaria(noel, 2, ["n3", "n7"], t, pa, c)], [carmen, (t, pa, c) => poseMaria(carmen, 0, ["c4", "c8"], t, pa, c)], [mario, poseMario]];
const HORA = { P3: [15, 20], P4: [15, 40], P5: [15, 41], P5r: [15, 41], Q3: [16, 0], Q3b: [17, 0], Q4: [19, 20], Q4l: [19, 20], Q4b: [19, 20], Q4r: [19, 20] };
let CUA_U = -1;
function cuadernoU(u) { const q = Math.round(u * 40) / 40; if (q === CUA_U) return; CUA_U = q; const { x } = cuaT.userData; dibujarCuaderno(x); if (q > 0) repasarO(x, q); cuaT.needsUpdate = true; }
function camHoja(a, b, u, incl) { const c = puntoHoja(lerp(a[0], b[0], u), lerp(a[1], b[1], u)), W = lerp(a[2], b[2], u), fov = 34, d = W / 1000 / 0.5625 / (2 * Math.tan((fov * D2R) / 2)); ponerCam([c.x + d * 0.06 * incl, c.y - d * 0.2 * incl, d * (1 - 0.02 * incl), c.x, c.y, 0, fov], 0, true); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const inserto = typeof pl[2] === "string", hoja = pl[2] === "cuaderno", pantalla = pl[2] === "pantalla", liv = pa === "Q1";
  for (const o of [SET, MESITA, HOJA, VIDRIO, CAMPANA]) o.visible = !liv && !inserto; RELOJ.visible = false; MOSTR.visible = pa === "C"; LIV.visible = liv; HOJAG.visible = hoja; MESITA.visible = ["P1", "Q2"].includes(pa);
  scene.background.setHex(0xece9dc);
  // ---- cámara ----
  if (!inserto) ponerCam(catmull(pl[2], t), t, ["P1", "Q2", "Q3", "Q3b"].includes(pa));
  if (hoja) {
    if (pa === "P1i") { const u = eio(sg(t, T.p1i, T.p2)); camHoja([700, 830, 1560], [715, 850, 1450], u, 1); }
    else { const u = eio(sg(t, T.p5i + 0.12, T.p5i + 0.62)); camHoja([700, 850, 1430], [935, 990, 850], u, 1 - u); }
  }
  cuadernoU(pa === "P5i" ? eio(sg(t, T.l16 + 0.04, T.l16 + 0.55)) : 0);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  luces(hoja ? CX0 : liv ? LX0 : pa === "P4" ? XS : ["P3", "Q4", "Q4b", "Q4r", "Q4l"].includes(pa) ? XG : 0.7, liv || false);
  const [h, mi] = HORA[pa] || [15, 0]; RELOJ.userData.poner(h, mi, 0);
  // ---- las puertas ----
  HOJA.rotation.y = -2.0 * (pa === "P3" ? eio(sg(t, T.abre, T.abre + 0.36)) : pa === "Q4" ? eio(sg(t, T.abre2, T.abre2 + 0.36)) : ["Q4b", "Q4r", "Q4l"].includes(pa) ? 1 : 0);
  VIDRIO.rotation.y = pa === "P4" ? -1.35 * eio(sg(t, T.p4 + 0.42, T.p4 + 0.74)) : 0;
  { const u = t - T.p4 - 0.5, v = -1; CAMPANA.rotation.z = pa === "P4" ? (u > 0 ? 0.42 * Math.exp(-u * 1.6) * Math.sin(u * 17) : 0) + (v > 0 ? 0.35 * Math.exp(-v * 2) * Math.sin(v * 17) : 0) : 0; }
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  for (const o of [...Object.values(PALMAS), ...Object.values(DEDO), CUADERNO, REVISTA, TABLET, BOL, PINCEL, CELM]) o.visible = false;
  const conMasc = ["P3", "Q4", "Q4b", "Q4r"].includes(pa); MASCARA.visible = TOALLA.visible = conMasc; for (const o of CACHETES) o.visible = !conMasc; dibujarAgendaTab(pa.startsWith("Q4") || pa === "C");
  const cam = camera.position.toArray(), PR = new Map(), aCam = (per, i) => camera.position.clone().sub(manoPos(per, i));
  if (!inserto) {
    for (const [per, f] of POSES) { const pr = f(t, pa, cam); if (!pr) continue; PR.set(per, pr); per.raiz.visible = true; per.poner(pr); }
    const con = (per) => PR.has(per);
    if (con(lorena)) {
      if (["P1", "P2", "P2l"].includes(pa)) enCuerpo(CUADERNO, lorena, [0, PR.get(lorena).manoI[1] + 0.05, 0.345], -2.25, Math.PI, 0.98);
      else if (pa === "P5" || pa === "P5r") enCuerpo(CUADERNO, lorena, [0, 0.135, 0.36], -1.15, 0, 0.92);
      else if (pa === "C") { const m = lorena; enCuerpo(TABLET, m, [0, 0.2, 0.375], -0.12, 0, 1.02); }
      else enCuerpo(TABLET, lorena, [0, PR.get(lorena).manoI[1] + (["Q4l"].includes(pa) ? 0.03 : 0.05), pa === "Q4l" || pa === "Q4r" ? 0.31 : 0.345], pa === "Q4l" || pa === "Q4r" ? 0.1 : 0.85, pa === "Q4l" || pa === "Q4r" ? 0 : Math.PI, pa === "Q4l" ? 0.85 : 0.9);
    }
    if (con(mario) && pa !== "Q2m") { const pr = PR.get(mario), b = pr.rev ?? 0; enCuerpo(REVISTA, mario, [0, lerp(REV_P[1], REV_B[1] + 0.02, b), lerp(REV_P[2], REV_B[2] + 0.02, b)], lerp(-0.1, 1.05, b) - (pr.revR ?? 0), 0, 0.98); }
    if (pa === "Q2m") enCuerpo(REVISTA, mario, [0.27, -0.06, 0.27], 0.1, 0.5, 0.8, 0.15);
    if (con(mario) && pa === "P2l" && PR.get(mario).dedo > 0.05) palma("mI", mario, 0, 1.3, V3(0.05, 1, 0), aCam(mario, 0), DEDO);
    if (con(vale) && conMasc) { BOL.visible = PINCEL.visible = true; BOL.scale.setScalar(1.15); BOL.position.copy(manoPos(vale, 1)).add(V3(0.02, 0.02, 0.03)); BOL.rotation.set(0, 0, 0); PINCEL.scale.setScalar(1.2); PINCEL.position.copy(manoPos(vale, 0)).add(V3(0, 0.03, 0.02)); PINCEL.rotation.set(0.15, 0, pa === "Q4r" ? -0.1 : 0.3); }
    if (pa === "Q1") { const m = manoPos(noel, 0); CELM.visible = true; CELM.scale.setScalar(1.25); CELM.position.copy(m).add(V3(-0.02, 0.07, 0.0)); CELM.lookAt(noel.cabeza.localToWorld(V3(0, 0.25, 0))); }
    // manos abiertas donde se ven
    if (pa === "P1") for (const [per, k, y0] of [[jose, "jD", T.j2], [noel, "nD", T.n3], [carmen, "cD", T.c4]]) if (t > y0 && t < y0 + 0.55) palma(k, per, 1, 1.2, V3(-0.1, 1, 0), aCam(per, 1));
    if (pa === "Q3" && t > T.l22 + LEN.l22 + 0.16) palma("nD", noel, 1, 1.2, V3(-0.1, 1, 0), aCam(noel, 1)); if (pa === "Q3b" && t > T.l23 + LEN.l23 + 0.16) palma("jD", jose, 1, 1.2, V3(-0.1, 1, 0), aCam(jose, 1));
  }
  // ---- pantallas ----
  ponerPant(pantalla);
  if (pa === "Q1c") {
    if (t < T.nombre) dibujarHoras(pu(sg(t, T.toca - 0.04, T.toca + 0.36)), t >= T.toca + 0.05, lerp(1.0, 1.04, eio(sg(t, T.toca, T.nombre))));
    else if (t < T.conf) {
      const n1 = 5, n = t < T.apellido ? Math.min(n1, 1 + Math.floor((t - T.nombre) / 0.06)) : Math.min(NOMBRE.length, n1 + Math.floor((t - T.apellido) / 0.03));
      const falta = t >= T.falta && t < T.apellido + 0.06 ? eo(sg(t, T.falta, T.falta + 0.12)) : 0, ok = n === NOMBRE.length; dibujarNombre(n, falta, ok, eo(sg(t, T.apellido + 0.42, T.apellido + 0.58)), pu(sg(t, T.reserva - 0.04, T.reserva + 0.3)), pu(sg(t, T.apellido + 0.42, T.apellido + 0.72)));
    } else dibujarConfirma(bk(sg(t, T.conf, T.conf + 0.2)), 0);
  } else if (pa === "Q2i") dibujarDia([0, 1, 2, 3].map((i) => sg(t, T.q2i - 0.12 + (i ? 0.45 + i * 0.14 : 0), T.q2i + 0.06 + (i ? 0.45 + i * 0.14 : 0))));
  else if (pa === "Q4i") dibujarAgrega(sg(t, T.q4i + 0.42, T.q4i + 0.62), pu(sg(t, T.q4i + 0.36, T.q4i + 0.76)));
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  if (conMasc) for (const o of CACHETES) o.visible = false;
  if (conMasc) for (const o of LENTES_C) o.visible = false; else LENTES_C[2 * 0 + LENTES_C.length - 1].visible = true;
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  renderer.render(scene, camera);
}
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const habla = (k, per, t0, { sobre = 90, minY = 300, dx = 0, hasta = 99, orden = 1, sin = false, pop = 1 } = {}) => { if (t >= t0 - (sin ? 0 : 0.04) && t < hasta) hablar(GL[k], per, sin ? 0.94 + 0.06 * bk(sg(t, t0, t0 + 0.16)) : ent(t0 - 0.04), orden, dx, minY, 1860, sobre); };
  const off = (k, t0, cx, cy, hasta = 99) => { if (t >= t0 - 0.04 && t < hasta) ponerGlobo(GL[k], cx, cy, ent(t0 - 0.04), null, 2); };
  if (pa === "P1") {
    const m = t < T.sube ? 600 : 420;
    if (t < T.j2 - 0.02) habla("l1", lorena, t < 0.2 ? -1 : T.l1, { minY: 600, sobre: 40, sin: true });
    for (const [k, per, dx] of [["j2", jose, 0], ["n3", noel, 110], ["c4", carmen, -230]]) habla(k, per, T[k], { minY: m, sobre: 60, hasta: T.l5 - 0.06, dx, orden: k === "j2" ? 1 : 2 });
    habla("l5", lorena, T.l5, { minY: 330, sobre: 80, dx: 40 });
  }
  if (pa === "P1j") habla("j6", jose, T.j6, { minY: 280 }); if (pa === "P1n") habla("n7", noel, T.n7, { minY: 280 }); if (pa === "P1c") habla("c8", carmen, T.c8, { minY: 230 });
  if (pa === "P1i") off("l9", T.l9, 540, 1480);
  if (pa === "P2") { const a = T.n10 + CORTE.n10, b = T.n10 + CORTE.n10b; habla("n10a", noel, T.n10, { hasta: a }); habla("n10b", noel, a, { hasta: b, sin: true }); habla("n10", noel, b, { hasta: T.j11 - 0.04, sin: true }); habla("j11", jose, T.j11); }
  if (pa === "P2l") { const c = T.l12 + CORTE.l12; habla("l12a", lorena, T.l12, { hasta: c, minY: 250 }); habla("l12", lorena, c, { sin: true, minY: 250 }); }
  if (pa === "P3") { const c = T.c13 + CORTE.c13; habla("c13a", carmen, T.c13, { hasta: c - 0.25, minY: 330 }); habla("c13", carmen, c, { minY: 330 }); }
  if (pa === "P4") { if (t < T.rot2) rot("plata1", T.rot, 1530); else { ponerGlobo(ROT_.plata, 540, 1530, 0.9 + 0.1 * bk(sg(t, T.rot2, T.rot2 + 0.16)), null, 3); } }
  if (pa === "P5" && t < T.m15 + 0.34) ponerGlobo(ROT_.plata, 540, 1530, 1, null, 3);
  if (pa === "P5") { const a = T.m15 + CORTE.m15a, b = T.m15 + CORTE.m15; habla("m15a", mario, T.m15, { hasta: a - 0.08 }); habla("m15b", mario, a, { hasta: b - 0.14 }); habla("m15", mario, b); }
  if (pa === "P5i") { const z = eio(sg(t, T.p5i + 0.12, T.p5i + 0.62)); if (z > 0.98) { const A = enPantalla(puntoHoja(OJO.a[0], OJO.a[1] - 78)), B = enPantalla(puntoHoja(OJO.o[0], OJO.o[1] - 84)); const k = T.l16 + 0.46; if (t > T.p5i + 0.64) ponerGlobo(GL.la, A[0], A[1] - 260, ent(T.p5i + 0.64), [A[0], A[1]], 2); if (t > k) ponerGlobo(GL.lo, B[0] - 20, B[1] - 300, ent(k), [B[0], B[1]], 3); } off("l16", T.l16, 540, 1430); }
  if (pa === "Q1") habla("n18a", noel, T.n18, { minY: 330 });
  if (pa === "Q1c") { off("n18", T.n18 + CORTE.n18, 540, 1620, T.nombre + 0.42); if (t >= T.conf) rot("q1", T.conf + 0.12, 1480); }
  if (pa === "Q2") habla("l19", lorena, T.l19, { sobre: 70, minY: 330 });
  if (pa === "Q2m") { habla("m20", mario, T.m20, { minY: 330, hasta: T.l21 - 0.04 }); habla("l21a", lorena, T.l21, { minY: 330 }); }
  if (pa === "Q2i") { const f = T.l21 + LEN.l21 - 0.3; off("l21", T.l21 + CORTE.l21, 540, 1500, f); if (t >= f) rot("q2", f, 1510); }
  if (pa === "Q3") { habla("l22", lorena, T.l22, { sobre: 70, minY: 330 }); rot("q3", T.l22 + LEN.l22 + 0.2, 1560); } if (pa === "Q3b") { habla("l23", lorena, T.l23, { sobre: 70, minY: 330 }); rot("q3", -1, 1560); }
  if (pa === "Q4l") habla("l24", lorena, T.l24, { minY: 300 });
  if (pa === "Q4b") { const c = T.c25 + CORTE.c25; habla("c25a", carmen, T.c25, { hasta: c - 0.06, minY: 330 }); habla("c25", carmen, c, { minY: 330 }); }
  if (pa === "Q4i") off("c25", -1, 540, 1530, T.c25 + LEN.c25 + 0.05);
  if (pa === "Q4r") rot("q4", T.q4r + 0.5, 1560);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
