// =====================================================================================================
// RENDER
// =====================================================================================================
function luces(alReves) {
  cielo.color.set(0xfffdf4); cielo.groundColor.set(0x8f8d80); cielo.intensity = 1.85; relleno.intensity = 0.8; sol.intensity = 2.0; sol.color.set(0xfff3dd);
  const z = alReves ? -1 : 1; sol.position.set(-2.4, 5.6, alReves ? -1.6 : 3.4); sol.target.position.set(0.1, 0.9, alReves ? 2.4 : -0.2); relleno.position.set(1.5, 2.6, 8 * z); relleno.target.position.set(0, 1.2, 0); sol.target.updateMatrixWorld(); relleno.target.updateMatrixWorld();
}
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0]; const pa = planoActual, ins = pl[2] === null, p2 = t >= P2;
  const esta = (...l) => l.includes(pa), puerta = pa === "Q4g";
  luces(puerta); dibujarInterfaz(t);
  // ---- quién está ----
  const V = {
    gerardo: esta("P1", "P2g", "P2r", "P4t", "P4c", "Q1", "Q5"),
    bruno: !LIMPIO && esta("P1", "P1q", "P2r", "P3b", "P4", "P4t", "Q1", "Q2b", "Q4m"),
    ines: esta("P2i", "P3", "P4t", "Q3", "Q4m", "Q5i", "C"), graciela: puerta,
    coco: !esta("P1q", "P2n", "P3", "P3b", "P3c", "P4", "Q2b", "Q3", "Q4g") && !ins,
  };
  gerardo.raiz.visible = V.gerardo; bruno.raiz.visible = V.bruno; ines.raiz.visible = V.ines; graciela.raiz.visible = mora.raiz.visible = V.graciela; coco.raiz.visible = V.coco;
  FAC.visible = puerta; MOSTR.visible = !puerta; CARTELM.visible = !LIMPIO && !puerta && !esta("Q2", "C"); { let s = 0; for (const [a, b] of [[T.p3, T.p4], [T.q3, T.q3t]]) if (t >= a && t < b) s = 0.13 * Math.sin((t - a) * 3.1) * Math.exp(-(t - a) * 0.12); LAZOG.rotation.z = s; }
  // ---- poses ----
  SOP.visible = p2 && !puerta && !esta("Q3", "C", "Q2b"); { const b = esta("Q1", "Q5i", "Q4m"); SOP.position.set(pa === "Q5i" ? 0.2 : b ? 0.36 : 0.45, MOS.alto, b ? 0.2 : 0.14); } TABM.visible = p2 && !puerta && !esta("Q2b", "Q3", "Q5i", "C"); SOP.updateMatrixWorld(true);   // en Q1 y Q5i, apoyado en la mesada: no tapa la boca de nadie
  if (V.gerardo) gerardo.poner(poseGerardo(t));
  if (V.bruno) bruno.poner(poseBruno(t));
  if (V.ines) ines.poner(poseInes(t));
  if (V.coco) ponerPerro(coco, poseCoco(t));
  if (V.graciela) { const pose = poseGraciela(t); graciela.poner(pose); graciela.raiz.updateMatrixWorld(true); const c = graciela.cuerpo.localToWorld(V3(0.1, 0.17, 0.27)); ponerPerro(mora, { x: c.x, y: c.y, z: c.z, giro: pose.giro + 0.15, sentado: 1, cola: 0.8, orejas: 0.7, cejas: 0.4, jadeo: 0, ojos: { abiertos: 1 }, cabeza: { giro: 0.05, asiente: -0.02, ladea: 0.1 * Math.sin(t * 3) }, t }); }
  // ---- objetos ----
  cartelP.material.map = p2 ? CART2 : CART1;
  MIGA.visible = !p2 && pa !== "P4c" && pa !== "P4s"; MIGAS.visible = !LIMPIO && !p2 && !esta("P1k", "P4s", "P4c", "P4t");
  PED.visible = !LIMPIO && esta("P1", "P2n", "P2g", "P2i", "P2r", "P3b"); PED.scale.setScalar(1);
  if (pa === "P3b") { const m = manoMundo(bruno, "I", _a), g = Math.PI * eio(sg(t, T.p3b + 0.12, T.p3b + 0.5)); PED.position.copy(m).add(V3(-0.035, 0.115, 0.035)); PED.rotation.set(-0.12, g - 0.12, 0); PED.scale.setScalar(1.12); }
  else { PED.position.copy(PEDP); PED.rotation.set(-PEDI, 0, 0.12); }
  CARTON.visible = esta("P4", "P4s"); if (pa === "P4") { const m = manoMundo(bruno, "I", _a); CARTON.position.copy(m).add(V3(-0.13, 0.1, 0.03)); CARTON.rotation.set(-0.12, -0.05, 0.04); } else { CARTON.position.copy(TAR); CARTON.rotation.set(-Math.PI / 2, 0, 0.05); }
  SELLO.visible = pa === "P4s"; if (SELLO.visible) {
    CARTON.updateMatrixWorld(true); const sl = (i) => { const [cx, cy] = selloEn(Math.max(0, Math.min(8, i))); return CARTON.localToWorld(V3((cx / KW - 0.5) * CAR_W, (0.5 - cy / KH) * CAR_H, 0.004)).clone(); };
    let i = T.tac.filter((a) => t >= a).length;   // va hacia el casillero i
    const t0 = i === 0 ? T.p4s - 0.05 : T.tac[i - 1], t1 = i > 8 ? T.p4t : T.tac[i], u = sg(t, t0, t1), a = i === 0 ? sl(0).add(V3(-0.05, 0.16, 0.12)) : sl(i - 1), b = i > 8 ? sl(8).add(V3(0.12, 0.13, 0.12)) : sl(i);
    SELLO.position.copy(a).lerp(b, i > 8 ? eio(sg(u, 0.12, 0.9)) : eio(sg(u, 0.18, 0.86))); if (i > 0 && i < 9) SELLO.position.y += Math.min(0.085, 0.35 * (t1 - t0)) * Math.sin(Math.min(1, u * 1.02) * Math.PI); SELLO.rotation.set(0.0, 0, 0);
  }
  CARTONB.visible = pa === "P4c"; CARTONB.position.set(0.012, -0.122, 0.082); CARTONB.rotation.set(-0.12, 0, 0.07);
  {
    const c = SOMB.coco, L = V.coco && !esta("P4t"); c.visible = L; if (L) { const ech = esta("Q2", "Q5"); c.position.x = coco.raiz.position.x + (ech ? 0.05 : 0); c.position.z = coco.raiz.position.z + 0.02; c.rotation.y = coco.raiz.rotation.y; c.scale.set(0.46, ech ? 0.95 : 0.74, 1); }
    const q = SOMB.sop; q.visible = SOP.visible; q.position.x = SOP.position.x + 0.015; q.position.z = SOP.position.z + 0.01; q.rotation.y = SOP.rotation.y; q.scale.set(0.34, 0.3, 1);
    SOMB.ped.visible = PED.visible && pa !== "P3b"; SOMB.ped.position.x = PEDP.x + 0.01; SOMB.ped.position.z = PEDP.z; SOMB.ped.scale.set(0.27, 0.22, 1);
    SOMB.car.visible = pa === "P4s"; SOMB.car.position.x = TAR.x; SOMB.car.position.z = TAR.z + 0.008; SOMB.car.scale.set(0.5, 0.34, 1);
  }
  { let s = 0; if (t >= T.q4g && t < T.q4g + 1) s = Math.sin((t - T.q4g) * 26) * 0.5 * (1 - (t - T.q4g)); CAMPA.rotation.z = s; }
  // ---- cámara ----
  if (pa === "P4c" || pa === "P3" || pa === "Q3") pl[2].suave = true;
  if (!ins) ponerCam(catmull(pl[2], t), t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  // ---- insertos ----
  const INS = { Q1i: INS_W, Q2p: INS_W, Q3t: INS_T, Q4: INS_G }[pa];
  for (const I of INSERTOS) I.g.visible = I === INS;
  if (INS) { ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t); camera.updateMatrixWorld(true); const esc = lerp(1.0, 1.03, eo(sg(t, pl[1], pl[1] + 1.4))); const ch = INS === INS_W ? 0.87 : 1; INS.g.position.set(0, ch < 1 ? -62 * halfK() : 0, -1); INS.g.scale.setScalar(halfK() * PXK * esc * ch); }
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- tarjetas ----
  AVISOS.length = 0; for (const k in GL) GL[k].visible = false; for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) tarjetas(t);
  renderer.render(scene, camera);
}
const GUIA1 = crearGuia(), GUIAS = [GUIA1];
function tarjetas(t) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const pa = planoActual;
  const habla = (g, per, t0, dx = 0, dy = 0) => { if (t >= t0) hablar(g, per, ent(t0), 1, dx, dy); };
  if (pa === "P1") { if (t < T.b2 - 0.04) ponerGlobo(GL.hora, 800, 450, 1, null); else ponerGlobo(GL.hora, 350, 230, 1, null); if (t < T.b2 - 0.04) { if (t >= T.g1) { const [x, y] = coronillaPx(gerardo); ponerGlobo(GL.g1, 290, 505, ent(T.g1), [x, y + 6], 1); } } else if (t < T.g3 - 0.1) habla(GL.b2, bruno, T.b2); else habla(GL.g3, gerardo, T.g3); }
  if (pa === "P1q") habla(GL.b4, bruno, T.b4);
  if (pa === "P2n") { ponerGlobo(GL.b5, 540, 330, ent(T.b5), null, 1); const tl = T.p2n + 0.38; if (t >= tl) { const [hx, hy] = objPx(PED, V3(0.03, -0.035, 0.004)); ponerGuia(GUIA1, 700, 1440, hx, hy, eo(sg(t, tl, tl + 0.18))); ponerGlobo(GL.eti, 700, 1510, ent(tl + 0.06), null, 2); } }
  if (pa === "P2g") habla(GL.g6, gerardo, T.g6);
  if (pa === "P2i") { if (t < T.i7 + LEN.i7 + 0.22) habla(GL.i7, ines, T.i7); else if (t >= T.i8) { const m = T.i8 + 1.24; if (t < m) habla(GL.i8a, ines, T.i8); else hablar(GL.i8, ines, 0.9 + 0.1 * bk(sg(t, m, m + 0.16))); } }
  for (const [pl, t0, tp, a, b] of [["P3", T.i9, T.pan, GL.i9a, GL.i9b], ["Q3", T.i9b, T.panb, GL.i9a2, GL.i9b2]]) if (pa === pl) { if (t < tp - 0.05) habla(a, ines, t0); else if (t >= tp + 0.1) ponerGlobo(b, 540, 1560, ent(tp + 0.1), null, 1); }
  if (pa === "P3b") habla(GL.b10, bruno, T.b10);
  if (pa === "P3c") { const n = T.ren.filter((a) => t >= a).length, g = T.ren[2]; if (n) { const G = [GL.plata1, GL.plata2, GL.plata][n - 1]; renglonesEn(G, REN_P.slice(0, n), n); ponerGlobo(G, 540, [1308, 1355, 1470][n - 1], n === 1 ? ent(T.ren[0]) : 1 + 0.06 * Math.sin(sg(t, T.ren[n - 1], T.ren[n - 1] + 0.2) * Math.PI), null, 2); } }
  if (pa === "P4") habla(GL.b11, bruno, T.b11);
  if (pa === "P4t" && t >= T.nam) ponerGlobo(GL.nam, 780, 420, 0.8 + 0.25 * bk(sg(t, T.nam, T.nam + 0.12)), null, 1);
  if (pa === "P4c") habla(GL.g12, gerardo, T.g12, -40, -50);
  if (pa === "Q1") { ponerGlobo(GL.hora2, 540, 230, 1, null); const [gx, gy] = coronillaPx(gerardo); if (t < T.b2b - 0.04) { if (t >= T.g1b) ponerGlobo(GL.g1b, 290, 405, ent(T.g1b), [gx, gy + 6], 1); } else if (t < T.g14 - 0.04) habla(GL.b2b, bruno, T.b2b); else ponerGlobo(GL.g14, 340, 372, ent(T.g14), [gx, gy + 6], 1); }
  if (pa === "Q1i") ponerGlobo(GL.rq1, 540, 312, ent(T.rq1), null, 1);
  if (pa === "Q2b") habla(GL.b4b, bruno, T.b4b);
  if (pa === "Q4g") habla(GL.gr17, graciela, T.gr17);
  if (pa === "Q4m") { if (t >= T.rq4) { const n = t < T.siete ? 6 : 7, [cx, cy] = objPx(CARTELM); renglonesEn(GL.rq4, REN_V(n), n); ponerGlobo(GL.rq4, cx, cy, n === 6 ? ent(T.rq4) : 1 + 0.06 * Math.sin(sg(t, T.siete, T.siete + 0.22) * Math.PI), null, 2); } }
  if (pa === "Q5") habla(GL.g18, gerardo, T.g18);
  if (pa === "Q5i") { if (t < T.i19 + LEN.i19 + 0.18) habla(GL.i19, ines, T.i19); else if (t >= T.i20) { const m = T.i20 + 1.12; if (t < m) habla(GL.i20a, ines, T.i20); else hablar(GL.i20, ines, 0.9 + 0.1 * bk(sg(t, m, m + 0.16))); } }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice() }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
