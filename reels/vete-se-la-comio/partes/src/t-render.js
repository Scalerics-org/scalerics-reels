// =====================================================================================================
// RENDER
// =====================================================================================================
function luces(tarde, con) {
  scene.background.set(0x0b1220);
  cielo.color.set(0xf8faf8); cielo.groundColor.set(0x8a8a80); cielo.intensity = 1.9; relleno.intensity = 0.8; sol.intensity = tarde ? 1.35 : 1.45; sol.color.set(tarde ? 0xffeed6 : 0xf6f8ff);
  const x = con ? CX : 0; sol.position.set(x + 1.4, 6.5, 2.4); sol.target.position.set(x - 0.2, 0.5, -0.8); relleno.position.set(x + 1, 3, 9); relleno.target.position.set(x, 1, 0); sol.target.updateMatrixWorld(); relleno.target.updateMatrixWorld();
  CIELO.material.color.set(tarde ? 0xf3dcae : 0xbcd9ea);
}
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0]; const pa = planoActual, ins = pl[2] === null, p2 = t >= P2;
  const con = pa === "Q3" || pa === "Q3b" || pa === "Q3t", dia31 = !p2 || t >= T.q5;
  luces(dia31, con); dibujarInterfaz(t);
  REC.visible = CALLE.visible = CIELO.visible = HOJA.visible = CAMPA.visible = LETRERO.visible = RELOJ.visible = !con; for (const o of CARTEL) o.visible = false; CON.visible = con;   // el cartel, cortado por el borde en todos los planos: no se usa
  // ---- quién está ----
  const esta = (...l) => l.includes(pa);
  const escond = esta("P4s", "P4w", "Q5w"); MOSTR.visible = !con && !escond;
  const sala = pa === "P4";   // (r3) los de P3 siguen ahí en el remate; en el bostezo y el escondite se mira hacia el banco
  const V = {
    walter: esta("P1", "P1c", "P1e", "P1f", "P2w", "P3", "P4", "P4w", "Q3", "Q5g", "Q5w") || (pa === "Q5" && t >= T.entra - 0.62),
    ines: esta("P1", "P1b", "P1d", "P2", "P2v", "P4i", "Q1", "Q1c", "Q3", "Q3b", "Q5", "Q5n", "Q5t", "C"),
    bruno: esta("P1", "P2", "P3", "P4", "Q1", "Q1c", "Q5", "C"),
    gerardo: (pa === "P3" && t >= T.camp[0] - 0.06) || (sala && !p2), graciela: (pa === "P3" && t >= T.camp[1] - 0.42) || (sala && !p2), fila: (pa === "P3" && t >= T.camp[2] - 0.5) || (sala && !p2),
  };
  V.simon = V.walter || pa === "C" || pa === "P4s" || pa === "Q3b";
  walter.raiz.visible = V.walter; ines.raiz.visible = V.ines; bruno.raiz.visible = V.bruno; gerardo.raiz.visible = V.gerardo; graciela.raiz.visible = V.graciela; for (const f of FILA) f.raiz.visible = V.fila;
  simon.raiz.visible = V.simon; coco.raiz.visible = V.gerardo; mora.raiz.visible = V.graciela; lola.raiz.visible = pancho.raiz.visible = toto.raiz.visible = V.fila;
  // ---- poses ----
  CARTERA.visible = !p2 || t >= T.q5;
  if (V.simon) ponerPerro(simon, poseSimon(t));
  if (V.walter) walter.poner(poseWalter(t));
  if (V.ines) ines.poner(poseInes(t));
  if (V.bruno) bruno.poner(poseBruno(t));
  const conPerro = (per, d, pose, L, gr) => { per.poner(pose); per.raiz.updateMatrixWorld(true); const c = per.cuerpo.localToWorld(L.clone()); ponerPerro(d, { x: c.x, y: c.y, z: c.z, giro: pose.giro + gr, sentado: 1, cola: 0.05, orejas: 0.6, cejas: 0.1, jadeo: 0, ojos: { abiertos: 0.95 }, cabeza: { giro: 0.1, asiente: 0.02, ladea: 0.06 }, t: 0.4 }); };
  if (V.gerardo) conPerro(gerardo, coco, poseDueno(gerardo, GE_P, t, T.camp[0], 1), V3(0.12, 0.06, 0.25), 0.2);
  if (V.graciela) conPerro(graciela, mora, poseDueno(graciela, GR_P, t, T.camp[1], 2), V3(0.12, 0.06, 0.25), 0.2);
  if (V.fila) FILA.forEach((f, i) => conPerro(f, [lola, pancho, toto][i], { ...poseDueno(f, FI_P[i], t, T.camp[2], i + 1), ...(t > T.camp[2] + 0.42 ? { giro: 0.12 * (i - 1) + 0.15 } : {}) }, V3(0.12, 0.06, 0.25), 0.1));
  // ---- la correa ----
  const cv = V.simon && pa !== "C"; for (const c of CORREAS) c.visible = cv;
  if (cv) { simon.collar.updateMatrixWorld(true); const S = pa === "Q3" || pa === "Q3b" ? SI_Q : escond ? SI_E : SI_P;
    if (pa === "Q3" || pa === "Q3b") ponerCorrea(pa === "Q3b" ? V3(CX - 0.55, 1.0, -0.5) : manoMundo(walter, "I", _a).clone(), simon.collar.localToWorld(V3(-0.09, 0, 0.05)), 0.14);
    else if (pa === "P4s" || pa === "P4w" || pa === "Q5w") ponerCorrea(deSimon(S, -0.5, 0.012, -0.32), simon.collar.localToWorld(V3(-0.1, -0.01, 0.03)), 0.12);
    else ponerCorrea(manoMundo(walter, "D", _a).clone(), simon.collar.localToWorld(V3(0.09, 0, 0.05)), 0.1); }
  // ---- objetos ----
  TABM.visible = p2 && !con && pa !== "Q5n" && !escond; TABC.visible = con; FICHERO.visible = !con && !escond; FCAJON.position.z = pa === "P2" ? 0.24 * eo(sg(t, T.p2, T.p2 + 0.25)) : 0;
  FICHA.visible = pa === "P2" && t > T.p2 + 0.14; if (FICHA.visible) { const m = manoMundo(bruno, "I", _a); bruno.cuerpo.getWorldQuaternion(_q); const u = eio(sg(t, T.p2 + 0.35, T.p2 + 0.75)); FICHA.position.copy(m).add(V3(0.0, 0.03, -0.03)); FICHA.quaternion.copy(_q); FICHA.rotateX(-0.25 * u); FICHA.rotateY(Math.PI); FICHA.translateY(0.125); }
  BIROME.visible = false;
  MATE.visible = !con && !escond; if (pa === "Q1" || pa === "Q1c") { MATE.position.copy(manoMundo(bruno, "D", _a)).add(V3(0.0, -0.06, -0.05)); MATE.rotation.set(0, 2.2, 0); } else { MATE.position.set(1.97, MOS.alto, MOS.z + 0.12); MATE.rotation.set(0, 0, 0); }
  CELW.visible = pa === "Q3" || pa === "Q3b"; if (CELW.visible) { const m = manoMundo(walter, "D", _a); CELW.position.copy(m).add(V3(0.0, 0.1, 0.045)); walter.cuerpo.getWorldQuaternion(_q); CELW.quaternion.copy(_q); CELW.rotateX(-0.1); }
  PAN_D.visible = pa === "Q5g" || esta("Q5p", "Q5n", "Q5t", "C");
  if (pa === "Q5g") { walter.raiz.updateMatrixWorld(true); const a = manoMundo(walter, "I", _a), b = manoMundo(walter, "D", _b), u = eio(sg(t, T.saca + 0.14, T.saca + 0.36)), w = 0.09 * eio(sg(t, T.saca, T.saca + 0.14)), m = a.clone().add(V3(Math.cos(G_WI) * w, -0.08, -Math.sin(G_WI) * w)); PAN_D.position.copy(a).lerp(b, 0.5).add(V3(Math.sin(G_WI) * 0.05, -0.1, Math.cos(G_WI) * 0.05)).lerp(m, 1 - u); PAN_D.rotation.set(0, G_WI, 0); } else { PAN_D.position.set(0.37, MOS.alto, MOS.z + 0.03); PAN_D.rotation.set(0, pa === "C" ? 0.2 : Math.PI + 0.35, 0); }
  // el cartel, la puerta, la campanita, el reloj
  LETG.rotation.y = pa === "C" ? Math.PI * eio(sg(t, T.gira, T.gira + 0.5)) : 0; LETG.position.z = 0.32 * Math.sin(LETG.rotation.y);   // (r1) gira despegado del marco
  { let a = 0; if (pa === "P3" || sala) a = 1; if (pa === "Q5") a = eo(sg(t, T.entra - 0.2, T.entra + 0.12)) * (1 - eio(sg(t, T.llega + 0.05, T.llega + 0.45))); HOJA.rotation.y = -2.6 * a; }   // (r1) del todo abierta, contra la pared: no toca a nadie
  { let s = 0; for (const c of [0, ...T.camp, T.entra]) if (t >= c && t < c + 1) s = Math.sin((t - c) * 26) * 0.5 * (1 - (t - c)); CAMPA.rotation.z = s; }
  RELOJ.userData.poner(...(dia31 ? [5, 50] : [10, 0]), Math.floor(t * 1) % 60);
  // el cohete (en el cielo, por la vidriera)
  if (pa === "P4") ponerCohete(t, T.boom, V3(-2.02, 1.84, ZF - 0.85), 0.42); else ponerCohete(0, 99, V3(0, 0, 0), 1);
  if (pa === "Q5p") { DESTELLO.visible = false; }
  // ---- cámara ----
  if (!ins) ponerCam(catmull(pl[2], t), t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (window.__cam) ponerCam(window.__cam, t);
  FRENTE.visible = !con && camera.position.z < ZD - 0.1;
  const golpe = pa === "P4" ? T.boom : pa === "Q5p" ? T.boom2 : -9; if (t >= golpe && t < golpe + 0.35) { const k = 1 - (t - golpe) / 0.35; camera.position.y += Math.sin((t - golpe) * 70) * 0.012 * k; }
  camera.updateMatrixWorld(true);
  // ---- insertos ----
  const INS = { P2i: INS_F, Q1i: INS_T, Q2: INS_W, Q4: INS_T, Q5i: INS_T }[pa];
  for (const I of INSERTOS) I.g.visible = I === INS;
  if (INS) { ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t); camera.updateMatrixWorld(true); const esc = lerp(1.0, 1.03, eo(sg(t, pl[1], pl[1] + 1.4))); INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(halfK() * PXK * esc); }
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- tarjetas ----
  AVISOS.length = 0; for (const k in GL) GL[k].visible = false; for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) tarjetas(t);
  renderer.render(scene, camera);
}
const GUIAS = [];
function tarjetas(t) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const pa = planoActual;
  const habla = (g, per, t0, dx = 0, dy = 0) => { if (t >= t0) hablar(g, per, ent(t0), 1, dx, dy); };
  if (pa === "P1") { ponerGlobo(GL.c31, 410, 438, 1, null); habla(GL.w1, walter, T.w1); }
  if (pa === "P1b") habla(GL.i2, ines, T.i2);
  if (pa === "P1c") habla(GL.w3, walter, T.w3);
  if (pa === "P1d") habla(GL.i4, ines, T.i4);
  if (pa === "P1f") habla(GL.w5, walter, T.w5);
  if (pa === "P2i" && t >= T.b6) ponerGlobo(GL.b6, 540, 208, ent(T.b6), null, 1);
  if (pa === "P2v") habla(GL.i7, ines, T.i7);
  if (pa === "P3") {
    if (t >= T.camp[0] + 0.1 && t < T.rot) { const [x] = coronillaPx(gerardo); if (t >= T.camp[0] + 0.32) ponerGlobo(GL.g1, 760, 1335, ent(T.camp[0] + 0.32), [x, 1180], 1); }   // abajo, sobre el mostrador: arriba la cola caía en Bruno;
    if (t >= T.camp[1] + 0.1 && t < T.rot) { const [x, y] = coronillaPx(graciela); if (t >= T.camp[1] + 0.32) ponerGlobo(GL.g2, 310, 400, ent(T.camp[1] + 0.32), [x, y + 6], 2); };
    if (t < T.rot) ponerCont(t, GL.cont, [[T.camp[0], "Por los cohetes, hoy: 1"], [T.camp[1], "Por los cohetes, hoy: 1 → 4"], [T.camp[2], "Por los cohetes, hoy: 1 → 4 → 9"]], ROJO_T, 540, 1560);
    if (t >= T.rot) ponerGlobo(GL.plata, 540, 1480, ent(T.rot), null, 2);
  }
  if (pa === "P4" && t >= T.boom) ponerGlobo(GL.pum, 720, 300, 0.8 + 0.25 * bk(sg(t, T.boom, T.boom + 0.12)), null, 1);
  if (pa === "P4i") habla(GL.i8, ines, T.i8);
  if (pa === "P4w" && t >= T.w9) { const [x, y] = coronillaPx(walter); ponerGlobo(GL.w9, 800, 400, ent(T.w9), [x + 40, y + 10], 1); }
  if (pa === "Q1") ponerGlobo(GL.c16, 540, 230, 1, null);
  if (pa === "Q1i") { ponerGlobo(GL.rq1, 540, 190, ent(T.rq1), null, 1); }
  if (pa === "Q1c") { if (t < T.i12) habla(GL.b11, bruno, T.b11 - 0.1); else habla(GL.i12, ines, T.i12); }
  if (pa === "Q2") { if (t >= T.rq2) ponerGlobo(GL.rq2, 540, 160, ent(T.rq2), null, 1); }
  if (pa === "Q3") { ponerGlobo(GL.c24, 540, 230, 1, null); habla(GL.w5b, walter, T.w5b); }
  if (pa === "Q3b") habla(GL.i13, ines, T.i13);
  if (pa === "Q4") { if (t < T.rq4) ponerGlobo(GL.cdic, 540, 190, 1, null); else ponerGlobo(GL.rq4, 540, 190, ent(T.rq4), null, 1); }
  if (pa === "Q5") { ponerGlobo(GL.c31b, 540, 230, 1, null); if (t < T.entra + 0.2) ponerCont(t, GL.contV, [[T.q5, "Por los cohetes, hoy: 9"], [T.cero, "Por los cohetes, hoy: 9 → 0"]], "#5ce611", 540, 1560); habla(GL.w1b, walter, T.w1b); }
  if (pa === "Q5g") habla(GL.w14, walter, T.w14);
  if (pa === "Q5p" && t >= T.boom2) ponerGlobo(GL.pum2, 540, 420, 0.8 + 0.25 * bk(sg(t, T.boom2, T.boom2 + 0.12)), null, 1);
  if (pa === "Q5n") habla(GL.i8b, ines, T.i8b);
  if (pa === "Q5w" && t >= T.w9b) { const [x, y] = coronillaPx(walter); ponerGlobo(GL.w9b, 800, 400, ent(T.w9b), [x + 40, y + 10], 1); }
  if (pa === "Q5t") habla(GL.i15, ines, T.i15);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice() }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
