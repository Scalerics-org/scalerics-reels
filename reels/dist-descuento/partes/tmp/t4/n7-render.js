// ================= RENDER =================
const LUCES = { ofi: [sol, cielo, relleno, luzDep], dep: [luzDepS, cieloDep, rellenoDep], rot: [luzRot, cieloRot], cal: [luzCal, cieloCal] };
const INTENS = new Map(); for (const k in LUCES) for (const l of LUCES[k]) INTENS.set(l, l.intensity);
function ponerLuces(lugar) { for (const key in LUCES) for (const l of LUCES[key]) { l.visible = key === lugar; l.intensity = INTENS.get(l); } }
const FONDO = { ofi: 0x34507a, dep: 0x34507a, rot: 0xf4f4ef, cal: 0xe7eef3 };
const GRUPOS = { ofi: [OF, FUERA], rot: [ROT], cal: [CAL] };
function verLugares(L) { for (const k in GRUPOS) for (const g of GRUPOS[k]) g.visible = L.some((l) => (l === "dep" ? "ofi" : l) === k); for (const p of PEDIDOS) p.visible = L.some((l) => l === "dep" || l === "ofi"); }
const manoCelH = crearManoCel(ELENCO.hector.piel, C.cr); celH.add(manoCelH);
const SUELTOS = [celR, celG, celH, celN, mate, rollo];
function mateEnMano(per, i = 0) { mate.visible = true; mate.position.copy(manoW(per, i)).add(V3(0, -0.07, 0)); mate.rotation.set(0, per.raiz.rotation.y + Math.PI / 2, 0); }
// los stickers: parte 1 (los del mes siempre; los de Graciela y Héctor cuando Nico los pega, con pop)
const T_STK = new Map([[pedG.userData.stk[0], T.pegaG], [pedG.userData.stk[1], T.pegaG], [pedH.userData.stk[0], T.pegaH1], [pedH.userData.stk[2], T.pegaH1], [pedH.userData.stk[1], T.pegaH2]]);
function ponerStickers(t, parte2) {
  for (const p of PEDIDOS) for (const s of p.userData.stk) {
    const t0 = T_STK.get(s) ?? -1;
    s.visible = !parte2 && t >= t0;
    s.scale.setScalar(t0 > 0 && t < t0 + 0.2 ? 0.55 + 0.45 * bk(sg(t, t0, t0 + 0.2)) : 1);
  }
}
const stkW = (ped, i) => { ped.updateMatrixWorld(true); return ped.userData.stk[i].getWorldPosition(new THREE.Vector3()); };
// el podio: cuántas cajas y fajos hay (crecen en P4 y Q4) y los números
function ponerPodio(t, pa, parte2) {
  PODIO.visible = CON_PODIO.has(pa);
  if (!PODIO.visible) return;
  const t0 = parte2 ? T.crece2 : T.crece;
  const enCrece = pa === "P4" || pa === "Q4";
  ventas.forEach((c, i) => { const ti = t0 + 0.1 + i * 0.13; const u = enCrece ? sg(t, ti, ti + 0.18) : 1; c.visible = u > 0; c.position.y = PLINTO + CJA.h / 2 + i * (CJA.h + 0.003) + (1 - eo(u)) * 0.5; });
  const nF = parte2 ? 10 : 5;
  fajos.forEach((f, i) => { const ti = t0 + 0.25 + i * (parte2 ? 0.07 : 0.1); const u = enCrece ? sg(t, ti, ti + 0.12) : 1; f.visible = i < nF && u > 0; f.position.y = PLINTO + FAJO.h / 2 + i * (FAJO.h + 0.002) + (1 - eo(u)) * 0.3; });
  const tn = t0 + 0.25 + 5 * 0.13;
  const pv = enCrece ? bk(sg(t, tn, tn + 0.25)) : 1;
  numVentas.visible = pv > 0.02; numVentas.scale.setScalar(Math.max(0.02, pv)); placaRec.visible = numVentas.visible;
  const topeF = PLINTO + nF * (FAJO.h + 0.002);
  const ng = parte2 ? numGan2 : numGan1, otro = parte2 ? numGan1 : numGan2;
  otro.visible = false;
  const tg = t0 + 0.25 + nF * (parte2 ? 0.07 : 0.1) + 0.05, pg = enCrece ? bk(sg(t, tg, tg + 0.25)) : 1;
  ng.visible = pg > 0.02; ng.scale.setScalar(Math.max(0.02, pg));
  ng.position.set(GAN.x, parte2 ? topeF + 0.08 : topeF + 0.07, GAN.z + (parte2 ? 0.0 : 0.13));
  marcaOct.visible = true;
}
// los insertos: el celular quieto en su lugar, la mano con dedos, la cámara de frente a la pantalla
const INS = {
  Q1n: { cel: celN, mano: manoCelN, p: V3(5.4, Y + 1.28, -4.95), r: [-0.1, 0.0, 0.03], fondo: "dep" },
  Q1r: { cel: celR, mano: manoCelR, p: V3(0.12, 1.12, -0.12), r: [-0.12, 0.05, 0.02], fondo: "ofi" },
  Q2r: { cel: celR, mano: manoCelR, p: V3(0.12, 1.12, -0.12), r: [-0.12, 0.05, 0.02], fondo: "ofi" },
  Q2c: { cel: celR, mano: manoCelR, p: V3(0.12, 1.12, -0.12), r: [-0.12, 0.05, 0.02], fondo: "ofi" },
};
function renderAt(tIn) {
  AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lugar = LUGAR[pa], sp = SPLIT[pa];
  let cp = pl[2] ? catmull(pl[2], t) : [0, 0, 0, 0, 0, 0, 50];
  let cA = null, cB = null;
  if (sp) {
    const k = sg(t, pl[1], pl[1] + 2.6);
    cA = sp[0] === "rot" ? CAM_ROT(k) : CAM_HEC(k);
    if (pa === "P1") { const kp = eio(sg(t, T.pegaG - 0.5, T.pegaG + 0.1)); cB = lerpV(CAM_N1(0), CAM_N1(1), 0.15 * k + 0.85 * kp); }
    else if (pa === "P2") { const kp = eio(sg(t, T.pegaH1 - 0.45, T.pegaH1 + 0.1)); cB = lerpV(CAM_N2(0), CAM_N2(1), 0.1 * k + 0.9 * kp); }
    else if (pa === "P5") cB = CAM_R5(k);
    else if (pa === "Q5") cB = CAM_OFI(Math.min(k, 0.6));
    else cB = CAM_NQ(k);
  }
  verLugares(sp ? sp : [lugar]);
  for (const o of SUELTOS) o.visible = false;
  for (const p of TODOS) { p.raiz.visible = false; p.cabeza.visible = true; }
  manoCelR.visible = manoCelN.visible = manoCelH.visible = false;
  mateM.visible = pa !== "Q5" && pa !== "P3";
  dibujarCelR(t, pa); dibujarCelN(t, pa); dibujarCelG(); dibujarCelH(); dibujarMon(t);
  for (const [i, b] of spiedoBarras.entries()) b.rotation.x = t * 1.6 + i * 0.9;
  ponerStickers(t, parte2);
  ponerPodio(t, pa, parte2);
  const enDep = lugar === "dep" || (sp && sp[1] === "dep");
  const enOfi = lugar === "ofi" || (sp && sp[1] === "ofi");
  const cpB = sp ? cB : cp;
  // ================= EL MUELLE: Nico =================
  if (enDep && (pa === "P1" || pa === "P2" || pa === "Q1" || pa === "Q2")) {
    nico.raiz.visible = true; const pn = poseNico(t, pa, cpB); nico.poner(pn); nico.raiz.updateMatrixWorld(true);
    celN.visible = true; celN.scale.setScalar(1.35);
    const izq = pa === "P2" || pa === "Q2";   // el celular en la derecha cuando pega con la izquierda (P2)
    if (pa === "P1" || pa === "P2") {
      // el celular delante de la boca (le contesta el audio); la otra mano pega el sticker
      const loc = izq ? V3(-0.12, 0.6, 0.3) : V3(0.12, 0.6, 0.3);
      const mira = nico.cabeza.localToWorld(V3(0, -0.05, 0.6));
      const ag = V3(0, -0.07, -0.015);
      if (izq) { pn.manoD = celEnMano(celN, nico, mira, loc, 0, ag); pn.codoD = [-1, -0.6, -0.2]; } else { pn.manoI = celEnMano(celN, nico, mira, loc, 0, ag); pn.codoI = [1, -0.6, -0.2]; }
      const pegas = pa === "P1" ? [[T.pegaG, stkW(pedG, 0)]] : [[T.pegaH1, stkW(pedH, 0)], [T.pegaH2, stkW(pedH, 1)]];
      let mano = null, rolloVis = true;
      for (const [tp, w] of pegas) { const u = sg(t, tp - 0.35, tp), v = sg(t, tp + 0.05, tp + 0.4); if (u > 0 && v < 1) { const reposo = nico.cuerpo.localToWorld(V3(izq ? 0.3 : -0.3, 0.1, 0.12)); const dest = w.clone().add(V3(0, 0, 0.06)); mano = reposo.clone().lerp(dest, eio(u) * (1 - eio(v))); } }
      if (!mano) mano = nico.cuerpo.localToWorld(V3(izq ? 0.3 : -0.3, 0.1, 0.12));
      if (izq) { pn.manoI = aCuerpo(nico, mano); pn.codoI = [1, -0.2, 0.1]; } else { pn.manoD = aCuerpo(nico, mano); pn.codoD = [-1, -0.2, 0.1]; }
      nico.poner(pn); celEnMano(celN, nico, mira, loc, 0, ag);
      rollo.visible = rolloVis; rollo.position.copy(manoW(nico, izq ? 0 : 1)).add(V3(0, 0.02, 0.04)); rollo.rotation.set(0, nico.raiz.rotation.y, 0);
    } else {
      const mira = nico.cabeza.localToWorld(V3(0, 0.1, 0.45)), loc = V3(-0.06, 0.42, 0.34);
      pn.manoD = celEnMano(celN, nico, mira, loc, 0); pn.codoD = [-1, -0.6, -0.2]; nico.poner(pn); celEnMano(celN, nico, mira, loc, 0);
    }
  }
  // ================= LA OFICINA =================
  if (enOfi) {
    if (["P3", "Q2b", "Q5"].includes(pa)) {
      ruben.raiz.visible = true; const pr = poseRuben(t, pa, cpB); ruben.poner(pr); ruben.raiz.updateMatrixWorld(true);
      celR.visible = true;
      if (pa === "Q5") { celR.scale.setScalar(1.5); pr.manoD = alOido(ruben, celR, -1, 0.14, 0.2, 0.1); pr.codoD = [-1, -0.2, -0.3]; ruben.poner(pr); alOido(ruben, celR, -1, 0.14, 0.2, 0.1); mateEnMano(ruben, 0); }
      else { celR.scale.setScalar(1.3); const mira = ruben.cabeza.localToWorld(V3(0, 0.1, 0.45)), loc = V3(-0.08, 0.36, 0.36); pr.manoD = celEnMano(celR, ruben, mira, loc, 0); pr.codoD = [-1, -0.6, -0.2]; ruben.poner(pr); celEnMano(celR, ruben, mira, loc, 0); if (pa === "P3") mateM.visible = true; }
    }
    if (["P4", "P5", "Q4", "C"].includes(pa)) {
      ruben.raiz.visible = true; const pr = poseRuben(t, pa, cpB); ruben.poner(pr); ruben.raiz.updateMatrixWorld(true);
      if (pa === "P5") { celR.visible = true; celR.scale.setScalar(1.4); pr.manoD = alOido(ruben, celR, -1, 0.15, 0.17, 0.15); pr.codoD = [-1, -0.2, -0.3]; ruben.poner(pr); alOido(ruben, celR, -1, 0.15, 0.17, 0.15); }
      mateEnMano(ruben, 0);
    }
    if (pa === "P4n" || pa === "Q4n") { nico.raiz.visible = true; const pn = poseNico(t, pa, cp); nico.poner(pn); }
  }
  // ---- la rotisería (P1, Q1 arriba) ----
  if (sp && sp[0] === "rot") {
    graciela.raiz.visible = true; const pg = poseGraciela(t, pa); graciela.poner(pg);
    celG.visible = true; celG.scale.setScalar(1.45); pg.manoI = alOido(graciela, celG, 1, 0.12, 0.17, 0.12); pg.codoI = [1, -0.2, -0.3]; graciela.poner(pg); alOido(graciela, celG, 1, 0.12, 0.17, 0.12);
  }
  // ---- la vereda (P2, P5, Q2, Q5 arriba) ----
  if (sp && sp[0] === "cal") {
    hector.raiz.visible = true; const ph = poseHector(t, pa); hector.poner(ph);
    celH.visible = true; celH.scale.setScalar(1.5); ph.manoD = alOido(hector, celH, -1, 0.14, 0.18, 0.12); ph.codoD = [-1, -0.2, -0.3]; hector.poner(ph); alOido(hector, celH, -1, 0.14, 0.18, 0.12);
  }
  // ---- cámara ----
  if (!sp) ponerCam(cp, t);
  const ins = INS[pa];
  if (ins) {
    ins.cel.visible = true; ins.cel.scale.setScalar(1.25); ins.cel.position.copy(ins.p); ins.cel.rotation.set(...ins.r); ins.cel.updateMatrixWorld(true); ins.mano.visible = true;
    if (ins.fondo === "ofi") mateM.visible = true;
    camPantalla(ins.cel, V3(0, 0, 0.0075), V3(0, 0, 1), 0.172 * 1.25, 0.6, 36, t, 0.03 * (1 - eo(sg(t, pl[1], pl[1] + 0.45))), 0.006);
  }
  if (pa === "Q4m") {
    monitor.updateMatrixWorld(true);
    const u = eio(sg(t, pl[1], pl[1] + 0.45));
    camPantalla(monitor, monitor.userData.centro.clone(), V3(0, 0, 1), MON.W / (1080 / 1920), lerp(0.9, 0.96, u), 40, t, 0, 0);
  }
  if (sp) { ponerCamX(camA, cA); ponerCamX(camB, cB); camera.position.set(0, 0, 0); camera.fov = 50; camera.aspect = 1080 / 1920; camera.updateProjectionMatrix(); camera.lookAt(0, 0, -1); }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano((sp ? (p === hector || p === graciela ? camA : camB) : camera).position);
  bigoteSegunCamara(sp ? camB : camera);

  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROTU) ROTU[k].visible = false;
  for (const n of NOTIS) n.visible = false;
  ponerCostura(false);
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti, m = 0.75) => (t < ti ? 0 : m + (1 - m) * bk(sg(t, ti, ti + 0.18)));
    const di = (k, per, ti, fin, orden = 1, dx = 0, minY = 250, maxY = 1650, sobre = 110, m = 0.75) => { if (t >= ti - 0.04 && t < fin) hablar(GL[k], per, ent(ti - 0.04, m), orden, dx, minY, maxY, sobre); };
    const dos = (k, per, ti, corte, fin, orden = 1, dx = 0, minY = 250, maxY = 1650, sobre = 110) => { if (t < ti + corte - 0.04) di(k + "a", per, ti, fin, orden, dx, minY, maxY, sobre); else di(k, per, ti + corte, fin, orden, dx, minY, maxY, sobre, 1); };
    const fijo = (k, x, y, ti, fin, obj = null) => { if (t >= ti - 0.04 && t < fin) ponerGlobo(GL[k], x, y, ent(ti - 0.04), obj, 1); };
    const rot = (k, y, ti, fin) => { if (t >= ti && t < fin) ponerGlobo(ROTU[k], 540, y, ent(ti), null, 2); };
    if (sp) {
      PROY = [camA, 0];
      const minA = pa === "P1" ? 300 : 210;
      if (pa === "P1") di("g1", graciela, T.g1, T.p2, 1, 0, minA, 930);
      if (pa === "Q1") di("g1b", graciela, T.g1b, T.q1n, 1, 0, minA, 930);
      if (pa === "P2") di("h1", hector, T.h1, T.p3, 1, 0, minA, 930);
      if (pa === "Q2") di("h1b", hector, T.h1b, T.q2r, 1, 0, minA, 930);
      if (pa === "P5") dos("h2", hector, T.h2, CORTE.h2, P1, 1, 0, 210, 930);
      if (pa === "Q5") { di("h2b", hector, T.h2b, T.r6 - 0.04, 1, 0, 210, 930); di("h3", hector, T.h3, T.c, 1, 0, 210, 930); }
      PROY = [camB, 1];
      if (pa === "P1") dos("n1", nico, T.n1, CORTE.n1, T.p2, 1, 0, 990);
      if (pa === "P2") di("n2", nico, T.n2, T.p3, 1, 0, 990);
      if (pa === "Q5") di("r6", ruben, T.r6, T.c, 1, 0, 990);
      PROY = null;
      ponerCostura(true);
      if (pa === "P5") rot("precio", 1560, T.rotPrecio, P1);
    }
    if (pa === "P3") {
      di("r1", ruben, T.r1, T.p4, 1, 0, 230);
      NOTIS.forEach((n, i) => { const ti = T["not" + (i + 1)]; if (t >= ti) ponerGlobo(n, 540, 1180 + i * 175, ent(ti), null, 2); });
    }
    if (pa === "P4") dos("r2", ruben, T.r2, CORTE.r2, T.p4g, 1, 0, 230);
    if (pa === "P4g") { fijo("r3", 540, 300, T.r3, T.p4n); if (t < T.rotHec) rot("desc", 1450, T.rotDesc, T.rotHec); else rot("hec", 1520, T.rotHec, T.p4n); }
    if (pa === "P4n") di("n3", nico, T.n3, T.p5, 1, 0, 230);
    if (pa === "Q1n") { fijo("n4", 540, 290, T.n4, T.q1r); rot("tope", 1700, T.rotTope, T.q1r); }
    if (pa === "Q1r") rot("decides", 1700, T.rotDecides, T.q2);
    if (pa === "Q2r") rot("contra", 1700, T.q2r + 0.1, T.q2b);
    if (pa === "Q2b") di("r4", ruben, T.r4, T.q2c, 1, 0, 230);
    if (pa === "Q2c") rot("contra", 1700, T.q2c - 0.5, T.q4);
    if (pa === "Q4") dos("r5", ruben, T.r5, CORTE.r5, T.q4m, 1, 0, 230);
    if (pa === "Q4n") di("n5", nico, T.n5, T.q5, 1, 0, 230);
  }
  // ---- pasadas: el 3D (capa 0), las tarjetas pegadas a la cámara (capa 1) ----
  const tarjetas = () => { const bg = scene.background; scene.background = null; renderer.autoClear = false; camera.layers.set(1); renderer.clearDepth(); renderer.render(scene, camera); camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg; };
  if (sp) {
    renderer.setScissorTest(true);
    ponerLuces(sp[0]); scene.background = new THREE.Color(FONDO[sp[0]]);
    for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camA.position);
    bigoteSegunCamara(camA);
    renderer.setViewport(0, 960, 1080, 960); renderer.setScissor(0, 960, 1080, 960); renderer.render(scene, camA);
    ponerLuces(sp[1] === "dep" ? "dep" : "ofi"); scene.background = new THREE.Color(FONDO[sp[1]]);
    for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camB.position);
    bigoteSegunCamara(camB);
    renderer.setViewport(0, 0, 1080, 960); renderer.setScissor(0, 0, 1080, 960); renderer.render(scene, camB);
    renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
    tarjetas();
  } else {
    const lz = ins ? ins.fondo : lugar;
    ponerLuces(lz); scene.background = new THREE.Color(FONDO[lz]);
    camera.layers.set(0); renderer.render(scene, camera); camera.layers.enableAll();
    tarjetas();
  }
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
