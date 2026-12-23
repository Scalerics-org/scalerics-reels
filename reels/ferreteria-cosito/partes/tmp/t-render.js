// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const CAMV = () => camera.position.clone();
function palma(P, per, i, k, dir, frente) { const b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.set(P.userData.izq ? -k : k, k, k); P.position.copy(b.mano.getWorldPosition(new THREE.Vector3())); orientar(P, dir, frente); P.translateY(-0.03 * k); }
PALMA_S[1].userData.izq = true;
// el flotador agarrado por la varilla: la bocha arriba, el bronce abajo de la mano
function flotEnMano(per, i, k, dir = V3(0, 1, 0), agarre = 0.2, adel = 0.03) { const h = manoPos(per, i), f = CAMV().sub(h).normalize(); FLOT.visible = true; FLOT.scale.setScalar(k); orientar(FLOT, dir, f); FLOT.position.copy(h).addScaledVector(dir.clone().normalize(), -agarre * k).addScaledVector(f, adel); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const inserto = typeof pl[2] === "string", cons = ["P2", "P2g", "P2d", "Q3", "Q3c", "Q3i", "Q3p"].includes(pa);
  FERR.visible = !cons; CONS.visible = cons;
  if (cons) { sol.position.set(CX + 2.4, 5, 5.5); sol.target.position.set(CX, 0.9, -0.3); } else { sol.position.set(2.6, 6, 6.5); sol.target.position.set(0, 0.8, -0.5); } sol.target.updateMatrixWorld();
  // ---- la gaveta 115 ----
  ponerGaveta(pa === "P4g" ? eo(sg(t, T.abre, T.abre + 0.32)) : pa === "P4m" ? 1 : pa === "Q1g" ? eo(sg(t, T.sale, T.sale + 0.28)) * (1 - eio(sg(t, T.apoya + 0.1, T.apoya + 0.32))) : 0);
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(pl[3] === "lin" ? lineal(pl[2], t) : catmull(pl[2], t), t);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  for (const o of [...PALMA_S, manoG, manoS, FLOT, MATE, TUBO, LIBRETA, MESA_P4, CEL, TABLET, ARO, ...CHORRO, MANCHA]) o.visible = false;
  dormido(!["C"].includes(pa)); LAPIZ.visible = pa === "C" || pa === "P4g" || pa === "P4m";
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); } return pr; };
  if (!inserto) {
    ponerP(susana, poseSusana(t, pa)); ponerP(nahuel, poseNahuel(t, pa));
    const pg = ponerP(gustavo, poseGustavo(t, pa)), pd = ponerP(dentista, poseDentista(t, pa));
    if (pd) { const e = pd._b ?? 0; BARB.userData.tela.scale.set(R0 * 1.045, R0 * (1.03 + 0.05 * e), R0 * (1.03 + 0.03 * e)); }
    if (pa === "P4m") { // el mate: la bombilla en la boca, después baja; el chorrito por la comisura
      const m = gustavo.cabeza.localToWorld(V3(-0.01, 0.165, 0.315)), k = 1.05, u = pg._mate; MATE.visible = true; MATE.scale.setScalar(k); MATE.rotation.set(0.12 * u, 0.9, 0);
      MATE.updateMatrixWorld(true); const pu = MATE.localToWorld(MATE.userData.punta.clone()).sub(MATE.position); const arr = m.clone().sub(pu), aba = V3(-0.9 - 0.17, 0.97, -0.8); MATE.position.copy(aba).lerp(arr, u);
      pg.manoD = manoMundo(gustavo, pg, MATE.position.clone().add(V3(-0.045, 0.07, 0.05))); gustavo.poner(pg);
      const xc = lerp(-0.06, -0.04, u), PT = [V3(xc, 0.168, 0.303), V3(xc - 0.008, 0.1, 0.276), V3(-0.072, 0.045, 0.235), V3(-0.072, -0.03, 0.225), V3(-0.075, -0.16, 0.255)];
      CHORRO.forEach((c, i) => { const a = T.chorro + i * 0.036, v = sg(t, a, a + 0.42) ; if (t < a || v >= 1) return; const f = v * 4, j = Math.min(3, Math.floor(f)); c.visible = true; c.position.copy(PT[j]).lerp(PT[j + 1], f - j); c.scale.setScalar(0.0115 + 0.0015 * (i % 3)); });
      MANCHA.visible = t > T.chorro + 0.42; const q = sg(t, T.chorro + 0.42, T.chorro + 0.8); MANCHA.scale.set(0.02 + 0.03 * q, 0.02 + 0.045 * q, 0.008);
    }
  }
  // ---- utilería en las manos ----
  if (["P1", "Q1", "P1s"].includes(pa)) { const d = CAMV().sub(manoPos(susana, 0)).normalize(); for (const i of [0, 1]) { const o = manoPos(susana, 1 - i).sub(manoPos(susana, i)).normalize(); palma(PALMA_S[i], susana, i, pa === "P1s" ? 1.05 : 1.15, V3(0, 1, 0).addScaledVector(o, 0.25), o.multiplyScalar(0.8).addScaledVector(d, 0.6)); } }
  if (pa === "Q1s") { const b = susana.brazos[0]; b.mano.visible = false; manoS.visible = true; manoS.scale.setScalar(1.75); const h = b.mano.getWorldPosition(new THREE.Vector3()), f = CAMV().sub(h).normalize(); const iz = V3(-1, 0, 0).applyQuaternion(camera.quaternion); orientar(manoS, iz.multiplyScalar(0.9).addScaledVector(f, 0.35).add(V3(0, 0.12, 0)), f); manoS.position.copy(h); manoS.translateX(-0.05); manoS.translateY(0.02); }
  if (pa === "P2k" || pa === "P2l") { const h = manoPos(nahuel, 0); TUBO.visible = true; TUBO.position.copy(nahuel.cabeza.localToWorld(V3(0.325, 0.2, 0.045))); TUBO.quaternion.copy(nahuel.cabeza.getWorldQuaternion(new THREE.Quaternion())); TUBO.rotateY(-1.35); TUBO.rotateX(0.25); void h; }
  // el celular: en la bandeja (vibra), en la mano como altavoz, quieto en la bandeja (Q3)
  if (cons && pa !== "Q3i") {
    CEL.visible = true; const enB = V3(BAND_P.x - 0.09, BAND_P.y + 0.026, BAND_P.z + 0.01), u = pa === "P2" ? eio(sg(t, T.vib + 0.3, T.g5 - 0.1)) : ["P2g", "P2d"].includes(pa) ? 1 : 0;
    const vb = pa === "P2" && (en(t, T.vib, T.vib + 0.32) || en(t, T.vib + 0.36, T.vib + 0.64)) ? 1 - u : 0; CEL.scale.setScalar(1.35);
    CEL.rotation.set(-Math.PI / 2, 0, 0.25); const qb = CEL.quaternion.clone(); if (u > 0) { const h = manoPos(gustavo, 1), c = gustavo.cabeza.localToWorld(V3(0, 0.1, 0.3)); const p = h.clone().addScaledVector(c.clone().sub(h).normalize(), 0.05).add(V3(0, 0.05, 0)); CEL.position.copy(p); CEL.lookAt(c); const qh = CEL.quaternion.clone(); CEL.quaternion.copy(qb).slerp(qh, u); CEL.position.copy(enB).lerp(p, u); } else CEL.position.copy(enB);
    if (vb) { CEL.position.x += 0.004 * Math.sin(t * 150); CEL.rotation.z += 0.05 * Math.sin(t * 130); CEL.position.y += 0.003 * Math.abs(Math.sin(t * 90)); }
    if (["P2", "P2g", "P2d"].includes(pa)) dibujarLlamada(t); else dibujarApagado();
  }
  // ---- el aro: en el exhibidor, en el mostrador (P3), en el hombro de Susana (Q2t) ----
  if (pa === "P3" || pa === "P3s") { ARO.visible = true; const c = sg(t, T.p3, T.cae), r = sg(t, T.cae, T.quieto), y = t < T.cae ? 0.9 * (1 - c * c) : 0.13 * Math.sin(Math.PI * Math.min(1, r * 1.35)) * (r < 0.74 ? 1 : 0); const sq = t >= T.cae ? Math.exp(-r * 6) * Math.cos(r * 16) * 0.16 : 0; ARO.position.copy(ARO_M).add(V3(0, y - 0.0, 0)); ARO.rotation.set(-Math.PI / 2 + 0.25 * (1 - c) + (r > 0 && r < 1 ? 0.06 * Math.sin(r * 12) * (1 - r) : 0), 0, 0.35); ARO.scale.set(1 + sq * 0.5, 1 + sq * 0.5, 1 - sq); }
  else if (pa === "Q2t") { ARO.visible = true; ARO.scale.setScalar(1); ARO.position.copy(susana.cuerpo.localToWorld(V3(0.315, 0.275, -0.03))); ARO.quaternion.copy(susana.cuerpo.getWorldQuaternion(new THREE.Quaternion())); ARO.rotateY(0.5); ARO.rotateZ(0.2); }
  else if (!cons && pa !== "C" && pa !== "P4" && !(pa === "P2l")) { ARO.visible = true; ARO.scale.setScalar(1); ARO.position.copy(ARO_C); ARO.rotation.set(0, Math.PI / 2, 0.2); }
  // ---- el flotador de cisterna ----
  if (pa === "Q1g") {
    const c = sg(t, T.sale + 0.42, T.apoya); if (t >= T.sale + 0.3) { FLOT.visible = true; const k = 1.2; FLOT.scale.setScalar(k); const h = manoPos(nahuel, 1), q0 = new THREE.Quaternion(), q1 = new THREE.Quaternion(); orientar(FLOT, V3(0.15, 1, 0.1), V3(0, 0, 1)); q0.copy(FLOT.quaternion); orientar(FLOT, V3(-1, 0.07, 0), V3(0, 0, 1)); q1.copy(FLOT.quaternion);
      const v = eio(Math.min(1, c * 1.5)); FLOT.quaternion.copy(q0).slerp(q1, v); const pm = h.clone().sub(V3(0, 0.2 * k, 0).applyQuaternion(FLOT.quaternion)).add(V3(0, 0, 0.05)), pf = V3(0.33, MOS.h + 0.052, 0.1); FLOT.position.copy(pm).lerp(pf, Math.pow(c, 1.3)); }
  }
  if (pa === "Q2x") { FLOT.visible = true; FLOT.scale.setScalar(1.1); orientar(FLOT, V3(1, 0.07, 0.35), V3(-0.35, 0, 1)); FLOT.position.set(-0.05, MOS.h + 0.05, 0.02); }
  if (pa === "Q2t") flotEnMano(susana, 1, 1.05, V3(-0.12, 1, 0), 0.17);
  if (pa === "C") flotEnMano(gustavo, 1, 0.85, V3(-0.14, 1, 0), 0.17);
  // ---- la tablet (solo parte 2) ----
  if (parte2 && !cons) {
    TABLET.visible = pa !== "C"; TABLET.position.copy(TAB_POS); const g0 = Math.PI - 0.35; TABLET.rotation.set(0, pa === "Q1" ? g0 : pa === "Q1n" ? lerp(g0, 0.62, eio(sg(t, T.q1n + 0.02, T.q1n + 0.42))) : pa === "Q1b" || pa === "Q1f" ? 0 : pa === "Q1s" ? -1.15 : 0.62, 0);
    if (pa === "Q1b") dibujarBuscador(Math.min(6, Math.max(2, Math.floor(sg(t, T.escribe, T.escribe + 0.5) * 6.99))), t < T.salen ? 0 : Math.min(3, 1 + Math.floor((t - T.salen) / 0.1)));
    else if (t < T.q1b) dibujarBuscador(0, 0); else if (pa === "Q1n") dibujarBuscador(6, 3); else if (pa === "Q1s") dibujarBuscador(6, 3, t > T.s16 + 0.35 ? 0 : -1); else if (pa === "Q1f") dibujarFicha(sg(t, T.q1f + 0.02, T.q1f + 0.26)); else dibujarFicha(1);
  }
  if (inserto) {
    const d = pl[1];
    if (pa === "P4") { LIBRETA.visible = MESA_P4.visible = true; FERR.visible = false; LIBRETA.position.set(0, MOS.h, 0); LIBRETA.rotation.set(0, 0.03, 0); dibujarLibreta(Math.min(5, Math.floor((t - d) / 0.11) + 1)); const k = lerp(1.22, 1.17, eio(sg(t, d, T.p4g))); camera.fov = 40; camera.updateProjectionMatrix(); camera.position.set(0.0, MOS.h + k, 0.05); camera.up.set(0, 0, -1); camera.lookAt(0.0, MOS.h, 0.05); }
    else if (pa === "Q3i") {
      dibujarCel(t < T.busca2 ? 0.2 : Math.max(0.2, sg(t, T.busca2, T.busca2 + 0.36))); CEL.visible = true; CEL.scale.setScalar(1.35); CEL.position.set(CX - 0.1, 1.2, 0.55); CEL.rotation.set(-0.25, 0.25, 0.03);
      camPantalla(CEL, V3(0, 0.006, 0.0068), V3(0, 0, 1), 0.174 * 1.35, lerp(0.76, 0.8, eio(sg(t, d, d + 1.4))), 40, t, 0.03 * (1 - eo(sg(t, d, d + 0.4))));
      manoG.visible = true; manoG.quaternion.copy(CEL.quaternion); manoG.scale.setScalar(1.35); manoG.position.copy(CEL.position);
    } else {
      TABLET.updateMatrixWorld(true); const piv = TABLET.userData.pivote, [W, H] = TABLET.userData.tam; void W;
      camPantalla(piv, V3(0, H / 2 + (pa === "Q1b" ? -0.03 : 0.02), 0.0065), V3(0, 0, 1), H, lerp(0.66, 0.69, eio(sg(t, d, d + 1.8))), 40, t, 0.05 * (1 - eo(sg(t, d, d + 0.4))));
    }
  }
  // ---- la canilla que gotea, la bandeja, la lámpara ----
  if (cons) {
    CANI.position.set(PILETA.x - CX, PILETA.y, PILETA.z); BAND.position.set(BAND_P.x - CX, BAND_P.y, BAND_P.z); LAMP.position.set(-0.55, 2.02, -0.35); LAMP.rotation.set(0.35, 0.5, -0.25);
    const g = ((t - (T.q3c + 0.18)) % 0.62 + 0.62) % 0.62, u = g / 0.62; GOTA.visible = !["P2", "P2g", "P2d", "Q3p"].includes(pa) || (pa === "Q3p" && t < T.d21 + LEN.d21); if (u < 0.32) { GOTA.position.set(0, -0.01 - 0.29 * Math.pow(u / 0.32, 2), 0); GOTA.scale.setScalar(0.022); } else { const k = (u - 0.32) / 0.68; GOTA.position.set(0, -0.012, 0); GOTA.scale.setScalar(0.022 * Math.max(0.05, k)); }
  }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  TICKET.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
    const habla = (k, per, t0, { sobre = 90, dual = false, minY = 240, dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) { const [gg, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(gg, per, e, 1, dx, minY, 1860, sobre); } };
    const off = (g, e, y, x = 540) => ponerGlobo(g, x, y, e, null, 1);
    const voff = (k, t0, y, x) => { if (t >= t0 - 0.04) off(GL[k], ent(t0 - 0.04), y, x); };
    if (pa === "P1") habla("s1", susana, T.s1, { minY: t < 1.5 ? 500 : 330, sobre: 70 });
    if (pa === "P1n") { habla("n2", nahuel, T.n2); rot("g144", T.p1n + 0.22, 1560); }
    if (pa === "P1s") habla("s3", susana, T.s3);
    if (pa === "P2") habla("g5", gustavo, T.g5, { minY: 330 });
    if (pa === "P2g") { if (t < T.g7 - 0.06) voff("n6", T.n6, 330); else habla("g7", gustavo, T.g7, { sobre: 60 }); }
    if (pa === "P2k") habla("n8", nahuel, T.n8);
    if (pa === "P2d") habla("d9", dentista, T.d9, { sobre: 60 });
    if (pa === "P2l") habla("n10", nahuel, T.n10, { sobre: 70 });
    if (pa === "P3s") { habla("s11", susana, T.s11, { hasta: T.s12 - 0.1 }); habla("s12", susana, T.s12); }
    if (pa === "P4") { if (t >= T.rot2) rot("p4b", T.rot2, 1600); else rot("p4a", T.rot1, 1600); }
    if (pa === "P4g") habla("g13", gustavo, T.g13, { sobre: 70 });
    if (pa === "Q1") habla("s1", susana, T.s1b, { minY: 330, sobre: 70 });
    if (pa === "Q1b") { rot("q1", T.rotQ1, 1590); }
    if (pa === "Q1n") habla("n15", nahuel, T.n15, { sobre: 70 });
    if (pa === "Q1s") habla("s16", susana, T.s16);
    if (pa === "Q1f") voff("n17", T.n17, 250);
    if (pa === "Q1g" && t < T.n17 + LEN.n17 + 0.15) habla("n17", nahuel, T.n17, { sobre: 70 });
    if (pa === "Q2") habla("s18", susana, T.s18);
    if (pa === "Q2t" && t >= T.ticket) ponerGlobo(TICKET, 540, 1450, ent(T.ticket), null, 3);
    if (pa === "Q3") rot("q3", T.rotQ3, 1480);
    if (pa === "Q3c") habla("d20", dentista, T.d20, { dual: true, sobre: 60 });
    if (pa === "Q3p") { habla("d21", dentista, T.d21, { sobre: 60, hasta: T.g22 - 0.62 }); habla("g22", gustavo, T.g22, { sobre: 60, hasta: T.d23 - 0.05 }); habla("d23", dentista, T.d23, { sobre: 60, hasta: T.guino + 0.02 }); }
  }
  renderer.render(scene, camera);
}
const BAND_P = V3(CX + 0.2, 0.9, 0.78);
function dibujarLlamada() { if (yaDib(celT, "tel")) return; const { x } = celT.userData; x.fillStyle = "#16243d"; x.fillRect(0, 0, 720, 1440); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(360, 430, 170, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 200); x.fillText("N", 360, 440); x.fillStyle = "#efeee5"; x.font = F(900, 130); x.fillText("Nahuel", 360, 730); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(360, 1150, 120, 0, 7); x.fill(); celT.needsUpdate = true; }
function dibujarApagado() { if (yaDib(celT, "off")) return; const { x } = celT.userData; x.fillStyle = "#0b1220"; x.fillRect(0, 0, 720, 1440); celT.needsUpdate = true; }
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => (p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null); return { plano: planoActual, avisos: AVISOS.slice(), gus: cab(gustavo), sus: cab(susana), nah: cab(nahuel), den: cab(dentista) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
