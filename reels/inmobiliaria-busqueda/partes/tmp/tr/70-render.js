// el celular en la mano de un personaje: entre las dos manos, mirando a `mira`
function celEnManos(cel, per, mira, alto = 0.07, adelante = 0.07) {
  per.raiz.updateMatrixWorld(true);
  const a = per.brazos[0].mano.getWorldPosition(new THREE.Vector3()), b = per.brazos[1].mano.getWorldPosition(new THREE.Vector3());
  cel.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(0, alto, 0));
  cel.position.add(mira.clone().sub(cel.position).setY(0).normalize().multiplyScalar(adelante));
  cel.lookAt(mira);
}
const cabezaW = (per) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.25, 0.1)); };
// cada boca se mueve solo con su voz: el que no habla queda con la boca cerrada (la sonrisa muy alta se dibuja abierta)
function callada(pr) { if (pr.boca && !((pr.boca.abierta ?? 0) > 0.02)) pr.boca = { ...pr.boca, abierta: 0, sonrisa: Math.min(pr.boca.sonrisa ?? 0, 0.6) }; else if (pr.boca) pr.boca = { ...pr.boca }; return pr; }
const manoW = (per, i) => per.brazos[i].mano.getWorldPosition(new THREE.Vector3());
const _q = new THREE.Quaternion(), _e = new THREE.Euler();
// el post-it de Agustina: en el taco → en la mano → pegado en el monitor → se despega y cae → (P6) en los dedos de Diego
function ponerPostitAg(t, pa) {
  const g = postitAg; g.visible = false;
  const mat0 = g.children[0].material;
  const tex = t >= T.p6 && t < P1 ? texAgPelusa : texAg; if (mat0.map !== tex) { mat0.map = tex; mat0.needsUpdate = true; }
  if (t >= P1) return;
  monS.updateMatrixWorld(true);
  const enMonitor = () => { g.position.copy(lugarAgW()); monS.getWorldQuaternion(_q); g.quaternion.copy(_q); g.rotateZ(0.08); };
  if (t < T.rip) { g.visible = true; g.position.copy(tacoTop()); g.rotation.set(-Math.PI / 2, 0, 0.25); g.rotation.order = "YXZ"; g.rotation.set(-Math.PI / 2, 0.25, 0); return; }
  if (t < T.pega) {
    const u = sube2(t, T.rip, T.pega), h = manoW(silvana, 1);
    const a = tacoTop(), b = lugarAgW(); g.visible = true;
    g.position.copy(u < 0.12 ? a.clone().lerp(h, u / 0.12) : h.clone().add(V3(0, -0.01, 0.0)).lerp(b, sube2(u, 0.75, 1)));
    const qa = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0.25, 0, "YXZ")); monS.getWorldQuaternion(_q); const qb = _q.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0.08)));
    g.quaternion.copy(qa).slerp(qb, sube2(u, 0.1, 0.8)); return;
  }
  if (t < T.cae) { g.visible = true; enMonitor(); return; }
  if (t < T.cae + 0.75) {
    // se despega (gira sobre su borde de arriba) y cae planeando en zigzag hacia ella, detrás del escritorio
    const u = sg(t, T.cae, T.cae + 0.75), L = monS.userData.lugarAg;
    const loc = V3(L.x + Math.sin(u * 9) * 0.05, L.y - 0.04 - 0.62 * u * u, L.z + 0.04 + 0.42 * u);
    g.visible = true; g.position.copy(mundo(monS, loc)); monS.getWorldQuaternion(_q); g.quaternion.copy(_q); g.rotateX(-0.4 - 1.1 * u); g.rotateZ(0.08 + Math.sin(u * 9) * 0.6);
    return;
  }
  if (t >= T.p6 && diego.raiz.visible) {
    // entre dos dedos de Diego, de frente a la cámara
    const h = manoW(diego, 1); g.visible = true; g.position.copy(h.add(V3(0.0, 0.055, 0.03)));
    g.quaternion.copy(camera.quaternion); g.rotateZ(-0.12);
  }
}
const INS_MS = ["P1i", "P2", "Q1i", "Q2i"];
function renderAt(tIn) {
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual;
  const portada = VERM === "portada";
  const lugar = ["Q3", "Q3i", "Q3b"].includes(pa) ? "pa" : "of";
  ponerLuces(lugar);
  scene.background = new THREE.Color(lugar === "of" ? 0x16243d : 0xdfe9ec);
  OF.visible = lugar === "of"; PA.visible = lugar === "pa";
  // ---- pantallas y objetos ----
  dibujarPantS(t); dibujarMS(t);
  if (lugar === "pa") dibujarPantA(t);
  const p1 = t < P1;
  // el monitor de Silvana: mira hacia ella; en la parte 2, al cargar la propiedad, gira hacia la cámara y queda así
  monS.rotation.y = !p1 && t >= T.q2b - 0.35 ? lerp(MS.ry, 0.5, sube2(t, T.q2b - 0.35, T.q2b - 0.02)) : MS.ry;
  // los post-its del marco: los de octubre en la parte 1; los del montaje aparecen con pop; en la parte 2, ninguno
  for (const [g, desde] of PIT) { g.visible = p1 && (desde < 0 || t >= desde); if (g.visible && desde >= 0) g.scale.setScalar(lerp(1.5, 1, eo(sg(t, desde, desde + 0.12)))); }
  // la ficha protagonista: aparece cuando Diego la pega (P3b); se apaga a gris (P5c); en la parte 2, prendida con ALQUILADO
  fichaPro.visible = (p1 && t >= T.pin - 0.3) || (!p1 && t >= T.q2b);
  if (fichaPro.visible) {
    dibujarFicha(p1 ? (t >= T.gris ? "gris" : "verde") : t >= T.alq ? "alquilada" : "verde");
    const u = p1 ? sube2(t, T.pin - 0.3, T.pin) : 1; fichaPro.position.z = 0.04 + 0.22 * (1 - u); fichaPro.rotation.z = 0.05 * (1 - u);
    fichaHalo.material.opacity = !p1 && t >= T.verde ? 0.85 * (1 - 0.5 * sg(t, T.verde + 0.25, T.verde + 0.8)) : 0;
  }
  // el teléfono parado: vibra cuando llama don Alberto
  { const vb = (t >= T.vibra && t < T.atiende) || (t >= T.vibra2 && t < T.atiende2) ? Math.sin(t * 90) * 0.004 : 0; telS.position.x = TEL.x + vb; telS.rotation.y = -0.12 + vb * 4; }
  // la puerta y la campanita (P4, Q4)
  { const ab = (t0) => (t >= t0 && t < t0 + 2.2 ? Math.sin(Math.PI * cl((t - t0) / 1.4)) : 0), a = Math.max(ab(T.abre), ab(T.abre2)); puertaOf.rotation.y = 1.3 * a;
    const bt = t >= T.abre2 ? t - T.abre2 : t >= T.abre ? t - T.abre : 99; campana.rotation.x = bt < 2 ? Math.sin(bt * 22) * 0.5 * Math.exp(-bt * 2.6) : 0; }
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  perro.raiz.visible = false; correa.visible = false; celA.visible = false; birome.visible = false; postitAlq.visible = false;
  if (lugar === "of") {
    silvana.raiz.visible = !INS_MS.includes(pa) && pa !== "P5i" && pa !== "Q5" && pa !== "P6i";
    sillaS.visible = silvana.raiz.visible || pa === "P5i" || pa === "Q5";
    const dPanel = (t >= T.p3b && t < T.p4) || (t >= T.q5 && t < T.z), dAgachado = t >= T.p6 && t < P1;
    diego.raiz.visible = !INS_MS.includes(pa) && !["P3", "Q2", "P4", "Q4", "P4b", "Q4b", "P5b", "Q1b", "Q2b", "P5c"].includes(pa) || dPanel || dAgachado;
    if (["P1i", "P2", "Q1i", "Q2i"].includes(pa)) diego.raiz.visible = false;
    sillaD.visible = !dPanel || true;
    agustina.raiz.visible = ["P1", "P1b", "P4", "P4b", "P5", "P5b", "P5c", "P6", "P6b", "Q1", "Q1b", "Q4", "Q4b", "Q4c"].includes(pa);
    if (pa === "P5c" || pa === "P4b" || pa === "Q4b") agustina.raiz.visible = false;
    cartelNombre.visible = false;
    silvana.poner({ ...raizSilvana(t), t });
    const ra = raizAgustina(t); agustina.poner({ ...ra, t });
    const ps = callada(poseSilvanaOf(t)); silvana.poner(ps);
    const pd = callada(poseDiego(t)); diego.poner(pd);
    sillaS.rotation.y = 0;
    const pg = callada(poseAgustinaOf(t)); agustina.poner(pg);
    scene.updateMatrixWorld(true);
    if (agustina.raiz.visible) { perro.raiz.visible = true; perro.poner(posePerro(t, "of", agustina)); }
    if (ps.birome && silvana.raiz.visible) { const h = manoW(silvana, 1); birome.visible = true; birome.position.copy(h).add(V3(0.0, -0.02, 0.03)); birome.rotation.set(0.5, 0, 0.35); }
    // el ALQUILADO (Q5): de la mano de Diego a la ficha, en diagonal; queda pegado en Z
    if (!p1 && t >= T.q5) {
      const f = mundo(fichaPro, V3(0.02, 0.05, 0.004)); fichaPro.getWorldQuaternion(_q);
      const u = sube2(t, T.q5 + 0.05, T.alq);
      const h = diego.raiz.visible ? manoW(diego, 0).add(V3(0, 0.05, 0.04)) : f.clone().add(V3(0.2, 0, 0.2));
      postitAlq.visible = true; postitAlq.position.copy(h.lerp(f, u)); postitAlq.quaternion.copy(_q); postitAlq.rotateZ(0.42); postitAlq.scale.setScalar(2.4);
    }
  }
  if (lugar === "pa") {
    agustina.raiz.visible = pa !== "Q3i"; agustina.poner(callada(poseAgustinaPa(t)));
    puerta3B.rotation.y = -1.2; llaveP.visible = false;
    const vb = t >= T.vibA && t < T.vibA + 0.4 ? Math.sin(t * 90) * 0.004 : 0;
    scene.updateMatrixWorld(true);
    celEnManos(celA, agustina, cabezaW(agustina).add(V3(0, 0.1, 0.25)), 0.07, 0.04); celA.position.x += vb; celA.visible = true;
    perro.raiz.visible = pa !== "Q3i"; perro.poner(posePerro(t, "pa", agustina));
    if (perro.raiz.visible) { correa.visible = true; perro.raiz.updateMatrixWorld(true); const c = perro.collar.getWorldPosition(new THREE.Vector3()); ponerCorrea(manoW(agustina, 1), c); }
  }
  ponerPostitAg(t, pa);
  scene.updateMatrixWorld(true);
  // ---- cámara ----
  if (pl[2]) ponerCam(catmull(pl[2], t), t);
  if (portada) ponerCam([0.14, 1.4, 3.75, 0.02, 1.12, 0.6, 50], t, true);
  const vistaMS = (llena, dy = 0, dx = 0) => vistaPantalla(monS, monS.userData.centro, V3(0, 0, 1), MS.H, llena, 40, dy, dx);
  if (pa === "P1i") {
    // de cerca al borde de abajo del monitor: el post-it llega y se pega
    const L = monS.userData.lugarAg; const { v, up } = vistaPantalla(monS, V3(L.x + 0.02, L.y + 0.03, L.z), V3(0, 0, 1), 0.16, 0.42, 40);
    const k = eo(sg(t, T.p1i, T.p2)), v2 = v.slice(); for (const j of [0, 1, 2]) v2[j] += (v[j] - v[j + 3]) * 0.12 * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  }
  if (pa === "P2") {
    // el montaje: el monitor de frente con el marco entero; en diciembre, un tilt corto siguiendo al que cae
    const a = vistaMS(0.42, 0.0), b = vistaMS(0.42, -0.16), u = sube2(t, T.cae + 0.1, T.cae + 0.6);
    const k = sg(t, T.p2, T.p3), v = a.v.slice(); for (const j of [0, 1, 2]) v[j] += (a.v[j] - a.v[j + 3]) * 0.06 * (1 - k);
    ponerVista(v, b.v, u * 0.6, a.up, b.up);
  }
  if (pa === "Q1i" || pa === "Q2i") {
    const { v, up } = vistaMS(0.74, 0.0); const t0 = pl[1], k = eo(sg(t, t0, t0 + 0.45)), v2 = v.slice(); for (const j of [0, 1, 2]) v2[j] += (v[j] - v[j + 3]) * 0.1 * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  }
  if (pa === "P3" || pa === "Q2") {
    const { v, up } = vistaPantalla(telS.userData.piv, telS.userData.centro, V3(0, 0, 1), telS.userData.H, 0.5, 40, -0.02);
    const t0 = pl[1], t1 = pa === "P3" ? T.p3b : T.q2i, k = eio(sg(t, t0, t1)), v2 = v.slice(); for (const j of [0, 1, 2]) v2[j] += (v[j] - v[j + 3]) * 0.1 * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  }
  if (pa === "P5i" || pa === "Q5") {
    const t0 = pl[1], t1 = pa === "P5i" ? T.p5b : T.z;
    const a = vistaPantalla(fichaPro, fichaPro.userData.centro, V3(0, 0, 1), FPRO.H, 0.42, 40, -0.02), b = vistaPantalla(fichaPro, fichaPro.userData.centro, V3(0, 0, 1), FPRO.H, 0.56, 40, -0.02);
    ponerVista(a.v, b.v, eo(sg(t, t0, Math.min(t1, t0 + 0.6))), a.up, b.up);
  }
  if (pa === "P6i") {
    postitAg.updateMatrixWorld(true);
    const { v, up } = vistaPantalla(postitAg, V3(0, 0, 0), V3(0, 0, 1), PI_L, 0.3, 40, -0.004);
    const k = eo(sg(t, T.p6i, T.p6i + 0.3)), v2 = v.slice(); for (const j of [0, 1, 2]) v2[j] += (v[j] - v[j + 3]) * 0.15 * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  }
  if (pa === "Q3i") {
    const { v, up } = vistaPantalla(celA, V3(0, 0, 0.007), V3(0, 0, 1), 0.16 * 1.25, 0.72, 40, 0.0);
    const k = eo(sg(t, T.q3i, T.q3i + 0.4)), v2 = v.slice(); for (const j of [0, 1, 2]) v2[j] += (v[j] - v[j + 3]) * 0.12 * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  if (pa === "P6i") ponerPostitAg(t, pa);   // el post-it de frente a la cámara ya puesta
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
  const telPx = () => { telS.updateMatrixWorld(true); return [objPx(telS.userData.piv, V3(0, telS.userData.H, 0.01)), objPx(telS.userData.piv, V3(0, 0, 0.01))]; };
  const altavozAbajo = (g, t0) => { const [, [tx, ty]] = telPx(); const H = g.userData.H, cy = Math.min(1860 - H / 2, ty + 170 + H / 2); ponerGlobo(g, 540, cy, ent(t0), [tx, ty + 50], 2); };
  const dos = (ga, gb, per, t0, tb, len, dx = 0, minY = 200) => { if (!vivo(t0, len)) return; const g = t < tb ? ga : gb; hablar(g, per, t < tb ? ent(t0 - 0.04) : 1, 2, dx, minY); };
  const ficPx = () => objPx(fichaPro, V3(0, -FPRO.H * 0.5, 0.01));
  // ---- parte 1 ----
  if (pa === "P1" && t < T.a1 + LEN.a1 + 0.12) hablar(GL.a1, agustina, 1, 2, -60, 250);
  if (pa === "P1b") dos(GL.s1a, GL.s1, silvana, T.s1, T.teAviso, LEN.s1, 0, 200);
  if (pa === "P2") {
    if (t >= T.rot63) { const [mx, my] = objPx(monS, V3(MS.W / 2 + 0.02, monS.userData.CY - 0.1, 0.03)); ponerGlobo(ROT.r63, 540, 1700, ent(T.rot63), null, 3); ponerGuia(GUIAS[0], 600, 1615, mx, my, sg(t, T.rot63, T.rot63 + 0.2)); }
  }
  if (pa === "P3" && vivo(T.al1, LEN.al1)) { const g = t < T.p3b + 0.06 ? GL.al1a : GL.al1; altavozAbajo(g, t < T.p3b + 0.06 ? T.al1 - 0.04 : -9); }
  if (pa === "P3b") {
    if (vivo(T.al1, LEN.al1)) ponerGlobo(GL.al1, 540, 1660, 1, null, 3);
    if (vivo(T.s2, LEN.s2 + 0.15)) hablar(GL.s2, silvana, ent(T.s2 - 0.04), 2, -80, 200);
    if (t >= T.rot3) { const [fx, fy] = ficPx(); ponerGlobo(ROT.r3, 540, 330, ent(T.rot3), null, 3); ponerGuia(GUIAS[0], 640, 400, fx, fy - 40, sg(t, T.rot3, T.rot3 + 0.2)); }
  }
  if (pa === "P4" && vivo(T.a2, LEN.a2)) hablar(GL.a2, agustina, ent(T.a2 - 0.04), 2, 0, 200);
  if (pa === "P4b" && vivo(T.s3, LEN.s3)) hablar(GL.s3, silvana, ent(T.s3 - 0.04), 2, 0, 200);
  if (pa === "P5i" && vivo(T.a3, LEN.a3, T.meAviso - 0.02)) ponerGlobo(GL.a3a, 540, 1640, ent(T.a3 - 0.04), null, 2);
  if (pa === "P5b" && vivo(T.meAviso, LEN.a3 - (T.meAviso - T.a3))) ponerGlobo(GL.a3, 540, 300, ent(T.meAviso - 0.04), null, 2);
  if (pa === "P5c" && t >= T.rotCom) { ponerGlobo(ROT.com, 540, 1700, ent(T.rotCom), null, 3); }
  if (pa === "P6") dos(GL.d1a, GL.d1, diego, T.d1, T.p6i, LEN.d1, 80, 200);
  if (pa === "P6i" && vivo(T.d1, LEN.d1)) ponerGlobo(GL.d1, 540, 300, 1, null, 2);
  // ---- parte 2 ----
  if (pa === "Q1" && vivo(T.a1b, LEN.a1c)) hablar(GL.a1c, agustina, ent(T.a1b - 0.04), 2, -60, 250);
  if (pa === "Q1i") {
    if (vivo(T.a1b, LEN.a1c)) ponerGlobo(GL.a1c, 540, 300, 1, null, 2);
    if (t >= T.rotQ1 && t < T.s4 - 0.05) ponerGlobo(ROT.q1, 540, 1740, ent(T.rotQ1), null, 3);
    if (vivo(T.s4, LEN.s4)) ponerGlobo(GL.s4a, 540, 1700, ent(T.s4 - 0.04), null, 2);
  }
  if (pa === "Q1b" && vivo(T.s4, LEN.s4)) hablar(GL.s4, silvana, 1, 2, 0, 200);
  if (pa === "Q2" && vivo(T.al1b, LEN.al1c)) altavozAbajo(GL.al1c, T.al1b - 0.04);
  if (pa === "Q2i") {
    if (vivo(T.al1b, LEN.al1c)) ponerGlobo(GL.al1c, 540, 260, 1, null, 2);
    if (t >= T.rotQ2 && t < T.s5 - 0.05) ponerGlobo(ROT.q2, 540, 1750, ent(T.rotQ2), null, 3);
    if (vivo(T.s5, LEN.s5)) ponerGlobo(GL.s5a, 540, 1720, ent(T.s5 - 0.04), null, 2);
  }
  if (pa === "Q2b" && vivo(T.s5, LEN.s5)) hablar(GL.s5, silvana, 1, 2, 0, 200);
  if (pa === "Q3i" && t >= T.rotQ3) ponerGlobo(ROT.q3, 540, 1750, ent(T.rotQ3), null, 3);
  if (pa === "Q3b" && vivo(T.a4, LEN.a4 + 0.2)) hablar(GL.a4, agustina, ent(T.a4 - 0.04), 2, 0, 200);
  if (pa === "Q4" && vivo(T.a2b, LEN.a2)) hablar(GL.a2b, agustina, ent(T.a2b - 0.04), 2, 0, 200);
  if (pa === "Q4b" && vivo(T.s6, LEN.s6)) hablar(GL.s6, silvana, ent(T.s6 - 0.04), 2, 0, 200);
  if (pa === "Q4c" && vivo(T.a5, LEN.a5)) { if (t < T.meAvisaste - 0.02) hablar(GL.a5a, agustina, ent(T.a5 - 0.04), 2, 0, 200); else ponerGlobo(GL.a5, 540, 300, ent(T.meAvisaste - 0.04), null, 2); }
  if (pa === "Q5") {
    if (t >= T.verde) ponerGlobo(COMV, 540, 1560, ent(T.verde), null, 3);
    if (t >= T.rotQ5) ponerGlobo(ROT.q5b, 540, 1760, ent(T.rotQ5), null, 3);
  }
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
