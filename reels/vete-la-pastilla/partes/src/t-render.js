// =====================================================================================================
// RENDER
// =====================================================================================================
function luces(x0, alReves) {
  const sala = x0 === KL; cielo.color.set(0xfffdf4); cielo.groundColor.set(0x8f8d80); cielo.intensity = 1.85; relleno.intensity = 0.8; sol.intensity = sala ? 2.3 : 2.0; sol.color.set(0xfff3dd);
  const z = alReves ? -1 : 1, zc = alReves ? SI.fondo - 0.8 : -0.2; sol.position.set(x0 - 2.4, 5.6, zc + z * 3.4); sol.target.position.set(x0 + 0.1, 0.6, zc); relleno.position.set(x0 + 1.5, 2.6, zc + 8 * z); relleno.target.position.set(x0, 1.2, zc); rim.position.set(x0 - 3, 5, zc - 8 * z); rim.target.position.set(x0, 1, zc);
  for (const l of [sol, relleno, rim]) l.target.updateMatrixWorld();
}
scene.add(rim.target);
// la que cae del hocico en P4c: parte de la barbita, rebota dos veces en el acero y queda
const BARBA = V3(0.142, -0.05, 0.1), BARBA0 = V3(0.095, -0.035, 0.07)   // la pastilla estaba adentro del pelo del cachete: asoma recién en la pausa
const alza = (a) => PR * Math.abs(Math.sin(a)) + (PH / 2) * (Math.abs(Math.cos(a)) - Math.cos(a));   // para que el disco girado apoye en el acero sin hundirse
const _w = new THREE.Vector3();
function pastillaCae(t) {
  coco.raiz.updateMatrixWorld(true); const a = coco.hk.localToWorld(BARBA0.clone().lerp(BARBA, eio(sg(t, T.p4c + 0.1, T.p4c + 0.36)))), b = PMESA, D = T.tic - T.cae;
  if (t < T.cae) return { p: a, r: [0.9, 0.35, 0.25], k: 0 };
  if (t < T.tic) { const u = (t - T.cae) / D; return { p: V3(lerp(a.x, b.x - 0.05, u), lerp(a.y, b.y + alza(3.1), u * u), lerp(a.z, b.z - 0.02, Math.min(1, u * 1.6))), r: [0.9 + u * 2.2, 0.35, 0.25 + u], k: 1 }; }
  const v = t - T.tic; for (const [t0, d, h, x0, x1] of [[0, 0.2, 0.05, -0.05, -0.018], [0.2, 0.11, 0.016, -0.018, 0]]) if (v < t0 + d) { const u = (v - t0) / d; return { p: V3(b.x + lerp(x0, x1, u), b.y + h * 4 * u * (1 - u) + alza(3.1 + 3.18 * sg(v, 0, 0.31)), b.z - 0.02 * (1 - sg(v, 0, 0.3))), r: [3.1 + 3.18 * sg(v, 0, 0.31), 0.6 * sg(v, 0, 0.31), 0.5 * (1 - sg(v, 0, 0.31))], k: 1 }; }
  return { p: b.clone(), r: [0, 0.6, 0], k: 1 };
}
// algo que va de la mano a la boca: por debajo de la nariz, y se achica adentro
function alaBoca(o, desde, u, esc) { o.position.copy(desde); o.scale.setScalar(esc); if (u <= 0) return; const w = coco.hoc.localToWorld(V3(0, -0.062, lerp(0.15, 0.06, sg(u, 0.7, 1)))); o.position.lerp(w, eio(Math.min(1, u / 0.85))); o.position.y -= 0.05 * Math.sin(u * Math.PI); o.position.z += 0.13 * Math.sin(Math.min(1, u / 0.8) * Math.PI); o.scale.setScalar(esc * (1 - 0.6 * sg(u, 0.72, 1))); }
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0]; const pa = planoActual, ins = pl[2] === null, p2 = t >= P2;
  const esta = (...l) => l.includes(pa), madre = esta("P1", "P1g", "P2", "P2j", "Q2c", "Q3b", "Q3m"), contra = esta("P2s", "P2t", "P4s", "Q3s"), recep = esta("P3", "Q3i"), cons = !madre && !contra && !recep && !ins;
  luces(madre || contra ? KL : cons ? KC : 0, contra); dibujarInterfaz(t);
  // ---- dónde y quién ----
  REC.visible = MOSTR.visible = recep; CON.visible = cons; BAL.visible = cons && !esta("P4c", "Q5k", "Q5i", "Q1m", "Q1i", "C") && !(pa === "Q4" && t >= T.rq4); LIV.visible = madre || contra; LIVB.visible = madre; LIVF.visible = contra;
  const V = { gerardo: esta("P1", "P1g", "P2", "P2j", "Q2c", "Q3b", "Q3m", "Q3s", "P4", "P4q", "P4g", "P4i", "P4h", "Q1", "Q1m", "Q4"), bruno: esta("P3", "Q5"), ines: esta("P4", "P4q", "P4i", "Q1", "Q1i", "Q3i", "Q4", "Q5i", "C"), coco: !recep && !ins && !esta("P4g", "P4h", "Q1m", "Q1i", "P4s", "Q3s", "Q5") };
  gerardo.raiz.visible = V.gerardo; bruno.raiz.visible = V.bruno; ines.raiz.visible = V.ines; coco.raiz.visible = V.coco;
  TEL.visible = recep; TABM.visible = esta("Q1", "Q1i"); CELG.visible = madre && !LIMPIO;
  if (V.gerardo) gerardo.poner(poseGerardo(t));
  if (V.bruno) bruno.poner(poseBruno(t));
  if (V.ines) ines.poner(poseInes(t));
  if (V.coco) ponerPerro(coco, poseCoco(t));
  if (recep) enOreja(TEL, pa === "P3" ? bruno : ines);
  if (TABM.visible) { const a = manoMundo(ines, "I", _a).clone(), b = manoMundo(ines, "D", _b), m = a.add(b).multiplyScalar(0.5); TABM.position.copy(m).add(V3(0.02, 0.07, 0.05)); ines.cuerpo.getWorldQuaternion(_qh); TABM.quaternion.copy(_qh); TABM.rotateY(Math.PI); TABM.rotateX(0.5); }
  if (CELG.visible) { enMano(CELG, gerardo, "D", 0.75, 0.05); }
  // ---- la comida ----
  JAM.visible = pa === "P1" && t < T.i1 + 0.6; if (JAM.visible) { const k = 1 - eio(sg(t, 0.12, T.i1 + 0.62)); JAM.scale.setScalar(Math.max(0.3, k)); JAM.position.set(0, -0.014 + 0.012 * (1 - k) - 0.004 * Math.sin(t * 15), lerp(0.05, 0.104, k)); JAM.rotation.set(-0.28, 0, 0.05 * Math.sin(t * 15)); }   // entra a la boca, achicándose, y se apaga adentro
  const mano = V.gerardo && madre ? manoMundo(gerardo, "I", COMIDA).clone().add(V3(0.055, 0.045, 0.03)) : null;
  for (const [o, pl2, tr] of [[QUE, "P2", T.trag1], [POL, "P2j", T.trag2]]) { o.visible = pa === pl2 && t < tr; if (o.visible) { const u = eio(sg(t, tr - 0.15, tr)); alaBoca(o, mano.clone().add(V3(0, 0.035, 0.03)), u, 1); o.rotation.set(0.3, 0.5, 0.15); } }
  // las tres bolitas (la del medio ya lleva la pastilla adentro): las que faltan esperan en la palma; cada una vuela a la boca, por debajo de la nariz
  BOL.forEach((b, i) => {
    if (pa === "Q3m") { b.visible = true; b.scale.setScalar(0.062); b.position.set(PLA.position.x + (i - 1) * 0.118, 0.066, PLA.position.z); if (i === 1) { const q = sg(t, T.mete - 0.1, T.mete) * (1 - sg(t, T.mete + 0.06, T.mete + 0.22)), z = Math.sin(sg(t, T.mete + 0.18, T.mete + 0.42) * Math.PI); b.scale.set(0.062 * (1.04 + 0.2 * q), 0.062 * (1.04 - 0.24 * q + 0.14 * z), 0.062 * (1.04 + 0.2 * q)); b.position.y -= 0.012 * q; } return; }
    b.visible = pa === "Q3b" && t < T.bo[i]; if (!b.visible) return; const n = T.bo.filter((a) => t >= a - VUELO).length, k = Math.max(0, i - n), u = sg(t, T.bo[i] - VUELO, T.bo[i]);
    alaBoca(b, mano.clone().add(V3([0, 0.07, -0.055][k], 0.035 + (k > 0 ? 0 : 0.012), [0.04, -0.01, 0.0][k])), u, 0.05); b.rotation.x = i + u * 4; });
  PLA.visible = pa === "Q3m";
  // ---- la pastilla ----
  PAS.visible = false; let sp = null;
  const enBoca = (u, pil, antes) => {   // u = segundos desde el tac
    if (u < antes) return; PAS.visible = true; if (u >= 0) { PAS.position.copy(pil); PAS.rotation.set(0, 0.55, 0); PAS.scale.setScalar(1 + 0.12 * Math.sin(sg(u, 0, 0.16) * Math.PI)); sp = pil; return; }
    coco.raiz.updateMatrixWorld(true); coco.hoc.getWorldQuaternion(_q); const s = sg(u, antes, antes + 0.16); PAS.position.copy(coco.hoc.localToWorld(V3(0, -0.062, lerp(0.055, 0.106, s)))); PAS.quaternion.copy(_q); PAS.scale.setScalar(1); const k = eio(sg(u, -0.13, 0)); PAS.position.lerp(pil, k); PAS.quaternion.slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.55, 0)), k); };
  if (pa === "P1") enBoca(t - T.tac1, PILA, -BAJA - 0.06); else if (pa === "Q2c") enBoca(t - T.tac4, PILA, -BAJA - 0.02); else if (pa === "P1g") enBoca(1, PILA, 0);
  else if (pa === "P2s") enBoca(t - T.tac2, lugar(0), -9); else if (pa === "P2t") enBoca(t - T.tac3, lugar(6), -9);
  else if (esta("P4c", "P4i")) { const q = pastillaCae(pa === "P4i" ? T.tic + 1 : pa === "P4c" ? t : 0); PAS.visible = true; PAS.position.copy(q.p); if (q.k === 0) { coco.hk.getWorldQuaternion(_q); PAS.quaternion.copy(_q); PAS.rotateZ(-1.0); PAS.rotateX(0.5); } else PAS.rotation.set(...q.r); PAS.scale.setScalar(1); if (t > T.tic - 0.025 && pa !== "P4" && pa !== "P4q") sp = PMESA; }
  if (pa === "Q3m") {   // la MISMA pastilla escupida, en la mano de Gerardo: entra en la bolita del medio y la bolita se cierra
    PAS.visible = t < T.mete + 0.08; const m = manoMundo(gerardo, "I", _a), h = sg(t, T.mete, T.mete + 0.08); PAS.position.set(BOL[1].position.x, Math.max(0.1, m.y - 0.045) - 0.045 * h, BOL[1].position.z + lerp(0.034, 0.012, h)); PAS.rotation.set(0.85, 0, 0.0); PAS.rotateY(0.5); PAS.scale.setScalar(0.92); }
  if (pa === "P1" || pa === "Q2c") sp = PAS.visible && t > (pa === "P1" ? T.tac1 : T.tac4) - 0.1 ? PILA : null;
  SOMB.pas.visible = !!sp; if (sp) { SOMB.pas.position.set(sp.x + 0.014, sp.y + 0.0006, sp.z + 0.004); SOMB.pas.scale.set(0.2, 0.17, 1); }
  const nf = pa === "P2t" ? 6 : pa === "P4s" ? 13 : 0; FILA.forEach((f, i) => { f.visible = i < nf; SFILA[i].visible = i < nf; });
  // ---- el refuerzo y la banqueta ----
  SERV.visible = esta("Q4", "Q5i"); REF.g.visible = esta("Q4", "Q5");
  if (pa === "Q4") { REF.abrir(0); REF.g.position.set(SERV.position.x, MESA.alto + 0.052, SERV.position.z); REF.g.rotation.set(0, 0.3, 0); REF.g.scale.setScalar(0.92); }
  if (pa === "Q5") { REF.abrir(1); const a = manoMundo(bruno, "I", _a).clone(), b = manoMundo(bruno, "D", _b); a.add(b).multiplyScalar(0.5); REF.g.position.copy(a).add(V3(-0.02, 0.05, 0.05)); REF.g.rotation.set(0.75, -0.32, 0); }
  // ---- sombras de contacto ----
  { const c = SOMB.coco; c.visible = V.coco; const e = coco.raiz; c.position.set(e.position.x, e.position.y + 0.0015, e.position.z + (contra ? -0.02 : 0.02)); c.scale.set(cons ? 0.5 : 0.6, cons ? 0.62 : 0.85, 1); const g = SOMB.ger; g.visible = V.gerardo && madre; g.position.set(GL_.x, 0.0014, GL_.z + 0.12); g.scale.set(0.8, 0.8, 1); SOMB.ref.visible = false; }
  // ---- cámara ----
  if (!ins) { if (esta("P1", "Q2c", "P4s")) pl[2].suave = true; ponerCam(catmull(pl[2], t), t); }
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  // ---- insertos ----
  const INS = { Q1t: INS_I, Q2: INS_W, Q2p: INS_W, Q3: INS_T }[pa];
  for (const I of INSERTOS) I.g.visible = I === INS;
  if (INS) { ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t); camera.updateMatrixWorld(true); const esc = lerp(1.0, 1.03, eo(sg(t, pl[1], pl[1] + 1.4))); INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(halfK() * PXK * esc * (INS === INS_W ? 1.06 : 1.06)); }
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- tarjetas ----
  AVISOS.length = 0; for (const k in GL) GL[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) tarjetas(t);
  renderer.render(scene, camera);
}
function tarjetas(t) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const pa = planoActual, X = 540, Y = 340;
  const habla = (g, per, t0, dx = 0, dy = 0) => { if (t >= t0) hablar(g, per, ent(t0), 1, dx, dy); };
  const elTac = (t0, pil, g = GL.tac, dx = 250, dy = -40) => { if (t >= t0) { const [x, y] = enPantalla(pil); ponerGlobo(g, x + dx, y + dy, ent(t0), null, 2); } };
  if (pa === "P1") { if (t < T.tac1 - 0.3) { ponerGlobo(GL.h1, X, 1570, 1, null); if (t >= T.i1) ponerGlobo(GL.i1, 380, 1370, ent(T.i1), objPx(CELG), 1); } elTac(T.tac1, PILA); }
  if (pa === "P1g") habla(GL.g2, gerardo, T.g2);
  if (pa === "P2") habla(GL.g4, gerardo, T.g4);
  if (pa === "P2j") { ponerGlobo(GL.hj, X, 1570, 1, null); habla(GL.g4, gerardo, T.g4b); }
  if (pa === "P2s") elTac(T.tac2, lugar(0), GL.tac, 0, 190);
  if (pa === "P2t") { ponerGlobo(GL.hj, X, Y, 1, null); elTac(T.tac3, lugar(6), GL.tac, 0, 190); }
  if (pa === "P3") { habla(GL.b5, bruno, T.b5); if (t >= T.m1) ponerGlobo(GL.m1, 60, 1085, ent(T.m1), null, 1); if (t >= T.m2) ponerGlobo(GL.m2, 1040, 1205, ent(T.m2), null, 1); if (t >= T.m3) ponerGlobo(GL.m3, 60, 1325, ent(T.m3), null, 1); if (t >= T.rp3) ponerGlobo(GL.rp3, X, 1575, ent(T.rp3), null, 2); }
  if (pa === "P4") { ponerGlobo(GL.hs, X, Y, 1, null); habla(GL.i6a, ines, T.i6a); }
  if (pa === "P4b") { if (t >= T.i6b) ponerGlobo(GL.i6b, 420, 380, ent(T.i6b), [30, 640], 1); }
  if (pa === "P4q") habla(GL.i7, ines, T.i7);
  if (pa === "P4g") habla(GL.g8, gerardo, T.g8);
  if (pa === "P4c") { elTac(T.tic, PMESA, GL.tic, -225, 0); elTac(T.tic + 0.2, PMESA, GL.tic2, 20, -230); }
  if (pa === "P4i") habla(GL.i9, ines, T.i9);
  if (pa === "P4h") habla(GL.g10, gerardo, T.g10);
  if (pa === "P4s") { const n = T.ren.filter((a) => t >= a).length; if (n) { const G = [GL.plata1, GL.plata2, GL.plata][n - 1]; renglonesEn(G, REN_P.slice(0, REN_N[n - 1]), n); const h = G.userData.H; ponerGlobo(G, X, 295 + h / 2, n === 1 ? ent(T.ren[0]) : 1 + 0.05 * Math.sin(sg(t, T.ren[n - 1], T.ren[n - 1] + 0.2) * Math.PI), null, 2); } }
  if (pa === "Q1") ponerGlobo(GL.hc, X, Y, 1, null);
  if (pa === "Q1m") { habla(GL.g12, gerardo, T.g12); }
  if (pa === "Q1i") habla(GL.i13, ines, T.i13);
  if (pa === "Q2c") { if (t < T.tac4 - 0.3) ponerGlobo(GL.h1c, X, 1570, 1, null); elTac(T.tac4, PILA); }
  if (pa === "Q3i") habla(GL.i15a, ines, T.i15a);
  if (pa === "Q3m") { ponerGlobo(GL.i15b, X, 1530, ent(T.i15b), null, 1); ponerGlobo(GL.rq3, X, 335, ent(T.q3m + 0.1), null, 2); }
  if (pa === "Q3b") ponerGlobo(GL.rq3, X, 335, 1, null, 2);
  if (pa === "Q3s") { if (t >= T.g4c) ponerGlobo(GL.g4c, X, 640, ent(T.g4c), bocaPx(gerardo).map((v, i) => v + i * 30), 1); if (t >= T.cont) { contador(1 + Math.round(13 * sg(t, T.cont + 0.1, T.cont + 0.74))); ponerGlobo(GL.cont, X, 1500, t < T.cont + 0.74 ? ent(T.cont) : 1 + 0.06 * Math.sin(sg(t, T.cont + 0.74, T.cont + 0.94) * Math.PI), null, 2); } }
  if (pa === "Q4") { if (t < T.g8b - 0.05) { ponerGlobo(GL.hs, X, Y, 1, null); habla(GL.i7, ines, T.i7b); } else if (t < T.pata) { if (t < T.nada + 0.06) habla(GL.g8, gerardo, T.g8b); } else { habla(GL.i16, ines, T.i16); if (t >= T.rq4) { const n = t < T.rq4 + 0.45 ? 0 : 1; renglonesEn(GL.rq4, [["Consultas repetidas en el mes:", 56, 50, "#efeee5"], [n ? "9      2" : "9", 160, 164, "#5ce611"]], n, n ? flecha : null); ponerGlobo(GL.rq4, X, 1520, n ? 1 + 0.06 * Math.sin(sg(t, T.rq4 + 0.45, T.rq4 + 0.65) * Math.PI) : ent(T.rq4), null, 2); } } }
  if (pa === "Q5") habla(GL.b17, bruno, T.b17);
  if (pa === "Q5i") habla(GL.i18, ines, T.i18);
  if (pa === "Q5k") { if (t >= T.g2b) ponerGlobo(GL.g2b, X, 1530, ent(T.g2b), null, 1); }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice() }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
