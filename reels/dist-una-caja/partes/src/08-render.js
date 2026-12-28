// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
function orientar(obj, dir, frente) { const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z); obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); }
const haciaCamV = (p) => camera.position.clone().sub(p);
// cambia el puño por otra mano. i: 0 = izquierda (+x del cuerpo), 1 = derecha
function ponerMano(P, per, i, e, dir, frente) { per.brazos[i].mano.visible = false; P.visible = true; P.scale.set(i === 0 ? -e : e, e, e); P.position.copy(manoPos(per, i)); orientar(P, dir, frente); P.translateY(-0.03 * e); }
const LUGAR = (pa) => (["Q2", "Q2i", "Q3a"].includes(pa) ? "cab" : pa === "P4" || pa === "P4r" ? "mue" : ["Q5", "Q5b", "C"].includes(pa) ? "ofi" : "cal");
const POV = ["P3r1", "P3r2", "P3r3", "Q3r1", "Q3r2"], INTERIOR = ["Q4", "Q4u"];
const setS = (s) => { if (sol.shadow.camera.right !== s) { Object.assign(sol.shadow.camera, { left: -s, right: s, top: s, bottom: -s }); sol.shadow.camera.updateProjectionMatrix(); } };
function luces(L, pa, X) {
  const k = (s, r, c, h) => { sol.intensity = s; relleno.intensity = r; cielo.intensity = c; rim.intensity = h; };
  if (L === "cal") { sol.position.set(X - 3.5, 8, 7); sol.target.position.set(X, 1.2, 0); setS(6); relleno.position.set(X + 3, 3, 6); relleno.target.position.set(X, 1.4, 0); k(1.7, 0.7, 1.7, 0.3); rim.position.set(X + 2, 5, -6);
    if (POV.includes(pa)) { sol.position.set(X - 4, 8, 5); relleno.position.set(X - 1.6, 2.6, -2.5); k(1.5, 1.5, 1.8, 0.2); }
    if (INTERIOR.includes(pa)) { sol.position.set(X - 3, 7, 6); relleno.position.set(X + 1.5, 3, -5); k(1.5, 1.35, 1.75, 0.3); }
    if (pa === "Q4h") { relleno.position.set(X + 1.5, 2.2, 5); k(1.5, 1.2, 1.8, 0.3); } }
  else if (L === "mue") { sol.position.set(MX + 5, 7, 8); sol.target.position.set(MX, 1.2, 0); setS(6); relleno.position.set(MX - 3, 3, 7); relleno.target.position.set(MX, 1.4, 0); k(1.7, 0.8, 1.6, 0.35); }
  else if (L === "cab") { sol.position.set(BX + 4, 7, 6); sol.target.position.set(BX - 0.5, 1, 0); setS(8); relleno.position.set(BX + 1, 2.6, 7); relleno.target.position.set(BX, 1.3, 0); k(1.5, 1.0, 1.75, 0.3); }
  else { sol.position.set(OX - 2.5, 6.5, 6); sol.target.position.set(OX, 1.2, -1); setS(5); relleno.position.set(OX + 2, 3, 7); relleno.target.position.set(OX, 1.4, -1); k(pa === "C" ? 1.1 : 1.35, 0.95, 1.85, 0.2); }
  sol.color.setHex(L === "mue" ? 0xffd9ac : 0xfff3e0);
}
const HOJAS = (t, pa) => {
  HOJA_P.visible = pa[0] === "P"; HOJA_Q.visible = pa.startsWith("Q3");
  const sub = (h, i, j, a, b) => ponerSub(h.userData.P[i].subs[j], sg(t, a, b));
  if (HOJA_P.visible) {
    const d = (t0) => sg(t, t0, t0 + 0.24), n = t >= T.dob4 ? 3 + d(T.dob4) : t >= T.dob3 ? 2 + d(T.dob3) : t >= T.dob2 ? 1 + d(T.dob2) : d(T.dob1); ponerHoja(HOJA_P, n);
    if (pa === "P3i1") { sub(HOJA_P, 1, 0, T.u5 + 0.02, T.u5 + 0.55); sub(HOJA_P, 1, 1, T.u5 + CORTE.u5, T.u5 + LEN.u5); }
    if (pa === "P3i2") { sub(HOJA_P, 2, 0, T.u7 + 0.02, T.u7 + 0.8); sub(HOJA_P, 2, 1, T.u7 + CORTE.u7, T.u7 + LEN.u7); }
    if (pa === "P3i3") { sub(HOJA_P, 3, 0, T.u9 + 0.02, T.u9 + 0.36); sub(HOJA_P, 3, 1, T.u9 + 0.52, T.u9 + LEN.u9 - 0.04); }
    if (pa === "P3i4" || pa === "P3m") { sub(HOJA_P, 4, 0, T.u10 + 0.02, T.u10 + 0.55); sub(HOJA_P, 4, 1, T.u10 + 0.62, T.u10 + LEN.u10); }
  }
  if (HOJA_Q.visible) {
    ponerHoja(HOJA_Q, t >= T.dobB ? 1 + sg(t, T.dobB, T.dobB + 0.24) : sg(t, T.dobA, T.dobA + 0.24));
    if (pa === "Q3i1") { sub(HOJA_Q, 1, 0, T.u17 + 0.02, T.u17 + LEN.u17 * 0.6); sub(HOJA_Q, 1, 1, T.u17 + LEN.u17 * 0.6, T.u17 + LEN.u17); }
    if (pa === "Q3i2") { sub(HOJA_Q, 2, 0, T.u18 + 0.02, T.u18 + 0.5); sub(HOJA_Q, 2, 1, T.u18 + CORTE.u18, T.u18 + LEN.u18); }
  }
};
const PULGAR = mesh(new THREE.CapsuleGeometry(0.019, 0.05, 6, 14), mat(ELENCO.ruben.piel, 0.55)); PULGAR.rotation.z = 0.25; scene.add(PULGAR);
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034); AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn, pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const L = LUGAR(pa), X = pa === "P2a" ? CX + LOC.sus : pa === "P2b" ? CX + LOC.wal : pa.startsWith("P1") ? CX : HX;
  CAL.visible = L === "cal"; CAB.visible = L === "cab"; MUE.visible = L === "mue"; OFI.visible = RELOJ.visible = L === "ofi"; luces(L, pa, X);
  scene.background.setHex(L === "mue" ? 0xf2d9b4 : L === "ofi" ? 0x4a6690 : 0xbcdcf2);
  // ---- la calle: persianas, carteles, hoja ----
  ponerPers(L_HEC, pa === "Q1" || pa === "Q1c" || pa === "Q1h" || pa === "Q4h" || pa === "Q4p" ? 1 : INTERIOR.includes(pa) ? persU(t) : 0);
  if (L === "cal") { HOJAS(t, pa); ponerSub(SUB_G[0], LIMPIO ? 0 : pa === "P1" ? sg(t, T.u1 + 0.02, T.u1 + 0.6) : pa === "P1d" ? 1 : 0); ponerSub(SUB_G[1], LIMPIO ? 0 : pa === "P1" ? sg(t, T.u1 + 0.75, T.u1 + 1.3) : pa === "P1d" ? 1 : 0); INT_H.visible = pa[0] === "Q" && !pa.startsWith("Q3"); }
  // ---- la zorra y el camión ----
  ZORRA_F.visible = pa === "P1" || pa === "P1d"; ZORRA_F.position.set(CX - 0.02, 0, 1.28); ZORRA_F.rotation.set(0, 0.05, 0);
  ZORRA_H.visible = INTERIOR.includes(pa); ZORRA_H.position.set(HX + 0.02, 0, 0.92); ZORRA_H.rotation.set(0, Math.PI, 0);
  CAMION.visible = L === "mue" || INTERIOR.includes(pa);
  if (L === "mue") { CAMION.position.set(MX, 0, -0.45); CAMION.rotation.y = Math.PI; } else { CAMION.position.set(HX - 3.0, -0.14, 5.4); CAMION.rotation.y = Math.PI / 2; }
  { const a = L === "mue" ? 2.0 * eio(sg(t, T.abre - 0.25, T.abre + 0.3)) : 0; for (const p of CAMION.userData.puertas) p.rotation.y = p.userData.s * a; }
  // ---- la cabina ----
  if (L === "cab") { FILA.visible = pa !== "Q3a"; PARADO.visible = !FILA.visible; FILA.position.z = -((T_FILA(t)) % PASO_F) + 6.7 * 3; PARADO.position.z = -1.9 * eo(sg(t, T.q3a, T.q3a + 0.45)) + 1.0; VOLANTE.rotation.z = 0.02 * Math.sin(t * 5); CAB.position.y = pa === "Q3a" ? 0 : 0.006 * Math.sin(t * 13); VOLANTE.updateWorldMatrix(true, false); }
  // ---- la oficina ----
  const of5 = pa === "Q5" || pa === "Q5b"; SILLON.visible = CAJA_P.visible = CARTEL_O.visible = of5; VIDRIOS.visible = of5; CARTEL_M.visible = pa === "C"; RELOJ.userData.poner(14, pa === "C" ? 32 : 0, 0);
  if (of5) { SILLON.position.set(OX, 0, -1.55); SILLON.rotation.y = 0; SILLON.userData.res.rotation.x = -0.42; CAJA_P.position.set(OX, 0.115, -1.2); CAJA_P.scale.set(1, 0.51, 0.9); CAJA_P.rotation.y = 0.04; }
  // ---- cámara ----
  ponerCam(catmull(pl[2], t), t, pa.includes("i") || pa === "P1");
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; p.cabeza.visible = true; for (const b of p.brazos) b.mano.visible = b.bola.visible = b.sup1.visible = b.codo.visible = b.ante.visible = true; }
  for (const G of [PALMAS, TOQUE, AGARRE]) for (const k in G) G[k].visible = false; for (const p of PUNOS) p.visible = false; PULGAR.visible = pa === "C"; for (const m of K_FIJO.slice(4)) m.map = LIMPIO ? null : m.userData.map ?? (m.userData.map = m.map); for (const c of CINTOS) c.visible = L === "cab"; FIDEOS.visible = CELH.visible = false; SOMB_R.visible = of5 || pa === "C";
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); } };
  ponerP(ruben, poseRuben(t, pa)); ponerP(ruso, poseRuso(t, pa)); ponerP(nico, poseNico(t, pa)); ponerP(hector, poseHector(t, pa)); ponerP(hectorP, poseHectorP(t, pa));
  if (ruben.raiz.visible) { const n = deNuca(ruben); for (const b of ruben.bigote) b.visible = !n; }
  // ---- manos y cosas en la mano ----
  const mp = manoPos;
  if (pa === "P3a" && t < T.gira + 0.1) { const p = mp(ruben, 1); ponerMano(PALMAS.rD, ruben, 1, 1.25, V3(-0.25, 0.95, 0.15), haciaCamV(p)); }
  if (pa === "P3r1") { const p = mp(ruben, 0); ponerMano(PALMAS.rI, ruben, 0, 1.2, V3(-0.35, 0.9, 0.0), haciaCamV(p)); }
  if (pa === "P3r2" || pa === "P3r3") { const u = pa === "P3r3" ? 1 : sg(t, T.r8 - 0.1, T.r8 + 0.02); if (u > 0.3) { const p = mp(ruben, 1); ponerMano(TOQUE.rD, ruben, 1, 1.2, V3(-0.62, 0.42, 0.45), V3(0.35, 0.2, -1)); } }
  if (pa === "P3d" || pa === "Q3d") { const u = sg(t, (pa === "P3d" ? T.p3d : T.q3d) + 0.05, (pa === "P3d" ? T.p3d : T.q3d) + 0.2); if (u > 0.4) ponerMano(PALMAS.uI, ruso, 0, 1.15, V3(0.15, 0.98, -0.12), V3(0, 0.1, -1)); }
  if (pa === "P3m") { const u = sg(t, T.p3m - 0.1, T.p3m + 0.1); if (u > 0.2) ponerMano(PALMAS.uD, ruso, 1, 1.25, V3(0.92, 0.35, 0.1), V3(0.05, 0.0, -1)); }
  if (pa === "P4r") { const p = mp(ruben, 1); FIDEOS.visible = true; FIDEOS.position.copy(p).add(V3(0.0, -0.13, 0.045)); FIDEOS.rotation.set(0.05, 0.12, 0.1); ponerMano(AGARRE.rD, ruben, 1, 1.2, V3(0.95, 0.12, 0.25), V3(0.1, 0, 1).negate()); }
  if (["Q1", "Q1h"].includes(pa)) { const p = mp(hector, 1); if (pa === "Q1h" || t > T.noti + 0.18) { CELH.visible = true; CELH.position.copy(p).add(V3(0.0, 0.1, 0.03)); const c = hector.cabeza.getWorldPosition(V3(0, 0, 0)).add(V3(0, 0.27, 0)); CELH.lookAt(c.lerp(camera.position, 0.35)); } }
  if (pa === "Q4h") for (const i of [0, 1]) { const p = mp(hectorP, i); ponerMano(PALMAS[i ? "pD" : "pI"], hectorP, i, 1.2, V3(i ? -0.25 : 0.25, 0.95, 0), haciaCamV(p)); }
  if (pa === "C") { const p = mp(ruben, 0); CARTEL_M.position.copy(p).add(V3(-0.01, 0.245, 0.07)); CARTEL_M.rotation.set(-0.05, -0.08, 0.05); CARTEL_M.scale.setScalar(0.66); PULGAR.position.copy(CARTEL_M.localToWorld(V3(0.02, -0.25, 0.0))).add(V3(0, 0, 0.014)); }
  if (L === "cab") [-1, 1].forEach((sx, i) => { const b = ruso.brazos[sx > 0 ? 0 : 1], P = PUNOS[i], an = sx * 0.92; b.mano.visible = false; P.visible = true; P.scale.setScalar(1.15); const c = VOLANTE.localToWorld(V3(0.21 * Math.sin(an), 0.21 * Math.cos(an), 0)), rad = V3(Math.sin(an), Math.cos(an), 0).transformDirection(VOLANTE.matrixWorld), nz = V3(0, 0, 1).transformDirection(VOLANTE.matrixWorld), tg = new THREE.Vector3().crossVectors(rad, nz); P.position.copy(c); P.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(tg, rad, nz)); });
  if (["P1", "P1d", "Q4", "Q4u"].includes(pa)) { const P = PUNOS[0], z = pa[0] === "P" ? ZORRA_F : ZORRA_H; z.updateMatrixWorld(true); const s = pa[0] === "P" ? -0.13 : -0.13, q = z.localToWorld(V3(s, 1.22, -0.04)); ruso.brazos[0].mano.visible = false; P.visible = true; P.scale.setScalar(1.15); P.position.copy(q); P.quaternion.copy(z.quaternion); if (pa[0] === "P") P.rotateX(-0.2); else P.rotateY(Math.PI); }
  if (pa === "Q3a") { const p = mp(ruben, 1); ponerMano(TOQUE.rD, ruben, 1, 1.25, V3(-0.8, 0.6, 0.0), haciaCamV(p)); TOQUE.rD.translateY(0.03); }
  if (of5) { SOMB_R.position.set(0, 0.33, 0.235); SOMB_R.rotation.set(1.2, 0, 0.12); SOMB_R.scale.setScalar(0.78); }
  if (pa === "C") { SOMB_R.position.set(0, 0.43, -0.13); SOMB_R.rotation.set(-0.5, 0, 0.08); SOMB_R.scale.setScalar(0.92); }
  // ---- pantallas ----
  const cel = pa === "Q1c" || pa === "Q2i" || pa === "Q4p"; ponerCelu(cel, 0.82 * (0.965 + 0.035 * bk(sg(t, pl[1], pl[1] + 0.18))), -100);
  if (pa === "Q1c") { if (t < T.q1d) dibPregunta(t >= T.tocaA + 0.04, pu(sg(t, T.tocaA - 0.05, T.tocaA + 0.36))); else if (t < T.q1e) dibCalendario(Math.round(14 * eio(sg(t, T.cal, T.tocaB))), pu(sg(t, T.tocaB - 0.05, T.tocaB + 0.34)), t >= T.tocaB + 0.02); else if (t < T.q1f) dibPedido(t >= T.tocaC + 0.04, pu(sg(t, T.tocaC - 0.05, T.tocaC + 0.34))); else dibAnotado(sg(t, T.q1f, T.q1f + 0.24)); }
  if (pa === "Q2i") dibRuta();
  if (pa === "Q4p") dibPanel([0, 1, 2].filter((k) => t >= T.q4p - 0.3 + k * 0.1).length, sg(t, T.cero, T.cero + 0.26));
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  renderer.render(scene, camera);
}
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
  const habla = (k, per, { sobre = 70, dual = false, minY = 230, dx = 0, hasta = 99 } = {}) => { const t0 = T[k]; if (t >= t0 - 0.04 && t < hasta) { const [g, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(g, per, e, 1, dx, minY, 1860, sobre); } };
  if (pa === "P1r") habla("r2", ruben, { minY: 250 });
  if (pa === "P1d") habla("u3", ruso, { minY: 250, dx: 60, sobre: 40 });
  if (pa === "P3a" && t >= T.r4 - 0.04 && t < T.gira + 0.1) { const [mx, my] = enPantalla(bocaW(ruben)); ponerGlobo(GL.r4, mx, 1570, ent(T.r4 - 0.04), [mx, my], 1); }
  if (pa === "P3r1") habla("r6", ruben, { minY: 240, dx: 40 });
  if (pa === "P3r2") habla("r8", ruben, { minY: 240, dx: 40 });
  if ((pa === "P4" || pa === "P4r") && t >= T.rot) ponerGlobo(ROT_.plata, 540, 1498, 0.9 * ent(T.rot), null, 3);   // (r2) el mismo rótulo, quieto entre los dos planos
  if (pa === "P4r") habla("r11", ruben, { minY: 330 });
  if (pa === "Q1h") hablar(GL.h13, hector, ent(T.q1h - 0.12), 1, 0, 250, 1860, 70);
  if (pa === "Q1c") rot("q1", T.q1d + 0.1, 1600);
  if (pa === "Q2") { habla("r14", ruben, { minY: 370, hasta: T.u15 - 0.05, dx: 60 }); habla("u15", ruso, { minY: 370 }); }
  if (pa === "Q2i") rot("q2", T.gris + 0.24, 1600);
  if (pa === "Q3a") habla("r16", ruben, { minY: 230, dual: true, dx: 130, sobre: 90 });
  if (pa === "Q4h") habla("h19", hectorP, { minY: 360, sobre: 60, dx: 60 });
  if (pa === "Q4u") habla("u20", ruso, { minY: 230 });
  if (pa === "Q4p") rot("q4", T.cero + 0.06, 1600);
  const arriba = (k, per) => { if (t >= T[k] - 0.04) { const izq = per === nico; ponerGlobo(GL[k], izq ? 480 : 760, 300, ent(T[k] - 0.04), null, 1); colaLarga(GL[k], izq ? 480 : 760, 300, izq ? 150 : 945, enPantalla(per.cabeza.localToWorld(V3(0, 0.6, 0)))); } };
  if (pa === "Q5") arriba("n21", nico);
  if (pa === "Q5b") arriba("u22", ruso);
}
// (r1) la cola larga de Q5: baja por el costado del cartel hasta la cabeza del que habla
function colaLarga(g, cx, cy, x0, [ox0, oy]) { const ox = cl(ox0, 70, 985); const { H, cola } = g.userData, y0 = cy + H / 2, L = Math.hypot(ox - x0, oy - y0); cola.visible = true; cola.position.set((x0 - cx) / PXK, -H / 2 / PXK + 4 / PXK, 0); cola.rotation.z = Math.atan2(ox - x0, oy - y0); cola.scale.set(0.8, Math.max(1, (L - 10) / 104), 1); }
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
