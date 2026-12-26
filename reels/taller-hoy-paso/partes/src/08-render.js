// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const CAMV = () => camera.position.clone();
function palma(k, per, i, e, dir, frente) { const P = PALMAS[k], b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.setScalar(e); if (k.endsWith("I")) P.scale.x = -e; P.position.copy(manoPos(per, i)); orientar(P, dir, frente); P.translateY(-0.03 * e); }
const P0 = ["P1", "P2", "P3", "Q1", "Q1w", "Q1p", "Q3", "Q4", "Q4b", "Q5p"];   // los planos con el encuadre del cuadro 0
const DEAFUERA = ["P5", "P5w", "P5o", "P5f", "Q5o"];                            // la cámara en la calle, mirando para adentro
const esconderBrazo = (per, i) => { const b = per.brazos[i]; for (const o of [b.bola, b.sup1, b.codo, b.ante, b.puno, b.mano]) o.visible = false; };
const hombroW = (per, i) => { per.raiz.updateMatrixWorld(true); return per.cuerpo.localToWorld(per.brazos[i].hombro.clone()); };
const objW = (o, l) => { o.updateWorldMatrix(true, false); return o.localToWorld(l.clone()); };
const PUNO_VIS = TODOS.map((p) => p.brazos.map((b) => b.puno.visible));
fusionar(SET, [SET.userData.cartelIn, SET.userData.cartelAf, ELEV.g].filter(Boolean));
const PIERNAS_W = []; walter.raiz.traverse((o) => { if (!o.isMesh && Math.abs(o.position.y - walter.CADERA) < 1e-6 && Math.abs(Math.abs(o.position.x) - 0.1) < 1e-6) PIERNAS_W.push(o); });
function luces(pa) {
  const fuera = DEAFUERA.includes(pa), lluvia = pa === "P3";
  sol.position.set(fuera ? 5 : 4, 9, fuera ? -14 : -11); sol.target.position.set(1.6, 0.6, -3.5); sol.intensity = lluvia ? 0.55 : 1.55;
  relleno.position.set(fuera ? 0 : 2, 3.5, fuera ? -14 : 9); relleno.target.position.set(1.6, 1, -4); relleno.intensity = fuera ? 1.0 : 1.05; cielo.intensity = lluvia ? 1.6 : 1.75;
}
sol.shadow.camera.left = sol.shadow.camera.bottom = -6; sol.shadow.camera.right = sol.shadow.camera.top = 6; sol.shadow.camera.updateProjectionMatrix();
function ponerAuto(a, c, y = 0) { a.visible = true; a.position.set(c.x, y, c.z); a.rotation.set(0, c.giro, 0); a.updateMatrixWorld(true); }
const NIVEL = { P2: 1, P3: 2, P4: 3, P5: 3, P5g: 0, P5o: 3, P5w: 3, P5f: 3 };
const enMano = (obj, per, i, dy, dir, frente, e = 1) => { obj.visible = true; obj.position.copy(manoPos(per, i)); orientar(obj, dir, frente); obj.translateY(dy); };
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], inserto = typeof pl[2] === "string"; planoActual = pa; luces(pa);
  const taller = !(pl[2] === "cel");
  SET.visible = taller; luzPorton.visible = taller && pa !== "P3"; ponerElevador(0.06, 1); SET.userData.cartelAf.visible = false;
  scene.background.setHex(pa === "P3" ? 0xb7c2cc : 0xa9c3dc);
  LLUVIA.visible = pa === "P3"; if (LLUVIA.visible) LLUVIA.userData.poner(t);
  // ---- autos y mueble ----
  autoW.visible = autoG.visible = false; ponerMueble(taller ? NIVEL[pa] ?? 0 : 0);
  if (pa === "Q5" || pa === "Q5w") { ponerAuto(autoW, CAR_5(t)); autoW.scale.setScalar(1.42); }
  else { autoW.scale.setScalar(S_AUTO); if (["Q4b", "Q5o", "Q5p", "Q5h", "C"].includes(pa)) { const e = pa === "Q4b" ? eo(sg(t, T.q4b - 0.1, T.q4b + 0.6)) : 1; ponerAuto(autoG, { x: CARW.x + 1.5 * (1 - e), z: CARW.z - 0.35 * (1 - e), giro: CARW.giro }); } else if (pa !== "Q4" && taller) ponerAuto(autoW, CARW); }
  if (pl[2] === "tablet") autoW.visible = false; for (const o of Q5_FUERA) o.visible = !(pa === "Q5" || pa === "Q5w"); LUGAR.visible = ["Q4", "Q4b"].includes(pa);
  if (pa === "P3") ponerAuto(autoG, { x: 3.35, z: ZF - 3.0, giro: -Math.PI / 2 });
  autoW.userData.patentes.concat(autoG.userData.patentes).forEach((o) => (o.visible = !LIMPIO));
  // ---- el atril ----
  { const on = pl[2] === "tablet"; CARRO.visible = tablet.visible = on; if (on) { CARRO.position.set(CAR_M.x, 0, CAR_M.z); CARRO.rotation.y = 0; CARRO.updateMatrixWorld(true); tablet.position.copy(CARRO.localToWorld(V3(0, CAR_H, -0.02))); tablet.rotation.set(0, pa === "Q2m" ? Math.PI : 0, 0); tablet.scale.setScalar(pa === "Q2m" ? 0.8 : 1); } }
  // ---- cámara ----
  if (!inserto) ponerCam(catmull(pl[2], t), t, P0.includes(pa));
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = b.bola.visible = b.sup1.visible = b.codo.visible = b.ante.visible = true; }
  TODOS.forEach((p, i) => p.brazos.forEach((b, j) => (b.puno.visible = PUNO_VIS[i][j])));
  for (const k in PALMAS) PALMAS[k].visible = false; for (const o of [LLAVE_A, BOLSA, PARAG, CELMANO, MATE_M]) o.visible = false;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.raiz.rotation.set(0, 0, 0); per.poner(pr); } return pr; };
  if (!inserto) {
    const po = ponerP(oscar, poseOscar(t, pa)); ponerP(maxi, poseMaxi(t, pa)); const pw = ponerP(walter, poseWalter(t, pa)), pg = ponerP(graciela, poseGraciela(t, pa));
    const cv = CAMV(), haciaC = (per, i) => cv.clone().sub(manoPos(per, i));
    // el saludo: la mano abierta, la palma a cámara
    for (const [per, pr, k] of [[walter, pw, "w"], [graciela, pg, "g"]]) if (pr && pr.saludo && pr.saludo[1] > 0.35) { const i = pr.saludo[0] === "I" ? 0 : 1; palma(k + pr.saludo[0], per, i, 1.35, V3(0.25 * Math.sin((t) * 15), 1, 0), haciaC(per, i)); }
    if (pg && pg.palmas > 0.5) { palma("gI", graciela, 0, 1.25, V3(0.5, 0.85, 0.2), haciaC(graciela, 0)); palma("gD", graciela, 1, 1.25, V3(-0.5, 0.85, 0.2), haciaC(graciela, 1)); }
    if (pa === "P1") { const p = manoPos(oscar, 0); LLAVE_A.visible = true; LLAVE_A.position.copy(p).add(V3(0.02, 0.1, 0.05)); LLAVE_A.rotation.set(0, 0.3, Math.PI + 0.18 * Math.sin(t * 9) * Math.exp(-t * 0.8)); LLAVE_A.position.y += 0.0; }
    if (pa === "P1m") { LLAVE_A.visible = true; LLAVE_A.position.copy(manoPos(oscar, 0)).add(V3(0.02, 0.1, 0.05)); LLAVE_A.rotation.set(0, 0.1, Math.PI + 0.05); }
    if (pw && pw.lleva === "bolsa") { BOLSA.visible = true; BOLSA.position.copy(walter.cuerpo.localToWorld(V3(0.17, 0.02, 0.33))); BOLSA.rotation.set(0, pw.giro, 0); }
    if (pw && pw.lleva === "paraguas") { PARAG.visible = true; PARAG.position.copy(manoPos(walter, 1)).add(V3(0, -0.06, 0)); PARAG.rotation.set(0.04, 0, 0.1); }
    if (pw && pw.cel) { CELMANO.visible = true; const v = en(t, T.vibra, T.vibra + 0.5) ? 0.012 * Math.sin(t * 160) : 0; CELMANO.position.copy(manoPos(walter, 0)).add(V3(v, 0.09, 0.04)); CELMANO.rotation.set(-0.35, 0.35, 0.06); }
    if (pa === "Q5" || pa === "Q5w") { esconderBrazo(walter, 0); esconderBrazo(walter, 1); }
    PIERNAS_W.forEach((o) => (o.visible = !(pa === "Q5" || pa === "Q5w")));
    if (po && po.mate) { MATE_M.visible = true; MATE_M.position.copy(manoPos(oscar, 1)).add(V3(0, 0.02, -0.03)); MATE_M.rotation.set(0, 0, 0); }
  }
  // ---- pantallas ----
  ponerCelu(false);
  if (pl[2] === "tablet") {
    const d = pl[1]; if (pa === "Q1t") dibujarOrden(t >= T.cerrar + 0.06, sg(t, T.cerrar + 0.06, T.cerrar + 0.3), pu(sg(t, T.cerrar - 0.03, T.cerrar + 0.12))); else dibujarPanel(t < T.rec ? 0 : Math.max(0.01, sg(t, T.rec, T.rec + 0.22)));
    tablet.updateMatrixWorld(true); const [, H] = tablet.userData.tam;
    camPantalla(tablet.userData.pivote, V3(0, H / 2 + (pa === "Q2" ? -0.075 : 0.0), 0.0065), V3(0, 0, 1), H, lerp(0.575, 0.6, eio(sg(t, d, d + 2.4))), 40, t);
  } else if (pl[2] === "cel") {
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 40], t, true); ponerCelu(true);
    if (t < T.listo) dibujarCelAviso(t >= T.paga + 0.05, t >= T.hora + 0.05, pu(sg(t, T.paga - 0.04, T.paga + 0.36)), pu(sg(t, T.hora - 0.04, T.hora + 0.36))); else dibujarCelListo(sg(t, T.listo, T.listo + 0.24));
  }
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
  const habla = (k, per, t0, { sobre = 100, dual = false, minY = 330, dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) { const [gg, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(gg, per, e, 1, dx, minY, 1860, sobre); } };
  // la burbuja del que pasa va con él, pero no sale de cuadro
  if (pa === "P1") { if (t < T.w2 - 0.06) { const g = t < T.o1 + CORTE.o1 ? GL.o1a : GL.o1; hablar(g, oscar, t < T.o1 + CORTE.o1 ? 1 : 0.94 + 0.06 * bk(sg(t, T.o1 + CORTE.o1, T.o1 + CORTE.o1 + 0.18)), 1, 0, lerp(590, 330, eio(sg(t, T.sube + 0.01, T.sube + 0.16))), 1860, 60); } habla("w2", walter, T.w2, { sobre: 60 }); }
  if (pa === "P1m") habla("m3", maxi, T.m3);
  if (pa === "P2") habla("w2", walter, T.w2b, { sobre: 60 });
  if (pa === "P3") { habla("g4", graciela, T.g4, { sobre: 60, hasta: T.o5 - 0.05 }); habla("o5", oscar, T.o5, { sobre: 60, hasta: T.w2c - 0.05 }); habla("w2", walter, T.w2c, { sobre: 60 }); }
  if (pa === "P4") { rot("plata", T.rot, 1282); rot("cobrar", T.rot + 0.7, 1560); }
  if (pa === "P5") { habla("g6", graciela, T.g6, { hasta: T.w7 - 0.05 }); habla("w7", walter, T.w7, { dual: true }); }
  if (pa === "P5g") habla("g8", graciela, T.g8);
  if (pa === "P5w") habla("w9", walter, T.w9, { dual: true });
  if (pa === "Q1p") habla("w2", walter, T.w2d, { sobre: 60 });
  if (pa === "Q2m") { habla("m11", maxi, T.m11, { hasta: T.o12 - 0.05 }); habla("o12", oscar, T.o12); }
  if (pa === "Q2") rot("q2", T.q2 + 0.4, 1560);
  if (pa === "Q3") habla("w13", walter, T.w13, { sobre: 60 });
  if (pa === "Q3m") habla("m3", maxi, T.m3b);
  if (pa === "Q4b") rot("q4", T.q4b + 0.12, 470);
  if (pa === "Q5") habla("g14", graciela, T.g14);
  if (pa === "Q5w") habla("w9", walter, T.w9b, { dual: true, hasta: T.arranca + 0.2 });
  if (pa === "Q5o") habla("o15", oscar, T.o15);
  if (pa === "Q5p") habla("g16", graciela, T.g16, { sobre: 60 });
  if (pa === "Q5h" && t >= T.o17 - 0.04) ponerGlobo(GL.o17, 540, 420, ent(T.o17 - 0.04), null, 1);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); const gl = renderer.getContext(); gl.finish(); const ms = Math.round(performance.now() - a); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null; return { plano: planoActual, avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), gra: cab(graciela), dibujos: renderer.info.render.calls, ms }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
