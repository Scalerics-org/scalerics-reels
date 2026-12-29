// =====================================================================================================
// RENDER
// =====================================================================================================
function luces(x0) {   // la luz de la mañana, desde la izquierda
  scene.background.set(0xcfeebc); cielo.color.set(0xfffdf4); cielo.groundColor.set(0x9a9a88); cielo.intensity = 1.8; relleno.intensity = 0.75; sol.intensity = 2.0; sol.color.set(0xfff1d6);
  sol.position.set(x0 - 2.6, 5.2, 4.2); sol.target.position.set(x0 + 0.1, 0.7, -0.2); relleno.position.set(x0 + 1.5, 2.6, 8); relleno.target.position.set(x0, 1.2, 0); rim.position.set(x0 + 3, 4, -6); rim.target.position.set(x0, 1.2, 0);
  for (const l of [sol, relleno, rim]) l.target.updateMatrixWorld();
}
scene.add(rim.target);
function crearManoToque(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.12, 0.115, 0.055, 0.024, 4), m, 0, 0.055, 0));
  const ind = mesh(new THREE.CapsuleGeometry(0.0185, 0.1, 6, 14), m, -0.038, 0.16, 0.004); g.add(ind); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.012, 0.014, 0.005), un, -0.038, 0.207, 0.0205));
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); if (i) g.add(caja(0.0035, 0.03, 0.006, som, -0.015 + i * 0.03, 0.112, 0.022, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p);
  if (izq) g.scale.x = -1;
  g.userData.punta = V3(-0.038, 0.228, 0); return sombras(g);
}
// el dedo de Walter sobre la pantalla (capa 1, con su luz; de dist-una-caja)
const DEDO = crearManoToque(ELENCO.walter.piel); DEDO.add(mesh(new THREE.CylinderGeometry(0.05, 0.075, 0.9, 20), mat(ELENCO.walter.campera.color, 0.7), 0.0, -0.47, -0.004)); DEDO.add(mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.05, 20), mat(0xb4b2a3, 0.7), 0, -0.03, -0.004)); camera.add(DEDO); DEDO.traverse((o) => { if (o.isMesh) { o.layers.set(1); o.castShadow = o.receiveShadow = false; o.renderOrder = 50; o.material.transparent = true; } });
const LUZD = [];
{ const h = new THREE.HemisphereLight(0xfdfbf4, 0xa39a88, 2.0), d = new THREE.DirectionalLight(0xfff6ea, 1.2); d.position.set(-0.5, 1, 1.5); camera.add(d, d.target); d.target.position.set(0, 0, -1); scene.add(h); LUZD.push(h, d); }
function ponerDedo(px, py, s) { DEDO.visible = s > 0.01; for (const l of LUZD) l.visible = DEDO.visible; if (!DEDO.visible) return; const z = 0.8, k = halfK() * z; DEDO.rotation.set(-0.25, 0, 0.42); DEDO.updateMatrix(); const pt = DEDO.userData.punta.clone().applyEuler(DEDO.rotation); DEDO.position.set((px - 540 + 260 * (1 - s)) * k - pt.x, (960 - py - 1150 * (1 - s)) * k - pt.y, -z - pt.z); }
const SOMB2 = mancha(0.8), SOMB3 = mancha(0.7);
const _qi = new THREE.Quaternion();
// algo entre las dos manos de alguien. k: corrimiento (en el espacio del cuerpo); rot: [x, y]
function entreManos(o, per, k, rx = 0, ry = 0) { const a = manoMundo(per, "I", _a).clone(), b = manoMundo(per, "D", _b); per.cuerpo.getWorldQuaternion(_qi); o.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(...k).applyQuaternion(_qi)); o.quaternion.copy(_qi); if (ry) o.rotateY(ry); if (rx) o.rotateX(rx); }
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0]; const pa = planoActual, ins = pl[2] === null, p2 = t >= P2;
  const esta = (...l) => l.includes(pa), most = esta("P2", "P2g", "P2c", "P3", "Q2", "Q2c"), bal = !most && !ins;
  luces(most ? KB : 0); dibujarInterfaz(t);
  // ---- dónde y quién ----
  SAL.visible = bal; BAL.visible = bal && !esta("P1i", "P4i", "Q4g"); COLG.visible = !esta("P1k", "P1g", "Q1g", "Q1m", "Q1b"); REC.visible = MOSG.visible = most; POSTA.visible = bal && !LIMPIO && !esta("Q4g", "C"); POSTB.visible = most && pa !== "P3";
  const upa = esta("P1", "P1k", "P1g", "P1f", "Q1", "Q1m", "Q1g", "Q1b") ? "gerardo" : pa === "P4" ? "bruno" : null;
  gerardo.raiz.visible = !!upa || esta("P2", "P2g", "Q2", "Q2c", "Q4", "Q4g", "Q4f"); bruno.raiz.visible = esta("P2", "P2c", "P4", "Q2", "Q2c", "Q4g"); walter.raiz.visible = simon.raiz.visible = esta("Q4", "Q4f");
  ines.raiz.visible = esta("P1", "P1i", "P1f", "P4", "P4i", "Q1", "Q1m", "Q1b", "Q4", "Q4f", "C"); coco.raiz.visible = !!upa;
  if (LIMPIO) ines.raiz.visible = false;   // la portada: Gerardo, Coco y el visor
  for (const k in MAB) MAB[k].visible = false; for (const q of [gerardo, bruno]) for (const z of q.brazos) z.mano.visible = true;
  ESTET.visible = pa !== "Q1m";
  let pg = null, pb = null;
  if (gerardo.raiz.visible) gerardo.poner((pg = poseGerardo(t)));
  if (bruno.raiz.visible) { pb = poseBruno(t); if (pa === "P2c") { const e = empuja(t); manoA(bruno, pb, "D", apoyarMano(bruno, "bruno", "D", V3(e.x + 0.07, e.y + CJ.h + 0.008, e.z - 0.01), V3(-0.12, 0, 1), V3(0, -1, 0), [0.45, 1.05], 1.25), 1, [-0.5, -1, -0.5]); } bruno.poner(pb); if (pa === "Q2c") { const k = daCaja(t); manoA(bruno, pb, "D", apoyarMano(bruno, "bruno", "D", k.clone().add(V3(CJ.w / 2 + 0.004, 0.27, 0.0)), V3(0, 0.12, 1), V3(-1, 0, 0), [0.35, 1.1], 1.15), 1, [-0.3, -1, -0.3]); bruno.poner(pb); const u = sg(t, T.q2c + 0.16, T.q2c + 0.46); if (u > 0) { const w = apoyarMano(gerardo, "gerardo", "I", k.clone().add(V3(-CJ.w / 2 - 0.004 - 0.12 * (1 - eio(u)), 0.25 - 0.42 * (1 - eio(u)), 0.0)), V3(0, 0.12, 1), V3(1, 0, 0), [0.35 * u, 1.1 * u], 1.15); manoA(gerardo, pg, "I", w, 1, [0.3, -1, -0.3]); gerardo.poner(pg); } } }
  if (walter.raiz.visible) { walter.poner(poseWalter(t)); ponerPerro(simon, poseSimon(t)); }
  if (ines.raiz.visible) ines.poner(poseInes(t));
  if (upa) cocoAUpa(upa === "gerardo" ? gerardo : bruno, upa, upa === "gerardo" ? pg : pb, poseCoco(t));
  // ---- el visor ----
  dibujarVis(pa === "C" ? "0,0" : esta("Q4", "Q4f") ? "127,0" : pa === "P4" ? "85,0" : "95,0");
  // ---- la planilla y la birome; la tablet ----
  PLAN.visible = BIRO.visible = ines.raiz.visible && !p2; TABM.visible = (ines.raiz.visible && p2 && pa !== "C") || (pa === "Q2"); PIE.visible = pa === "Q2";
  if (PLAN.visible) { const a = manoMundo(ines, "I", _a).clone(); ines.cuerpo.getWorldQuaternion(_qi); PLAN.position.copy(a).add(V3(-0.13, 0.065, 0.085).applyQuaternion(_qi)); PLAN.quaternion.copy(_qi); PLAN.rotateY(Math.PI); PLAN.rotateX(0.75); const b = manoMundo(ines, "D", _b); BIRO.position.copy(b).add(V3(0.02, 0.03, 0.03).applyQuaternion(_qi)); BIRO.quaternion.copy(_qi); BIRO.rotateZ(0.5); BIRO.rotateX(-0.4); }
  if (TABM.visible) { if (pa === "Q2") { TABM.position.set(KB + 0.13, MOS.alto + 0.19, -0.12); TABM.rotation.set(0, 0, 0); TABM.rotateY(Math.PI - 0.5); TABM.rotateX(-0.25); } else if (pa === "Q1m") entreManos(TABM, ines, [0.035, 0.205, 0.03], -0.12, 0.12); else entreManos(TABM, ines, [0, 0.085, 0.075], 0.7, Math.PI); }
  // ---- las cajas ----
  CAJ.forEach((c, i) => { c.visible = esta("P2", "P2c", "Q2") || (pa === "Q2c" && i > 0); c.position.set(KB + CAJX[i], MOS.frente, CAJZ); c.rotation.set(0, [0.06, 0, -0.06][i], 0); c.scale.setScalar(1); });
  if (pa === "P2c") { const e = empuja(t); CAJ[1].position.set(e.x, e.y, e.z); CAJ[1].rotation.y = e.g; }
  if (pa === "Q2c") { CAJ[0].visible = true; CAJ[0].position.copy(daCaja(t)); CAJ[0].rotation.set(0, 0.04, 0); }
  CAJV.visible = pa === "P3"; for (const p of PILA) p.visible = pa === "P3";
  if (pa === "P3") {
    const u = sg(t, T.p3, T.cae), v = t - T.cae, hl = CJ.w * 0.8, y1 = MOS.frente + 2 * hl + 0.008, reb = v > 0 && v < 0.2 ? 0.05 * 4 * (v / 0.2) * (1 - v / 0.2) : 0;
    CAJV.scale.setScalar(0.92); CAJV.position.set(KB + 0.02, lerp(y1 + 1.0, y1, u * u) + reb, 0.9); CAJV.rotation.set(0, 0, lerp(0.5, 0, eo(u)) + (v > 0 ? 0.05 * Math.sin(v * 22) * Math.exp(-v * 9) : 0));
    PILA.forEach((p, i) => { p.position.y = MOS.frente + hl / 2 + (i > 2 ? hl + 0.004 : 0) + (v > 0 ? -0.01 * Math.sin(sg(v, 0, 0.18) * Math.PI) : 0); });
  }
  // ---- sombra de contacto ----
  SOMB.visible = bal && !ins; { const q = walter.raiz.visible ? walter : upa === "bruno" ? bruno : gerardo; SOMB.visible = SOMB.visible && q.raiz.visible && !esta("Q4g"); SOMB.position.set(q.raiz.position.x, q.raiz.position.y + 0.004, q.raiz.position.z + 0.04); SOMB.scale.set(0.62, 0.5, 1); SOMB2.visible = bal && gerardo.raiz.visible && !upa && pa !== "Q4g"; SOMB2.position.set(OT.x, 0.004, OT.z + 0.03); SOMB2.scale.set(0.7, 0.55, 1); SOMB3.visible = bal && ines.raiz.visible; SOMB3.position.set(ines.raiz.position.x, 0.004, ines.raiz.position.z + 0.03); SOMB3.scale.set(0.6, 0.5, 1); }
  // ---- cámara ----
  if (!ins) ponerCam(catmull(pl[2], t), t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  // ---- insertos ----
  const INS = { Q1t: INS_I, Q1u: INS_I, Q2f: INS_T, Q3: INS_W }[pa];
  for (const I of INSERTOS) I.g.visible = I === INS;
  if (INS) { ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t); camera.updateMatrixWorld(true); const esc = lerp(1.0, 1.03, eo(sg(t, pl[1], pl[1] + 1.4))); INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(halfK() * PXK * esc * (INS === INS_W ? 1.06 : 1.03)); }
  ponerDedo(0, 0, 0); if (pa === "Q3" && t > T.toca - 0.45 && t < T.toca + 0.4) ponerDedo(560, 1500, eio(sg(t, T.toca - 0.4, T.toca - 0.06)) * (1 - eio(sg(t, T.toca + 0.1, T.toca + 0.38))));
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- tarjetas ----
  AVISOS.length = 0; for (const k in GL) GL[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) tarjetas(t);
  renderer.render(scene, camera);
}
// Q2c: la caja que corresponde, de la mano de Bruno a la de Gerardo
function daCaja(t) { const u = eio(sg(t, T.q2c - 0.05, T.q2c + 0.4)); return V3(KB + lerp(0.03, -0.05, u), lerp(1.04, 1.1, u), 0.3); }
// P2c: la caja del medio, empujada por la mano de Bruno hacia Gerardo
function empuja(t) { const u = eio(sg(t, T.p2c + 0.1, T.p2c + 0.5)); return { x: KB + lerp(CAJX[1], -0.12, u), y: MOS.frente, z: lerp(CAJZ, CAJZ + 0.17, u), g: 0.16 * u }; }
const CTAY = 1560;
function tarjetas(t) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const pa = planoActual, X = 540, Y = 340;
  const habla = (g, per, t0, dx = 0, dy = 0) => { if (t >= t0) hablar(g, per, ent(t0), 1, dx, dy); };
  // la cuenta: siempre en el mismo lugar. c = tiempos de los tres números, o null (ya entera)
  const cuenta = (id, c, y = CTAY) => { const n = c ? c.filter((a) => t >= a).length : 3; if (!n) return; const k = c && n === 3 ? 1 + 0.06 * Math.sin(sg(t, c[2], c[2] + 0.2) * Math.PI) : 1; ponerGlobo(ponerCuenta(id, n, k), X, y, c ? ent(c[0]) : 1, null, 2); };
  if (pa === "P1") { if (t >= T.g2 - 0.1) ponerGlobo(GL.h1, X, Y, ent(T.g2 - 0.1), null); if (t < T.g2) habla(GL.i1, ines, -1); else habla(GL.g2, gerardo, T.g2); cuenta("g", T.cu1); }
  if (pa === "P1i") { habla(GL.i3a, ines, T.i3); cuenta("g", null); }
  if (pa === "P1k") { ponerGlobo(GL.i3b, X, 1600, ent(T.i3 + 0.86), null, 1); }
  if (pa === "P1g") { if (t < T.calla + 0.25) habla(GL.g4, gerardo, T.g4); else habla(GL.g5, gerardo, T.g5); }
  if (pa === "P1f") { habla(GL.i6, ines, T.i6); cuenta("g2", [T.cu2, T.cu2, T.cu2]); }
  if (pa === "P2") { ponerGlobo(GL.h2, X, 322, 1, null); if (t < T.b8) habla(GL.g7, gerardo, T.g7); else habla(GL.b8, bruno, T.b8, 0, 26); }
  if (pa === "P2g") { if (t < T.g9b) habla(GL.g9a, gerardo, T.g9); else if (t < T.g9c) habla(GL.g9b, gerardo, T.g9b); else habla(GL.g9c, gerardo, T.g9c); }
  if (pa === "P3") { const n = T.ren.filter((a) => t >= a).length; if (n) { const G = [GL.plata1, GL.plata2, GL.plata][n - 1]; renglonesEn(G, REN_P.slice(0, REN_N[n - 1]), n); const h = G.userData.H; ponerGlobo(G, X, 295 + h / 2, n === 1 ? ent(T.ren[0]) : 1 + 0.05 * Math.sin(sg(t, T.ren[n - 1], T.ren[n - 1] + 0.2) * Math.PI), null, 2); } }
  if (pa === "P4") { if (t < T.b10) habla(GL.i1, ines, T.i1b, 0, -70); else habla(GL.b10, bruno, T.b10); cuenta("b", T.cu3); }
  if (pa === "P4i") cuenta("b", null);
  if (pa === "Q1") { habla(GL.g2, gerardo, T.g2b); }
  if (pa === "Q1m") habla(GL.i12, ines, T.i12);
  if (pa === "Q1g") habla(GL.g5, gerardo, T.g5b);
  if (pa === "Q1b") { if (t < T.i14) habla(GL.g13, gerardo, T.g13); else habla(GL.i14, ines, T.i14); }
  if (pa === "Q2") { ponerGlobo(GL.h2b, X, 322, 1, null); habla(GL.g7, gerardo, T.g7b); }
  if (pa === "Q2c") { habla(GL.b15, bruno, T.q2c - 0.02); if (t >= T.rq2) { const n = t < T.cero ? 0 : 1; renglonesEn(GL.rq2, [["Cajas devueltas este mes:", 62, 50, "#efeee5"], [n ? "6      0" : "6", 160, 158, "#5ce611"]], n, n ? (x, W) => { flecha(x, W); okCirc(x, W / 2 + 340, 156, 54); } : null); ponerGlobo(GL.rq2, X, CTAY, n ? 1 + 0.06 * Math.sin(sg(t, T.cero, T.cero + 0.2) * Math.PI) : ent(T.rq2), null, 2); } }
  if (pa === "Q4") { if (t < T.i1d) habla(GL.w16, walter, T.w16); else if (t < T.w17) habla(GL.i1, ines, T.i1d); else habla(GL.w17, walter, T.w17); cuenta("w", T.cu4); }
  if (pa === "Q4g") { habla(GL.g18, gerardo, T.g18); cuenta("w", null); }
  if (pa === "Q4f") { if (t < T.cu5) cuenta("w", null); else cuenta("w2", [T.cu5 - 0.2, T.cu5, T.cu5]); if (t >= T.rq4) ponerGlobo(GL.rq4, X, 420, ent(T.rq4), null, 1); }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice() }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
