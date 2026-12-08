// ---------- luces por lugar ----------
function ponerLuces(lug) {
  for (const l of [solOf, cieloOf, rellenoOf]) l.visible = lug === "of";
  for (const l of [solPT, cieloPT, hallL]) l.visible = lug === "pt";
  for (const l of [solCA, cieloCA]) l.visible = lug === "ca";
}
const INSERTOS = ["P2i", "Q1i", "Q1bi", "Q1be", "Q2i", "Q2si", "Q4i"];
const CAMQ3 = () => {
  const ancho = C_P1(0), cerca = [PTX - 0.12, 1.86, 2.5, PTX + 0.0, 1.72, 0.3, 36], ancho2 = [PTX - 0.3, 1.55, 4.0, PTX - 0.05, 1.3, 0.2, 46];
  return [[T.q3, ...ancho], [T.levanta, ...ancho], [T.d5 + 0.32, ...cerca], [T.abre2 - 0.05, ...cerca], [T.entran + 0.4, ...ancho2], [T.q4, ...ancho2]];
};
const llaveroEnMano = (ll, per, mira, t) => {
  const h = manoW(per, 1); ll.position.copy(h).add(V3(0, 0.035, 0));
  const d = mira.clone().sub(ll.position); ll.rotation.set(0, Math.atan2(d.x, d.z), Math.sin(t * 3.1) * 0.05);
};
function renderAt(tIn) {
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lug = LUGAR(pa), p1 = t < P1;
  const portada = VERM === "portada";
  ponerLuces(lug);
  scene.background = new THREE.Color(lug === "of" ? 0x16243d : 0xcfe3ee);
  OF.visible = lug === "of"; PT.visible = lug === "pt"; CA.visible = lug === "ca";
  // ---- pantallas ----
  dibujarPantD(t); dibujarPantR(t); dibujarPantT(t); dibujarMS(t);
  // ---- el portal: se abre desde adentro (P5) y en el Q3 ----
  { const a = p1 ? (t >= T.abre ? 1.25 * eio(sg(t, T.abre, T.abre + 0.5)) : 0) : (t >= T.abre2 ? 1.25 * eio(sg(t, T.abre2, T.abre2 + 0.5)) : 0); hojaD.rotation.y = -a; hojaI.rotation.y = 0; }
  // ---- el tablero: la PTC-07 está en su gancho cuando la cuelga Romina (vie 18:30) hasta que la retira Diego, y desde que la
  //      devuelve; PCA-03 (Romina) y CEN-11 (Silvana) están afuera ----
  llaveTab[21].visible = false; llaveTab[6].visible = false;
  llaveTab[I_PTC].visible = (t >= T.cuelga && t < T.saca) || t >= T.pip;
  // ---- personajes ----
  const poses = [[silvana, poseSilvana], [diego, poseDiego], [romina, poseRomina], [ana, poseAna], [martin, poseMartin], [ramon, poseRamon]];
  for (const [per, f] of poses) {
    const pr = f(t, pa);
    per.raiz.visible = !!pr;
    if (pr) { per.poner({ x: pr.x, y: pr.y, z: pr.z, giro: pr.giro, t }); per.poner({ ...callada(pr), t }); }
  }
  if (["P2i", "Q1bi", "Q1be"].includes(pa)) romina.raiz.visible = false;
  if (pa === "Q1i") diego.raiz.visible = false;
  if (pa === "Q4i") silvana.raiz.visible = false;
  sillaS.visible = true;
  scene.updateMatrixWorld(true);
  // ---- utilería ----
  llavero1.visible = false; llavero2.visible = false; llavePTC.visible = false; celD.visible = false; celR.visible = false; carpeta.visible = false; escoba.visible = false;
  const vis = (per) => per.raiz.visible || INSERTOS.includes(pa);
  if (lug === "ca" && vis(romina)) {
    const ll = p1 ? llavero1 : llavero2; ll.visible = true; llaveroEnMano(ll, romina, V3(PRO.x + 0.55, 1.5, 3.2), t);
    if (!p1 && t >= T.q1be) ll.position.y += 0.0;
    const hI = manoW(romina, 0); celR.visible = pa !== "Q1be"; celR.position.copy(hI).add(V3(0.0, 0.05, 0.03));
    celR.lookAt(V3(PRO.x + 0.3, 2.0, 2.6)); if (t >= T.vibra && t < T.vibra + 0.4) celR.position.x += Math.sin(t * 90) * 0.004;
  }
  if (lug === "pt" && p1 && romina.raiz.visible) { llavero1.visible = true; llaveroEnMano(llavero1, romina, V3(PTX + 0.3, 1.4, 4.2), t); }
  if (lug === "pt" && p1 && pa === "P3" && t < T.p3 + 0.55) { const c = diego.cabeza.localToWorld(V3(-0.27, 0.12, 0.06)); celD.visible = true; celD.position.copy(c); diego.raiz.getWorldQuaternion(_q); celD.quaternion.copy(_q); celD.rotateY(-Math.PI / 2); celD.rotateX(-0.2); }
  if (pa === "Q1" || pa === "Q1i") { celD.visible = true; celEnManos(celD, diego, cabezaW(diego).add(V3(0, 0.05, 0.12)), 0.06, 0.05); }
  if (ana.raiz.visible) { const a = manoW(ana, 0), b = manoW(ana, 1); carpeta.visible = true; carpeta.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(0, 0.03, 0)); ana.cuerpo.getWorldQuaternion(_q); carpeta.quaternion.copy(_q); carpeta.translateZ(0.03); carpeta.rotateX(-0.12); }
  if (ramon.raiz.visible) { const h = manoW(ramon, 1); escoba.visible = true; escoba.position.copy(h).add(V3(0, -0.85, 0.0)); ramon.raiz.getWorldQuaternion(_q); escoba.quaternion.copy(_q); escoba.rotateZ(-0.1); escoba.rotateY(0.6); }
  // la PTC-07 en la mano: Romina (Q2, hasta que la cuelga), Diego (Q2s desde que la saca, Q3, Q4)
  { let per = null;
    if ((pa === "Q2" || pa === "Q2i") && t < T.cuelga) per = romina;
    else if ((pa === "Q2s" || pa === "Q2si") && t >= T.saca) per = diego;
    else if (lug === "pt" && !p1) per = diego;
    else if ((pa === "Q4" || pa === "Q4d") && t < T.pip) per = diego;
    if (per && per.raiz.visible) { const h = manoW(per, 1); llavePTC.visible = true; llavePTC.position.copy(h).add(V3(0, 0.03, 0)); const d = camera.position.clone().sub(h); llavePTC.rotation.set(0, Math.atan2(d.x, d.z), Math.sin(t * 4) * 0.06); }
  }
  scene.updateMatrixWorld(true);
  // ---- cámara ----
  if (pl[2]) ponerCam(catmull(pl[2], t), t);
  if (pa === "P1") ponerCam(catmull([[0, ...C_P1(0)], [T.d1, ...C_P1(0.5)], [T.p2, ...C_P1b(1)]], t), t);
  if (pa === "Q3") ponerCam(catmull(CAMQ3(), t), t);
  if (portada) ponerCam([PTX - 0.32, 1.95, 4.3, PTX - 0.22, 1.05, 0.6, 44], t, true);
  const ins = (obj, centro, alto, llena, fov, t0, t1, empuje = 0.12, dy = 0) => {
    obj.updateMatrixWorld(true);
    const { v, up } = vistaPantalla(obj, centro, V3(0, 0, 1), alto, llena, fov, dy);
    const k = eo(sg(t, t0, t1)), v2 = v.slice(); for (const j of [0, 1, 2]) v2[j] += (v[j] - v[j + 3]) * empuje * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  };
  if (pa === "P2i") ins(llavero1.userData.pc.userData.et, V3(0, 0, 0), ET.H, 0.22, 30, T.p2i, T.p2b, 0.22);
  if (pa === "Q1be") ins(llavero2.userData.pc.userData.et, V3(0, 0, 0), ET.H, 0.22, 30, T.q1be, T.q1bf, 0.22);
  if (pa === "Q1i") ins(celD, V3(0, 0, 0.007), 0.18, 0.78, 40, T.q1i, T.q1i + 0.4, 0.1);
  if (pa === "Q1bi") ins(celR, V3(0, 0, 0.007), 0.18, 0.78, 40, T.q1bi, T.q1bi + 0.4, 0.1);
  if (pa === "Q2i" || pa === "Q2si") ins(tablet, tablet.userData.centro, tablet.userData.H, 0.74, 40, pl[1], pl[1] + 0.4, 0.1);
  if (pa === "Q4i") ins(monS, monS.userData.centro, MS.H, 0.76, 40, T.q4i, T.q4i + 0.45, 0.1);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const g of [...Object.values(ROT), COMV]) g.visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2) && !portada) tarjetas(t, pa);
  renderer.render(scene, camera);
}
function tarjetas(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const vivo = (a, len, b = Infinity) => t >= a - 0.04 && t < Math.min(b, a + len + 0.12);
  const dos = (ga, gb, per, t0, tb, len, dx = 0, minY = 250) => { if (!vivo(t0, len)) return; const g = t < tb ? ga : gb; hablar(g, per, t < tb ? ent(t0 - 0.04) : 1, 2, dx, minY); };
  const arriba = (g, t0, len, y = 330, b = Infinity) => { if (vivo(t0, len, b)) ponerGlobo(g, 540, y, ent(t0 - 0.04), null, 2); };
  // ---- parte 1 ----
  if (pa === "P1") {
    const minY = t < T.d1 + 0.5 ? 450 : 250;
    if (vivo(T.a1, LEN.a1, T.d1 - 0.02)) hablar(GL.a1, ana, t < 0.05 ? 1 : 1, 2, -40, minY);
    dos(GL.d1a, GL.d1, diego, T.d1, T.yaViene, LEN.d1, 30, minY);
    if (t >= T.rotR) { ponerGlobo(ROT.rotR, 560, 1560, ent(T.rotR), null, 3); ponerGuia(GUIAS[0], 840, 1560, 1110, 1500, sg(t, T.rotR, T.rotR + 0.2)); }
  }
  if (pa === "P2") dos(GL.r1a, GL.r1, romina, T.r1, T.pc, LEN.r1, -60, 250);
  if (pa === "P2i") arriba(GL.r1, T.r1, LEN.r1, 320);
  if (pa === "P2b") {
    if (vivo(T.d2, LEN.d2, T.r2 - 0.02)) { const [cx, cy] = objPx(celR, V3(0, 0.09, 0.01)); ponerGlobo(GL.d2, cx + 120, cy - 230, ent(T.d2 - 0.04), [cx, cy - 20], 2); }
    if (vivo(T.r2, LEN.r2)) hablar(GL.r2, romina, ent(T.r2 - 0.04), 2, -40, 250);
  }
  if (pa === "P3") {
    if (vivo(T.a2, LEN.a2)) hablar(GL.a2, ana, ent(T.a2 - 0.04), 2, 40, 250);
    if (t >= T.rotMA) ponerGlobo(ROT.ma, 540, 1700, ent(T.rotMA), null, 3);
  }
  if (pa === "P4") { dos(GL.r3a, GL.r3, romina, T.r3, T.yEllos, LEN.r3, -40, 250); if (vivo(T.d3, LEN.d3)) hablar(GL.d3, diego, ent(T.d3 - 0.04), 2, 0, 250); }
  if (pa === "P4r" && vivo(T.r4, LEN.r4)) hablar(GL.r4, romina, ent(T.r4 - 0.04), 2, 0, 250);
  if (pa === "P4d" && vivo(T.d4, LEN.d4 + 0.2)) hablar(GL.d4, diego, ent(T.d4 - 0.04), 2, 0, 250);
  if (pa === "P4g") { if (t >= T.rotP) ponerGlobo(ROT.p1, 540, 1430, ent(T.rotP), null, 3); if (t >= T.rotP2) ponerGlobo(ROT.p2, 540, 1680, ent(T.rotP2), null, 3); }
  if (pa === "P5" && vivo(T.ra, LEN.ra)) hablar(GL.raA, ramon, ent(T.ra - 0.04), 2, 0, 250);
  if (pa === "P5b") { if (vivo(T.ra, LEN.ra)) hablar(t < T.yoTengo ? GL.raA : GL.ra, ramon, 1, 2, 0, 250); if (t >= T.rotC) ponerGlobo(ROT.c, 540, 1720, ent(T.rotC), null, 3); }
  if (pa === "P5c" && t >= T.rotC) ponerGlobo(ROT.c, 540, 1720, 1, null, 3);
  // ---- parte 2 ----
  if (pa === "Q1i") { arriba(GL.d1c, T.d1c, LEN.d1c + 0.3, 330); if (t >= T.rotQ1) ponerGlobo(ROT.q1, 540, 1760, ent(T.rotQ1), null, 3); }
  if (pa === "Q1be") arriba(GL.r5a, T.r5, LEN.r5, 330);
  if (pa === "Q1bf") { if (vivo(T.r5, LEN.r5)) hablar(GL.r5, romina, 1, 2, -40, 250); }
  if ((pa === "Q2i" || pa === "Q2s" || pa === "Q2si") && t >= T.rotQ2) ponerGlobo(ROT.q2, 540, 1760, ent(T.rotQ2), null, 3);
  if (pa === "Q3") { if (vivo(T.a1b, LEN.a1, T.d5 - 0.02)) hablar(GL.a1b, ana, ent(T.a1b - 0.04), 2, -40, 250); if (vivo(T.d5, LEN.d5 + 0.25)) hablar(GL.d5, diego, ent(T.d5 - 0.04), 2, 60, 250); }
  if (pa === "Q4" && vivo(T.r4b, LEN.r4)) hablar(GL.r4b, romina, ent(T.r4b - 0.04), 2, -40, 250);
  if (pa === "Q4d") dos(GL.d6a, GL.d6, diego, T.d6, T.lunes, LEN.d6, 0, 250);
  if (pa === "Q4i" && t >= T.comV) ponerGlobo(COMV, 540, 1770, ent(T.comV), null, 3);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
